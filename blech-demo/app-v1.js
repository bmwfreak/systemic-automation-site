import * as THREE from './lib/three.module.min.js';
import {OrbitControls} from './lib/OrbitControls.js';
const $ = id => document.getElementById(id), MASSE = ['laenge','breite','hoehe'], FELDER = [...MASSE,'blech','bohrung','radius','k','bohr_x','bohr_rand','matrize','kastentiefe'];
const num = v => { v = String(v).trim().replace(/\s/g,''); if (v === '') return ''; if (/^\d{1,3}(\.\d{3})+$/.test(v)) v = v.replaceAll('.',''); return Number(v.replace(',','.')); };
const de = (v, n = 2) => v.toLocaleString('de-DE', {minimumFractionDigits:n, maximumFractionDigits:n}), kurz = v => v.toLocaleString('de-DE', {maximumFractionDigits:2, useGrouping:false});
const status = (t, art = '') => { $('status').textContent = t; $('status').className = art; };
async function ruf(pfad, body, signal) {
  const f = await rechner, d = JSON.parse(f(pfad, body ? JSON.stringify(body) : '')); if (d.fehler) throw Error(d.fehler); return d;
}
const hol = async p => { const r = await fetch(p); if (!r.ok) throw Error('Die Seite konnte nicht vollständig laden. Bitte neu laden.'); return r; };
const [CAD, rechner] = [hol('./cad/liste-v1.json').then(r => r.json()), (async () => {
  const [{loadPyodide}, kern] = await Promise.all([import('./lib/pyodide/pyodide.mjs'), hol('./kern-v1.py').then(r => r.text())]);
  const py = await loadPyodide({indexURL: new URL('./lib/pyodide/', location.href).href}); py.runPython(kern); return py.globals.get('ruf'); })()];
// 3D
const szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(32, 1, 1, 60000), rend = new THREE.WebGLRenderer({canvas:$('modell'), antialias:true, alpha:true});
rend.setPixelRatio(Math.min(devicePixelRatio, 2)); szene.add(new THREE.HemisphereLight(0xffffff, 0x8a97a6, 2.2));
const sonne = new THREE.DirectionalLight(0xffffff, 2.4); sonne.position.set(1, 2, 1.5); szene.add(sonne);
const orbit = new OrbitControls(kamera, $('modell')); orbit.enableZoom = false; orbit.enablePan = false;
const teil = new THREE.Group(); szene.add(teil); let groesse = 0;
const zeichne = () => rend.render(szene, kamera); orbit.addEventListener('change', zeichne);
function passe() { const b = $('buehne'); rend.setSize(b.clientWidth, b.clientHeight, false); kamera.aspect = b.clientWidth / Math.max(1, b.clientHeight); kamera.updateProjectionMatrix();
  if (groesse) { const r = kamera.position.lengthSq() > 1 ? kamera.position.clone().normalize() : new THREE.Vector3(.75, .5, 1).normalize(); kamera.position.copy(r.multiplyScalar(groesse / 2 / Math.sin(Math.PI * 16 / 180) / Math.min(1, kamera.aspect) * 1.05)); orbit.update(); const a = kamera.position.length(); kamera.near = a - groesse; kamera.far = a + groesse; kamera.near = Math.max(kamera.near, a / 50); kamera.updateProjectionMatrix(); } zeichne(); }
new ResizeObserver(passe).observe($('buehne'));
function zeige(h) {
  const L = h.laenge, B = h.breite, H = h.hoehe, t = h.blech, r = h.radius, ab = r + t, luft = t * (1 + Math.SQRT1_2), stuecke = [];
  const boden = new THREE.BoxGeometry(L - 2*ab, B - 2*ab, t); boden.translate(0, 0, t / 2); stuecke.push(boden);
  for (const [w, breit, tief] of [[0, L, B], [Math.PI / 2, B, L], [Math.PI, L, B], [-Math.PI / 2, B, L]]) {
    const b = new THREE.Shape(); b.absarc(0, 0, ab, -Math.PI / 2, 0, false); b.absarc(0, 0, r, 0, -Math.PI / 2, true); b.closePath();
    const bogen = new THREE.ExtrudeGeometry(b, {depth: breit - 2*ab, bevelEnabled: false, curveSegments: 10}); // Profil (y,z), gezogen entlang x
    bogen.applyMatrix4(new THREE.Matrix4().set(0,0,1,-(breit/2 - ab), 1,0,0,tief/2 - ab, 0,1,0,ab, 0,0,0,1)); bogen.rotateZ(w); stuecke.push(bogen);
    const x = breit / 2 - luft, p = new THREE.Shape(); p.moveTo(-x, ab); p.lineTo(x, ab); p.lineTo(x, H); p.lineTo(-x, H); p.closePath();
    if (h.bohrung && breit === L && Math.abs(Math.sin(w)) < .5) for (const s of [-1, 1]) { const c = new THREE.Path(); c.absarc(s * (L / 2 - h.bohr_x), H - h.bohr_rand, h.bohrung / 2, 0, Math.PI * 2, true); p.holes.push(c); }
    const wand = new THREE.ExtrudeGeometry(p, {depth: t, bevelEnabled: false, curveSegments: 20});
    wand.applyMatrix4(new THREE.Matrix4().set(1,0,0,0, 0,0,1,tief/2 - t, 0,1,0,0, 0,0,0,1)); wand.rotateZ(w); stuecke.push(wand); }
  const alle = stuecke.flatMap(s => { const n = s.index ? s.toNonIndexed() : s; return [n.getAttribute('position').array]; }), pos = new Float32Array(alle.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of alle) { pos.set(a, i); i += a.length; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.translate(0, 0, -H / 2); g.rotateX(Math.PI / 2); g.computeVertexNormals(); g.computeBoundingSphere();
  teil.children.forEach(c => { c.geometry.dispose(); c.material.dispose(); }); teil.clear();
  teil.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({color:0xb4bfcb, metalness:.35, roughness:.5, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1})), new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), new THREE.LineBasicMaterial({color:0x26323f})));
  groesse = g.boundingSphere.radius * 2; $('leer').hidden = true; passe();
}
// Bauen: nur die letzte Eingabe zaehlt
let stand = null, lauf = null, wecker, saetze = {};
const eingabe = () => ({...Object.fromEntries(FELDER.map(f => [f, num($(f).value)])), material:$('material').value, toleranz:$('toleranz').value});
async function bauen() {
  clearTimeout(wecker); lauf?.abort(); const ich = lauf = new AbortController(), e = eingabe();
  if (FELDER.some(f => Number.isNaN(e[f]))) return fehler(Error('Bitte nur Zahlen eintragen'));
  if (['laenge','breite','hoehe','blech'].some(f => e[f] === '')) return fehler(Error('Es fehlen noch Maße'));
  document.body.classList.add('veraltet'); status('Baut Modell, Zuschnitt und Zeichnung', 'arbeitet');
  try {
    const d = await ruf('/api/bauen', e, ich.signal); if (ich !== lauf) return; d.cad = (await CAD)[d.schluessel]; d.nummer = d.cad?.nummer; if (ich !== lauf) return; zeige(d.haube);
    stand = d; $('bohr_x').placeholder = kurz(d.haube.bohr_x); flach(d); punkte(); satzfelder(); await preis(); if (ich !== lauf) return;
    $('ergebnis').hidden = $('flach').hidden = false; document.body.classList.remove('veraltet'); status(offeneZahl() ? 'Fertig, es sind noch Punkte offen' : 'Fertig'); passe();
  } catch (x) { if (x.name !== 'AbortError' && ich === lauf) fehler(x); }
}
function fehler(x) { stand = null; $('ergebnis').hidden = $('flach').hidden = true; punkte(); status(x.message, 'fehler'); }
const spaeter = () => { clearTimeout(wecker); wecker = setTimeout(bauen, 450); };
function flach({linien, kreise, werte:w}) {
  const xs = linien.flatMap(l => [l[1], l[3]]), ys = linien.flatMap(l => [-l[2], -l[4]]), x = Math.min(...xs), y = Math.min(...ys), r = Math.max(w.zuschnitt_x, w.zuschnitt_y) * .02;
  $('zuschnitt').setAttribute('viewBox', [x - r, y - r, w.zuschnitt_x + 2*r, w.zuschnitt_y + 2*r].join(' '));
  $('zuschnitt').innerHTML = linien.map(l => `<line class="${l[0] === 'OUTLINE' ? 'OUTLINE' : 'BEND'}" x1="${l[1]}" y1="${-l[2]}" x2="${l[3]}" y2="${-l[4]}"/>`).join('') + kreise.map(k => `<circle cx="${k[0]}" cy="${-k[1]}" r="${k[2]}"/>`).join('');
  $('zmass').textContent = `${de(w.zuschnitt_x)} × ${de(w.zuschnitt_y)} mm`;
  $('kontrolle').innerHTML = `<summary>Laserdatei nachgerechnet, stimmt</summary><table>${['Zuschnitt','Fläche','Biegelinien','Bohrungen'].filter(t => t !== 'Bohrungen' || kreise.length).map(t => `<tr><td>${t}</td><td>geprüft</td></tr>`).join('')}<tr><td>Kollision an der Presse</td><td>nicht geprüft</td></tr><tr><td>Gewicht</td><td>${de(w.gewicht_kg)} kg</td></tr></table>`;
}
// Offene Punkte: erst wenn alle abgehakt sind, gibt es Fertigungsdateien
const FRAGE = {'Stückzahl':'stueck', 'Blechstärke':'blech', 'Durchmesser, Anzahl und Lage der Bohrungen':'bohrung', 'Länge':'laenge', 'Breite':'breite', 'Höhe':'hoehe'};
let mail = {offen:[], annahmen:[], sperren:[]}, erledigt = new Set();
const lochbild = h => h.bohrung ? `Je 2 Bohrungen Ø ${kurz(h.bohrung)} mm auf beiden Längsseiten, ${kurz(h.bohr_x)} mm von der Stirnseite, ${kurz(h.bohr_rand)} mm von der offenen Kante` : '';
const kunde = () => [...mail.offen.map(t => ['frage', t]), ...mail.annahmen.map(t => ['annahme', t]), ...(stand && lochbild(stand.haube) ? [['annahme', lochbild(stand.haube)]] : [])];
// Mailwerte gegen Modellwerte: jede Aenderung am Modell oeffnet den Vergleich wieder
const WERTE = [['laenge','Länge'], ['breite','Breite'], ['hoehe','Höhe'], ['blech','Blech'], ['radius','Radius'], ['bohrung','Bohrung Ø']];
function gelesen() { const w = mail.werte; if (!w || !stand) return ''; const h = stand.haube, teile = [], anders = [];
  for (const [f, t] of WERTE) { if (!w[f] && !(f in w && h[f])) { if (f !== 'bohrung' || h[f]) teile.push(`${t} ${kurz(h[f])} (nicht in der Mail)`); continue; } teile.push(`${t} ${kurz(h[f])}`); if (Math.abs(w[f] - h[f]) > 1e-6) anders.push(`${t} ${kurz(w[f])}`); }
  teile.push(h.material); if (w.material && w.material !== h.material) anders.push(w.material); const n = num($('stueck').value); teile.push(`${n} Stück`); if (w.stueck && w.stueck !== n) anders.push(`${w.stueck} Stück`);
  return teile.join(', ') + (anders.length ? `. In der Mail steht: ${anders.join(', ')}` : ''); }
const allePunkte = () => [...(gelesen() ? [['vergleich', gelesen()]] : []), ...(mail.lesen || []).map(t => ['lesen', t]), ...kunde(), ...(stand?.hinweise || []).map(t => ['presse', t])], offeneZahl = () => allePunkte().filter(p => !erledigt.has(p[1])).length + mail.sperren.length;
function punkte() { const alle = allePunkte(), n = offeneZahl(), box = $('punkte'); box.replaceChildren(); box.className = n ? '' : 'klar'; if (!stand && !n) return;
  const b = document.createElement('b'); b.textContent = n ? `${n} ${n === 1 ? 'Punkt' : 'Punkte'} klären` : 'Alles geklärt'; box.append(b);
  for (const [, t] of mail.sperren) { const p = document.createElement('p'); p.className = 'sperre'; p.textContent = t; box.append(p); }
  for (const [art, t] of alle) { const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'); i.type = 'checkbox'; i.checked = erledigt.has(t);
    const feld = art === 'frage' && FRAGE[t], leer = feld && num($(feld).value) === ''; i.disabled = leer; // ohne Wert laesst sich nichts abhaken
    s.textContent = {frage:'Fehlt in der Anfrage: ', annahme:'Angenommen: ', presse:'Presse: ', vergleich:'Mit der Mail vergleichen: ', lesen:'Bitte in der Mail nachlesen. '}[art] + t + (feld ? leer ? ', bitte links eintragen' : `, gerechnet mit ${$(feld).value}${feld === 'stueck' ? '' : ' mm'}` : '');
    i.onchange = () => { i.checked ? erledigt.add(t) : erledigt.delete(t); const k = alle.findIndex(p => p[1] === t); punkte(); $('punkte').querySelectorAll('input')[k]?.focus(); }; l.append(i, s); box.append(l); }
  if (kunde().some(p => !erledigt.has(p[1]))) { const k = document.createElement('button'); k.className = 'leise'; k.type = 'button'; k.textContent = 'Rückfrage an den Kunden kopieren'; k.onclick = rueckfrage; box.append(k); }
  if (!stand) return; $('preisart').textContent = n ? 'Vorläufig je Stück' : 'Je Stück'; $('antwort').hidden = n > 0; $('kontrolle').hidden = $('preisblock').hidden = mail.sperren.length > 0; n ? $('dateien').innerHTML = mail.sperren.length ? '<p>Für diese Anfrage gibt es keine Fertigungsdateien.</p>' : '<p>Gibt es, sobald alle Punkte geklärt sind.</p>' : dateien(stand); }
const kopiere = async (t, was) => { try { await navigator.clipboard.writeText(t); status(was + ' kopiert'); } catch { status('Kopieren hat der Browser nicht erlaubt', 'fehler'); } };
function rueckfrage() { const o = kunde().filter(p => !erledigt.has(p[1])), f = o.filter(p => p[0] === 'frage'), a = o.filter(p => p[0] === 'annahme');
  kopiere(`Guten Tag,\n\nvielen Dank für Ihre Anfrage. Für das Angebot brauche ich noch eine kurze Antwort von Ihnen.\n${f.length ? '\nEs fehlt noch:\n' + f.map(p => '- ' + p[1]).join('\n') + '\n' : ''}${a.length ? '\nPasst das so?\n' + a.map(p => '- ' + p[1]).join('\n') + '\n' : ''}\nViele Grüße`, 'Rückfrage'); }
let dxfUrl = '';
async function dateien({cad, dxf}) { if (dxfUrl) URL.revokeObjectURL(dxfUrl); dxfUrl = URL.createObjectURL(new Blob([dxf], {type:'application/dxf'}));
  $('dateien').innerHTML = `<a href="${dxfUrl}" download="Abdeckhaube_Zuschnitt.dxf">DXF für den Laser</a>` + (cad ? `<a href="./cad/${cad.ordner}/haube.step" download="Abdeckhaube.step">STEP für das CAD</a><a href="./cad/${cad.ordner}/zeichnung.pdf" target="_blank" rel="noopener">Zeichnung als PDF</a>` : '<details><summary>STEP und Zeichnung</summary><p>Online liegen sie für diese Größen bereit, in Edelstahl mit vier Bohrungen 6,6 mm:</p><p>' + Object.values(await CAD).map(c => c.text).join('<br>') + '</p></details>'); }
// Preis: aendert nichts am Modell
const SATZ = {eur_kg:['Material','€/kg'], laser_eur_h:['Laser','€/h'], laser_m_min:['Schnitt','m/min'], kanten_eur_h:['Kanten','€/h'], biegung_s:['Je Biegung','s'], nacharbeit_min:['Entgraten','min'], ruesten_eur:['Rüsten','€'], aufschlag:['Aufschlag','%']};
let satzMaterial = '';
function satzfelder() { const m = $('material').value; if (satzMaterial === m) return;
  if (!satzMaterial) $('saetze').innerHTML = Object.entries(SATZ).map(([k, [t, e]]) => `<label>${t}<span><input id="s-${k}" inputmode="decimal" value="${k === 'eur_kg' ? '' : kurz(k === 'aufschlag' ? saetze[k] * 100 : saetze[k])}"> ${e}</span></label>`).join('');
  satzMaterial = m; $('s-eur_kg').value = kurz(saetze.eur_kg[m]); }
let preislauf = 0;
async function preis() { if (!stand) return; const ich = ++preislauf, s = Object.fromEntries(Object.keys(SATZ).map(k => [k, num($('s-' + k).value)]));
  if (Object.values(s).some(v => v === '' || Number.isNaN(v))) throw Error('Bitte alle Sätze als Zahl eintragen'); s.aufschlag /= 100;
  const n = num($('stueck').value); if (!Number.isInteger(n)) throw Error('Bitte die Stückzahl als ganze Zahl eintragen');
  const p = await ruf('/api/preis', {haube:stand.haube, werte:stand.werte, stueck:n, saetze:s}); if (ich !== preislauf || !stand) return;
  stand.preis = p; stand.n = n; $('stueckpreis').textContent = de(p.stueckpreis) + ' €'; $('gesamt').textContent = `${n} Stück zusammen ${de(p.gesamt)} €, netto`;
  $('posten').innerHTML = [[`Material, ${de(stand.werte.tafel_kg)} kg Tafel`,p.material],['Laser',p.laser],['Kanten',p.kanten],['Entgraten',p.nacharbeit],['Rüsten, anteilig',p.ruesten],['Aufschlag',p.aufschlag]].map(([t, v]) => `<tr><td>${t}</td><td>${de(v)} €</td></tr>`).join(''); vergleich(); }
function vergleich() { const e = num($('eigen').value), p = stand?.preis?.stueckpreis; $('unterschied').textContent = e > 0 && p ? `Gerechnet sind ${de(Math.abs(p - e))} € ${p < e ? 'weniger' : 'mehr'} (${de(Math.abs(p - e) / e * 100, 1)} %)` : ''; }
$('eigen').oninput = vergleich;
const nurPreis = () => { document.body.classList.add('veraltet'); preis().then(() => { if (stand) { document.body.classList.remove('veraltet'); status('Preis neu gerechnet'); } }).catch(x => status(x.message, 'fehler')); };
// Anfrage
$('lesen').onclick = async () => { $('lesen').disabled = true;
  try { const text = $('mail').value, d = await ruf('/api/lesen', {text}), w = d.werte;
    $('radius').value = ''; for (const f of [...FELDER.slice(0, 5), 'stueck']) $(f).value = w[f] === undefined ? '' : kurz(w[f]); if (w.radius) $('radius').value = kurz(w.radius); $('k').value = $('bohr_x').value = $('eigen').value = ''; $('bohr_rand').value = 15; mail = d; mail.gelesen = d.annahmen; erledigt = new Set();
    if (w.material) $('material').value = w.material;
    const st = Object.values(d.stellen).sort((a, b) => a[0] - b[0]), g = $('gelesen'); g.replaceChildren(); let i = 0;
    // Python zaehlt Zeichen, JavaScript UTF-16-Einheiten: ueber Array.from schneiden
    const z = Array.from(text); for (const [a, b] of st) { if (a < i) continue; g.append(z.slice(i, a).join('')); const m = document.createElement('mark'); m.textContent = z.slice(a, b).join(''); g.append(m); i = b; } g.append(z.slice(i).join(''));
    g.hidden = $('zurueck').hidden = false; $('mail').hidden = $('lesen').hidden = $('luecke').hidden = true;
    stand = null; if (w.stueck === undefined) $('stueck').value = 1; if (w.blech === undefined) $('blech').value = '1,5'; await bauen();
  } catch (x) { fehler(x); } finally { $('lesen').disabled = false; } };
$('zurueck').onclick = () => { $('gelesen').hidden = $('zurueck').hidden = true; $('mail').hidden = $('lesen').hidden = $('luecke').hidden = false; $('mail').focus(); };
$('luecke').onclick = () => { $('mail').value = 'Hallo,\n\nwas kostet eine Haube 80 x 50 x 30 cm aus Edelstahl? Mit Löchern zum Anschrauben.\n\nGruß\nInstandhaltung'; $('lesen').focus(); };
// Pfeiltasten aendern Masse in 10er-Schritten
MASSE.forEach(f => $(f).onkeydown = e => { const r = {ArrowUp:10, ArrowDown:-10}[e.key], v = num($(f).value); if (r && v > 10) { e.preventDefault(); $(f).value = kurz(v + r); spaeter(); } });
$('form').addEventListener('submit', e => e.preventDefault());
$('form').addEventListener('input', e => { if (e.target.id === 'material' && mail.werte) { const m = $('material').value, w = mail.werte.material; mail.annahmen = m === w || !w ? mail.gelesen : [`${m} statt ${w}`]; } for (const [t, f] of Object.entries(FRAGE)) if (f === e.target.id) erledigt.delete(t); if (e.target.id === 'stueck') { if (stand) { punkte(); nurPreis(); } return; } spaeter(); });
$('saetze').addEventListener('input', () => stand && nurPreis());
$('antwort').onclick = async () => { if (!stand?.preis || offeneZahl()) return; const h = stand.haube, p = stand.preis;
  const t = `Guten Tag,\n\nvielen Dank für Ihre Anfrage. Wir bieten Ihnen an:\n\n${stand.n} Stück Abdeckhaube ${kurz(h.laenge)} x ${kurz(h.breite)} x ${kurz(h.hoehe)} mm\n${h.material}, ${kurz(h.blech)} mm${h.bohrung ? `, 4 Bohrungen Ø ${kurz(h.bohrung)} mm` : ''}${stand.nummer ? '\nZeichnung ' + stand.nummer : ''}\n\nStückpreis: ${de(p.stueckpreis)} € netto\nGesamt: ${de(p.gesamt)} € netto${stand.nummer ? '\n\nDie Zeichnung liegt bei.' : ''}\n\nViele Grüße`;
  kopiere(t, 'Antwort'); };
$('lesen').disabled = true; status('Rechner lädt', 'arbeitet');
ruf('/api/saetze').then(s => { saetze = s; $('lesen').disabled = false; status('Anfrage einfügen und Maße lesen'); }).catch(() => status('Die Seite konnte nicht laden. Bitte neu laden.', 'fehler'));
