// In [eckigen Klammern]: Stellen, aus denen die Zuordnung entsteht.
// prio: 1 Notfall, 2 dringend, 3 Datenschutz/unklar, 4 Routine. abs: stimmt die Absenderadresse mit der Mieterliste?
const M=[
{nr:"V-1041",s:"Herr Brandt",u:"07:12",prio:4,betreff:"Nebenkosten, Nachzahlung",tag:["Abrechnung","blue"],abs:1,
 text:"Hallo, warum muss ich laut [Abrechnung 2025] so viel nachzahlen? Ich möchte die [Belege sehen]. Brandt, [Ahornstraße 11, Wohnung 3]",
 f:[["Anliegen","Belegeinsicht zur Abrechnung 2025"],["Objekt","Ahornstraße 11"],["Einheit","WE 03"],["Mieter","Herr Brandt"]],
 quelle:"Mieterliste WE 03, Abrechnung 2025 WE 03",
 datei:["Abrechnung_2025_WE03.pdf","Betriebskostenabrechnung 2025\nAhornstraße 11, WE 03\nVorauszahlungen    1.560,00 €\nKosten             1.938,40 €\nNachzahlung          378,40 €"],
 antwort:"Guten Tag Herr Brandt,\n\nIhre Nachzahlung von 378,40 € entsteht, weil die Kosten von 1.938,40 € höher waren als Ihre Vorauszahlungen von 1.560,00 €. Die Belege zur Abrechnung 2025 können Sie bei uns einsehen. Schlagen Sie uns gern zwei Termine vor. Ihre Abrechnung hängt noch einmal an.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:"Belege Ahornstraße 11 für 2025 bereitlegen"},
{nr:"V-1042",s:"Frau Yilmaz",u:"07:40",prio:1,betreff:"Heizung komplett kalt",tag:["Notfall","red"],abs:1,
 text:"Guten Morgen, seit gestern Abend ist [die Heizung komplett kalt], auch kein warmes Wasser. [Lindenweg 4, 2. OG links]. Wir haben ein [Baby] zu Hause.",
 f:[["Anliegen","Heizung und Warmwasser aus, Baby im Haushalt"],["Objekt","Lindenweg 4"],["Einheit","WE 05, 2. OG links"],["Mieterin","Frau Yilmaz"],["Zuständig","Heizungsfirma Kranz, Wartungsvertrag"]],
 quelle:"Mieterliste WE 05, Wartungsvertrag Heizung Lindenweg 4",
 antwort:"Guten Tag Frau Yilmaz,\n\nwir haben den Ausfall aufgenommen und geben ihn an die Heizungsfirma Kranz. Sie meldet sich bei Ihnen wegen der Uhrzeit.\n\nMit Baby in der Wohnung: Wird es zu kalt, rufen Sie uns bitte sofort an.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:"Heizungsfirma Kranz: Lindenweg 4, WE 05, 2. OG links. Keine Heizung, kein Warmwasser, Baby im Haushalt. Heute.",knopf:"Auftrag an Kranz senden",erst:"Erst den Auftrag an Kranz senden."},
{nr:"V-1043",s:"Frau Kaya",u:"08:05",prio:4,betreff:"Bestätigung fürs Amt",tag:["Dokument","blue"],abs:1,
 text:"Liebes Team, ich brauche für die Ummeldung eine [Wohnungsgeberbestätigung]. Eingezogen bin ich am [1. Dezember], [Lindenweg 4, EG rechts]. Danke!",
 f:[["Anliegen","Wohnungsgeberbestätigung"],["Objekt","Lindenweg 4"],["Einheit","WE 02, EG rechts"],["Mieterin","Frau Kaya"],["Einzug","01.12., stimmt mit Mietvertrag überein"]],
 quelle:"Mieterliste WE 02, Mietvertrag WE 02",
 datei:["Wohnungsgeberbestaetigung_WE02.pdf","Wohnungsgeberbestätigung (§ 19 BMG)\nWohnung: Lindenweg 4, EG rechts, 12345 Berlin\nEinzug: 01.12.2026\nMeldepflichtig: Elif Kaya\nWohnungsgeber: Muster Grundbesitz GbR, Eigentümer\nUnterschrift: fehlt noch"],
 antwort:"Guten Tag Frau Kaya,\n\nim Anhang finden Sie Ihre Wohnungsgeberbestätigung zum Einzug am 1. Dezember.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:"Bestätigung ansehen und unterschreiben",knopf:"Unterschrift eingefügt",erst:"Die Unterschrift fehlt noch."},
{nr:"V-1044",s:"Herr Sommer",u:"08:31",prio:2,betreff:"Fleck an der Decke",tag:["Dringend","red"],abs:1,
 text:"Im Bad ist seit heute ein [nasser Fleck an der Decke], er wird größer. [Ahornstraße 11, 1. OG], Sommer.",
 f:[["Anliegen","Wasserschaden, wird größer"],["Objekt","Ahornstraße 11"],["Einheit","WE 02, 1. OG"],["Darüber","WE 04"],["Zuständig","Sanitär Möller"]],
 quelle:"Mieterliste WE 02, Lage der Wohnung darüber (WE 04), Handwerkerliste",
 antwort:"Guten Tag Herr Sommer,\n\ndanke für die schnelle Meldung. Wir geben den Schaden an Sanitär Möller und informieren die Wohnung über Ihnen.\n\nTropft es schon, stellen Sie bitte den Strom im Bad ab und rufen Sie uns sofort an. Ein Foto vom Fleck hilft.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:"Sanitär Möller: Leck Ahornstraße 11, WE 02 und WE 04. WE 04 anrufen.",knopf:"Auftrag an Möller senden",erst:"Erst den Auftrag an Möller senden."},
{nr:"V-1045",s:"Herr Lange",u:"09:02",prio:3,betreff:"Nummer vom Nachbarn",tag:["Datenschutz","amber"],abs:1,stop:"Fremde Daten angefragt: Die Telefonnummer wird nicht eingefügt.",
 text:"Der Mieter über mir ist ständig laut. Geben Sie mir bitte [seine Handynummer]. Lange, [Birkenweg 7, 1. OG links]",
 f:[["Anliegen","Lärmbeschwerde"],["Objekt","Birkenweg 7"],["Einheit","WE 03, 1. OG links"],["Mieter","Herr Lange"]],
 quelle:"Mieterliste WE 03. Daten anderer Mieter nicht gelesen",
 antwort:"Guten Tag Herr Lange,\n\ndie Telefonnummer Ihres Nachbarn dürfen wir nicht weitergeben. Notieren Sie bitte, wann es laut war, und schicken Sie uns die Liste. Dann sprechen wir ihn an.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:"Auf das Lärmprotokoll warten, dann Nachbarn ansprechen"},
{nr:"V-1046",s:"unbekannt",u:"09:17",prio:3,betreff:"Licht geht nicht",tag:["Unklar","amber"],abs:0,stop:"Nicht zugeordnet: keine Adresse, Absender unbekannt. Es wird nichts geraten.",
 text:"hallo das [licht im treppenhaus] geht nicht. lg",
 f:[["Anliegen","Beleuchtung Treppenhaus"],["Objekt","offen"],["Einheit","offen"]],
 quelle:"Mieterliste nach Absenderadresse, kein Treffer",
 antwort:"Guten Tag,\n\ndanke für den Hinweis. In welchem Haus ist das Licht ausgefallen? Schreiben Sie uns bitte Straße und Hausnummer.\n\nFreundliche Grüße\nIhre Hausverwaltung",
 auftrag:""}];

const $=s=>document.getElementById(s);
const el=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e};
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
let run=0,cur=0,done,sent,text,log,order,job;

const now=()=>new Date().toLocaleString("de-DE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});
const note=(i,was,wer="System")=>log[i].push([now(),`${wer}: ${was}`]);

function list(){
  $("list").replaceChildren(...order.map(i=>{
    const m=M[i],li=el("li"),b=el("button"),head=el("b");
    const [t,c]=sent[i]?["gesendet","green"]:done[i]?m.tag:["neu",""];
    head.append(el("span",m.s),el("span",t,"tag "+c));
    b.append(head,el("small",`${m.u}  ${m.betreff}`));
    b.setAttribute("aria-current",i===cur);
    b.onclick=()=>{cur=i;render(true);if(innerWidth<900)$("detail").scrollIntoView({behavior:calm?"auto":"smooth"})};
    li.append(b);return li;
  }));
  const n=done.filter(Boolean).length,s=sent.filter(Boolean).length;
  $("state").textContent=s?`${s} von ${M.length} gesendet`:n===M.length?"Alle vorbereitet und nach Dringlichkeit sortiert.":n?`${n} von ${M.length}`:`${M.length} neue Anfragen`;
}

function card(title,cls){const s=el("section",undefined,"box "+(cls||""));s.append(el("h2",title));return s}

function showLog(i){const ol=$("log");if(ol&&i===cur)ol.replaceChildren(...log[i].map(([t,w])=>{const li=el("li");li.append(el("time",t),el("span",w));return li}))}

function render(anim){
  const m=M[cur],d=$("detail");d.replaceChildren();d.className="detail"+(anim?" rise":"");
  list();
  const mail=card(`Mail: ${m.s}, ${m.u}`,"wide mail"+(done[cur]?" done":""));
  const p=el("p");m.text.split(/\[([^\]]*)\]/).forEach((t,i)=>p.append(i%2?el("mark",t):t));mail.append(p);d.append(mail);
  if(!done[cur])return;
  const who=card(`${m.abs?"Zugeordnet":"Offen"}, Vorgang ${m.nr}`,m.stop?"warn":""),dl=el("dl");
  m.f.forEach(([k,v])=>dl.append(el("dt",k),el("dd",v)));who.append(dl);
  const ab=el("p",m.abs?"✓ Absenderadresse steht in der Mieterliste":"Absenderadresse nicht in der Mieterliste","note "+(m.abs?"ok":"bad"));ab.style.marginTop="10px";who.append(ab);
  if(m.stop){const w=el("p",m.stop,"note");w.style.marginTop="10px";who.append(w)}
  const todo=card("Aufgabe fürs Team");todo.append(el("p",m.auftrag||"Noch keine. Erst die Adresse erfragen."));
  if(m.knopf){const k=cur,x=el("button",job[k]?"✓ erledigt":m.knopf,"btn ghost");x.style.marginTop="12px";x.disabled=!!job[k];x.onclick=()=>{job[k]=true;note(k,m.datei?"Unterschrift in "+m.datei[0]+" eingefügt":"Auftrag gesendet. "+m.auftrag,"Team");render(false)};todo.append(x)}
  const ans=card("Antwort","wide"),ta=el("textarea");ta.value=text[cur];ta.setAttribute("aria-label","Antworttext");
  ta.readOnly=!!sent[cur];ta.oninput=()=>{text[cur]=ta.value;const x=d.querySelector(".actions .btn");x.disabled=!!sent[cur]||(!!m.knopf&&!job[cur])||!ta.value.trim()};
  const act=el("div",undefined,"actions"),b=el("button",sent[cur]?"Gesendet":"Senden","btn");const wartet=!!m.knopf&&!job[cur];b.disabled=!!sent[cur]||wartet||!text[cur].trim();
  const i=cur;b.onclick=()=>{sent[i]=true;note(i,(text[i]===m.antwort?"Antwort gesendet":"Antwort geändert und gesendet")+(m.datei?", mit "+m.datei[0]:""),"Team");render(false)};
  act.append(b,el("span",sent[cur]?"Im Protokoll vermerkt.":wartet?m.erst:m.prio<4?"Bitte vor dem Senden lesen.":"Text ist frei änderbar.","note"));
  ans.append(ta);
  if(m.datei){const f=el("details",undefined,"file");f.append(el("summary","📎 "+m.datei[0]),el("pre",job[cur]?m.datei[1].replace("Unterschrift: fehlt noch","Unterschrift: eingefügt"):m.datei[1]));const k=cur;f.ontoggle=()=>{if(f.open&&!f.dataset.seen){f.dataset.seen=1;note(k,"Anhang geöffnet: "+m.datei[0],"Team");showLog(k)}};ans.append(f)}
  ans.append(act);
  const pr=card("Protokoll","wide"),ol=el("ol");ol.id="log";pr.append(ol);
  d.append(who,todo,ans,pr);showLog(cur);
}

function reset(){
  run++;order=M.map((m,i)=>i);cur=0;done=[];sent=[];job=[];text=M.map(m=>m.antwort);log=M.map(()=>[]);
  $("go").hidden=false;$("back").hidden=true;render(false);
}
async function work(){
  const me=++run;$("go").hidden=true;$("back").hidden=false;
  for(let i=0;i<M.length;i++){
    const m=M[i];done[i]=true;cur=i;
    note(i,"Mail gelesen und eingeordnet");
    note(i,"Gelesen: "+m.quelle);
    note(i,"Antworttext erstellt, nicht gesendet");
    render(false);await wait(420);if(me!==run)return;
  }
  order.sort((x,y)=>M[x].prio-M[y].prio||x-y);cur=order[0];render(true);
}
$("go").onclick=work;
$("back").onclick=reset;
reset();
