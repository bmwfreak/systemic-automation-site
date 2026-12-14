const TYPES = ['Alle', 'Rezept', 'Befund & Bescheinigung', 'Sprechstunde', 'Frage'];
const NEXT = {Offen: 'In Arbeit', 'In Arbeit': 'Fertig', Fertig: 'Offen'};
const requests = [
  {type: 'Rezept', who: 'Erika Muster, 14.03.1991', what: 'Pille, gleiche wie bisher', card: true, status: 'Offen'},
  {type: 'Befund & Bescheinigung', who: 'Jana Test, 02.11.1987', what: 'Bescheinigung für den Arbeitgeber', card: true, status: 'In Arbeit'},
  {type: 'Frage', who: 'Lena Probe, 21.07.1975', what: 'Frage zur Sprechstunde Wechseljahre', card: false, status: 'Offen'}
];
let filter = 'Alle';
let mine = null;

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const back = '<button class="back" data-go="home">Zurück</button>';
const person = `
  <label>Name<input name="name" value="Erika Muster" required></label>
  <label>Geburtsdatum<input name="born" value="14.03.1991" required></label>
  <label>Telefonnummer für Rückfragen<input name="phone" type="tel" value="0000 000000" required></label>`;

const DONE = {
  Rezept: 'Dein Rezept ist ausgestellt. Du kannst es mit deiner Karte in der Apotheke einlösen.',
  'Befund & Bescheinigung': 'Dein Dokument liegt für dich in der Praxis bereit.',
  Sprechstunde: 'Wir haben uns bei dir gemeldet.',
  Frage: 'Deine Frage wurde beantwortet.'
};

const VIEWS = {
  home: () => `
    <h1>Womit können wir helfen?</h1>
    <p>Schreib uns dein Anliegen, wir bearbeiten es während der Praxiszeiten.</p>
    <div class="tiles">
      <button data-go="rezept">Rezept anfragen</button>
      <button data-go="termin">Termin buchen</button>
      <button data-go="befund">Befund oder Bescheinigung</button>
      <button data-go="kosten">Was kostet das?</button>
      <button data-go="privat">Privat- oder Selbstzahlersprechstunde</button>
      <button data-go="konflikt">Schwangerschaftskonflikt</button>
      <button data-go="frage">Eine Frage stellen</button>
      <button data-go="status">Ist meine Anfrage fertig?</button>
      <button class="wide" data-go="akut">Ich habe akute Beschwerden</button>
    </div>`,
  rezept: () => `${back}
    <h1>Rezept anfragen</h1>
    <form data-type="Rezept">
      <label>Was brauchst du?
        <select name="what"><option>Pille, gleiche wie bisher</option><option>Hormone für die Wechseljahre</option><option>Anderes Medikament</option></select></label>
      <label>Name des Medikaments, falls bekannt<input name="detail"></label>
      ${person}
      <label>Karte in diesem Quartal schon eingelesen?
        <select name="card" required><option value="">Bitte wählen</option><option value="ja">Ja</option><option value="nein">Nein oder weiß nicht</option></select></label>
      <button class="primary">Anfrage senden</button>
    </form>`,
  befund: () => `${back}
    <h1>Befund oder Bescheinigung</h1>
    <form data-type="Befund & Bescheinigung">
      <label>Was brauchst du?
        <select name="what"><option>Befund</option><option>Bescheinigung für den Arbeitgeber</option><option>Überweisung</option></select></label>
      ${person}
      <button class="primary">Anfrage senden</button>
    </form>`,
  privat: () => `${back}
    <h1>Sprechstunde anfragen</h1>
    <form data-type="Sprechstunde">
      <label>Welche Sprechstunde?
        <select name="what"><option>Privatsprechstunde</option><option>Selbstzahlersprechstunde</option></select></label>
      <label>Worum geht es? (freiwillig)<input name="detail"></label>
      ${person}
      <button class="primary">Anfrage senden</button>
    </form>`,
  konflikt: () => `${back}
    <h1>Schwangerschaftskonflikt</h1>
    <p>Du musst hier nichts erklären. Wir rufen dich vertraulich zurück.</p>
    <form data-type="Sprechstunde" data-private>
      <input type="hidden" name="what" value="Vertraulicher Rückruf">
      ${person}
      <label>Wann können wir dich erreichen?
        <select name="detail"><option>Vormittags</option><option>Nachmittags</option></select></label>
      <button class="primary">Rückruf anfragen</button>
    </form>`,
  frage: () => `${back}
    <h1>Eine Frage stellen</h1>
    <form data-type="Frage">
      <label>Deine Frage<textarea name="what" rows="3" required></textarea></label>
      ${person}
      <button class="primary">Frage senden</button>
    </form>`,
  termin: () => `${back}
    <h1>Termin buchen</h1>
    <p>Termine laufen weiter über euer Doctolib. Dieser Knopf führt später direkt dorthin, ohne zweiten Kalender.</p>
    <button class="primary" type="button" disabled>Weiter zu Doctolib</button>`,
  kosten: () => `${back}
    <h1>Was kostet das?</h1>
    <p>Leistungen, die du selbst bezahlst.</p>
    <table>
      <tr><td>Spirale einsetzen</td><td>Preis folgt</td></tr>
      <tr><td>Zusätzlicher Ultraschall</td><td>Preis folgt</td></tr>
      <tr><td>Beratung Wechseljahre</td><td>Preis folgt</td></tr>
      <tr><td>Bescheinigung</td><td>Preis folgt</td></tr>
    </table>`,
  akut: () => `${back}
    <h1>Akute Beschwerden</h1>
    <p><strong>Bitte nicht über dieses Formular.</strong></p>
    <p>Im Notfall: <strong>112</strong><br>Ärztlicher Bereitschaftsdienst: <strong>116 117</strong><br>Während der Sprechzeiten: ruf in der Praxis an.</p>`,
  status: () => `${back}
    <h1>Ist meine Anfrage fertig?</h1>
    ${mine ? `<p>${esc(mine.type)}: ${esc(mine.what)}</p><p><strong>Stand: ${esc(mine.status)}</strong></p>
      ${mine.ask ? `<p><span class="flag">Rückfrage der Praxis</span><br>${esc(mine.ask)}</p>` : ''}
      ${mine.status === 'Fertig' ? `<p>${DONE[mine.type]}</p>` : ''}`
           : '<p>Du hast hier noch nichts angefragt.</p>'}`,
  sent: () => `${back}
    <h1>Ist angekommen</h1>
    <p>Du musst nicht anrufen. Den Stand siehst du unter "Ist meine Anfrage fertig?".</p>`
};

let view = 'home';
function show(name) { view = name; $('patient').innerHTML = VIEWS[name](); }

function team() {
  const open = requests.filter(r => r.status !== 'Fertig').length;
  $('count').textContent = `${open} noch nicht erledigt`;
  $('tabs').innerHTML = TYPES.map(t =>
    `<button data-filter="${esc(t)}" aria-pressed="${t === filter}">${esc(t)} (${requests.filter(r => t === 'Alle' || r.type === t).length})</button>`).join('');
  $('list').innerHTML = requests.map((r, i) => filter !== 'Alle' && r.type !== filter ? '' : `
    <div class="item ${r.status === 'Fertig' ? 'done' : ''}">
      <div><strong>${esc(r.type)}: ${esc(r.what)}</strong><small>${esc(r.who)}${r.phone ? `, Tel. ${esc(r.phone)}` : ''}</small>
      ${r.private ? '<span class="flag">Vertraulich</span>' : ''}
      ${r.card ? '' : '<span class="flag">Karte noch einlesen</span>'}</div>
      <button data-status="${i}" title="Stand ändern">${esc(r.status)}</button>
      <form class="ask" data-ask="${i}">
        <input name="ask" aria-label="Rückfrage an die Patientin" placeholder="Rückfrage an die Patientin" value="${esc(r.ask || '')}" required>
        <button>Senden</button>
      </form>
    </div>`).join('');
}

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.go) show(b.dataset.go);
  if (b.dataset.filter) { filter = b.dataset.filter; team(); }
  if (b.dataset.status) {
    const r = requests[b.dataset.status];
    r.status = NEXT[r.status];
    team();
    if (view === 'status') show('status');
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  if ('ask' in e.target.dataset) {
    const r = requests[e.target.dataset.ask];
    r.ask = new FormData(e.target).get('ask');
    r.status = 'In Arbeit';
    team();
    if (view === 'status') show('status');
    return;
  }
  const f = new FormData(e.target);
  const what = [f.get('what'), f.get('detail')].filter(Boolean).join(', ');
  mine = {type: e.target.dataset.type, what, who: `${f.get('name')}, ${f.get('born')}`, card: f.get('card') !== 'nein', phone: f.get('phone'), private: 'private' in e.target.dataset, status: 'Offen'};
  requests.unshift(mine);
  filter = 'Alle';
  team();
  show('sent');
});

show('home');
team();
