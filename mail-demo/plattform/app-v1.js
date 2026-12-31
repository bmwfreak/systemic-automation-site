// Baut auf ../hausverwaltung/app-v1.js auf: M, order, done, sent, job, text, log, cur, work, reset, render, list, card, el, $ kommen von dort.
// Die gemeinsame Datei bleibt unveraendert, Abweichungen stehen hier.
Object.assign(M[1],{auftrag:"Heizungsfirma Kranz: Lindenweg 4, 2. OG links, Frau Yilmaz, Telefon 030 0000 518. Keine Heizung, kein Warmwasser, Baby im Haushalt. Heute."});
Object.assign(M[3],{auftrag:"Sanitär Möller: Ahornstraße 11, 1. OG, Herr Sommer, Telefon 030 0000 522. Nasser Fleck an der Badezimmerdecke, wird größer. Heute."});
M[2].datei[1]=M[2].datei[1].replace("Muster Grundbesitz GbR, Eigentümer","Muster Grundbesitz GbR, Hauptstraße 1, 12345 Berlin, Eigentümer");
M[2].antwort=M[2].antwort.replace("zum Einzug am 1. Dezember.","zum Einzug am 1. Dezember. Für die Ummeldung gilt eine Frist von zwei Wochen, bitte holen Sie sie gleich nach.");
M.push({firma:"Beratung",nr:"B-201",s:"Herr Adler",u:"08:20",prio:4,betreff:"Gespräch verschieben",tag:["Termin","blue"],abs:1,
 text:"Guten Tag, können wir unser Gespräch auf [Mitte Januar] verschieben? Die [Auswertung für November] schicke ich Ihnen [bis 8. Januar].",
 f:[["Anliegen","Termin verschieben, Unterlagen folgen"],["Kunde","Adler Metallbau"],["Unterlagen","bis 08.01."]],quelle:"Kundenliste, Vorgang B-201",
 antwort:"Guten Tag Herr Adler,\n\nMitte Januar passt. Schlagen Sie mir gern zwei Termine vor. Die Auswertung für November erwarte ich bis zum 8. Januar, dann kann ich sie vor unserem Gespräch durchsehen.\n\nFreundliche Grüße",
 auftrag:"Am 08.01. nachsehen, ob die Auswertung da ist"},
{firma:"Beratung",nr:"B-202",s:"Frau Winter",u:"08:55",prio:3,betreff:"Nachfolge im Betrieb",tag:["Neuer Kontakt","green"],abs:0,
 text:"Wir führen einen Betrieb mit [25 Mitarbeitern] und suchen eine [Lösung für die Nachfolge]. Können wir dazu telefonieren?",
 f:[["Anliegen","Beratung zur Nachfolge"],["Kunde","neu, noch nicht angelegt"],["Größe","25 Mitarbeiter"]],quelle:"Kundenliste nach Absenderadresse, kein Treffer",
 antwort:"Guten Tag Frau Winter,\n\nvielen Dank für Ihre Nachricht. Gern telefonieren wir. Wann erreiche ich Sie am besten, und bis wann möchten Sie die Nachfolge geregelt haben?\n\nFreundliche Grüße",
 auftrag:"Rückruf bei Frau Winter einplanen"});

const euro=c=>(c/100).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+"\u00a0€";
// Betraege in Cent
const D=[
{firma:"Hausverwaltung",von:"Stadtwerke Nord",nr:"SN-88120",an:"Erbengemeinschaft Birkenweg 7",netto:21000,steuer:3990,brutto:24990,was:"Allgemeinstrom Birkenweg 7",schon:"15.12.",art:"Allgemeinstrom",umlage:"ja",
 name:"2026-12-15_Stadtwerke-Nord_SN-88120.pdf",ort:"Birkenweg 7 / Rechnungen",knopf:"Als doppelt aussortieren"},
{firma:"Hausverwaltung",von:"Gebäudereinigung Blank",nr:"B-507",an:"Muster Grundbesitz GbR",netto:24000,steuer:4560,brutto:29560,was:"Treppenhaus Ahornstraße 11, Dezember",art:"Hausreinigung",umlage:"ja",
 name:"2026-12-29_Blank_B-507.pdf",ort:"Ahornstraße 11 / Rechnungen",knopf:"Rückfrage an Blank senden"},
{firma:"Beratung",von:"Bürosoft GmbH",nr:"2026-3381",an:"Beratung GmbH",netto:4900,steuer:931,brutto:5831,was:"Softwarelizenz Januar",art:"Software",
 name:"2026-12-30_Buerosoft_2026-3381.pdf",ort:"Beratung / Software",knopf:"Ablegen"},
{firma:"Hausverwaltung",von:"Heizungsfirma Kranz",tel:"030 0000 417",nr:"K-2291",an:"Muster Grundbesitz GbR",netto:52000,steuer:9880,brutto:61880,was:"Umwälzpumpe getauscht",bei:"Einsatz bei Frau Yilmaz, Lindenweg 4, 2. OG links",vorgang:1,art:"Instandsetzung",umlage:"nein",
 name:"2027-01-04_Kranz_K-2291.pdf",ort:"Lindenweg 4 / Rechnungen",knopf:"Ablegen"}];
const BLANK=1,KRANZ=3;
const papier=d=>`${d.von}${d.tel?", Tel. "+d.tel:""}\nRechnung ${d.nr}\nAn: ${d.an}\n\n${d.was}${d.bei?"\n"+d.bei:""}\n\nNetto        ${euro(d.netto).padStart(10)}\nUSt. 19 %    ${euro(d.steuer).padStart(10)}\nGesamt       ${euro(d.brutto).padStart(10)}`;

const K=D[KRANZ];
// weg: Original zu Platzhalter. dazu: was die festen Regeln der KI zusaetzlich mitgeben.
const P=[
{i:1,dazu:"Zuständig für die Heizung: Heizungsfirma Kranz",weg:[["Lindenweg 4, 2. OG links","ADRESSE_1"],["Frau Yilmaz","PERSON_1"],["Heizungsfirma Kranz","FIRMA_1"]]},
{i:4,dazu:"Daten anderer Mieter: gesperrt",weg:[["Birkenweg 7, 1. OG links","ADRESSE_1"],["Herr Lange","PERSON_1"],["Lange","PERSON_1"]]},
{i:0,dazu:"Abrechnung 2025: Kosten 1.938,40 €, Vorauszahlungen 1.560,00 €, Nachzahlung 378,40 €. Belegeinsicht nach Termin möglich.",weg:[["Ahornstraße 11, Wohnung 3","ADRESSE_1"],["Herr Brandt","PERSON_1"],["Brandt","PERSON_1"]]},
{titel:"Rechnung als PDF",roh:papier(K),antwort:`Lieferant: ${K.von}\nEmpfänger: ${K.an}\nNummer: ${K.nr}\nObjekt: Lindenweg 4, 2. OG links\nNetto: ${euro(K.netto)}\nSteuer: ${euro(K.steuer)}\nGesamt: ${euro(K.brutto)}`,
 weg:[["Lindenweg 4, 2. OG links","ADRESSE_1"],["Frau Yilmaz","PERSON_1"],["Heizungsfirma Kranz","FIRMA_1"],["Muster Grundbesitz GbR","FIRMA_2"],["030 0000 417","TELEFON_1"]]}];
const LISTE=[["Derya","Yilmaz","Lindenweg 4"],["Elif","Kaya","Lindenweg 4"],["Thomas","Brandt","Ahornstraße 11"],["Jens","Sommer","Ahornstraße 11"],["Uwe","Lange","Birkenweg 7"]];

const TABS=[["uebersicht","Übersicht"],["mails","E-Mails"],["dokumente","Dokumente"],["fristen","Fristen"],["datenschutz","Datenschutz"]];
let regeln,entwurf,tab="uebersicht",an,dok,dlog,rechnungDa,erledigt,dcur=0,sicht=0,firma="Alle",probe="Guten Tag, hier ist Elif Kaya, Lindenweg 4. Mein Bruder Ali hat den Kellerschlüssel verloren. Sie erreichen mich unter 030 0000 533.";

const go=t=>{tab=t;zeige();scrollTo(0,0)};
const btn=(t,f,c)=>{const b=el("button",t,c===undefined?"btn":c);b.type="button";b.onclick=f;return b};
const fertig=()=>done.filter(Boolean).length===M.length;
const mf=i=>M[i].firma||"Hausverwaltung";
const passt=f=>firma==="Alle"||f===firma;
const mails=f=>order.filter(i=>f==="Alle"||mf(i)===f);
const doks=f=>D.map((d,i)=>i).filter(i=>(i!==KRANZ||rechnungDa)&&(f==="Alle"||D[i].firma===f));
const summeOk=d=>d.netto+d.steuer===d.brutto;
const zuViel=d=>d.schon?d.brutto:d.brutto-d.netto-d.steuer;
const oeffneMail=i=>{cur=i;go("mails");render(true)};
const oeffneDok=i=>{dcur=i;go("dokumente")};
const dnote=(i,was,wer="System")=>(dlog[i]=dlog[i]||[]).push([now(),`${wer}: ${was}`]);
const befund=(d,i)=>dok[i]==="wartet"?["Wartet auf Korrektur","amber",`Rückfrage ist raus. Die Rechnung bleibt offen, bis eine neue kommt.`]
  :d.schon?["Doppelt","amber",`Rechnung ${d.nr} liegt seit ${d.schon} schon in der Ablage.`]
  :!summeOk(d)?["Summe falsch","red",`${euro(d.netto)} plus ${euro(d.steuer)} Steuer sind ${euro(d.netto+d.steuer)}, auf der Rechnung stehen ${euro(d.brutto)}. Das sind ${euro(zuViel(d))} zu viel.`]
  :d.vorgang!==undefined?["Zugeordnet","green",`Gefunden über Firma Kranz, Lindenweg 4 und den offenen Auftrag ${M[d.vorgang].nr}. Summe stimmt.`]
  :["In Ordnung","green","Summe stimmt, Nummer ist neu."];
const auftragSenden=()=>{job[1]=true;note(1,"Auftrag gesendet. "+M[1].auftrag,"Team");render(false)};
const rechnungKommt=()=>{rechnungDa=true;dnote(KRANZ,"Rechnung eingegangen und ausgelesen");dnote(KRANZ,"Vorgang "+M[1].nr+" gefunden");note(1,`Rechnung ${K.nr} zugeordnet`);zeige()};

// Eigene Regeln: Bedingung, Grenzwert, Treffer aus dem aktuellen Stand
const REGEL={
 auftrag:{t:"ein Auftrag keine Rückmeldung hat nach",werte:[[1,"1 Tag"],[2,"2 Tagen"],[7,"7 Tagen"]],
  finde:w=>[1,3].filter(i=>job[i]&&!(i===1&&rechnungDa)).map(i=>["Hausverwaltung",`Nachfragen: ${M[i].auftrag.split(":")[0]}, ${M[i].betreff}`,w===1?"morgen":`in ${w} Tagen`,"blue","aus Ihrer Regel, Vorgang "+M[i].nr,()=>oeffneMail(i)])},
 betrag:{t:"eine offene Rechnung höher ist als",werte:[[10000,"100 €"],[25000,"250 €"],[50000,"500 €"]],
  finde:w=>doks("Alle").filter(i=>D[i].brutto>w&&!dok[i]).map(i=>[D[i].firma,`Selbst ansehen: ${D[i].von}, ${euro(D[i].brutto)}`,"heute","blue","aus Ihrer Regel, Rechnung "+D[i].nr,()=>oeffneDok(i)])}};
const satz=r=>`Wenn ${REGEL[r.wenn].t} ${REGEL[r.wenn].werte.find(x=>x[0]===r.wert)[1]}, Frist anlegen`;
const treffer=r=>REGEL[r.wenn].finde(r.wert).filter(x=>passt(x[0]));

// Fristen entstehen nur aus vorhandenen Vorgaengen
function faellig(){
  const a=[];
  if(!sent[2])a.push(["Hausverwaltung","Bestätigung für Frau Kaya, Ummeldung","war am 15.12. fällig","red","aus Vorgang "+M[2].nr,()=>oeffneMail(2)]);
  if(!erledigt.we04)a.push(["Hausverwaltung","Wohnung über Herrn Sommer anrufen, Wasserschaden","heute","red","aus Vorgang "+M[3].nr,()=>{erledigt.we04=true;note(3,"Wohnung WE 04 angerufen","Team");zeige()},"Erledigt"]);
  if(job[1]&&!rechnungDa&&!regeln.some(r=>r.wenn==="auftrag"))a.push(["Hausverwaltung","Rückmeldung von Kranz zur Heizung","heute","amber","aus Vorgang "+M[1].nr,()=>oeffneMail(1)]);
  if(dok[BLANK]==="wartet")a.push(["Hausverwaltung","Korrigierte Rechnung von Blank","in 7 Tagen nachfragen","amber","aus Rechnung "+D[BLANK].nr,()=>oeffneDok(BLANK)]);
  a.push(["Beratung","Auswertung November von Herrn Adler","08.01.","blue","aus Vorgang "+M[6].nr,()=>oeffneMail(6)]);
  regeln.forEach(r=>a.push(...REGEL[r.wenn].finde(r.wert)));
  return a.filter(x=>passt(x[0]));
}

function kette(){
  const k=card("Ein Vorgang, drei Agenten: Heizungsausfall Lindenweg 4"),o=el("ol",undefined,"kette");
  const st=[["E-Mail-Agent","hat den Notfall erkannt und V-1042 angelegt",true,"KI liest, feste Regel ordnet zu","liest Postfach und Mieterliste, schreibt Vorgänge"],
    ["Auftrags-Agent",job[1]?"hat Kranz beauftragt":"wartet auf Ihren Klick",!!job[1],"feste Regel","liest den Vorgang, schreibt in den Postausgang"]];
  if(an.dokumente)st.push(["Dokumenten-Agent",dok[KRANZ]?"hat die Rechnung beim Objekt abgelegt":rechnungDa?"hat zur Rechnung den Auftrag gefunden":"wartet auf die Rechnung",!!rechnungDa,"KI liest, feste Regel ordnet zu","liest Rechnungen und offene Aufträge, schreibt in die Ablage"]);
  st.forEach(([a,b,ok,wer,darf])=>{const li=el("li",undefined,ok?"ok":"");li.append(el("b",(ok?"✓ ":"")+a),el("span",b),el("em",wer,"wer"),el("small",darf));o.append(li)});k.append(o);
  if(!job[1])k.append(el("p","An "+M[1].auftrag,"zitat vorher"),btn("Auftrag an Kranz senden",auftragSenden));
  else if(an.dokumente&&!rechnungDa)k.append(btn("Fünf Tage später: Rechnung trifft ein",rechnungKommt));
  else if(an.dokumente&&!dok[KRANZ])k.append(btn("Zugeordnete Rechnung ansehen",()=>{firma=$("firma").value="Alle";oeffneDok(KRANZ)}));
  return k;
}

function uebersicht(){
  const r=$("uebersicht");r.replaceChildren();
  if(!fertig()){
    const s=card("Heute früh, "+(firma==="Alle"?"beide Unternehmen":firma)),laeuft=!$("back").hidden,n=mails(firma).length,m=doks(firma).length;
    s.append(el("p",[an.mails&&`${n} E-Mails`,an.dokumente&&(m===1?"1 Dokument":`${m} Dokumente`)].filter(Boolean).join(" und ")+" sind da.","gross"));
    if(firma!=="Beratung")s.append(el("p","Darunter ein Heizungsausfall mit Baby in der Wohnung, eine doppelte Rechnung und eine mit falscher Summe.","teaser"));
    const b=btn(laeuft?"Wird vorbereitet":"Eingang vorbereiten",()=>work());b.id="los";b.disabled=laeuft;s.append(b);r.append(s);
  }else{
    const offenM=an.mails?mails(firma).filter(i=>!sent[i]):[],offenD=an.dokumente?doks(firma).filter(i=>dok[i]!=="fertig"):[],dring=offenM.filter(i=>M[i].prio<3&&!job[i]);
    if(an.mails&&passt("Hausverwaltung"))r.append(kette());
    const kacheln=el("div",undefined,"kacheln"),kachel=(n,t,f)=>{const b=btn("",f,"box kachel");b.append(el("strong",n),el("span",t));kacheln.append(b)};
    if(an.mails){if(passt("Hausverwaltung"))kachel(dring.length,"Dringend, noch kein Auftrag",()=>oeffneMail(dring.length?dring[0]:1));
      kachel(offenM.length,"Antworten warten",()=>oeffneMail(offenM.length?offenM[0]:mails(firma)[0]))}
    if(an.dokumente){kachel(offenD.length,"Dokumente offen",()=>oeffneDok(offenD.length?offenD[0]:doks(firma)[0]));
      const v=doks(firma).filter(i=>zuViel(D[i])>0);if(v.length){const teil=(f,t)=>{const c=v.filter(f).reduce((s,i)=>s+zuViel(D[i]),0);return c?euro(c)+" "+t:""};kachel(euro(v.reduce((s,i)=>s+zuViel(D[i]),0)),[teil(i=>D[i].schon,"doppelt berechnet"),teil(i=>!D[i].schon,"zu viel durch falsche Summe")].filter(Boolean).join(", ")+", rechtzeitig gefunden",()=>oeffneDok(v.find(i=>!dok[i])??BLANK))}}
    if(an.fristen)kachel(faellig().length,"Fristen offen",()=>go("fristen"));
    r.append(kacheln);
    if(firma==="Alle"){
      const c=card("Beide Unternehmen"),t=el("table"),tr=(z,x)=>{const y=el("tr");x.forEach((v,n)=>y.append(el(n?z:"th",v)));return y};
      t.append(tr("th",["Unternehmen","E-Mails offen","Dokumente offen","Zu zahlen, richtig gerechnet"]));
      ["Hausverwaltung","Beratung"].forEach(f=>t.append(tr("td",[f,an.mails?mails(f).filter(i=>!sent[i]).length:"aus",an.dokumente?doks(f).filter(i=>dok[i]!=="fertig").length:"aus",an.dokumente?euro(doks(f).filter(i=>!D[i].schon&&dok[i]!=="fertig").reduce((s,i)=>s+D[i].netto+D[i].steuer,0)):"aus"])));
      c.append(t);r.append(c)}
    const l=card("Als Nächstes"),ul=el("ul",undefined,"naechstes");
    const auf=[...offenM.filter(i=>M[i].prio<4).map(i=>[job[i]?["Antwort offen","blue"]:M[i].tag,`${M[i].s}: ${M[i].betreff}`,()=>oeffneMail(i)]),...offenD.map(i=>[befund(D[i],i),`${D[i].von}, ${euro(D[i].brutto)}`,()=>oeffneDok(i)])];
    auf.forEach(([t,x,f])=>{const li=el("li"),b=btn("",f,"zeile");b.append(el("span",x),el("span",t[0],"tag "+t[1]));li.append(b);ul.append(li)});
    if(!auf.length)ul.append(el("li","Alles Dringende ist erledigt."));
    l.append(ul);r.append(l);
  }
  const b=card("Bausteine"),g=el("div",undefined,"bausteine");
  const kasten=(t,x)=>{const s=el("span");s.append(el("b",t),el("small",x));return s};
  [["mails","E-Mails","sortieren, zuordnen, beantworten"],["dokumente","Dokumente","auslesen, nachrechnen, ablegen"],...(an.fristen===undefined?[]:[["fristen","Fristen","aus allen Vorgängen gesammelt"]])].forEach(([k,t,x])=>{
    const y=el("label",undefined,"baustein"),c=el("input");c.type="checkbox";c.checked=an[k];c.dataset.k=k;c.onchange=()=>{an[k]=c.checked;zeige();document.querySelector(`[data-k="${k}"]`).focus()};y.append(c,kasten(t,x));g.append(y)});
  const ds=el("div",undefined,"baustein fest");ds.append(kasten("Datenschutz","immer aktiv, nicht abschaltbar"));g.append(ds);
  if(an.fristen===undefined){const n=el("div",undefined,"baustein neu"),s=kasten("Fristen","Ihr nächster Baustein");s.append(btn("Hinzufügen",()=>{an.fristen=true;zeige();if(fertig())go("fristen")},"btn ghost klein"));n.append(s);g.append(n)}
  b.append(g,el("p",an.fristen===undefined?"Alle Bausteine nutzen dieselben Vorgänge. Neue kommen dazu, ohne die alten umzubauen.":"Fristen ist dazugekommen, E-Mails und Dokumente sind unverändert. Genauso lassen sich etwa Mahnungen oder Kennzahlen ergänzen.","note"));r.append(b);
}

function leer(r,t){const s=card(t);s.append(el("p","Der Eingang ist noch nicht vorbereitet."),btn("Zur Übersicht",()=>go("uebersicht"),"btn ghost abstand"));r.append(s)}

function dokumente(){
  const r=$("dokumente");r.replaceChildren();if(!fertig())return leer(r,"Dokumente");
  const ids=doks(firma);if(!ids.includes(dcur))dcur=ids[0];
  const g=el("div",undefined,"grid"),ul=el("ul",undefined,"box liste"),x=el("div",undefined,"detail");
  ids.forEach(i=>{const d=D[i],li=el("li"),b=btn("",()=>{dcur=i;dokumente()},""),h=el("b"),f=befund(d,i),ok=dok[i]==="fertig";b.setAttribute("aria-current",i===dcur);
    h.append(el("span",d.von),el("span",ok?"erledigt":f[0],"tag "+(ok?"green":f[1])));b.append(h,el("small",`${euro(d.brutto)}  ${d.firma}`));li.append(b);ul.append(li)});
  const i=dcur,d=D[i],f=befund(d,i),a=card("Rechnung","papier");a.append(el("pre",papier(d)));
  const e=card("Ausgelesen und zugeordnet"),dl=el("dl");
  [["Von",d.von],["Empfänger",d.an],["Nummer",d.nr],["Betrag",euro(d.brutto)],["Objekt",d.firma==="Beratung"?"":d.ort.split(" / ")[0]],["Kostenart",d.art],["Umlagefähig",d.umlage],["Vorgang",d.vorgang!==undefined?M[d.vorgang].nr:""]].filter(z=>z[1]).forEach(([k,v])=>dl.append(el("dt",k),el("dd",v)));e.append(dl);
  const p=card(f[0],"wide"+(f[1]==="green"||dok[i]==="fertig"?"":" warn"));p.append(el("p",f[2]),el("p","Von einer festen Regel geprüft, ohne KI.","note"));
  if(!d.schon&&summeOk(d))p.append(el("p",`Ablage: ${d.ort} / ${d.name}`,"note pfad"));
  if(!d.schon&&!summeOk(d))p.append(el("p",`Guten Tag, bei Rechnung ${d.nr} ergeben Netto und Steuer zusammen ${euro(d.netto+d.steuer)}, ausgewiesen sind ${euro(d.brutto)}. Bitte schicken Sie uns eine korrigierte Rechnung.`,"zitat"));
  const ac=el("div",undefined,"actions"),k=btn(dok[i]==="wartet"?"✓ Rückfrage gesendet":dok[i]?"✓ erledigt":d.knopf,()=>{
    dok[i]=summeOk(d)?"fertig":"wartet";dnote(i,d.schon?"als doppelt aussortiert, nichts bezahlt":summeOk(d)?"abgelegt unter "+d.ort:"Rückfrage gesendet, wartet auf Korrektur","Team");
    if(d.vorgang!==undefined)note(d.vorgang,`Rechnung ${d.nr} abgelegt`,"Team");zeige()});
  k.disabled=!!dok[i];ac.append(k);if(d.vorgang!==undefined)ac.append(btn("Vorgang "+M[d.vorgang].nr+" öffnen",()=>oeffneMail(d.vorgang),"btn ghost"));p.append(ac);
  const pr=card("Protokoll","wide"),ol=el("ol");(dlog[i]||[]).forEach(([t,w])=>{const li=el("li");li.append(el("time",t),el("span",w));ol.append(li)});pr.append(ol);
  x.append(a,e,p,pr);g.append(ul,x);r.append(g);
}

function fristen(){
  const r=$("fristen");r.replaceChildren();if(!fertig())return leer(r,"Fristen");
  const s=card("Offene Fristen"),ul=el("ul",undefined,"naechstes");
  faellig().forEach(([,t,wann,farbe,woher,f,knopf])=>{const li=el("li",undefined,"frist"),x=el("span");x.append(el("b",t),el("small",woher));li.append(x,el("span",wann,"tag "+farbe),btn(knopf||"Öffnen",f,"btn ghost klein"));ul.append(li)});
  if(!ul.children.length)ul.append(el("li","Keine offenen Fristen."));
  s.append(ul,el("p","Alles aus vorhandenen E-Mails und Rechnungen gesammelt, nach festen Regeln. Nichts wurde neu eingetippt.","note abstand"));r.append(s);
  const c=card("Eigene Regel anlegen","regel"),z=el("div",undefined,"actions"),n=el("p",undefined,"note abstand");
  const wahl=(name,opt,wert,f)=>{const q=el("select");q.setAttribute("aria-label",name);opt.forEach(([v,t])=>{const o=el("option",t);o.value=v;q.append(o)});q.value=wert;q.onchange=()=>f(q.value);return q};
  const gibt=regeln.some(r=>r.wenn===entwurf.wenn&&r.wert===entwurf.wert),b=btn("Regel speichern",()=>{regeln.push({...entwurf});zeige()});b.disabled=gibt;
  z.append(el("span","Wenn"),wahl("Bedingung",Object.entries(REGEL).filter(([k])=>k!=="betrag"||an.dokumente).map(([k,v])=>[k,v.t]),entwurf.wenn,v=>{entwurf={wenn:v,wert:REGEL[v].werte[1][0]};zeige()}),
    wahl("Grenzwert",REGEL[entwurf.wenn].werte,entwurf.wert,v=>{entwurf.wert=+v;zeige()}),el("span","dann Frist anlegen."),b);
  const t=treffer(entwurf).length;n.textContent=gibt?"Gespeichert. Die Regel ist aktiv.":t?`Trifft gerade auf ${t} ${t===1?"Vorgang":"Vorgänge"} zu.`:"Trifft gerade auf nichts zu, greift aber, sobald es so weit ist.";
  c.append(z,n);
  if(regeln.length){const u=el("ul",undefined,"naechstes abstand");regeln.forEach((r,i)=>{const li=el("li",undefined,"frist"),x=el("span");x.append(el("b",satz(r)),el("small","aktiv"));li.append(x,btn("Löschen",()=>{regeln.splice(i,1);zeige()},"btn ghost klein"));u.append(li)});c.append(u)}
  r.append(c);
}

const ersetze=(t,weg)=>{weg.forEach(([a,b])=>t=t.split(a).join(`[${b}]`));return t};
// Ersetzt Eintraege der Mieterliste sowie Telefon, E-Mail und IBAN nach Muster. Unbekannte Namen bleiben stehen.
function maskiere(t){
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),wort=(s,b)=>{t=t.replace(new RegExp(`(?<!\\p{L})(?:${s})(?!\\p{L})`,"gu"),`[${b}]`)};
  t=t.replace(/[\[\]]/g,"").replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,"[MAIL]").replace(/\bDE\d{2}(?: ?\d){18}\b/g,"[IBAN]").replace(/(?<![\d,.])(?:\+49|0)(?:[\s\/-]?\d){6,}/g,"[TELEFON]");
  LISTE.forEach(([v,n],i)=>wort(`${esc(v)} ${esc(n)}s?|${esc(n)}s?|${esc(v)}s?`,"PERSON_"+(i+1)));
  [...new Set(LISTE.map(x=>x[2]))].forEach((a,i)=>wort(esc(a).replace("straße","(?:straße|strasse|str\\.?)"),"ADRESSE_"+(i+1)));
  return t;
}
const markiert=(q,x)=>{q.replaceChildren(...x.split(/(\[[A-Z]+(?:_\d)?\])/).map(y=>/^\[[A-Z]+(_\d)?\]$/.test(y)?el("mark",y):document.createTextNode(y)));return q};

function datenschutz(){
  const r=$("datenschutz");r.replaceChildren();
  const s=card("Probieren Sie es selbst: Schreiben Sie eine Mail"),g0=el("div",undefined,"probe"),li=el("div"),ta=el("textarea"),aus=el("p",undefined,"brief ki ausgabe"),t0=el("table");
  LISTE.forEach(([v,n,a])=>{const tr=el("tr");tr.append(el("td",`${v} ${n}`),el("td",a));t0.append(tr)});li.append(el("h2","Mieterliste"),t0);
  ta.value=probe;ta.setAttribute("aria-label","Ihre Mail");ta.oninput=()=>{probe=ta.value;markiert(aus,maskiere(probe))};ta.oninput();
  const m0=el("div"),m1=el("div");m0.append(el("h2","Ihr Text, frei änderbar"),ta);m1.append(el("h2","Das sieht die KI"),aus);g0.append(li,m0,m1);
  s.append(g0,el("p","Ersetzt wird, was in der Mieterliste steht, dazu Telefonnummern, E-Mail-Adressen und IBANs. Namen, die nicht in der Liste stehen, bleiben lesbar, hier zum Beispiel Ali. Ihre Eingabe verlässt Ihren Browser nicht.","note abstand"));r.append(s);

  const w=el("div",undefined,"wahl");P.forEach((p,n)=>{const b=btn(p.titel||M[p.i].betreff,()=>{const y=scrollY;sicht=n;datenschutz();scrollTo(0,y)},"btn ghost");b.setAttribute("aria-pressed",n===sicht);w.append(b)});r.append(el("h2","Der ganze Weg einer Nachricht"),w);
  const p=P[sicht],m=M[p.i]||p,roh=p.roh||`Von: ${m.s}\n\n${m.text.replace(/[\[\]]/g,"")}`,ki=ersetze(roh+(p.dazu?"\n\nAus Ihren Daten ergänzt: "+p.dazu:""),p.weg),ant=ersetze(m.antwort,p.weg);
  const zeig=(t,x,c)=>{const s=card(t,c);s.append(markiert(el("p",undefined,"brief"),x));return s};
  const g=el("div",undefined,"drei");g.append(zeig(p.titel?"1. PDF, auf Ihrem Server in Text umgewandelt":"1. Mail in Ihrem Postfach",roh),zeig("2. Nach fester Regel ersetzt, erst das sieht die KI",ki,"ki"),zeig(p.titel?"3. Das liest die KI aus":"3. Das schreibt die KI",ant,"ki"),zeig("4. Nach fester Regel zurückgesetzt",m.antwort));r.append(g);
  const w1=card("Feste Regeln, immer gleiches Ergebnis"),w2=card("KI, nur wo Text frei formuliert ist","ki"),punkte=(k,a)=>{const u=el("ul",undefined,"punkte");a.forEach(x=>u.append(el("li",x)));k.append(u)};
  punkte(w1,["Mieter, Objekt und Vorgang zuordnen","Namen, Adressen und Nummern ersetzen, Firmen aus Ihrer Handwerker- und Eigentümerliste","Summen nachrechnen, doppelte Rechnungen finden","Rechnung und Auftrag zusammenführen","Benennen, ablegen, versenden nach Ihrem Klick","E-Rechnungen einlesen"]);
  punkte(w2,["Anliegen und Dringlichkeit einer Mail erkennen","Antwort formulieren","Angaben aus PDF-Rechnungen mit wechselndem Aufbau lesen"]);
  w2.append(el("p","Die Daten sind damit pseudonym, nicht anonym, deshalb gehört ein Vertrag zur Auftragsverarbeitung dazu.","note abstand"));
  const o=card("So wäre es aufgebaut"),dl2=el("dl");[["Postfach, Ablage","Ihr Konto"],["Server","Ihr Konto, Standort Deutschland"],["Texterkennung","auf Ihrem Server"],["KI","Mistral, Verarbeitung in der EU"],["Zugriff der Agenten","über MCP, Lesen und Schreiben getrennt"],["Code, Dokumentation","Ihr Repository"]].forEach(([a,b])=>dl2.append(el("dt",a),el("dd",b)));o.append(dl2);
  const z=el("div",undefined,"zwei");z.append(w1,w2);r.append(z,o);
}

function zeige(){
  if(!["uebersicht","datenschutz"].includes(tab)&&!an[tab])tab="uebersicht";
  $("tabs").replaceChildren(...TABS.filter(([k])=>k==="uebersicht"||k==="datenschutz"||an[k]).map(([k,t])=>{const b=btn(t,()=>go(k),"tab");if(k===tab)b.setAttribute("aria-current","page");return b}));
  TABS.forEach(([k])=>$(k).hidden=k!==tab);
  $("firma").hidden=tab==="datenschutz";$("neu").hidden=$("back").hidden;
  [...$("list").children].forEach((li,n)=>li.hidden=!passt(mf(order[n])));
  ({uebersicht,dokumente,fristen,datenschutz}[tab]||(()=>{}))();
}
const listAlt=list;list=function(){listAlt();if(an)zeige()};
const renderAlt=render;render=function(a){renderAlt(a);if(mf(cur)==="Beratung")document.querySelectorAll("#detail .note").forEach(n=>n.textContent=n.textContent.replace("Mieterliste","Kundenliste"))};
$("firma").onchange=e=>{firma=e.target.value;if(!passt(mf(cur)))cur=mails(firma)[0];render(false)};
const frisch=()=>{regeln=[];entwurf={wenn:"betrag",wert:25000};dok=[];dlog=[];rechnungDa=false;erledigt={};dcur=0;D.forEach((d,i)=>{if(i!==KRANZ)dnote(i,"Rechnung ausgelesen und nachgerechnet")})};
$("neu").onclick=()=>{frisch();an={mails:true,dokumente:true};firma=$("firma").value="Alle";tab="uebersicht";reset();scrollTo(0,0)};
$("go").textContent=`${M.length} E-Mails vorbereiten`;
frisch();an={mails:true,dokumente:true};reset();
