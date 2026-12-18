'use strict';

// Platzhalter-Faktoren in kg CO2e je Einheit. Im Produkt kommt hier das Rechenmodell der Beratung hin.
const KINDS = [
  { id: 'Strom', re: /strom|electric/i, unit: 'kWh', scope: 2, factor: 0.40 },
  { id: 'Fernwärme', re: /fernw/i, unit: 'kWh', scope: 2, factor: 0.18 },
  { id: 'Erdgas', re: /gas/i, unit: 'kWh', scope: 1, factor: 0.20 },
  { id: 'Heizöl', re: /heiz[öo]l/i, unit: 'l', scope: 1, factor: 2.70 },
  { id: 'Diesel', re: /diesel/i, unit: 'l', scope: 1, factor: 2.65 },
  { id: 'Benzin', re: /benzin/i, unit: 'l', scope: 1, factor: 2.35 },
  { id: 'Flug', re: /flug|flight/i, unit: 'km', scope: 3, factor: 0.20 },
  { id: 'Bahn', re: /bahn|zug/i, unit: 'km', scope: 3, factor: 0.03 },
];
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const COLUMNS = {
  date: /datum|date|period|zeitraum|monat|buchungstag|belegdat/i,
  site: /standort|werk\b|filiale|kostenstelle|site|location|\bort\b/i,
  kind: /träger|traeger|posten|bezeichnung|energ|meter|zähler|konto|type|\bart\b/i,
  qty: /menge|verbrauch|consumption|quantity|amount|wert|anzahl/i,
  unit: /einheit|unit|uom|^me$/i,
};
const NAMES = { jan: 1, feb: 2, 'mär': 3, mar: 3, apr: 4, mai: 5, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, dez: 12, dec: 12 };

function parseNumber(text, format) {
  let t = String(text).trim().replace(/\s/g, '');
  if (format === 'en') { if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, ''); }
  else if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

function parseMonth(text) {
  const t = String(text).trim();
  let m = t.match(/^(\d{4})-(\d{1,2})/), y, mo;
  if (m) [y, mo] = [+m[1], +m[2]];
  else if ((m = t.match(/^(?:\d{1,2}\.)?(\d{1,2})[./](\d{4}|\d{2})$/))) [mo, y] = [+m[1], +m[2]];
  else if ((m = t.match(/^(jan|feb|mär|mar|apr|mai|may|jun|jul|aug|sep|okt|oct|nov|dez|dec)[a-zä]*\.?[\s\-/]*(\d{4}|\d{2})$/i))) [mo, y] = [NAMES[m[1].toLowerCase()], +m[2]];
  else return null;
  if (y < 100) y += 2000;
  return mo >= 1 && mo <= 12 ? `${y}-${String(mo).padStart(2, '0')}` : null;
}

function splitLine(line, sep) {
  const out = [];
  let cell = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted;
    } else if (c === sep && !quoted) { out.push(cell.trim()); cell = ''; } else cell += c;
  }
  out.push(cell.trim());
  return out;
}

const median = a => { const s = [...a].sort((x, y) => x - y), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };

// .xlsx ist ein ZIP mit XML. Entpacken kann der Browser selbst, eine Bibliothek braucht es nicht.
// ponytail: kein ZIP64 und höchstens 20 MB, für größere Mappen SheetJS nehmen.
async function unzip(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), utf8 = new TextDecoder();
  let end = bytes.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error('Die Excel-Datei ist beschädigt.');
  const files = new Map();
  for (let n = view.getUint16(end + 10, true), at = view.getUint32(end + 16, true); n > 0; n--) {
    const method = view.getUint16(at + 10, true), size = view.getUint32(at + 20, true), nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    files.set(utf8.decode(bytes.subarray(at + 46, at + 46 + nameLength)), { method, data: bytes.subarray(start, start + size), size: view.getUint32(at + 24, true) });
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  return async name => {
    const f = files.get(name);
    if (!f) return '';
    if (f.size > 20e6) throw new Error('Das Tabellenblatt ist zu groß für die Demo.');
    const data = f.method === 0 ? f.data
      : await new Response(new Blob([f.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    return utf8.decode(data).replace(/<(\/?)\w+:(?=\w)/g, '<$1');
  };
}

const unescapeXml = t => t.replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos);/gi, (_, e) =>
  e[0] === '#' ? String.fromCodePoint(Number('0' + e.slice(1))) : ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[e.toLowerCase()]);
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const textOf = xml => unescapeXml([...xml.replace(/<rPh[\s\S]*?<\/rPh>/g, '').matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m => m[1]).join(''));
const elements = (xml, name) => [...xml.matchAll(new RegExp(`<${name}(\\s[^>]*?)?(?:/>|>([\\s\\S]*?)</${name}>)`, 'g'))].map(m => ({ tag: m[1] || '', body: m[2] || '' }));

// Gibt jedes Tabellenblatt als Semikolon-CSV zurück, Zeilennummern wie in Excel.
async function readXlsx(bytes) {
  const read = await unzip(bytes);
  const book = await read('xl/workbook.xml');
  if (!book) throw new Error('In dieser Datei steckt keine Excel-Mappe.');
  const targets = new Map(elements(await read('xl/_rels/workbook.xml.rels'), 'Relationship').map(r => [attr(r.tag, 'Id'), attr(r.tag, 'Target')]));
  const shared = elements(await read('xl/sharedStrings.xml'), 'si').map(e => textOf(e.body));

  const styles = await read('xl/styles.xml');
  const codes = new Map(elements(styles, 'numFmt').map(f => [Number(attr(f.tag, 'numFmtId')), unescapeXml(attr(f.tag, 'formatCode') || '')]));
  const isDate = id => (id >= 14 && id <= 17) || id === 22 || /[yd]|mmm/i.test((codes.get(id) || '').replace(/"[^"]*"|\[[^\]]*\]|\\./g, ''));
  const dateStyle = elements((styles.match(/<cellXfs[\s\S]*?<\/cellXfs>/) || [''])[0], 'xf').map(x => isDate(Number(attr(x.tag, 'numFmtId'))));
  const epoch = Date.UTC(1899, 11, 30) + (/date1904="(1|true)"/.test(book) ? 1462 * 864e5 : 0);

  const value = cell => {
    const type = attr(cell.tag, 't');
    if (type === 'inlineStr') return textOf(cell.body);
    const v = unescapeXml((cell.body.match(/<v(?:\s[^>]*)?>([\s\S]*?)<\/v>/) || [])[1] || '');
    if (type === 's') return shared[Number(v)] || '';
    if (v === '' || type === 'str' || type === 'e' || type === 'b') return v;
    if (dateStyle[Number(attr(cell.tag, 's') || 0)]) return new Date(epoch + Math.floor(Number(v)) * 864e5).toISOString().slice(0, 10).split('-').reverse().join('.');
    return String(Math.round(Number(v) * 1e6) / 1e6).replace('.', ',');
  };
  const quote = t => { const c = t.replace(/[\r\n]+/g, ' '); return /[;"\t]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c; };

  const sheets = [];
  for (const s of elements(book, 'sheet')) {
    const target = targets.get(attr(s.tag, 'r:id')) || '';
    const xml = await read(target.startsWith('/') ? target.slice(1) : 'xl/' + target);
    const lines = [];
    for (const row of elements(xml, 'row')) {
      const cells = [];
      let next = 0;
      for (const cell of elements(row.body, 'c')) {
        const letters = (attr(cell.tag, 'r') || '').replace(/\d/g, '');
        const col = letters ? [...letters].reduce((n, l) => n * 26 + l.charCodeAt(0) - 64, 0) - 1 : next;
        if (col < 200) cells[col] = quote(value(cell));
        next = col + 1;
      }
      const number = Number(attr(row.tag, 'r')) || lines.length + 1;
      while (lines.length < Math.min(number - 1, 1e5)) lines.push('');
      lines.push(Array.from(cells, c => c || '').join(';'));
    }
    if (lines.some(l => l.replace(/;/g, '').trim())) sheets.push({ name: unescapeXml(attr(s.tag, 'name') || ''), csv: lines.join('\n') });
  }
  if (!sheets.length) throw new Error('Die Excel-Mappe ist leer.');
  return sheets;
}

// Kopfzeile, Trennzeichen und Spalten erraten. Vorspann über der Kopfzeile wird übersprungen.
function inspect(csv, separator) {
  if (csv.startsWith('PK')) throw new Error('Das ist eine Excel-Datei. Bitte in Excel "Speichern unter" und CSV wählen.');
  const table = csv.replace(/^\uFEFF/, '').split(/\r?\n/).map((text, i) => ({ line: i + 1, text })).filter(l => l.text.replace(/;/g, '').trim());
  if (table.length < 2) throw new Error('Die Datei hat keine Datenzeilen.');
  const top = table.slice(0, 15);
  const sep = separator || [';', '\t', ','].map(s => [s, top.reduce((n, l) => n + l.text.split(s).length - 1, 0)]).sort((a, b) => b[1] - a[1])[0][0];
  let best = null;
  top.forEach((l, at) => {
    const head = splitLine(l.text, sep), map = {};
    for (const [key, re] of Object.entries(COLUMNS)) {
      const i = head.findIndex((h, i) => re.test(h) && !Object.values(map).includes(i));
      map[key] = i;
    }
    const months = head.map((h, i) => ({ i, month: parseMonth(h) })).filter(m => m.month);
    const score = Object.values(map).filter(i => i >= 0).length + (months.length >= 2 ? 3 : 0);
    if (!best || score > best.score) best = { at, head, map, months, score };
  });
  const unitInHead = best.map.unit < 0 && (best.head[best.map.qty] || '').match(/\b(kwh|mwh|liter|km)\b/i);
  if (unitInHead) best.map.unit = unitInHead[1];
  const body = table.slice(best.at + 1).map(l => ({ line: l.line, cells: splitLine(l.text, sep) }));
  const decimalComma = body.some(r => r.cells.some(c => /^-?[\d.]*\d,\d{1,2}$/.test(c)));
  return { head: best.head, map: best.map, months: best.months.length >= 2 ? best.months : null, body, format: sep === ',' && !decimalComma ? 'en' : 'de' };
}

// Liest eine CSV und gibt jede Zeile mit Status zurück. Nichts wird still geändert oder verworfen.
// choice überschreibt das Erratene: Zahl = Spalte, Text = fester Wert für alle Zeilen.
function analyse(csv, choice = {}) {
  const info = inspect(csv, choice.sep);
  Object.assign(info.map, choice.map);
  if (choice.format) info.format = choice.format;
  const { map, months, head } = info;
  const given = v => typeof v === 'string' ? v !== '' : v >= 0;
  const needed = months ? ['kind', 'unit'] : ['date', 'kind', 'qty', 'unit'];
  const missing = needed.filter(k => !given(map[k]));
  if (missing.length) throw Object.assign(new Error('Bitte unten zuordnen: ' + missing.map(k => ({ date: 'Datum', kind: 'Energieträger', qty: 'Menge', unit: 'Einheit' })[k]).join(', ')), { info });

  const get = (cells, v) => typeof v === 'string' ? v : cells[v] || '';
  // Stehen die Monate als Spalten nebeneinander, wird jede Zelle eine eigene Zeile.
  const entries = info.body.flatMap(r => months
    ? months.filter(m => r.cells[m.i]).map(m => ({ line: r.line, cells: r.cells, date: head[m.i], text: r.cells[m.i], raw: [get(r.cells, map.kind), head[m.i], r.cells[m.i]].join(' · ') }))
    : [{ line: r.line, cells: r.cells, date: get(r.cells, map.date), text: get(r.cells, map.qty), raw: r.cells.join(' · ') }]);

  const seen = new Map();
  const rows = entries.map(e => {
    const row = { line: e.line, raw: e.raw, site: (given(map.site) && get(e.cells, map.site)) || 'ohne Standort', month: parseMonth(e.date), notes: [], ok: true };
    const name = get(e.cells, map.kind), given_unit = get(e.cells, map.unit);
    const kind = KINDS.find(k => k.re.test(name));
    let qty = parseNumber(e.text, info.format), unit = given_unit.trim().toLowerCase();
    const out = why => { row.ok = false; row.notes.push(why); };
    const key = (months ? e.date + '|' : '') + e.cells.join('|').toLowerCase();
    if (seen.has(key)) out(`doppelt, gleich wie Zeile ${seen.get(key)}`); else seen.set(key, row.line);
    if (!kind) out(`Energieträger unbekannt: "${name}"`);
    if (!row.month) out(`Datum nicht lesbar: "${e.date}"`);
    if (Number.isNaN(qty)) out(e.text ? `Menge nicht lesbar: "${e.text}"` : 'Menge fehlt');
    else if (qty < 0) out('negative Menge, Gutschrift oder Fehler');
    if (kind) {
      if (unit === 'mwh' && kind.unit === 'kWh') { qty *= 1000; unit = 'kwh'; row.notes.push('MWh in kWh umgerechnet'); }
      if (unit === 'liter') unit = 'l';
      if (unit !== kind.unit.toLowerCase()) out(`Einheit "${given_unit}" passt nicht zu ${kind.id} (erwartet ${kind.unit})`);
      Object.assign(row, { kind: kind.id, unit: kind.unit, scope: kind.scope });
    }
    row.qty = qty;
    if (!row.ok) Object.assign(row, { qty: parseNumber(e.text, info.format), unit: given_unit });
    return row;
  });

  const groups = new Map();
  for (const r of rows.filter(r => r.ok)) {
    const k = r.kind + ' in ' + r.site;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  }
  const gaps = [];
  for (const [name, list] of groups) {
    const mid = median(list.map(r => r.qty));
    if (list.length >= 3) for (const r of list) if (r.qty > 3 * mid) { r.warn = true; r.notes.push(`auffällig hoch: ${(r.qty / mid).toFixed(1).replace('.', ',')}-mal so viel wie üblich, bitte prüfen`); }
    const have = new Set(list.map(r => r.month)), sorted = [...have].sort();
    if (have.size >= 3) {
      let [y, m] = sorted[0].split('-').map(Number);
      for (let cur = sorted[0]; cur < sorted[sorted.length - 1]; cur = `${y}-${String(m).padStart(2, '0')}`) {
        if (!have.has(cur)) gaps.push(`${name}: ${MONTHS[+cur.slice(5) - 1]} ${cur.slice(0, 4)} fehlt`);
        if (++m > 12) { m = 1; y++; }
      }
    }
  }
  return { rows, gaps, info };
}

const kg = (r, factors) => r.qty * factors[r.kind];
const total = (rows, factors) => rows.reduce((s, r) => s + kg(r, factors), 0);
function groupBy(rows, key) {
  const m = new Map();
  for (const r of rows) { if (!m.has(r[key])) m.set(r[key], []); m.get(r[key]).push(r); }
  return [...m];
}

// Wörter, die eine Frage enthalten darf, ohne dass sie den Filter ändern.
const FILLER = new Set(('a alle allem am an anteil auf aus bei beim das dem den der des die diesem dieser ein eine einem es für gab gas gesamt gibt größte größten hat hatte haben '
  + 'höchste höchsten hoch liegt liegen bisher jahr ich im in insgesamt ist je jedem jeder kam kommt kommen mein meine meisten meiste mir mit monat monate monaten nach nur pro q quartal quartale quelle quellen '
  + 'scope sind standort standorte standorten summe sich total träger energieträger und uns unser unsere unseren vergleich vergleiche verlauf verbrauch verbraucht verbrauchen verursacht '
  + 'viel viele von vom war waren was welche welchem welchen welcher welches wie wieviel wir wo wodurch woher wurde wurden zeig zeige zu zum zur co2 co2e emission emissionen ausstoß aufteilung').split(' '));

// Feste Regeln statt KI: erkennt Träger, Standort, Zeitraum, Scope und die Art der Frage.
function ask(question, rows, factors) {
  const q = question.toLowerCase(), used = [];
  let set = rows.filter(r => r.ok);
  // nur ganze Wörter, sonst steckt ein kurzer Standortname mitten in einem anderen Wort
  const has = word => new RegExp(`(?<![\\p{L}\\d])${word.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d])`, 'u').test(q);
  const narrow = (label, fn) => { set = set.filter(fn); used.push(label); };
  const known = new Set([...MONTHS, ...KINDS.map(k => k.id), ...rows.map(r => r.site)].flatMap(w => w.toLowerCase().split(/[^\p{L}\d]+/u)));
  const years = new Set(rows.filter(r => r.month).map(r => r.month.slice(0, 4)));
  const unknown = (q.match(/[\p{L}\d]+/gu) || []).filter(w => !FILLER.has(w) && !known.has(w) && !years.has(w) && !/^([1-4]|q[1-4])$/.test(w));
  if (unknown.length) return { error: `Das kommt in Ihren Daten nicht vor oder die Demo versteht es nicht: ${unknown.join(', ')}. Deshalb keine Zahl.` };
  const kinds = KINDS.filter(k => has(k.id) || (k.id === 'Erdgas' && has('gas'))).map(k => k.id);
  if (kinds.length) narrow(kinds.join(' und '), r => kinds.includes(r.kind));
  const sites = [...new Set(rows.map(r => r.site))].filter(has);
  if (sites.length) narrow(sites.join(' und '), r => sites.includes(r.site));
  const asked = [...years].filter(has);
  if (asked.length) narrow(asked.join(' und '), r => asked.includes(r.month.slice(0, 4)));
  const scope = q.match(/scope\s*([123])/);
  if (scope) narrow('Scope ' + scope[1], r => r.scope === +scope[1]);
  const months = MONTHS.map((m, i) => has(m) ? i + 1 : 0).filter(Boolean);
  if (months.length) narrow(months.map(m => MONTHS[m - 1]).join(' und '), r => months.includes(+r.month.slice(5)));
  const quarters = [...q.matchAll(/(?:quartal|q)\s*([1-4])/g)].map(m => +m[1]);
  if (quarters.length === 1 && /vergleich/.test(q)) return { error: 'Nennen Sie zwei Quartale, zum Beispiel "Vergleiche Quartal 1 und Quartal 2".' };
  if (quarters.length) narrow(quarters.map(n => 'Quartal ' + n).join(' und '), r => quarters.includes(Math.ceil(+r.month.slice(5) / 3)));

  let key = null;
  if (/standort/.test(q)) key = 'site';
  else if (/monat|verlauf/.test(q)) key = 'month';
  else if (/woher|träger|quelle|aufteil|wodurch/.test(q)) key = 'kind';
  if (/vergleich/.test(q)) key = quarters.length > 1 ? 'quarter' : months.length > 1 ? 'month' : sites.length > 1 ? 'site' : kinds.length > 1 ? 'kind' : key;
  if (!key && !used.length && !/gesamt|insgesamt|total|alle|wie ?viel|emission|co2/.test(q)) return { error: 'Diese Frage versteht die Demo nicht. Probieren Sie eine der Beispielfragen.' };
  if (!set.length) return { error: 'Dazu gibt es keine gültigen Zeilen.' };

  const data = set.map(r => ({ ...r, quarter: 'Quartal ' + Math.ceil(+r.month.slice(5) / 3) }));
  let parts = key ? groupBy(data, key).map(([name, list]) => ({ name, value: total(list, factors) })) : [];
  parts.sort(key === 'month' || key === 'quarter' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => b.value - a.value);
  const best = /höchst|meist|größt|am meisten/.test(q) && parts.length ? [...parts].sort((a, b) => b.value - a.value)[0] : null;
  const usage = kinds.length === 1 && !key ? { qty: set.reduce((s, r) => s + r.qty, 0), unit: set[0].unit } : null;
  return { usage, filter: used.join(', ') || 'alle gültigen Zeilen', sum: total(data, factors), parts, key, best, rows: set };
}

if (typeof document === 'undefined') module.exports = { analyse, ask, parseNumber, parseMonth, total, readXlsx, KINDS };
else {
  const DEMO = [
    'Belegdatum;Standort;Energieträger;Menge;Einheit',
    ...[['Hamburg', 'Strom', [18200, 17100, 16400, 14900, 13800, 13100], 'kWh'],
      ['Hamburg', 'Erdgas', [41000, 37500, 29800, 18100, 9900, 5200], 'kWh'],
      ['Kiel', 'Strom', [7400, 7100, 6900, null, 6100, 24800], 'kWh'],
      ['Kiel', 'Diesel', [820, 790, 905, 870, 940, 885], 'l'],
    ].flatMap(([site, kind, values, unit]) => values.map((v, i) => v === null ? null : `28.0${i + 1}.2026;${site};${kind};${v.toLocaleString('de-DE')};${unit}`)).filter(Boolean),
    '15.02.2026;Hamburg;Flug;2.350;km',
    '03.2026;Hamburg;Strom Werkstatt;12,4;MWh',
    '28.01.2026;Kiel;Diesel;820;l',
    '12.04.2026;Kiel;Benzin;;l',
    '30.04.2026;Hamburg;Druckerpapier;40;Paket',
    '2026-05-31;Hamburg;Erdgas;980;m³',
  ].join('\n');

  const factors = Object.fromEntries(KINDS.map(k => [k.id, k.factor]));
  let data = null, budget = 100;
  const $ = id => document.getElementById(id);
  const h = (tag, props, ...kids) => {
    const el = Object.assign(document.createElement(tag), props || {});
    el.append(...kids.flat().filter(k => k !== null && k !== undefined));
    return el;
  };
  const num = (v, d = 1) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const t = v => num(v / 1000) + ' t';
  const label = (key, name) => key === 'month' ? `${MONTHS[+name.slice(5) - 1]} ${name.slice(0, 4)}` : key === 'scope' ? 'Scope ' + name : String(name);

  function showRows(title, rows) {
    $('trace-title').textContent = title;
    $('trace-body').replaceChildren(...rows.map(r => h('tr', null,
      h('td', null, String(r.line)), h('td', null, r.raw),
      h('td', null, `${num(r.qty, 0)} ${r.unit} × ${num(factors[r.kind], 2)}`),
      h('td', { className: 'n' }, num(kg(r, factors), 0) + ' kg'))));
    $('trace').showModal();
  }

  function bars(host, parts, key, rows) {
    const max = Math.max(...parts.map(p => p.value), 1);
    host.replaceChildren(...parts.map(p => {
      const fill = h('span', { className: 'fill' });
      fill.style.width = (100 * p.value / max) + '%';
      return h('button', { type: 'button', className: 'bar', onclick: () => showRows(label(key, p.name) + ': ' + t(p.value), rows.filter(r => (key === 'quarter' ? 'Quartal ' + Math.ceil(+r.month.slice(5) / 3) : String(r[key])) === String(p.name))) },
        h('span', null, label(key, p.name)), h('span', { className: 'track' }, fill), h('strong', null, t(p.value)));
    }));
  }

  function render() {
    const ok = data.rows.filter(r => r.ok), flagged = data.rows.filter(r => r.notes.length);
    const sum = total(ok, factors);
    $('results').hidden = false;
    $('sum').textContent = t(sum) + ' CO2e';
    $('counts').textContent = `${ok.length} von ${data.rows.length} Zeilen gerechnet, ${data.rows.length - ok.length} ausgeschlossen, ${data.gaps.length === 1 ? '1 Lücke' : data.gaps.length + ' Lücken'}`;
    for (const [id, key] of [['by-scope', 'scope'], ['by-site', 'site'], ['by-kind', 'kind'], ['by-month', 'month']]) {
      const parts = groupBy(ok, key).map(([name, list]) => ({ name, value: total(list, factors) }));
      parts.sort(key === 'month' || key === 'scope' ? (a, b) => String(a.name).localeCompare(String(b.name)) : (a, b) => b.value - a.value);
      bars($(id), parts, key, ok);
    }
    $('issues').replaceChildren(
      ...flagged.map(r => h('tr', { className: r.ok ? (r.warn ? 'warn' : '') : 'out' },
        h('td', null, String(r.line)), h('td', null, r.raw),
        h('td', null, r.notes.join('; ')), h('td', null, r.ok ? 'mitgerechnet' : 'nicht gerechnet'))),
      ...data.gaps.map(g => h('tr', { className: 'warn' }, h('td', null, 'Lücke'), h('td', null, g), h('td', null, 'Monat nicht in der Datei'), h('td', null, 'nachfordern'))));
    const share = sum / 1000 / budget;
    $('budget-fill').style.width = Math.min(share * 100, 100) + '%';
    $('budget-fill').className = 'fill' + (share > 1 ? ' over' : '');
    $('budget-text').textContent = `${t(sum)} von ${num(budget, 0)} t verbraucht (${num(share * 100, 0)} %)`;
  }

  let csv = '', choice = {};
  function showMapping(info) {
    const column = info.head.map((name, i) => [String(i), name || `Spalte ${i + 1}`]);
    const fixed = list => list.map(v => ['=' + v, `überall ${v}`]);
    const field = (title, key, extra) => {
      const value = info.map[key];
      const select = h('select', { onchange: e => { const v = e.target.value; choice.map = { ...choice.map, [key]: v.startsWith('=') ? v.slice(1) : Number(v) }; run(); } },
        [['-1', 'nicht zugeordnet'], ...column, ...extra].map(([v, text]) => h('option', { value: v }, text)));
      select.value = typeof value === 'string' ? '=' + value : String(value);
      if (select.selectedIndex < 0) select.value = '-1';
      select.disabled = !!info.months && (key === 'date' || key === 'qty');
      return h('label', null, title, select);
    };
    const format = h('select', { onchange: e => { choice.format = e.target.value; run(); } },
      h('option', { value: 'de' }, '1.234,5'), h('option', { value: 'en' }, '1,234.5'));
    format.value = info.format;
    $('map').hidden = false;
    $('fields').replaceChildren(field('Datum', 'date', []), field('Standort', 'site', []),
      field('Energieträger', 'kind', fixed(KINDS.map(k => k.id))), field('Menge', 'qty', []),
      field('Einheit', 'unit', fixed(['kWh', 'MWh', 'l', 'km'])), h('label', null, 'Zahlenformat', format));
    $('wide').hidden = !info.months;
  }

  function run() {
    try {
      data = analyse(csv, choice);
      $('error').textContent = '';
      $('answer').replaceChildren();
      showMapping(data.info);
      render();
    } catch (e) {
      data = null;
      $('results').hidden = true;
      $('error').textContent = e.message;
      if (e.info) { showMapping(e.info); $('map').open = true; } else $('map').hidden = true;
    }
  }

  function load(text, name, preset = {}) {
    csv = text; choice = { ...preset };
    $('source').textContent = name;
    $('map').open = false;
    run();
  }

  // Bei mehreren Blättern zuerst das nehmen, in dem am meisten Zeilen rechenbar sind.
  function loadSheets(sheets, name) {
    const score = s => { try { return analyse(s.csv, { sep: ';' }).rows.filter(r => r.ok).length; } catch { return -1; } };
    const scores = sheets.map(score), best = scores.indexOf(Math.max(...scores));
    const show = i => load(sheets[i].csv, `${name}, Blatt "${sheets[i].name}"`, { sep: ';' });
    const select = $('sheet-select');
    select.replaceChildren(...sheets.map((s, i) => h('option', { value: String(i) }, s.name)));
    select.value = String(best);
    select.onchange = () => show(Number(select.value));
    $('sheet').hidden = sheets.length < 2;
    show(best);
  }

  function fail(message) {
    data = null;
    for (const id of ['results', 'map', 'sheet']) $(id).hidden = true;
    $('error').textContent = message;
  }

  function answer(question) {
    const host = $('answer');
    const a = ask(question, data.rows, factors);
    if (a.error) { host.replaceChildren(h('p', null, a.error)); return; }
    const chart = h('div');
    if (a.parts.length) bars(chart, a.parts, a.key, a.rows);
    const shown = a.best ? a.rows.filter(r => (a.key === 'quarter' ? 'Quartal ' + Math.ceil(+r.month.slice(5) / 3) : r[a.key]) === a.best.name) : a.rows;
    const odd = shown.filter(r => r.warn).map(r => r.line);
    const compare = /vergleich/i.test(question) && a.parts.length === 2;
    host.replaceChildren(
      h('p', { className: 'big' }, compare ? a.parts.map(p => `${label(a.key, p.name)}: ${t(p.value)}`).join(', ') : a.best ? `${label(a.key, a.best.name)}: ${t(a.best.value)} CO2e` : a.usage ? `${num(a.usage.qty, 0)} ${a.usage.unit}, das sind ${t(a.sum)} CO2e` : `${t(a.sum)} CO2e`),
      h('p', { className: 'mute' }, `Gerechnet aus: ${a.filter}, ${a.rows.length === 1 ? '1 Zeile' : a.rows.length + ' Zeilen'}.`),
      odd.length ? h('p', null, `Achtung: Darin steckt ein auffällig hoher Wert (Zeile ${odd.join(', ')}). Bitte prüfen.`) : null,
      chart,
      h('button', { type: 'button', onclick: () => showRows('Zeilen zur Frage', a.rows) }, 'Zeilen ansehen'));
  }

  $('demo').onclick = () => { $('sheet').hidden = true; load(DEMO, 'Demodaten: zwei Standorte, erstes Halbjahr 2026'); };
  $('file').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = '';
    if (f.size > 10e6) return fail('Die Datei ist größer als 10 MB, das verarbeitet die Demo nicht.');
    const bytes = new Uint8Array(await f.arrayBuffer());
    if (bytes[0] === 0xd0 && bytes[1] === 0xcf) return fail('Altes .xls-Format oder passwortgeschützte Datei. Bitte in Excel als .xlsx ohne Passwort speichern.');
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
      try { return loadSheets(await readXlsx(bytes), f.name); } catch (err) { return fail(err.message); }
    }
    $('sheet').hidden = true;
    let text = new TextDecoder('utf-8').decode(bytes);
    if (text.includes('\uFFFD')) text = new TextDecoder('windows-1252').decode(bytes);
    load(text, f.name);
  };
  $('ask').onsubmit = e => { e.preventDefault(); if ($('q').value.trim()) answer($('q').value); };
  for (const b of document.querySelectorAll('[data-q]')) b.onclick = () => { $('q').value = b.textContent; answer(b.textContent); };
  $('budget').oninput = e => { const v = Number(e.target.value); if (v > 0 && data) { budget = v; render(); } };
  $('factors').replaceChildren(...KINDS.map(k => h('label', null, `${k.id} (kg je ${k.unit}, Scope ${k.scope})`,
    h('input', { type: 'number', step: '0.01', min: '0', value: String(k.factor), oninput: e => { const v = Number(e.target.value); if (e.target.value !== '' && v >= 0) { factors[k.id] = v; if (data) { $('answer').replaceChildren(); render(); } } } }))));
  $('export').onclick = () => {
    // Zellen, die mit = + - @ beginnen, würde Excel als Formel ausführen.
    const cell = v => `"${String(v).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;
    const out = [['Zeile', 'Monat', 'Standort', 'Träger', 'Menge', 'Einheit', 'Faktor', 'kg CO2e', 'Status', 'Hinweis'],
      ...data.rows.map(r => [r.line, r.month || '', r.site, r.kind || '', Number.isNaN(r.qty) ? '' : num(r.qty, 2), r.unit || '', r.kind ? num(factors[r.kind], 2) : '', r.ok ? num(kg(r, factors), 2) : '', r.ok ? 'gerechnet' : 'nicht gerechnet', r.notes.join('; ')])];
    const url = URL.createObjectURL(new Blob(['\uFEFF' + out.map(row => row.map(cell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    h('a', { href: url, download: 'co2-rechnung.csv' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  $('print').onclick = () => window.print();
}
