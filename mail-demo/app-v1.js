// s Absender, t Betreff, u Uhrzeit, z Ziel (r Rechnung, a Aufgabe, k Kalender, w Werbung)
const M=[
{g:"A",s:"Newsletter Bürobedarf",t:"Nur heute: 20 % auf Ordner",u:"08:02",z:"w"},
{g:"A",s:"Frau Albers",t:"Angebot für unser Treppenhaus?",u:"08:10",z:"a",when:"Neu",was:"Frau Albers: Angebot Treppenhaus"},
{g:"A",s:"Druckerei Nordlicht",t:"Rechnung 4471",u:"08:15",z:"r",f:"Rechnung_4471.pdf",no:"4471",what:"Flyer, 2.000 Stück",due:"12.01.",c:18445},
{g:"A",s:"Herr Demir",t:"Termin morgen leider absagen",u:"08:31",z:"k",when:"Di 10:00",was:"Demir abgesagt, Zeit wieder frei"},
{g:"B",s:"Software-Anbieter",t:"Ihr Gratis-Webinar wartet",u:"08:40",z:"w"},
{g:"B",s:"Familie Petersen",t:"Wann hätten Sie Zeit?",u:"08:52",z:"k",when:"Fr 09:00",was:"Petersen: 9 Uhr ist frei",ask:"Termin vorschlagen"},
{g:"B",s:"Energie Muster",t:"Abschlag Januar",u:"09:05",z:"r",f:"Abschlag_01.pdf",no:"A-0119",what:"Abschlag Strom",due:"05.01.",c:20825,sepa:1},
{g:"B",s:"Kita Sonnenweg",t:"Anfrage: Räume neu gestalten",u:"09:12",z:"a",when:"Neu",was:"Kita Sonnenweg: Räume gestalten",f:"Anfragen/Kita/Grundriss.pdf"},
{g:"A",s:"Herr Vogel",t:"Wasser läuft, bitte dringend melden",u:"09:20",z:"a",when:"Sofort",was:"Herr Vogel anrufen: Wasserschaden",f:"Fotos/Vogel/Schaden.jpg",red:1},
{g:"A",s:"Gewinnspiel",t:"Sie wurden ausgewählt",u:"09:26",z:"w"},
{g:"A",s:"Frau Nowak",t:"Passt Donnerstag 14 Uhr?",u:"09:41",z:"k",when:"Do 14:00",was:"Nowak: 14 Uhr ist frei",ask:"Zusagen"},
{g:"B",s:"Holzhandel Beispielweg",t:"Lieferschein und Rechnung",u:"09:55",z:"r",f:"RE_2088.pdf",no:"2088",what:"Eichenleisten",due:"19.01.",c:64260},
{g:"A",s:"Druckerei Nordlicht",t:"Erinnerung: Rechnung 4471",u:"10:03",z:"x",f:"Rechnung_4471.pdf"}];

const $=s=>document.getElementById(s);
const el=(t,x,c)=>{const e=document.createElement(t);if(x!==undefined)e.textContent=x;if(c)e.className=c;return e};
const eur=c=>(c/100).toLocaleString("de-DE",{style:"currency",currency:"EUR"});
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let run=0,count,sum,rows;

const tag=m=>el("span","GmbH "+m.g,"tag");

function reset(){
  run++;count={r:0,a:0,k:0,w:0};sum={A:0,B:0};document.querySelector("details").open=false;
  for(const id of ["r","a","k","w","inbox"])$(id).replaceChildren();
  rows=M.map(m=>{const li=el("li"),d=el("div");const n=el("b",m.s);n.append(tag(m));d.append(n,el("span",m.t));li.append(d,el("i",(m.f?"📎 ":"")+m.u));$("inbox").append(li);return li});
  $("go").hidden=false;$("back").hidden=true;$("empty").hidden=true;
  $("pay").hidden=false;$("pay").disabled=true;$("paid").textContent="";
  update(0);
}
function update(done){
  $("n-in").textContent=M.length-done;
  for(const k in count)$("n-"+k).textContent=count[k];
  for(const g in sum)$("sum-"+g).textContent=eur(sum[g]);
  $("prog").style.transform=`scaleX(${done/M.length})`;
  $("state").textContent=done===M.length?`Fertig: ${count.r} Rechnungen, ${count.a} Aufgaben, ${count.k} Termine, ${count.w} Werbung, 1 doppelt.`:done?`${done} von ${M.length} Mails. Rechnungen: ${count.r}, Aufgaben: ${count.a}, Termine: ${count.k}`:`${M.length} neue Mails warten.`;
}
function place(m){
  const li=el("li",undefined,m.red?"red":"");
  if(m.z==="x"){
    li.className="dup";li.append(el("span","Rechnung 4471 kam zweimal. Nicht noch einmal angelegt."),tag(m));
    $("r").append(li);return li;
  }
  count[m.z]++;
  if(m.z==="w"){li.append(el("span",`${m.s}: ${m.t}`),tag(m));$("w").append(li);return document.querySelector("summary")}
  if(m.z==="r"){
    sum[m.g]+=m.c;
    const b=el("button",undefined,"inv"),left=el("span",m.s);
    left.append(tag(m),el("small",m.sepa?`Lastschrift am ${m.due}`:`fällig ${m.due}`),el("em","PDF ansehen"));
    b.append(left,el("b",eur(m.c)));b.onclick=()=>openDoc(m);li.append(b);
    if(m.sepa)li.dataset.sepa=1;
  }else{
    li.append(el("span",m.when,"when"),el("span",m.was),tag(m));
    if(m.f)li.append(el("small","📎 "+m.f));
    if(m.ask){
      const b=el("button",m.ask,"ok-btn");
      b.onclick=()=>b.replaceWith(el("small",m.ask==="Zusagen"?"✓ eingetragen, Antwort geht raus":"✓ Vorschlag geht raus"));
      li.append(el("br"),b);
    }
  }
  if(m.red)$(m.z).prepend(li);else $(m.z).append(li);
  return li;
}
function openDoc(m){
  const net=Math.round(m.c/1.19);
  $("d-from").textContent=m.s;$("d-to").textContent="an GmbH "+m.g;$("d-no").textContent=m.no;$("d-what").textContent=m.what;
  $("d-net").textContent=eur(net);$("d-tax").textContent=eur(m.c-net);$("d-eur").textContent=eur(m.c);
  $("d-how").textContent=m.sepa?"Lastschrift am":"Fällig am";$("d-due").textContent=m.due;$("doc").showModal();
}
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
async function work(){
  const me=++run;$("go").hidden=true;$("back").hidden=false;
  for(let i=0;i<M.length;i++){
    const row=rows[i];row.className="now";await wait(260);if(me!==run)return;
    const from=row.getBoundingClientRect(),target=place(M[i]);row.remove();update(i+1);
    if(!calm){
      const to=target.getBoundingClientRect();
      target.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`,opacity:.2},{transform:"none",opacity:1}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"});
    }
    await wait(140);if(me!==run)return;
  }
  $("empty").hidden=false;$("pay").disabled=false;
}
$("go").onclick=work;
$("back").onclick=reset;
$("pay").onclick=()=>{
  const open=[...$("r").children].filter(li=>!li.dataset.sepa&&li.className!=="dup");
  open.forEach(li=>li.classList.add("paid"));
  $("pay").hidden=true;
  $("paid").textContent=`Datei mit ${open.length} Überweisungen erstellt. Ins Online-Banking laden und mit TAN bestätigen. Strom läuft per Lastschrift.`;
};
reset();
