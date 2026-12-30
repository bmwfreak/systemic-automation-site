/* Wörterbuch: "arabisch ohne Vokalzeichen|Schreibweisen". Artikel (ال) kommt nur dazu, wenn er im Begriff steht. */
const DICT_RAW = `
توحيد|tawhid,tauhid,tevhid,tawheed,einheit allahs,monotheismus
شرك|schirk,shirk,sirk,şirk,beigesellung
إيمان|iman,imaan,glaube,faith
إسلام|islam,hingabe
إحسان|ihsan,ehsan,vortrefflichkeit
كفر|kufr,küfür,unglaube
نفاق|nifaq,nifak,münafıklık,heuchelei
مؤمن|mumin,muumin,mu'min,gläubiger
مسلم|muslim,müslüman
محسن|muhsin
كافر|kafir
منافق|munafiq,münafık,heuchler
مشرك|muschrik,mushrik,müşrik
موحد|muwahhid
عقيدة|aqida,aqidah,akide,akaid,glaubenslehre
شهادة|schahada,shahada,şehadet,schahadah,glaubensbekenntnis
صلاة|salah,salat,namaz,gebet
صوم|saum,sawm,oruç,fasten
صيام|siyam,sıyam
زكاة|zakat,zakah,zekat,pflichtabgabe
حج|hadsch,hajj,hac,hacc,pilgerfahrt
عمرة|umra,umrah,umre
وضوء|wudu,wudhu,abdest,gebetswaschung
غسل|ghusl,gusül,gusl,ganzkörperwaschung
تيمم|tayammum,teyemmüm
طهارة|tahara,taharah,taharet,reinheit
قبلة|qibla,kibla,kıble,gebetsrichtung
أذان|adhan,azan,ezan,gebetsruf
إقامة|iqama,ikame,kamet
ركوع|ruku,rukuu,rükû,rüku,verbeugung
سجود|sudschud,sujud,sücud
سجدة|sadschda,sajda,secde,niederwerfung
قيام|qiyam,kıyam
قراءة|qira'a,qiraat,kıraat,rezitation
تشهد|taschahhud,tashahhud,teşehhüd
خشوع|khushu,chuschu,huşu,demut im gebet
جمعة|dschuma,jumua,jummah,cuma,freitag
خطبة|khutba,chutba,hutbe,predigt
تراويح|tarawih,teravih
تهجد|tahadschud,tahajjud,teheccüd
وتر|witr,vitir
فجر|fadschr,fajr,fecr,morgendämmerung
ظهر|dhuhr,zuhr,öğle
عصر|asr,ikindi,zeit
مغرب|maghrib,magrib,akşam
عشاء|ischa,isha,yatsı
نافلة|nafila,nafile,freiwilliges gebet
فرض|fard,farz,pflicht
واجب|wadschib,wajib,vacip
سنة|sunna,sunnah,sünnet
مستحب|mustahabb,müstehap,empfohlen
مباح|mubah,mubāh,erlaubt
مكروه|makruh,mekruh,verpönt
حرام|haram,verboten
حلال|halal,helal
بدعة|bida,bidah,bidat,bid'at,neuerung
فقه|fiqh,fikih,fıkıh,rechtsverständnis
شريعة|scharia,sharia,şeriat
اجتهاد|idschtihad,ijtihad,içtihat
قياس|qiyas,kıyas,analogie
إجماع|idschma,ijma,icma,konsens
فتوى|fatwa,fetva
مذهب|madhhab,mazhab,mezhep,rechtsschule
قرآن|quran,koran,qur'an,kuran
وحي|wahy,wahi,vahiy,offenbarung
آية|aya,ayah,ayat,ayet,vers,zeichen
سورة|sura,surah,sure
تفسير|tafsir,tefsir,auslegung
تجويد|tadschwid,tajwid,tecvid
تلاوة|tilawa,tilawah,tilavet
حفظ|hifz,hıfz,auswendiglernen
حديث|hadith,hadis,überlieferung
سيرة|sira,sirah,siyer,prophetenbiografie
نبي|nabi,nebi,prophet
رسول|rasul,resul,gesandter
رسول الله|rasulullah,resulullah,rasul allah,gesandter allahs
نبوة|nubuwwa,nübüvvet,prophetentum
رسالة|risala,risalet,botschaft
معجزة|mudschiza,mujiza,mucize,wunder
كرامة|karama,keramet
صحابة|sahaba,sahabe,prophetengefährten
تابعين|tabiin,tabiun
أنصار|ansar,ensar
مهاجرين|muhadschirun,muhajirun,muhacir
هجرة|hidschra,hijra,hicret,auswanderung
أمة|umma,ummah,ümmet,gemeinschaft
خليفة|khalifa,chalifa,halife,kalif
إمام|imam,vorbeter
عالم|alim,gelehrter
علم|ilm,ilim,wissen
حكمة|hikma,hikmah,hikmet,weisheit
هداية|hidaya,hidayah,hidayet,rechtleitung
هدى|huda,hüda
ضلال|dalal,dalalah,irreleitung
توبة|tauba,tawba,tövbe,reue
استغفار|istighfar,istiğfar,vergebungsbitte
مغفرة|maghfira,mağfiret,vergebung
رحمة|rahma,rahmah,rahmet,barmherzigkeit
نعمة|nima,nimah,nimet,gnade,gabe
بركة|baraka,barakah,bereket,segen
رزق|rizq,rızık,rizk,versorgung
شكر|schukr,shukr,şükür,dankbarkeit
حمد|hamd,lobpreis
صبر|sabr,sabır,geduld
توكل|tawakkul,tevekkül,gottvertrauen
تقوى|taqwa,takva,gottesfurcht,gottesbewusstsein
متقين|muttaqin,muttakin,gottesfürchtige
إخلاص|ikhlas,ichlas,ihlas,ihlâs,aufrichtigkeit
نية|niyya,niyyah,niyet,absicht
صدق|sidq,sıdk,wahrhaftigkeit
أمانة|amana,amanah,emanet,vertrauenswürdigkeit
عدل|adl,adalet,gerechtigkeit
ظلم|zulm,dhulm,zulüm,unrecht
إنصاف|insaf,fairness
أدب|adab,edeb,edep,anstand
أخلاق|akhlaq,ahlak,achlaq,charakter
حياء|haya,hayaa,haja,scham
تواضع|tawadu,tevazu,bescheidenheit
كبر|kibr,kibir,hochmut
عجب|udschb,ujb,selbstgefälligkeit
رياء|riya,riyaa,augendienerei
حسد|hasad,haset,neid
غيبة|ghiba,gibah,gıybet,üble nachrede
نميمة|namima,nemime,zwischenträgerei
كذب|kadhib,kizb,lüge
غضب|ghadab,gazab,zorn,wut
حلم|hilm,sanftmut
رفق|rifq,rıfk,milde
كرم|karam,kerem,großzügigkeit
سخاء|sakha,sehavet,freigiebigkeit
بخل|bukhl,buhul,geiz
إسراف|israf,verschwendung
قناعة|qanaa,kanaat,genügsamkeit
زهد|zuhd,zühd,enthaltsamkeit
ورع|wara,vera,gewissenhaftigkeit
يقين|yaqin,yakin,yakîn,gewissheit
خوف|khauf,chauf,havf,furcht
رجاء|radscha,raja,reca,hoffnung
محبة|mahabba,muhabbet,liebe
خشية|khashya,haşyet,ehrfurcht
رضا|rida,riza,rıza,zufriedenheit
شوق|schauq,şevk,sehnsucht
أنس|uns,ünsiyet,vertrautheit
ذكر|dhikr,zikr,zikir,gedenken
دعاء|dua,duaa,bittgebet
تسبيح|tasbih,tesbih
تكبير|takbir,tekbir
تحميد|tahmid
تهليل|tahlil,tehlil
بسملة|basmala,besmele
صلاة على النبي|salawat,salavat
سلام|salam,selam,frieden
مراقبة|muraqaba,murakabe,selbstbeobachtung
محاسبة|muhasaba,muhasebe,selbstrechenschaft
مجاهدة|mudschahada,mücahede,ringen mit sich
جهاد|dschihad,jihad,cihad,anstrengung
تزكية|tazkiya,tezkiye,läuterung
نفس|nafs,nefs,seele,ego
قلب|qalb,kalb,herz
روح|ruh,geist
عقل|aql,akıl,verstand
فطرة|fitra,fıtrat,fitrah,veranlagung
هوى|hawa,heva,neigung
شيطان|schaytan,shaytan,şeytan,satan
وسوسة|waswasa,vesvese,einflüsterung
فتنة|fitna,fitne,prüfung,versuchung
ابتلاء|ibtila,heimsuchung
امتحان|imtihan
مصيبة|musiba,musibet,unglück
ذنب|dhanb,zenb,sünde
معصية|masiya,masiyet,ungehorsam
طاعة|taa,taat,itaat,gehorsam
عبادة|ibada,ibadah,ibadet,gottesdienst
عبد|abd,diener
عبودية|ubudiyya,ubudiyet,kulluk,dienerschaft
دين|din,deen,religion
دنيا|dunya,dünya,diesseits
آخرة|akhira,achira,ahiret,jenseits
موت|maut,mawt,ölüm,mevt,tod
أجل|adschal,ecel,frist
قبر|qabr,kabir,grab
برزخ|barzakh,berzah,zwischenwelt
قيامة|qiyama,qiyamah,kıyamet,auferstehung
بعث|bath,ba's,wiedererweckung
حشر|haschr,hashr,haşir,versammlung
حساب|hisab,hesap,abrechnung
ميزان|mizan,waage
صراط|sirat,sırat,brücke
حوض|haud,havz,becken
شفاعة|schafaa,shafaa,şefaat,fürsprache
جنة|dschanna,janna,jannah,cennet,paradies
نار|nar,feuer
جهنم|dschahannam,jahannam,cehennem,hölle
ثواب|thawab,sevap,belohnung
أجر|adschr,ajr,ecir,lohn
عقاب|iqab,ikab,strafe
عذاب|adhab,azab,pein
قدر|qadar,kader,qadr,vorherbestimmung
قضاء|qada,kaza,ratschluss
غيب|ghaib,ghayb,gayb,verborgenes
ملائكة|malaika,melekler,engel
ملك|malak,melek
جن|dschinn,jinn,cin
كتب|kutub,kütüb,bücher
توراة|tawrat,tevrat,thora
إنجيل|indschil,injil,incil,evangelium
زبور|zabur,zebur,psalter
صحف|suhuf,blätter
الله|allah,gott
رب|rabb,rab,herr
إله|ilah,gottheit
ربوبية|rububiyya,rububiyet,herrschaft
ألوهية|uluhiyya,ulûhiyet,göttlichkeit
أسماء الله الحسنى|asmaul husna,esmaül hüsna,asma ul husna,die schönsten namen
صفات|sifat,eigenschaften
رحمن|rahman,ar-rahman,allerbarmer
رحيم|rahim,barmherziger
غفور|ghafur,gafur
غفار|ghaffar,gaffar
تواب|tawwab,tevvab
كريم|karim,kerim
حليم|halim
عليم|alim allah,aleem
حكيم|hakim,hakîm
قدير|qadir,kadir
سميع|sami,semi
بصير|basir
لطيف|latif
ودود|wadud,vedud
وكيل|wakil,vekil
رزاق|razzaq,rezzak
شافي|schafi,şafi
صمد|samad,samed
أحد|ahad,ehad
قيوم|qayyum,kayyum
حي|hayy
قدوس|quddus,kuddüs
ملك القدوس|malikulquddus
عزيز|aziz
جبار|dschabbar,jabbar,cebbar
فاتحة|fatiha,fatihah,die eröffnende
بقرة|baqara,bakara,die kuh
آل عمران|ali imran,al imran
نساء|nisa,die frauen
مائدة|maida,maide
أنعام|anam,enam
أعراف|araf,a'raf
أنفال|anfal,enfal
يونس|yunus,jona
هود|hud
يوسف|yusuf,joseph
إبراهيم|ibrahim,abraham
حجر|hidschr,hicr
نحل|nahl,nahil
إسراء|isra
كهف|kahf,kehf,die höhle
مريم|maryam,meryem,maria
طه|taha
أنبياء|anbiya,enbiya
حج|al-hadsch
مؤمنون|muminun,müminun
نور|nur,noor,licht
فرقان|furqan,furkan,unterscheidung
شعراء|schuara,şuara
نمل|naml,neml
قصص|qasas,kasas
عنكبوت|ankabut,ankebut
روم|rum
لقمان|luqman,lokman
سجدة|as-sadschda
أحزاب|ahzab
سبأ|saba,sebe
فاطر|fatir
يس|yasin,ya-sin,yaseen
صافات|saffat
زمر|zumar,zümer
غافر|ghafir,mümin suresi
شورى|schura,shura,şura,beratung
دخان|dukhan,duhan
محمد|muhammad,muhammed
فتح|fath,fetih,sieg
حجرات|hudschurat,hujurat,hucurat
ق|qaf,kaf
ذاريات|dhariyat,zariyat
طور|tur
نجم|nadschm,najm,necm
قمر|qamar,kamer,mond
واقعة|waqia,vakia
حديد|hadid
مجادلة|mudschadila,mücadele
حشر|al-haschr
صف|saff,reihe
منافقون|munafiqun,münafikun
تغابن|taghabun,tegabün
طلاق|talaq,talak
تحريم|tahrim
ملك|mulk,mülk,herrschaftssure
قلم|qalam,kalem,schreibrohr
حاقة|haqqa,hakka
معارج|maaridsch,mearic
نوح|nuh,noah
مزمل|muzzammil,müzzemmil
مدثر|muddaththir,müddessir
قيامة|al-qiyama
إنسان|insan,mensch
مرسلات|mursalat,mürselat
نبأ|naba,nebe
نازعات|naziat
عبس|abasa,abese
تكوير|takwir,tekvir
انفطار|infitar
مطففين|mutaffifin
انشقاق|inschiqaq,inşikak
بروج|burudsch,büruc
طارق|tariq,tarık
أعلى|ala,a'la
غاشية|ghaschiya,gaşiye
بلد|balad,beled
شمس|schams,shams,şems
ليل|lail,leyl,nacht
ضحى|duha,duhâ,vormittag
شرح|scharh,inschirah,inşirah
تين|tin,feige
علق|alaq,alak
بينة|bayyina,beyyine
زلزلة|zalzala,zilzal
عاديات|adiyat
قارعة|qaria,karia
تكاثر|takathur,tekasür
همزة|humaza,hümeze
فيل|fil,elefant
قريش|quraisch,kureyş
ماعون|maun
كوثر|kauthar,kawthar,kevser
كافرون|kafirun
نصر|nasr,hilfe
مسد|masad,tebbet
فلق|falaq,felak
ناس|nas,die menschen
ليلة القدر|laylatul qadr,kadir gecesi,nacht der bestimmung
رمضان|ramadan,ramazan
عيد|id,eid,bayram,festtag
عيد الفطر|eid al-fitr,ramazan bayramı
عيد الأضحى|eid al-adha,kurban bayramı,opferfest
قربان|qurban,kurban,opfer
أضحية|udhiya,udhiyah
صدقة|sadaqa,sadaka,spende
وقف|waqf,vakıf,stiftung
فطرة رمضان|fitr,fitre,zakat al-fitr
إفطار|iftar,fastenbrechen
سحور|sahur,suhur
اعتكاف|itikaf,i'tikaf
كعبة|kaba,kaaba,kâbe
مسجد|masdschid,masjid,mescid,moschee
مسجد الحرام|masdschid al-haram,mescid-i haram
مسجد الأقصى|al-aqsa,aksa,mescid-i aksa
إسراء ومعراج|isra und miradsch
معراج|miradsch,miraj,mirac,himmelfahrt
طواف|tawaf,umrundung
سعي|sai,say
عرفة|arafa,arafat,arefe
إحرام|ihram
زمزم|zamzam,zemzem
نكاح|nikah,nikkah,eheschließung
مهر|mahr,mehir,brautgabe
أسرة|usra,familie
والدين|walidayn,valideyn,eltern
بر الوالدين|birr al-walidayn,birrul walidayn,güte zu den eltern
صلة الرحم|silat ar-rahim,sıla-i rahim,verwandtschaftspflege
أخوة|ukhuwwa,uhuvvet,brüderlichkeit
جار|dschar,komşu,nachbar
يتيم|yatim,yetim,waise
حقوق|huquq,hukuk,rechte
حق|haqq,hak,wahrheit
باطل|batil,falsches
معروف|maruf,ma'ruf,das rechte
منكر|munkar,münker,das verwerfliche
نصيحة|nasiha,nasihat,aufrichtiger rat
دعوة|dawa,dawah,davet,einladung
تبليغ|tabligh,tebliğ,verkündung
وسطية|wasatiyya,vasatiyet,mitte
استقامة|istiqama,istikamet,geradlinigkeit
ثبات|thabat,sebat,standhaftigkeit
عزم|azm,entschlossenheit
همة|himma,himmet,streben
وقت|waqt,vakit
عمر|umr,ömür,lebenszeit
عمل|amal,amel,tat,handlung
عمل صالح|amal salih,salih amel,gute tat
صالح|salih,rechtschaffen
صلاح|salah al-qalb,rechtschaffenheit
فساد|fasad,fesat,verderben
فلاح|falah,felah,erfolg
سعادة|saada,saadet,glückseligkeit
طمأنينة|tumanina,itminan,seelenruhe
سكينة|sakina,sekine,sekinet,innere ruhe
فرج|faradsch,ferec,erleichterung
يسر|yusr,yüsr,leichtigkeit
عسر|usr,schwierigkeit
حرية|hurriyya,hürriyet,freiheit
مسؤولية|masuliyya,mesuliyet,verantwortung
عهد|ahd,versprechen
ميثاق|mithaq,misak,bund
بيعة|baya,biat,treueschwur
ولاية|walaya,velayet,beistand
ولي|wali,veli
`;

const normT = s => s.toLowerCase().replace(/ı/g, "i").replace(/ß/g, "ss")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim()
  .replace(/(.)\1+/g, "$1");
const ARTIKEL = /^(al|el|ar|as|at|an|ad|az|asch|ash)[-' ]+/i;
const DICT = [];
for (const line of DICT_RAW.trim().split("\n")) {
  const [ar, names] = line.split("|");
  for (const n of names.split(",")) DICT.push({ ar, key: normT(n.replace(ARTIKEL, "")).replace(/ /g, ""), art: ARTIKEL.test(n) });
}
function lev(a, b) {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = c;
  }
  return p[b.length];
}
function lookupAr(term) {
  let t = term.replace(/[ﷺﷻ]/g, "").replace(/\s+/g, " ").trim();
  if (!t) return "";
  const art = ARTIKEL.test(t);
  t = normT(t.replace(ARTIKEL, "")).replace(/ /g, "");
  if (!t) return "";
  const max = t.length >= 8 ? 2 : t.length >= 5 ? 1 : 0;
  let best = null, bd = max + 1;
  for (const e of DICT) {
    let d = e.key === t ? (e.art === art ? -0.5 : 0) : Math.abs(e.key.length - t.length) > max ? 99 : lev(t, e.key);
    if (d > 0 && e.key[0] !== t[0]) d += 0.5;
    if (d < bd) { bd = d; best = e; }
  }
  if (!best) return "";
  return art && !best.ar.startsWith("ال") && best.ar !== "الله" && !best.ar.includes(" ") ? "ال" + best.ar : best.ar;
}

/* Zeichen-Engine: alles wird auf ein Canvas gezeichnet, Vorschau = Export. */
const FORMATS = {
  feed: { n: "Woche · Feed", h: 1350, f: "Feed" }, story: { n: "Woche · Story", h: 1920, f: "Story" },
  hl: { n: "Highlight", h: 1920, f: "Highlight" }, af: { n: "Ankündigung · Feed", h: 1350, f: "Ankuendigung-Feed" },
  as: { n: "Ankündigung · Story", h: 1920, f: "Ankuendigung-Story" }, car: { n: "Karussell", h: 1350, f: "Karussell" },
};
const W = 1080, FOOT = 108;
const FONTS = {
  roem: { n: "Römisch", f: "Cinzel", w: 700 }, klass: { n: "Klassisch", f: "Cinzel Decorative", w: 700 },
  edel: { n: "Edel", f: "Marcellus", w: 400 }, eleg: { n: "Elegant", f: "Playfair Display", w: 700, s: "italic " },
  kufi: { n: "Kufi", f: "Reem Kufi", w: 700 }, fett: { n: "Fett", f: "Anton", w: 400 },
};
const TEXTFONTS = { archivo: "Archivo", marcellus: "Marcellus", cinzel: "Cinzel" };
const fnt = (key, size) => { const f = FONTS[key] || FONTS.roem; return `${f.s || ""}${f.w} ${size}px "${f.f}"`; };
const AR = size => `700 ${size}px "Amiri"`;

/* ---------- Farben ---------- */
const SCHEMES = {
  gold: ["Gold", "#120b05", "#4a2c0d", "#e8c878", "#fbf3e2"], smaragd: ["Smaragd", "#04140f", "#10503a", "#e6cb88", "#f1f7f2"],
  nacht: ["Nachtblau", "#060b1a", "#17306a", "#e4c987", "#eef2fb"], bordeaux: ["Bordeaux", "#17060a", "#5a1423", "#e9c48a", "#fbefee"],
  tuerkis: ["Türkis", "#031519", "#0d5560", "#9fe0d8", "#eefbfa"], silber: ["Silber", "#0c0e11", "#3a424e", "#d9dee6", "#f6f8fa"],
  olive: ["Olive", "#10120a", "#3f4a1d", "#d8d28a", "#f6f6e8"], kupfer: ["Kupfer", "#140a07", "#5b2a18", "#eaa477", "#fbf0e9"],
  rose: ["Rosé", "#180c10", "#5c2c3c", "#f0bcbf", "#fdf1f1"], mitternacht: ["Mitternacht", "#030308", "#1b1840", "#c3b4f2", "#f1efff"],
  papier: ["Papier", "#f4ecdc", "#fffaf0", "#7a5312", "#2b2116"],
};
const COLOR_LABELS = { begriff: "Begriff", arab: "Arabisch", text: "Text", leise: "Leiser Text", linie: "Linien und Symbole", feld: "Schrift im Feld", bg: "Hintergrund", licht: "Licht und Ornament", fuss: "Fußleiste", fusstext: "Schrift in der Fußleiste" };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => "#" + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const alpha = (h, a) => `rgba(${rgb(h)},${a})`;
const lum = h => rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
function colors(d) {
  const [, bg, bg2, acc, text] = SCHEMES[d.schema] || SCHEMES.gold;
  const c = { bg, licht: mix(bg2, acc, .25), begriff: acc, text, leise: mix(text, bg, .25), linie: acc, feld: bg, fuss: "#eef0ea", fusstext: "#1d2a26" };
  c.arab = null;
  Object.assign(c, d.farben);
  c.bg2 = mix(c.bg, bg2, d.farben && d.farben.bg ? .4 : 1);
  if (!c.arab) { let t = .34; do c.arab = mix(c.bg, c.begriff, t += .03); while (contrast(c.arab, c.bg) < 1.7 && t < .8); }
  return c;
}

/* ---------- Designs ---------- */
const PLAN_OPTS = {
  hg: { foto: "Eigenes Foto", licht: "Dunkel mit Lichtschein", verlauf: "Verlauf", mitte: "Licht aus der Mitte", nachthimmel: "Nachthimmel", papier: "Papier" },
  motiv: { keins: "Keins", fenster: "Leuchtendes Fenster", medaillon: "Medaillon", bogen: "Bogen mit Laterne", halbmond: "Halbmond", kuppel: "Kuppel", kuppelinnen: "Kuppel von innen", portal: "Portal", laternen: "Laternen" },
  unten: { nichts: "Nichts", moschee: "Moschee", nebel: "Nebel", nebelmoschee: "Nebel und Moschee", arkaden: "Arkaden", duenen: "Dünen" },
  muster: { keins: "Keins", stern: "Sternmuster" },
  rahmen: { keiner: "Keiner", linie: "Linie", doppelt: "Doppelt", ecken: "Ecken" },
};
const P = (name, schema, hg, motiv, unten = "nichts", muster = "stern", rahmen = "keiner", strahlen = false, sterne = false) =>
  ({ name, schema, plan: { hg, motiv, unten, muster, rahmen, strahlen, sterne, glanz: true, staerke: .5 } });
const DESIGNS = {
  fenster: P("Fenster", "gold", "licht", "fenster"), ornament: P("Ornament", "smaragd", "mitte", "medaillon", "nichts", "stern", "doppelt"),
  bogen: P("Bogen", "bordeaux", "verlauf", "bogen", "nichts", "stern", "linie"), nacht: P("Nacht", "nacht", "nachthimmel", "halbmond", "moschee", "keins", "keiner", false, true),
  papier: P("Papier", "papier", "papier", "bogen", "nichts", "stern", "ecken"), kuppel: P("Kuppel", "tuerkis", "licht", "kuppel", "nichts", "stern", "keiner", true),
  portal: P("Portal", "kupfer", "licht", "portal", "nichts", "stern"), mondnacht: P("Mondnacht", "mitternacht", "nachthimmel", "halbmond", "nebelmoschee", "keins", "keiner", false, true),
  kuppelinnen: P("Kuppel innen", "gold", "mitte", "kuppelinnen", "nichts", "keins"), laternen: P("Laternen", "olive", "verlauf", "laternen", "arkaden"),
  wueste: P("Wüste", "kupfer", "nachthimmel", "halbmond", "duenen", "keins", "keiner", false, true),
};

/* ---------- Zeichenhilfen ---------- */
const mkCanvas = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.ceil(w)), height: Math.max(1, Math.ceil(h)) });
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const measureCtx = mkCanvas(1, 1).getContext("2d");
function metrics(text, font, spacing = 0) {
  measureCtx.font = font; measureCtx.letterSpacing = spacing + "px"; measureCtx.textAlign = "center";
  const m = measureCtx.measureText(text);
  return { l: m.actualBoundingBoxLeft, r: m.actualBoundingBoxRight, a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight };
}
/* Text zentriert; verkleinert sich, falls breiter als max. y = Grundlinie. */
function txt(g, s, x, y, font, color, spacing = 0, max = 0) {
  g.save(); g.font = font; g.letterSpacing = spacing + "px"; g.textAlign = "center"; g.fillStyle = color;
  const w = g.measureText(s).width;
  if (max && w > max) { g.translate(x, y); g.scale(max / w, max / w); x = y = 0; }
  g.fillText(s, x, y); g.restore();
  return max ? Math.min(w, max) : w;
}
function diamond(g, x, y, r, color) { g.fillStyle = color; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.fill(); }
function line(g, x1, y1, x2, y2, color, w = 2) { g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
function glow(g, x, y, r, color, a) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, alpha(color, a)); gr.addColorStop(1, alpha(color, 0));
  g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
}
/* Spitzbogen: unten links nach unten rechts */
function archPath(g, cx, top, w, h) {
  const x0 = cx - w / 2, x1 = cx + w / 2, s = top + Math.min(h * .45, w * .7);
  g.beginPath(); g.moveTo(x0, top + h); g.lineTo(x0, s);
  g.bezierCurveTo(x0, top + (s - top) * .45, cx - w * .2, top + (s - top) * .2, cx, top);
  g.bezierCurveTo(cx + w * .2, top + (s - top) * .2, x1, top + (s - top) * .45, x1, s);
  g.lineTo(x1, top + h); g.closePath();
}
function starShape(g, x, y, r) {
  g.beginPath();
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r * .76 : r; g[i ? "lineTo" : "moveTo"](x + q * Math.cos(a), y + q * Math.sin(a)); }
  g.closePath();
}
function lattice(g, x0, y0, x1, y1, step, color, width) {
  g.strokeStyle = color; g.lineWidth = width;
  for (let y = y0; y < y1 + step; y += step) for (let x = x0; x < x1 + step; x += step) {
    starShape(g, x, y, step * .36); g.stroke();
    g.beginPath(); g.moveTo(x + step * .36, y); g.lineTo(x + step * .64, y); g.moveTo(x, y + step * .36); g.lineTo(x, y + step * .64); g.stroke();
  }
}
function lantern(g, cx, top, s, chain, c) {
  line(g, cx, top - chain, cx, top, alpha(c.linie, .7), 2);
  glow(g, cx, top + s * .6, s * 1.6, c.begriff, .35);
  g.fillStyle = c.linie; g.beginPath(); g.moveTo(cx - s * .28, top + s * .25); g.quadraticCurveTo(cx, top - s * .1, cx + s * .28, top + s * .25); g.fill();
  g.fillStyle = alpha(mix(c.begriff, "#ffffff", .45), .95);
  g.beginPath(); g.moveTo(cx - s * .25, top + s * .28); g.lineTo(cx + s * .25, top + s * .28); g.lineTo(cx + s * .38, top + s * .62); g.lineTo(cx + s * .2, top + s); g.lineTo(cx - s * .2, top + s); g.lineTo(cx - s * .38, top + s * .62); g.closePath(); g.fill();
  g.strokeStyle = mix(c.bg, c.linie, .5); g.lineWidth = s * .04; g.stroke();
  line(g, cx, top + s * .28, cx, top + s, g.strokeStyle, s * .035);
  diamond(g, cx, top + s * 1.12, s * .09, c.linie);
}
function crescent(g, x, y, r, c) {
  glow(g, x, y, r * 2.6, c.begriff, .25);
  const o = mkCanvas(r * 2 + 4, r * 2 + 4), h = o.getContext("2d");
  h.fillStyle = mix(c.begriff, "#ffffff", .3); h.beginPath(); h.arc(r + 2, r + 2, r, 0, 7); h.fill();
  h.globalCompositeOperation = "destination-out"; h.beginPath(); h.arc(r + 2 + r * .42, r + 2 - r * .24, r * .84, 0, 7); h.fill();
  g.drawImage(o, x - r - 2, y - r - 2);
}
function mosque(g, baseY, scale, color) {
  g.fillStyle = color; g.save(); g.translate(W / 2, baseY); g.scale(scale, scale);
  const dome = (x, y, r) => { g.beginPath(); g.moveTo(x - r, y); g.bezierCurveTo(x - r * 1.05, y - r * .8, x - r * .3, y - r * .9, x, y - r * 1.25); g.bezierCurveTo(x + r * .3, y - r * .9, x + r * 1.05, y - r * .8, x + r, y); g.fill(); line(g, x, y - r * 1.2, x, y - r * 1.5, color, 3); };
  g.fillRect(-330, -90, 660, 120); dome(0, -90, 130); dome(-210, -90, 70); dome(210, -90, 70);
  for (const x of [-400, 400, -300, 300]) { const h = Math.abs(x) > 350 ? 330 : 250; g.fillRect(x - 13, -h, 26, h + 30); g.fillRect(x - 21, -h * .72, 42, 10); g.beginPath(); g.moveTo(x - 15, -h); g.lineTo(x, -h - 60); g.lineTo(x + 15, -h); g.fill(); }
  g.restore();
}

/* Motiv in einen Kasten (top, h) zeichnen */
function motif(g, kind, top, h, c) {
  if (kind === "keins" || h < 90) return;
  const cx = W / 2, gold = c.linie, light = mix(c.begriff, "#ffffff", .5);
  g.save();
  if (kind === "fenster" || kind === "portal") {
    const w = Math.min(h * .68, 620);
    glow(g, cx, top + h * .55, h * 1.05, c.begriff, kind === "portal" ? .25 : .4);
    if (kind === "portal") for (let i = 3; i >= 1; i--) { archPath(g, cx, top - i * 6, w + i * 90, h + i * 6); g.strokeStyle = alpha(gold, .75 - i * .18); g.lineWidth = 8; g.stroke(); }
    archPath(g, cx, top, w, h);
    const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, mix(light, "#ffffff", .4)); gr.addColorStop(1, mix(c.begriff, c.bg2, .15));
    g.fillStyle = gr; g.shadowColor = c.begriff; g.shadowBlur = 50; g.fill(); g.shadowBlur = 0;
    g.save(); g.clip();
    if (kind === "fenster") lattice(g, cx - w / 2, top, cx + w / 2, top + h, w / 4.2, alpha(mix(c.bg, c.begriff, .25), .8), Math.max(2, w / 90));
    else glow(g, cx, top + h * .65, w * .7, "#ffffff", .6);
    g.restore();
    archPath(g, cx, top, w, h); g.strokeStyle = mix(c.bg, c.begriff, .3); g.lineWidth = Math.max(6, w / 28); g.stroke();
    if (kind === "fenster") { g.fillStyle = mix(c.bg, c.begriff, .3); g.fillRect(cx - w / 2 - 20, top + h - 6, w + 40, 14); }
  } else if (kind === "medaillon") {
    const r = Math.min(h / 2, 330), y = top + h / 2;
    glow(g, cx, y, r * 1.8, c.begriff, .25);
    for (const [q, a] of [[1, .9], [.9, .5], [.62, .7], [.3, .9]]) { starShape(g, cx, y, r * q); g.strokeStyle = alpha(gold, a); g.lineWidth = 3; g.stroke(); }
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.strokeStyle = alpha(gold, .45); g.lineWidth = 2; g.beginPath(); g.arc(cx + Math.cos(a) * r * .46, y + Math.sin(a) * r * .46, r * .18, 0, 7); g.stroke(); }
    diamond(g, cx, y, r * .09, gold);
  } else if (kind === "bogen") {
    const w = Math.min(h * .8, 700);
    glow(g, cx, top + h * .45, h * .8, c.begriff, .2);
    for (const [d, a] of [[0, .95], [22, .45]]) { archPath(g, cx, top + d, w - 2 * d, h - d); g.strokeStyle = alpha(gold, a); g.lineWidth = 4; g.stroke(); }
    lantern(g, cx, top + h * .4, h * .26, h * .4 - 4, c);
  } else if (kind === "halbmond") crescent(g, cx + 40, top + h * .48, Math.min(h * .34, 190), c);
  else if (kind === "kuppel") {
    const r = Math.min(h * .42, 270), y = top + h - 40;
    glow(g, cx, y - r * .7, r * 2.2, c.begriff, .3);
    const gr = g.createLinearGradient(cx - r, 0, cx + r, 0); gr.addColorStop(0, mix(c.bg, c.linie, .35)); gr.addColorStop(.45, light); gr.addColorStop(1, mix(c.bg, c.linie, .3));
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx - r, y); g.bezierCurveTo(cx - r * 1.2, y - r * .95, cx - r * .25, y - r * 1.05, cx, y - r * 1.45); g.bezierCurveTo(cx + r * .25, y - r * 1.05, cx + r * 1.2, y - r * .95, cx + r, y); g.fill();
    g.fillRect(cx - r * 1.08, y, r * 2.16, 34); line(g, cx, y - r * 1.4, cx, y - r * 1.62, gold, 5); crescent(g, cx, y - r * 1.68, r * .09, c);
    g.fillStyle = c.bg; for (let i = -4; i <= 4; i++) { archPath(g, cx + i * r * .23, y + 5, r * .12, 26); g.fill(); }
  } else if (kind === "kuppelinnen") {
    const r = Math.min(h / 2, 360), y = top + h / 2;
    glow(g, cx, y, r * 1.3, light, .55);
    for (let ring = 1; ring <= 6; ring++) {
      const rr = r * ring / 6, n = 8 + ring * 4;
      g.strokeStyle = alpha(gold, .8 - ring * .08); g.lineWidth = 2.5; g.beginPath(); g.arc(cx, y, rr, 0, 7); g.stroke();
      for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + ring * .2; g.beginPath(); g.arc(cx + Math.cos(a) * rr, y + Math.sin(a) * rr, r / 14, a - 1.6, a + 1.6); g.stroke(); }
    }
    starShape(g, cx, y, r * .14); g.fillStyle = light; g.fill();
  } else if (kind === "laternen") {
    const s = Math.min(h * .3, 180);
    for (const [dx, t, k] of [[-270, .28, .8], [0, .48, 1.15], [270, .2, .7]]) lantern(g, cx + dx, top + h * t, s * k, h * t + 200, c);
  }
  g.restore();
}

const bgImages = {};
function background(g, H, plan, c, art, photo) {
  g.fillStyle = c.bg; g.fillRect(0, 0, W, H);
  const cy = art.top + art.h * .55;
  if (plan.hg === "foto" && photo) {
    const k = Math.max(W / photo.width, H / photo.height);
    g.drawImage(photo, (W - photo.width * k) / 2, (H - photo.height * k) / 2, photo.width * k, photo.height * k);
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, alpha(c.bg, .35)); gr.addColorStop(.55, alpha(c.bg, .82)); gr.addColorStop(1, alpha(c.bg, .95));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  } else if (plan.hg === "verlauf") {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c.bg2); gr.addColorStop(.75, c.bg); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  } else if (plan.hg === "mitte") glow(g, W / 2, H * .45, H * .6, c.bg2, 1);
  else if (plan.hg === "nachthimmel") { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c.bg); gr.addColorStop(.7, c.bg2); gr.addColorStop(1, c.bg); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  else if (plan.hg === "papier") {
    glow(g, W / 2, H * .35, H * .75, c.bg2, 1);
    const r = rnd(7); g.fillStyle = alpha(c.linie, .08); for (let i = 0; i < 6000; i++) g.fillRect(r() * W, r() * H, 2, 2);
  } else glow(g, W / 2, cy, H * .55, c.bg2, 1);
  if (plan.muster === "stern") { g.save(); lattice(g, 0, 0, W, H, 120, alpha(c.licht, .14 * plan.staerke), 2); g.restore(); }
  if (plan.strahlen) for (let i = -4; i <= 4; i++) {
    const a = Math.PI / 2 + i * .23, gr = g.createRadialGradient(W / 2, art.top, 0, W / 2, art.top, H * .7);
    gr.addColorStop(0, alpha(c.licht, .16)); gr.addColorStop(1, alpha(c.licht, 0)); g.fillStyle = gr;
    g.beginPath(); g.moveTo(W / 2, art.top); g.lineTo(W / 2 + Math.cos(a - .05) * H, art.top + Math.sin(a - .05) * H); g.lineTo(W / 2 + Math.cos(a + .05) * H, art.top + Math.sin(a + .05) * H); g.fill();
  }
  const r = rnd(11);
  if (plan.sterne) for (let i = 0; i < 90; i++) { g.fillStyle = alpha(c.text, r() * .5 + .1); g.beginPath(); g.arc(r() * W, r() * H * .55, r() * 2 + .5, 0, 7); g.fill(); }
  if (plan.glanz) for (let i = 0; i < 70; i++) { g.fillStyle = alpha(mix(c.licht, "#ffffff", .5), r() * .35); g.beginPath(); g.arc(W / 2 + (r() - .5) * 700, cy + (r() - .2) * art.h * .8, r() * 2.2, 0, 7); g.fill(); }
}
function foreground(g, H, plan, c) {
  const base = H - FOOT, dark = mix(c.bg, "#000000", lum(c.bg) > .4 ? .08 : .45), u = plan.unten;
  if (u === "moschee" || u === "nebelmoschee") { g.save(); g.globalAlpha = .55; mosque(g, base, H > 1500 ? .95 : .75, u === "moschee" ? dark : mix(c.bg, c.licht, .4)); g.restore(); }
  if (u === "nebel" || u === "nebelmoschee") { const gr = g.createLinearGradient(0, base - 320, 0, base); gr.addColorStop(0, alpha(c.bg2, 0)); gr.addColorStop(1, alpha(mix(c.bg2, c.text, .2), .65)); g.fillStyle = gr; g.fillRect(0, base - 320, W, 320); }
  if (u === "arkaden") { g.save(); g.globalAlpha = .16; for (let i = 0; i < 5; i++) { archPath(g, 108 + i * 216, base - 150, 180, 155); g.strokeStyle = c.linie; g.lineWidth = 6; g.stroke(); } g.restore(); }
  if (u === "duenen") for (const [y, t, p] of [[170, .28, 0], [110, .16, 300], [60, .06, 640]]) {
    g.fillStyle = mix(c.bg, c.licht, t); g.beginPath(); g.moveTo(0, base); g.lineTo(0, base - y * .7);
    g.bezierCurveTo(p + 100, base - y * 1.5, p + 350, base - y * .2, W, base - y * .8); g.lineTo(W, base); g.fill();
  }
}
function frame(g, H, plan, c) {
  if (plan.rahmen === "keiner") return;
  const m = 28, b = H - FOOT - 24; g.strokeStyle = alpha(c.linie, .7); g.lineWidth = 2;
  if (plan.rahmen === "ecken") for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, b, 1, -1], [W - m, b, -1, -1]]) { g.lineWidth = 4; g.beginPath(); g.moveTo(x, y + sy * 90); g.lineTo(x, y); g.lineTo(x + sx * 90, y); g.stroke(); diamond(g, x + sx * 16, y + sy * 16, 8, c.linie); }
  else { g.strokeRect(m, m, W - 2 * m, b - m); if (plan.rahmen === "doppelt") g.strokeRect(m + 10, m + 10, W - 2 * m - 20, b - m - 20); }
}
/* Fußleiste als fertiges Bild: exakt wie auf den echten Flyern (Logos, Adresse, Instagram) */
function footer(g, H, c, img) {
  const y = H - FOOT;
  g.fillStyle = "#fff"; g.fillRect(0, y, W, FOOT); g.fillStyle = c.linie; g.fillRect(0, y - 4, W, 4);
  if (!img) return;
  const k = Math.min(W / img.width, FOOT / img.height);
  g.drawImage(img, (W - img.width * k) / 2, y + (FOOT - img.height * k) / 2, img.width * k, img.height * k);
}

/* ---------- Begriff + arabischer Schatten ---------- */
/* Lateinische Zeilen setzen: {lines, size, w, a(über Zeile 1 Grundlinie), d, lh, sal} */
function fitTerm(term, fontKey, maxSize, maxW, lineF) {
  const sal = (term.match(/[ﷺﷻ]/g) || []).join("");
  const clean = term.replace(/[ﷺﷻ]/g, "").trim().toLocaleUpperCase("de");
  const probe = 200, salW = sal ? metrics(sal, AR(probe * .42)).w + 10 : 0;
  const sizeFor = ls => Math.min(maxSize, probe * maxW / Math.max(...ls.map((l, i) => metrics(l, fnt(fontKey, probe)).w + (i === ls.length - 1 ? 2 * salW : 0))));
  let options;
  if (clean.includes("\n")) options = [clean.split("\n").map(s => s.trim()).filter(Boolean)];
  else {
    options = [[clean]];
    for (const m of clean.matchAll(/[ -]+/g)) options.push([clean.slice(0, m.index + (m[0].includes("-") ? 1 : 0)).trim(), clean.slice(m.index + m[0].length).trim()]);
  }
  const scored = options.map(ls => ({ ls, size: sizeFor(ls), bal: Math.max(...ls.map(l => l.length)) }));
  let best = scored[0];
  if (best.size < maxSize * .72) for (const s of scored.slice(1)) if (s.size > best.size * 1.12 || (best.ls.length > 1 && (s.size > best.size || (s.size === best.size && s.bal < best.bal)))) best = s;
  const size = best.size, font = fnt(fontKey, size);
  const ms = best.ls.map(l => metrics(l, font));
  const cap = metrics("H", font).a, lh = Math.max(size * lineF, cap * 1.15);
  return {
    lines: best.ls, size, font, ms, cap, lh, sal,
    w: Math.max(...ms.map(m => m.w)), a: ms[0].a, d: (best.ls.length - 1) * lh + ms[ms.length - 1].d,
  };
}
function drawTerm(g, t, x, base, color, stroke = 0) {
  g.save(); g.font = t.font; g.textAlign = "center"; g.fillStyle = color; g.letterSpacing = "0px";
  if (stroke) { g.strokeStyle = color; g.lineWidth = stroke; g.lineJoin = "round"; }
  t.lines.forEach((l, i) => { if (stroke) g.strokeText(l, x, base + i * t.lh); g.fillText(l, x, base + i * t.lh); });
  if (t.sal) {
    const last = t.lines.length - 1, s = t.size * .42, sw = metrics(t.sal, AR(s)).w;
    g.font = AR(s); const px = x + t.ms[last].r + 8 + sw / 2, py = base + last * t.lh - t.cap * .55;
    if (stroke) g.strokeText(t.sal, px, py); g.fillText(t.sal, px, py);
  }
  g.restore();
}

const S = 0.25; /* Rastermaßstab */
const rasterCache = new Map();
/* Arabisch bei Größe 400 rastern, kleine Flächen (Punkte, Hamza, Madda) erkennen. Koordinaten relativ zur Tintenmitte. */
function rasterAr(word) {
  if (rasterCache.has(word)) return rasterCache.get(word);
  const F = 400, Q = .75, m = metrics(word, AR(F)), w = Math.ceil((m.w + 8) * Q), h = Math.ceil((m.a + m.d + 8) * Q);
  const cv = mkCanvas(w, h), g = cv.getContext("2d", { willReadFrequently: true });
  g.scale(Q, Q); g.font = AR(F); g.textAlign = "center"; g.direction = "rtl"; g.fillText(word, m.l + 4, m.a + 4);
  const data = g.getImageData(0, 0, w, h).data, seen = new Uint8Array(w * h), all = [], marks = [];
  const on = i => data[i * 4 + 3] > 127;
  const ox = w / 2, oy = h / 2;
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || !on(i)) continue;
    const stack = [i], comp = []; seen[i] = 1;
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    while (stack.length) {
      const p = stack.pop(), x = p % w, y = (p / w) | 0; comp.push([(x + .5 - ox) / Q, (y + .5 - oy) / Q, x, y]);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
        const nx = x + dx, ny = y + dy, q = ny * w + nx;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h && !seen[q] && on(q)) { seen[q] = 1; stack.push(q); }
      }
    }
    for (const pt of comp) all.push(pt);
    if (Math.max(x1 - x0 + 1, y1 - y0 + 1) / Q < F * .34) for (const pt of comp) marks.push(pt);
  }
  const res = { F, all, marks, w: m.w, h: m.a + m.d, dx: (m.r - m.l) / 2, dy: (m.d - m.a) / 2 };
  rasterCache.set(word, res);
  return res;
}
/* Latein-Maske (mit Sicherheitsabstand), Ursprung = (Mitte x, Grundlinie Zeile 1) */
function latinMask(t, margin) {
  const w = W * S, top = t.a + 700, h = (top + t.d + 700) * S;
  const cv = mkCanvas(w, h), g = cv.getContext("2d", { willReadFrequently: true });
  g.scale(S, S); drawTerm(g, t, W / 2, top, "#000", margin * 2);
  const d = g.getImageData(0, 0, cv.width, cv.height).data, bits = new Uint8Array(cv.width * cv.height);
  for (let i = 0; i < bits.length; i++) bits[i] = d[i * 4 + 3] > 60;
  return { hit: (x, y) => { const px = ((x + W / 2) * S) | 0, py = ((y + top) * S) | 0; return px >= 0 && py >= 0 && px < cv.width && bits[py * cv.width + px]; } };
}
const placeCache = new Map();
/* Lage des Arabischen relativ zum Begriff: {k (Schriftgröße/400), x, y (Tintenmitte)} */
function placeAr(t, word, room) {
  const key = [word, t.lines.join("|"), t.font, t.sal, Math.round(room / 20)].join("#");
  if (placeCache.has(key)) return placeCache.get(key);
  const r = rasterAr(word), mask = latinMask(t, 9), mid = (-t.cap + (t.lines.length - 1) * t.lh) / 2;
  const base = 1.5 * t.cap, maxW = Math.min(W - 60, t.w * .9);
  let target = base;
  if (room > 40) target = Math.max(base, Math.min(3.6 * t.cap, base + room, maxW * r.h / r.w));
  const kT = Math.min(target / r.h, (W - 60) / r.w);
  const step = Math.max(1, Math.floor(r.all.length / 700)), cols = new Map();
  const sample = r.all.filter((_, i) => i % step === 0);
  for (const p of sample) cols.set((p[0] / 16) | 0, 1);
  function evaluate(k, x, y) {
    for (const p of r.marks) if (mask.hit(x + p[0] * k, y + p[1] * k)) return null;
    let vis = 0; const seenCol = new Set();
    for (const p of sample) if (!mask.hit(x + p[0] * k, y + p[1] * k)) { vis++; seenCol.add((p[0] / 16) | 0); }
    vis /= sample.length;
    const colOk = seenCol.size / cols.size;
    if (vis < .4 || colOk < .9) return null;
    const above = Math.max(0, -t.a - (y - r.h * k / 2)), below = Math.max(0, y + r.h * k / 2 - t.d);
    const score = vis * 1.2 + colOk - Math.abs(k / kT - 1) * 2.5 - Math.abs(x) / W * 2 - Math.abs(y - mid) / t.cap * .35 - Math.max(0, mid - y) / t.cap * .9 - Math.max(0, above + below - room) / t.cap * .8;
    return { k, x, y, vis, score };
  }
  let best = null;
  const consider = c => { if (c && (!best || c.score > best.score)) best = c; };
  for (const q of [1, .93, 1.07, .85, .76]) for (let dy = -.3; dy <= 1.3; dy += .1) for (const dx of [0, -.04, .04, -.09, .09]) consider(evaluate(kT * q, dx * t.w, mid + dy * t.cap));
  if (!best) for (const q of [.9, .7, .55]) for (let dy = -2; dy <= 2.4; dy += .15) consider(evaluate(kT * q, 0, mid + dy * t.cap));
  if (best) { const b = best; for (let dx = -18; dx <= 18; dx += 6) for (let dy = -12; dy <= 12; dy += 4) consider(evaluate(b.k, b.x + dx, b.y + dy)); }
  if (!best) best = { k: kT * .7, x: 0, y: t.d + r.h * kT * .35 + 12, vis: 1, score: 0 };
  placeCache.set(key, best);
  return best;
}
/* Ganzer Begriffsblock: Maße inkl. Arabisch. draw(g, grundlinie) */
function termBlock(ctx, maxSize, room, fontKey, tune) {
  const { week, c } = ctx;
  const t = fitTerm(week.begriff || "Begriff", fontKey, maxSize * (tune.ts || 1), 960 * Math.max(1, Math.min(1.08, tune.ts || 1)), week.design.zeile);
  const word = week.ar.trim();
  if (!word) return { t, top: t.a, bot: t.d, draw: (g, y) => drawTerm(g, t, W / 2, y, c.begriff) };
  const r = rasterAr(word), p = placeAr(t, word, room);
  const k = p.k * (tune.as || 1), x = p.x + (tune.ax || 0), y = p.y + (tune.ay || 0);
  if (tune.as || tune.ax || tune.ay) {
    const mask = latinMask(t, 2);
    if (r.marks.some(q => mask.hit(x + q[0] * k, y + q[1] * k))) ctx.warn("Arabisch: ein Punkt oder Zeichen wird vom Begriff verdeckt.");
  }
  ctx.term = { t, word, k, x, y, rf: r.F, rdx: r.dx, rdy: r.dy };
  return {
    t, top: Math.max(t.a, -(y - r.h * k / 2)), bot: Math.max(t.d, y + r.h * k / 2),
    draw(g, base) {
      g.save(); g.font = AR(k * r.F); g.textAlign = "center"; g.direction = "rtl"; g.fillStyle = c.arab; g.globalAlpha = week.design.deck;
      g.fillText(word, W / 2 + x - r.dx * k, base + y - r.dy * k); g.restore();
      drawTerm(g, t, W / 2, base, c.begriff);
    },
  };
}

/* ---------- Rich Text ---------- */
/* "**fett** __kursiv__ ==gold==" -> Wörter mit Stil */
function words(par) {
  let b = false, i = false, go = false, glue = false; const out = [];
  for (const tok of par.split(/(\*\*|__|==|\s+)/)) {
    if (tok === "**") b = !b; else if (tok === "__") i = !i; else if (tok === "==") go = !go;
    else if (/^\s+$/.test(tok)) glue = false;
    else if (tok) { out.push({ s: tok, b, i, g: go, glue }); glue = true; }
  }
  return out;
}
const wfont = (w, size, fam) => `${w.i ? "italic " : ""}${w.b ? 800 : 400} ${size}px "${fam}", "Amiri"`;
function wrap(par, size, fam, maxW) {
  const lines = [[]]; let x = 0;
  measureCtx.letterSpacing = "0px";
  for (const w of words(par)) {
    measureCtx.font = wfont(w, size, fam);
    w.w = measureCtx.measureText(w.s).width; w.sp = w.glue ? 0 : measureCtx.measureText(" ").width;
    const cur = lines[lines.length - 1];
    if (cur.length && !w.glue && x + w.sp + w.w > maxW) { lines.push([w]); x = w.w; } else { x += (cur.length ? w.sp : 0) + w.w; cur.push(w); }
  }
  return lines;
}
function drawLines(g, lines, y, size, lh, fam, c) {
  g.save(); g.textAlign = "left"; g.letterSpacing = "0px";
  for (const l of lines) {
    const total = l.reduce((s, w, i) => s + w.w + (i ? w.sp : 0), 0);
    let x = W / 2 - total / 2;
    l.forEach((w, i) => { if (i) x += w.sp; g.font = wfont(w, size, fam); g.fillStyle = w.g ? c.begriff : c.text; g.fillText(w.s, x, y); x += w.w; });
    y += lh;
  }
  g.restore();
  return y;
}

/* ---------- Sätze und Seiten ---------- */
const ABK = /(?:^|[\s(„])(?:z\.|b\.|d\.|h\.|u\.|a\.|s\.|o\.|ä\.|vgl\.|bzw\.|ca\.|etc\.|usw\.|evtl\.|ggf\.|sog\.|hz\.|bsp\.|nr\.|st\.|v\.|chr\.|\p{L}\.|\d+\.)$/iu;
function sentences(par) {
  const out = []; let cur = "";
  for (const part of par.split(/(?<=[.!?…]["“”')\]*_=]*)\s+/)) {
    cur += (cur ? " " : "") + part;
    const open = ["**", "__", "=="].some(m => (cur.split(m).length - 1) % 2);
    if (!ABK.test(cur) && !open) { out.push(cur); cur = ""; }
  }
  if (cur) out.push(cur);
  return out;
}
const paragraphs = s => s.split(/\n+/).map(p => p.trim()).filter(Boolean);
/* Einheiten auf n Seiten verteilen, etwa gleich lang, Absatzende bevorzugt */
function distribute(units, n) {
  const total = units.reduce((s, u) => s + u.s.length, 0);
  const pages = []; let cur = [], done = 0;
  units.forEach((u, i) => {
    cur.push(u); done += u.s.length;
    const left = n - pages.length - 1, goal = total * (pages.length + 1) / n, next = units[i + 1];
    if (left > 0 && next && (done >= goal - (u.end ? total / n * .18 : 0) || done + next.s.length / 2 > goal || units.length - i - 1 <= left)) { pages.push(cur); cur = []; }
  });
  pages.push(cur);
  return pages;
}
const joinUnits = us => { const ps = [""]; for (const u of us) { ps[ps.length - 1] += (ps[ps.length - 1] ? " " : "") + u.s; if (u.end) ps.push(""); } return ps.filter(Boolean); };

/* ---------- gemeinsame Bausteine ---------- */
const block = (h, gap, draw) => ({ h, gap, draw });
function seriesBlocks(ctx, small) {
  const { fest, c, week } = ctx, key = week.design.fontReihe, out = [];
  if (!small && fest.zeile) out.push(block(24, 0, (g, y) => {
    const w = txt(g, fest.zeile, W / 2, y + 22, `800 22px "Archivo"`, c.linie, 7, 780);
    for (const s of [-1, 1]) line(g, W / 2 + s * (w / 2 + 24), y + 14, W / 2 + s * (w / 2 + 84), y + 14, alpha(c.linie, .6));
  }));
  const size = small ? 28 : 70;
  if (fest.reihe) out.push(block(size, small ? 0 : 20, (g, y) => {
    const f = small ? `800 ${size}px "Archivo"` : fnt(key, size);
    const w = txt(g, small ? fest.reihe.toLocaleUpperCase("de") : fest.reihe, W / 2, y + size * .9, f, small ? c.linie : c.text, small ? 8 : 0, 820);
    for (const s of [-1, 1]) diamond(g, W / 2 + s * (w / 2 + 28), y + size * .58, small ? 6 : 9, c.linie);
  }));
  return out;
}
function placeBlock(ctx, gap = 18) {
  const { fest, c } = ctx;
  return block(30, gap, (g, y) => {
    const f1 = `800 27px "Archivo"`, f2 = `400 27px "Archivo"`;
    const w1 = metrics(fest.moschee, f1).w, rest = fest.adresse ? "  ·  " + fest.adresse : "";
    measureCtx.font = f2; const w2 = measureCtx.measureText(rest).width;
    const total = 38 + w1 + w2, k = Math.min(1, 980 / total);
    g.save(); g.translate(W / 2 - total * k / 2, y + 26); g.scale(k, k);
    g.strokeStyle = c.linie; g.lineWidth = 2.5; g.beginPath(); g.arc(12, -14, 10, Math.PI * .8, Math.PI * .2); g.lineTo(12, 5); g.closePath(); g.stroke(); g.beginPath(); g.arc(12, -14, 3.5, 0, 7); g.stroke();
    g.textAlign = "left"; g.font = f1; g.fillStyle = c.text; g.fillText(fest.moschee, 38, 0); g.font = f2; g.fillStyle = c.leise; g.fillText(rest, 38 + w1, 0); g.restore();
  });
}
function audienceBlock(ctx, gap = 22) {
  const { fest, c } = ctx;
  const parts = [fest.ziel1, fest.ziel2].filter(Boolean);
  if (!parts.length) return block(0, 0, () => {});
  return block(56, gap, (g, y) => {
    const f = `800 22px "Archivo"`, s = parts.join("   ◆   ");
    measureCtx.font = f; measureCtx.letterSpacing = "3px";
    const w = Math.min(980, measureCtx.measureText(s).width + 56);
    g.fillStyle = c.linie; g.beginPath(); g.roundRect(W / 2 - w / 2, y, w, 56, 28); g.fill();
    txt(g, s, W / 2, y + 36, f, c.feld, 3, w - 40);
  });
}
function drawQR(g, link, x, y, size) {
  if (!window.qrcode) return false;
  const q = window.qrcode(0, "M"); q.addData(link); q.make();
  const n = q.getModuleCount(), m = size / (n + 4);
  g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x, y, size, size, 10); g.fill(); g.fillStyle = "#111";
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(x + (k + 2) * m, y + (r + 2) * m, m + .5, m + .5);
  return true;
}
const dateDE = iso => iso ? iso.split("-").reverse().join(".") : "";
const WEEKDAYS = ["SONNTAG", "MONTAG", "DIENSTAG", "MITTWOCH", "DONNERSTAG", "FREITAG", "SAMSTAG"];
const weekday = iso => WEEKDAYS[new Date(iso + "T12:00").getDay()] || "";

function newPage(ctx, fmt, art, tune) {
  const H = FORMATS[fmt].h, cv = mkCanvas(W, H), g = cv.getContext("2d");
  const { c, week } = ctx, plan = week.design.plan;
  const scaled = { top: art.top + (tune.iy || 0), h: art.h * (tune.is || 1) };
  background(g, H, plan, c, scaled, ctx.photo);
  foreground(g, H, plan, c);
  motif(g, plan.motiv, scaled.top, scaled.h, c);
  frame(g, H, plan, c);
  return { cv, g, H };
}
function finishPage(ctx, fmt, g, H) {
  if (ctx.week.bism[fmt]) txt(g, "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", W / 2, H > 1500 ? 118 : 84, AR(H > 1500 ? 50 : 40), ctx.c.linie);
  footer(g, H, ctx.c, ctx.logo);
}

/* ---------- Wochenflyer ---------- */
function renderWeek(ctx, fmt, tune) {
  const { fest, week, c } = ctx, story = FORMATS[fmt].h > 1500, H = FORMATS[fmt].h;
  const bism = week.bism[fmt], topPad = bism ? (story ? 150 : 105) : 48;
  const qr = fest.qr && window.qrcode;
  const make = (maxSize, room) => {
    const term = termBlock(ctx, maxSize, room, week.design.fontBegriff, tune);
    const list = week.akt ? [] : [...seriesBlocks(ctx), block(24, 30, (g, y) => txt(g, fest.ueber, W / 2, y + 22, `800 22px "Archivo"`, c.linie, 7, 900))];
    const referent = week.referent || (week.akt ? "" : fest.referent);
    list.push(block(term.top + term.bot, 24, (g, y) => term.draw(g, y + term.top + (tune.ty || 0))));
    if (week.unter.trim()) {
      const lines = paragraphs(week.unter).flatMap(p => wrap(p, 30, ctx.textFont, 860));
      list.push(block(lines.length * 40, 14, (g, y) => drawLines(g, lines, y + 30, 30, 40, ctx.textFont, c)));
    }
    list.push(block(20, 26, (g, y) => { for (const s of [-1, 1]) line(g, W / 2 + s * 26, y + 10, W / 2 + s * 170, y + 10, alpha(c.linie, .65)); diamond(g, W / 2, y + 10, 9, c.linie); }));
    const zusatz = week.uhrZusatz.trim();
    list.push(block(zusatz ? 130 : 96, 26, (g, y) => {
      const cols = [[weekday(week.datum) || "DATUM", dateDE(week.datum)], ["UHRZEIT", week.uhr ? week.uhr + " UHR" : ""]].filter(x => x[1]);
      const xs = cols.length > 1 ? [W / 2 - 200, W / 2 + 200] : [W / 2];
      if (cols.length > 1) line(g, W / 2, y + 4, W / 2, y + (zusatz ? 126 : 94), alpha(c.linie, .8));
      for (const [i, [label, val]] of cols.entries()) {
        const x = xs[i];
        txt(g, label, x, y + 24, `800 21px "Archivo"`, c.linie, 6, 370);
        txt(g, val, x, y + 90, `400 62px "Anton"`, c.text, 1, 370);
      }
      if (zusatz) txt(g, zusatz, xs[xs.length - 1], y + 124, `600 25px "Archivo"`, c.leise, 0, 370);
    }));
    if (referent) list.push(block(34, 30, (g, y) => {
      const f1 = `400 31px "Archivo"`, f2 = `800 31px "Archivo"`;
      measureCtx.letterSpacing = "0px"; measureCtx.font = f1; const a = measureCtx.measureText("mit ").width; measureCtx.font = f2; const b = measureCtx.measureText(referent).width;
      g.save(); g.textAlign = "left"; g.font = f1; g.fillStyle = c.leise; g.fillText("mit ", W / 2 - (a + b) / 2, y + 28); g.font = f2; g.fillStyle = c.text; g.fillText(referent, W / 2 - (a + b) / 2 + a, y + 28); g.restore();
    }));
    const pctx = { ...ctx, fest: { ...fest, ...(week.ort ? { moschee: week.ort, adresse: "" } : {}), ...(week.akt ? { ziel1: "" } : {}) } };
    list.push(placeBlock(pctx), audienceBlock(pctx));
    if (qr) list.push(block(130, 18, (g, y) => drawQR(g, fest.qr, W / 2 - 65, y, 130)));
    return { list, term };
  };
  const avail = H - FOOT - topPad - 34;
  const minArt = week.design.plan.motiv === "keins" ? 30 : story ? 430 : 210;
  const sum = (l, f) => l.reduce((s, b) => s + b.h + b.gap * f, 0);
  let maxSize = story ? 232 : 210, m = make(maxSize, 0), gf = 1;
  /* Freien Platz in den arabischen Schatten geben */
  const spare = avail - sum(m.list, 1) - (story ? 600 : 330);
  if (spare > 40) m = make(maxSize, spare);
  while (sum(m.list, gf) > avail - minArt && gf > .4) gf -= .05;
  /* Lieber Bild verkleinern als den Begriff */
  while (sum(m.list, gf) > avail && maxSize > 60) m = make(maxSize -= 8, 0);
  const contentH = sum(m.list, gf);
  const artH = Math.min(avail - contentH - 36, story ? 700 : 460);
  const free = avail - contentH;
  const art = { top: topPad + Math.max(0, (free - 36 - artH) / 2), h: Math.max(0, artH) };
  const { cv, g } = newPage(ctx, fmt, art, tune);
  let y = H - FOOT - 34 - contentH - Math.max(0, free - 36 - artH) / 3 + (tune.cy || 0);
  for (const b of m.list) { y += b.gap * gf; b.draw(g, y); y += b.h; }
  finishPage(ctx, fmt, g, H);
  if (sum(m.list, gf) > avail) ctx.warn("Zu viel Inhalt für dieses Format, bitte kürzen.");
  if (m.term.t.size < 90) ctx.warn("Der Begriff ist sehr lang und wird klein. Ein Zeilenumbruch kann helfen.");
  return { canvas: cv, term: m.term, size: m.term.t.size };
}

/* ---------- Highlight ---------- */
const STAGES = [{ art: 560 }, { art: 420 }, { art: 250 }];
function hlContent(ctx, paras, size, first, last) {
  const { week, c } = ctx, parts = [];
  const lh = Math.round(size * 1.42);
  if (first && week.formen.trim()) parts.push({ h: 62, gap: 6, draw: (g, y) => txt(g, week.formen.trim(), W / 2, y + 40, AR(38), c.begriff, 0, 900) });
  paras.forEach(p => { const lines = wrap(p, size, ctx.textFont, 890); parts.push({ h: lines.length * lh, gap: 18, draw: (g, y) => drawLines(g, lines, y + size, size, lh, ctx.textFont, c) }); });
  if (last && !week.versAus && (week.versAr.trim() || week.versDe.trim())) {
    const ar = week.versAr.trim() ? wrap(week.versAr, 42, "Amiri", 880) : [];
    const de = week.versDe.trim() ? wrap("__" + week.versDe.trim().replace(/__/g, "") + "__", 27, ctx.textFont, 860) : [];
    parts.push({
      h: 20 + ar.length * 74 + de.length * 38 + (week.versQ ? 42 : 0), gap: 24, draw(g, y) {
        diamond(g, W / 2, y, 7, c.linie); for (const s of [-1, 1]) line(g, W / 2 + s * 20, y, W / 2 + s * 120, y, alpha(c.linie, .6));
        y += 20;
        if (ar.length) { g.save(); g.direction = "rtl"; g.textAlign = "center"; g.font = AR(42); g.fillStyle = c.begriff; ar.forEach((l, i) => g.fillText(l.map(w => w.s).join(" "), W / 2, y + 50 + i * 74)); g.restore(); y += ar.length * 74; }
        y = drawLines(g, de, y + 30, 27, 38, ctx.textFont, { ...c, text: c.leise }) - 30;
        if (week.versQ) txt(g, week.versQ.toLocaleUpperCase("de"), W / 2, y + 36, `800 20px "Archivo"`, c.linie, 5, 860);
      },
    });
  }
  return { parts, h: parts.reduce((s, p, i) => s + p.h + (i ? p.gap : 0), 0) };
}
function renderHighlight(ctx, tune) {
  const { week, c } = ctx, H = 1920, topPad = week.bism.hl ? 150 : 56;
  const paras = paragraphs(week.bedeutung);
  const chars = week.bedeutung.length + week.versAr.length + week.versDe.length;
  let stage = chars < 320 ? 0 : chars < 700 ? 1 : 2;
  const head = seriesBlocks(ctx, true);
  const geom = st => {
    const room = [360, 180, 0][st];
    const term = termBlock(ctx, 205, room, week.design.fontBegriff, tune);
    const art = { top: topPad, h: STAGES[st].art };
    const termY = art.top + art.h + 28 + (head[0]?.h || 0) + 36;
    /* Kasten beginnt je Stufe an fester Stelle */
    const boxY = termY + term.top + term.bot + 34;
    return { term, art, termY, boxY, room: H - FOOT - 30 - boxY - 96 };
  };
  const fits = (gm, ps, size, i, n) => hlContent(ctx, ps, size, i === 0, i === n - 1).h <= gm.room;
  const userSize = tune.fs ? Math.round(32 * tune.fs) : 0;
  let gm, pages, size;
  for (; ; stage++) {
    gm = geom(stage);
    size = userSize || [32, 29].find(s => fits(gm, paras, s, 0, 1));
    if (size && fits(gm, paras, size, 0, 1)) { pages = [paras]; break; }
    if (stage === 2) break;
  }
  if (!pages) {
    size = userSize || 32;
    const units = paras.flatMap(p => sentences(p).map((s, i, a) => ({ s, end: i === a.length - 1 })));
    for (let n = 2; n <= 12; n++) {
      pages = distribute(units, n).map(joinUnits);
      if (pages.every((ps, i) => fits(gm, ps, size, i, pages.length))) break;
    }
    if (!pages.every((ps, i) => fits(gm, ps, size, i, pages.length))) ctx.warn("Highlight: ein Satz oder Vers ist zu lang für eine Seite.");
    else ctx.warn(`Highlight hat ${pages.length} Seiten.`);
  }
  const canvases = pages.map((ps, i) => {
    const { cv, g } = newPage(ctx, "hl", gm.art, tune);
    let y = gm.art.top + gm.art.h + 28;
    head[0]?.draw(g, y);
    gm.term.draw(g, gm.termY + gm.term.top + (tune.ty || 0));
    const content = hlContent(ctx, ps, size, i === 0, i === pages.length - 1);
    const by = gm.boxY + (tune.cy || 0), bh = H - FOOT - 30 - by;
    g.fillStyle = alpha(c.bg, lum(c.bg) > .4 ? .7 : .55); g.strokeStyle = alpha(c.linie, .45); g.lineWidth = 2;
    g.beginPath(); g.roundRect(50, by, W - 100, bh, 26); g.fill(); g.stroke();
    txt(g, pages.length > 1 ? `BEDEUTUNG · ${i + 1}/${pages.length}` : "BEDEUTUNG", W / 2, by + 48, `800 22px "Archivo"`, c.linie, 8);
    y = by + 76 + Math.max(0, (bh - 96 - content.h) / 2) * (pages.length > 1 ? 0 : .6);
    content.parts.forEach((p, k) => { if (k) y += p.gap; p.draw(g, y); y += p.h; });
    finishPage(ctx, "hl", g, H);
    return cv;
  });
  return { canvases, term: gm.term, size, stage };
}

/* ---------- Karussell ---------- */
function renderCarousel(ctx, tune) {
  const { week, c } = ctx, H = 1350;
  const title = renderWeek(ctx, "car", tune).canvas;
  const paras = paragraphs(week.bedeutung);
  if (!paras.length) { ctx.warn("Karussell: ohne Bedeutung gibt es nur die Titelfolie."); return { canvases: [title] }; }
  const term = termBlock(ctx, 150, 0, week.design.fontBegriff, tune);
  const top = week.bism.car ? 120 : 60, termY = top + 70 + term.top, textTop = termY + term.bot + 40, room = H - FOOT - 50 - textTop;
  const lines = (p, s) => wrap(p, s, ctx.textFont, 880);
  const fit = (p, s) => lines(p, s).length * s * 1.45 <= room;
  let size = 44;
  while (size >= 34 && !paras.every(p => fit(p, size))) size -= 2;
  let slides = paras;
  if (size < 34) {
    size = 36;
    slides = paras.flatMap(p => {
      if (fit(p, size)) return [p];
      const units = sentences(p).map(s => ({ s, end: false }));
      for (let n = 2; ; n++) {
        const parts = distribute(units, n).map(u => joinUnits(u).join(" "));
        if (parts.every(x => fit(x, size))) return parts;
        if (n >= units.length) { ctx.warn("Karussell: ein Satz ist zu lang für eine Folie."); return parts; }
      }
    });
  }
  const canvases = [title, ...slides.map((p, i) => {
    const { cv, g } = newPage(ctx, "car", { top: 0, h: 0 }, {});
    seriesBlocks(ctx, true)[0]?.draw(g, top);
    term.draw(g, termY);
    const ls = lines(p, size), lh = size * 1.45;
    drawLines(g, ls, textTop + Math.max(0, (room - ls.length * lh) / 2) + size, size, lh, ctx.textFont, c);
    txt(g, `${i + 2} / ${slides.length + 1}`, W / 2, H - FOOT - 24, `600 22px "Archivo"`, c.leise, 3);
    finishPage(ctx, "car", g, H);
    return cv;
  })];
  return { canvases, size };
}

/* ---------- Ankündigung ---------- */
function splitName(name, key) {
  const ws = name.trim().split(/\s+/);
  let best = null;
  for (let mask = 0; mask < 1 << Math.max(0, ws.length - 1); mask++) {
    const ls = [ws[0]];
    for (let i = 1; i < ws.length; i++) if (mask >> (i - 1) & 1) ls.push(ws[i]); else ls[ls.length - 1] += " " + ws[i];
    if (ls.length > 4) continue;
    const widths = ls.map(l => metrics(l, fnt(key, 100)).w), size = Math.min(230, 100 * 940 / Math.max(...widths), 640 / (ls.length * 1.12));
    const score = size - (Math.max(...widths) - Math.min(...widths)) * .02;
    if (!best || score > best.score) best = { ls, size, score };
    if (ws.length > 10) break;
  }
  return best;
}
function renderAnnounce(ctx, fmt, tune) {
  const { fest, week, c } = ctx, H = FORMATS[fmt].h, story = H > 1500;
  const topPad = week.bism[fmt] ? (story ? 150 : 108) : 56;
  const key = week.design.fontAnk, n = splitName(fest.reihe || "VORTRAGSREIHE", key), size = n.size * (tune.ts || 1);
  const list = [
    block(62, 0, (g, y) => {
      const f = `800 26px "Archivo"`, items = [fest.ankA, fest.ankB].filter(Boolean);
      measureCtx.font = f; measureCtx.letterSpacing = "4px";
      const ws = items.map(s => measureCtx.measureText(s).width + 56), total = ws.reduce((a, b) => a + b, 0) + 24 * (ws.length - 1), k = Math.min(1, 980 / total);
      let x = W / 2 - total * k / 2;
      items.forEach((s, i) => {
        const w = ws[i] * k; g.strokeStyle = c.linie; g.lineWidth = 2.5; g.beginPath(); g.roundRect(x, y, w, 62, 31);
        if (!i) { g.fillStyle = c.linie; g.fill(); } g.stroke();
        txt(g, s, x + w / 2, y + 40, f, i ? c.linie : c.feld, 4, w - 30); x += w + 24 * k;
      });
    }),
    block(24, 40, (g, y) => txt(g, fest.zeile, W / 2, y + 22, `800 22px "Archivo"`, c.linie, 7, 940)),
    block(n.ls.length * size * 1.12, 20, (g, y) => n.ls.forEach((l, i) => txt(g, l, W / 2, y + size * .95 + i * size * 1.12, fnt(key, size), i === n.ls.length - 1 ? c.begriff : c.text, 0, 1000))),
    block(20, 30, (g, y) => { for (const s of [-1, 1]) line(g, W / 2 + s * 26, y + 10, W / 2 + s * 170, y + 10, alpha(c.linie, .65)); diamond(g, W / 2, y + 10, 9, c.linie); }),
    block(72, 26, (g, y) => txt(g, "JEDEN " + (weekday(week.datum) || "DONNERSTAG"), W / 2, y + 66, `400 70px "Anton"`, c.text, 2, 940)),
    block(30, 16, (g, y) => txt(g, [fest.sprache, week.uhr ? week.uhr + " UHR" : ""].filter(Boolean).join("  ·  "), W / 2, y + 28, `800 28px "Archivo"`, c.linie, 6, 940)),
  ];
  if (fest.hinweis) list.push(block(34, 16, (g, y) => txt(g, fest.hinweis, W / 2, y + 28, `400 28px "Archivo"`, c.leise, 0, 940)));
  list.push(placeBlock(ctx, 40), audienceBlock(ctx, 28));
  const sum = f => list.reduce((s, b) => s + b.h + b.gap * f, 0);
  const avail = H - FOOT - topPad - 36;
  let gf = 1; while (sum(gf) > avail && gf > .25) gf -= .05;
  const free = avail - sum(gf), artH = Math.min(free - 40, story ? 640 : 330);
  const { cv, g } = newPage(ctx, fmt, { top: topPad + Math.max(0, free - 40 - artH) / 2, h: Math.max(0, artH) }, tune);
  let y = H - FOOT - 36 - sum(gf) - Math.max(0, free - 40 - artH) / 3 + (tune.cy || 0);
  for (const b of list) { y += b.gap * gf; b.draw(g, y); y += b.h; }
  finishPage(ctx, fmt, g, H);
  if (free < 0) ctx.warn("Zu viel Inhalt für dieses Format.");
  return { canvas: cv };
}

/* Einstieg: {canvases, warnings} */
function renderFormat(fmt, week, fest, assets) {
  const warnings = [], d = week.design;
  const c = colors(d);
  const ctx = { week, fest, c, textFont: TEXTFONTS[d.fontText] || "Archivo", photo: assets.photo, logo: assets.logo, warn: s => warnings.includes(s) || warnings.push(s) };
  const tune = { ...(week.tune.alle || {}), ...(week.tune[fmt] || {}) };
  if (!week.begriff.trim() && fmt !== "af" && fmt !== "as") ctx.warn("Begriff fehlt.");
  else if (!week.akt && !week.ar.trim() && fmt !== "af" && fmt !== "as") ctx.warn("Das arabische Wort fehlt.");
  let r;
  if (fmt === "hl") { r = renderHighlight(ctx, tune); if (!week.bedeutung.trim()) ctx.warn("Bedeutung fehlt."); }
  else if (fmt === "car") r = renderCarousel(ctx, tune);
  else if (fmt === "af" || fmt === "as") r = renderAnnounce(ctx, fmt, tune);
  else r = renderWeek(ctx, fmt, tune);
  return { ...r, canvases: r.canvases || [r.canvas], warnings, geo: ctx.term };
}

/* Zustand, Oberfläche, Befehle, Speicher, Export. */
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const clone = o => JSON.parse(JSON.stringify(o));
const LS = "flyer-v2", LS_IMG = "flyer-bilder", LS_ARCH = "flyer-wochen", LS_KEY = "flyer-apikey";
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } } };

const FEST0 = {
  zeile: "", reihe: "", ueber: "BEGRIFF DER WOCHE:", referent: "Muhammed Taşkın Hoca",
  moschee: "Mescid-i Aksa Camii", adresse: "Borstelmannsweg 68, 20537 Hamburg", ziel1: "", ziel2: "",
  tag: "4", uhr: "19:30", ankA: "AB SOFORT", ankB: "JEDEN DONNERSTAG", sprache: "DEUTSCH", hinweis: "Jede Woche im aktuellen Flyer", qr: "",
};
const designFor = id => {
  const d = DESIGNS[id] || data?.designs[id] || DESIGNS.fenster;
  return { id: DESIGNS[id] || data?.designs[id] ? id : "fenster", schema: d.schema, plan: clone(d.plan), farben: clone(d.farben || {}), fontBegriff: "roem", fontReihe: "fett", fontAnk: "fett", fontText: "archivo", zeile: 1.02, deck: 1, ...clone(d.fonts || {}) };
};
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const nextDay = (from, day) => { const d = new Date(from + "T12:00"); do d.setDate(d.getDate() + 1); while (d.getDay() !== day); return d.toISOString().slice(0, 10); };
const dayBefore = iso => { const d = new Date(iso + "T12:00"); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); };
const BISM0 = { feed: true, story: true, hl: true, af: true, as: true, car: true };
const week0 = fest => ({ akt: false, referent: "", ort: "", begriff: "", ar: "", arQ: "", unter: "", datum: nextDay(dayBefore(today()), +fest.tag), uhr: fest.uhr, uhrZusatz: "", bedeutung: "", formen: "", versAr: "", versDe: "", versQ: "", versAus: false, design: designFor("fenster"), tune: {}, bism: { ...BISM0 } });
const reihe0 = name => { const fest = { ...FEST0 }; if (name) fest.reihe = name.toLocaleUpperCase("de"); return { fest, week: week0(fest) }; };

let data = null, archive = {}, images = {}, assets = {}, fmt = "story", page = 0, db = null, dbReady = false, sample = null, downloads = null, undoStack = [], lastUndoKey = "", lastUndoAt = 0, last = null;
data = { v: 2, ts: 0, cur: "r1", reihen: {}, designs: {} };
data.reihen.r1 = reihe0();
const R = () => data.reihen[data.cur];

/* Alte Stände auf die aktuelle Form bringen */
function migrate(d) {
  if (!d || typeof d !== "object") return null;
  if (!d.reihen) d = { v: 2, ts: d.ts || 0, cur: "r1", designs: d.designs || {}, reihen: { r1: { fest: d.fest || {}, week: d.week || d.woche || {} } } };
  for (const r of Object.values(d.reihen)) {
    r.fest = { ...FEST0, ...r.fest };
    // frühere Vorgaben entfernen; selbst Eingetragenes bleibt
    if (r.fest.zeile === "DEUTSCHSPRACHIGE VORTRAGSREIHE") r.fest.zeile = "";
    if (r.fest.reihe === "SPRACHE DES GLAUBENS") r.fest.reihe = "";
    if (r.fest.ziel1 === "FÜR BRÜDER UND SCHWESTERN (GETRENNT)") r.fest.ziel1 = "";
    if (r.fest.ziel2 === "AB 15 JAHREN") r.fest.ziel2 = "";
    // Ort stand zuerst falsch in den Vorgaben: gespeicherte Stände mitziehen
    if (r.fest.moschee === "Sultan Ahmet Camii") Object.assign(r.fest, { moschee: FEST0.moschee, adresse: FEST0.adresse });
    const base = week0(r.fest), w = r.week || {};
    r.week = { ...base, ...w, design: { ...base.design, ...(typeof w.design === "string" ? designFor(w.design) : w.design) }, bism: { ...BISM0, ...w.bism }, tune: w.tune || {} };
  }
  d.designs ||= {}; d.v = 2;
  if (!d.reihen[d.cur]) d.cur = Object.keys(d.reihen)[0];
  return d;
}

/* ---------- Speichern ---------- */
let saveTimer = 0, dbChain = Promise.resolve();
const dbWrite = fn => { if (db && dbReady) dbChain = dbChain.then(fn).catch(e => toast("Datenbank: " + (e.message || "Speichern fehlgeschlagen"))); };
function persist() {
  data.ts = Date.now();
  if (!store.set(LS, JSON.stringify(data))) toast("Der Browser-Speicher ist voll oder gesperrt. Bitte eine Sicherung speichern.");
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => dbWrite(() => db.doc("app/settings").set({ json: JSON.stringify(data), ts: data.ts })), 900);
}
function persistImages() { if (!store.set(LS_IMG, JSON.stringify(images))) toast("Bild ist zu groß für den Speicher."); dbWrite(() => db.doc("app/bilder").set({ json: JSON.stringify(images) })); }
function persistWeek(id) {
  store.set(LS_ARCH, JSON.stringify(archive));
  dbWrite(() => archive[id] ? db.doc("wochen/" + id).set({ json: JSON.stringify(archive[id]) }) : db.doc("wochen/" + id).delete());
}
const slug = s => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "woche";
function archiveWeek(w = R().week) {
  if (!w.begriff.trim()) return null;
  const id = `${w.datum}-${slug(w.begriff)}${data.cur === "r1" ? "" : "-" + data.cur}`;
  archive[id] = { ...clone(w), reihe: data.cur, saved: Date.now() };
  persistWeek(id);
  return id;
}
const weeksOfSeries = () => Object.entries(archive).filter(([, w]) => w.reihe === data.cur).sort((a, b) => b[1].datum.localeCompare(a[1].datum) || b[1].saved - a[1].saved);

/* ---------- Aktionen ---------- */
function snapshot(key = "") {
  if (key && key === lastUndoKey && Date.now() - lastUndoAt < 1500) { lastUndoAt = Date.now(); return; }
  lastUndoKey = key; lastUndoAt = Date.now();
  undoStack.push(JSON.stringify(data)); if (undoStack.length > 30) undoStack.shift();
}
function undo() { const s = undoStack.pop(); if (!s) return false; data = JSON.parse(s); lastUndoKey = ""; persist(); refresh(); return true; }
function newWeek(term = "") {
  const r = R(), w = r.week, day = +r.fest.tag;
  let datum = w.datum;
  if (w.begriff.trim() || w.bedeutung.trim()) {
    if (w.bedeutung.trim() || w.datum < today()) archiveWeek(w);
    datum = nextDay(w.datum >= today() ? w.datum : dayBefore(today()), day);
  } else if (datum < today()) datum = nextDay(dayBefore(today()), day);
  r.week = { ...week0(r.fest), design: w.design, bism: w.bism, datum, begriff: term };
  r.week.ar = lookupAr(term); r.week.arQ = r.week.ar ? "dict" : "";
  page = 0;
}
function setTerm(term) {
  const w = R().week;
  if (term === w.begriff) return;
  w.begriff = term; w.tune = {};
  if (w.arQ !== "hand" && !w.akt) { w.ar = lookupAr(term); w.arQ = w.ar ? "dict" : ""; }
}
let kiTimer = 0;
function needArabic() {
  clearTimeout(kiTimer);
  const w = R().week, term = w.begriff;
  if (w.akt || w.ar || !term.trim() || !canAI()) return;
  kiTimer = setTimeout(async () => {
    try {
      const a = await askAI(`Gib zum islamischen Begriff ${JSON.stringify(term)} nur das arabische Wort ohne Vokalzeichen an. Die Schreibweise folgt dem lateinischen Begriff (Artikel nur, wenn er dort steht). Antworte nur mit JSON: {"ar":"…"}`);
      const ar = String(a?.ar || "").replace(/[\u064B-\u065F\u0670]/g, "").trim();
      if (R().week.begriff === term && !R().week.ar && /^[\u0621-\u064A ]{2,40}$/.test(ar)) { R().week.ar = ar; R().week.arQ = "ki"; persist(); refresh(); }
    } catch (e) { toast("KI: " + (e.message || e.code)); }
  }, 600);
}

/* ---------- Felder (eine Tabelle für Oberfläche, Befehle und KI) ---------- */
const opts = o => Object.entries(o).map(([v, l]) => [v, typeof l === "string" ? l : l.n || l[0]]);
const WEEK_FIELDS = [["begriff", "Begriff (neue Zeile = eigener Umbruch)", "area", 2], ["ar", "Arabisches Wort", "ar"], ["unter", "Unterzeile (optional)", "text"], ["datum", "Datum", "date"], ["uhr", "Uhrzeit", "time"], ["uhrZusatz", "Zusatz zur Uhrzeit", "text"], ["referent", "Referent nur für diesen Flyer", "text"], ["ort", "Ort nur für diesen Flyer", "text"], ["akt", "Aktivität (ohne Reihen-Kopf)", "bool"]];
const CONTENT_FIELDS = [["bedeutung", "Bedeutung (**fett**, __kursiv__, ==gold==)", "area", 8], ["formen", "Wortformen (arabisch)", "ar"], ["versAr", "Vers arabisch", "arArea", 2], ["versDe", "Vers deutsch", "area", 3], ["versQ", "Quelle", "text"], ["versAus", "Vers ausblenden", "bool"]];
const FEST_FIELDS = [["zeile", "Zeile darüber"], ["reihe", "Name der Reihe"], ["ueber", "Überschrift über dem Begriff"], ["referent", "Referent"], ["moschee", "Moschee"], ["adresse", "Adresse"], ["ziel1", "Zielgruppe 1"], ["ziel2", "Zielgruppe 2"], 
  ["tag", "Wochentag", "select", opts({ 1: "Montag", 2: "Dienstag", 3: "Mittwoch", 4: "Donnerstag", 5: "Freitag", 6: "Samstag", 0: "Sonntag" })], ["uhr", "Übliche Uhrzeit", "time"], ["ankA", "Ankündigung: Feld links"], ["ankB", "Ankündigung: Feld rechts"], ["sprache", "Sprache"], ["hinweis", "Hinweis zur Uhrzeit"], ["qr", "QR-Link (leer = kein QR-Code)"]];
const FONT_FIELDS = [["fontBegriff", "Schrift Begriff", "select", opts(FONTS)], ["fontReihe", "Schrift Reihe", "select", opts(FONTS)], ["fontAnk", "Schrift Ankündigung", "select", opts(FONTS)], ["fontText", "Schrift Text", "select", opts(TEXTFONTS)], ["zeile", "Zeilenabstand Begriff", "range", [.85, 1.4, .01]], ["deck", "Deckkraft Arabisch", "range", [.3, 1, .05]]];
const PLAN_FIELDS = [["hg", "Hintergrund"], ["motiv", "Motiv"], ["unten", "Unten im Bild"], ["muster", "Muster"], ["rahmen", "Rahmen"]].map(([k, l]) => [k, l, "select", opts(PLAN_OPTS[k])])
  .concat([["strahlen", "Lichtstrahlen", "bool"], ["sterne", "Sterne", "bool"], ["glanz", "Glanz", "bool"], ["staerke", "Musterstärke", "range", [0, 1, .05]]]);
const TUNE = { ts: ["Begriff: Größe", .6, 1.4, .02, 1], ty: ["Begriff: Höhe", -150, 150, 5, 0], as: ["Arabisch: Größe", .5, 2, .02, 1], ax: ["Arabisch: seitlich", -300, 300, 5, 0], ay: ["Arabisch: Höhe", -300, 300, 5, 0], cy: ["Inhalt: Höhe", -200, 200, 5, 0], iy: ["Bild: Höhe", -250, 250, 5, 0], is: ["Bild: Größe", .5, 1.5, .02, 1], fs: ["Highlight: Textgröße", .8, 1.3, .02, 1] };

/* Prüft und setzt einen Wert. Gibt bei Erfolg eine Beschreibung zurück, sonst wirft es. */
const COLOR_NAMES = { rot: "#c8323c", grün: "#2f9e62", blau: "#2f6bd0", gold: "#e8c878", gelb: "#f2d24b", weiß: "#ffffff", weiss: "#ffffff", schwarz: "#101010", grau: "#8a8f96", orange: "#e8862f", lila: "#8d5fd3", rosa: "#e98fae", türkis: "#2fc4c0", braun: "#8a5a32", beige: "#e9dcc0" };
const FMT_NAMES = { feed: "feed", story: "story", highlight: "hl", hl: "hl", karussell: "car", car: "car", "ankündigung": "af", af: "af", as: "as" };
function spec(path) {
  const [a, b, c] = path.split("."), r = R(), w = r.week, pick = list => list.find(f => f[0] === b);
  if (a === "week") { const f = pick([...WEEK_FIELDS, ...CONTENT_FIELDS]); return f && { obj: w, key: b, type: f[2], label: f[1] }; }
  if (a === "fest") { const f = pick(FEST_FIELDS); return f && { obj: r.fest, key: b, type: f[2] || "text", opts: f[3], label: f[1] }; }
  if (a === "design" && b === "id") return { obj: w.design, key: "id", type: "select", opts: allDesigns().map(([k, d]) => [k, d.name]), label: "Design" };
  if (a === "design" && b === "schema") return { obj: w.design, key: "schema", type: "select", opts: opts(SCHEMES), label: "Farbschema" };
  if (a === "design") { const f = pick(FONT_FIELDS); return f && { obj: w.design, key: b, type: f[2], opts: f[3], range: f[3], label: f[1] }; }
  if (a === "plan") { const f = pick(PLAN_FIELDS); return f && { obj: w.design.plan, key: b, type: f[2], opts: f[3], range: f[3], label: f[1] }; }
  if (a === "farben" && COLOR_LABELS[b]) return { obj: w.design.farben, key: b, type: "color", label: "Farbe " + COLOR_LABELS[b] };
  if (a === "bism" && FORMATS[b]) return { obj: w.bism, key: b, type: "bool", label: "Bismillah " + FORMATS[b].n };
  if (a === "tune" && TUNE[c] && (FORMATS[b] || b === "alle")) return { obj: w.tune[b] || {}, make: () => (w.tune[b] ||= {}), key: c, type: "range", range: TUNE[c].slice(1, 4), def: TUNE[c][4], label: TUNE[c][0] + " (" + (FORMATS[b]?.n || "überall") + ")" };
  return null;
}
function setPath(path, value, plus) {
  const s = spec(path);
  if (!s) throw new Error("Unbekannte Einstellung: " + path);
  const bad = () => { throw new Error(`Ungültiger Wert für ${s.label}: ${value ?? plus}`); };
  let v = value;
  if (s.type === "range") {
    v = plus !== undefined ? (+(s.obj[s.key] ?? s.def ?? 0) + +plus) : +v;
    if (!isFinite(v)) bad();
    v = Math.round(Math.max(s.range[0], Math.min(s.range[1], v)) * 1000) / 1000;
  } else if (s.type === "bool") { if (typeof v !== "boolean") bad(); }
  else if (typeof v !== "string" && typeof v !== "number") bad();
  else {
    v = String(v);
    if (s.type === "select") { const o = s.opts.find(([k, l]) => k === v || String(l).toLowerCase() === v.toLowerCase()); if (!o) bad(); v = o[0]; }
    if (s.type === "date") { if (!/^\d{4}-\d\d-\d\d$/.test(v) || new Date(v + "T12:00").toISOString().slice(0, 10) !== v) bad(); }
    if (s.type === "time") { if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(v)) bad(); v = v.padStart(5, "0"); }
    if (s.type === "color") { v = COLOR_NAMES[v.toLowerCase()] || v; if (!/^#[0-9a-f]{6}$/i.test(v)) bad(); }
    if (v.length > 4000) bad();
  }
  if (s.obj[s.key] === v) return null;
  if (s.make) s.obj = s.make();
  if (path === "design.id") R().week.design = designFor(v);
  else if (path === "week.begriff") setTerm(v);
  else {
    s.obj[s.key] = v;
    if (path === "week.ar") R().week.arQ = v.trim() ? "hand" : "";
    if (path === "design.schema") R().week.design.farben = {};
  }
  return `${s.label}: ${typeof v === "boolean" ? (v ? "an" : "aus") : String(v).slice(0, 60)}`;
}

/* ---------- Designs ---------- */
const allDesigns = () => [...Object.entries(DESIGNS), ...Object.entries(data.designs)];
function rollDesign() {
  const pick = o => { const k = Object.keys(o); return k[Math.random() * k.length | 0]; };
  const d = R().week.design;
  const { foto, papier, ...hg } = PLAN_OPTS.hg;
  d.schema = pick((({ papier, ...s }) => s)(SCHEMES)); d.farben = {};
  d.plan = { hg: pick(hg), motiv: pick((({ keins, ...m }) => m)(PLAN_OPTS.motiv)), unten: pick(PLAN_OPTS.unten), muster: pick(PLAN_OPTS.muster), rahmen: pick(PLAN_OPTS.rahmen), strahlen: Math.random() < .3, sterne: Math.random() < .3, glanz: Math.random() < .6, staerke: .5 };
}
function saveDesign(name) {
  const id = "d" + Date.now().toString(36), d = R().week.design;
  const { schema, plan, farben, id: _, ...fonts } = d;
  data.designs[id] = { name: (name || "Mein Design").slice(0, 30), schema, plan: clone(plan), farben: clone(farben), fonts };
  d.id = id;
}

/* Aktionen aus Befehlen und KI */
function action(type, value) {
  const r = R(), w = r.week, v = String(value ?? "").trim(), low = v.toLowerCase();
  switch (type) {
    case "neueWoche": newWeek(); openCard("inhalt"); return "Neue Woche begonnen";
    case "archivieren": return archiveWeek() ? "Woche im Archiv gespeichert" : fail("Ohne Begriff kann ich nichts archivieren.");
    case "laden": {
      const hit = weeksOfSeries().find(([id, x]) => id === v || x.begriff.toLowerCase() === low || slug(x.begriff) === slug(v));
      if (!hit) fail(`Keine Woche „${v}“ im Archiv.`);
      const { reihe, saved, ...wk } = clone(hit[1]); r.week = wk; page = 0; return "Geladen: " + wk.begriff;
    }
    case "neueReihe": { const id = "r" + Date.now().toString(36); data.reihen[id] = reihe0(v || "Neue Reihe"); data.cur = id; return "Neue Reihe angelegt"; }
    case "reiheWechseln": {
      const hit = Object.entries(data.reihen).find(([id, x]) => id === v || x.fest.reihe.toLowerCase().includes(low));
      if (!v || !hit) fail(`Keine Reihe „${v}“.`);
      data.cur = hit[0]; return "Reihe: " + hit[1].fest.reihe;
    }
    case "wuerfeln": rollDesign(); return "Neue Variante gewürfelt";
    case "designSpeichern": saveDesign(v); return "Design gespeichert";
    case "designZuruecksetzen": w.design = designFor(w.design.id); return "Design zurückgesetzt";
    case "designLoeschen": {
      const id = v ? Object.keys(data.designs).find(k => k === v || data.designs[k].name.toLowerCase() === low) : w.design.id;
      if (!data.designs[id]) fail("Nur eigene Designs lassen sich löschen.");
      delete data.designs[id]; if (w.design.id === id) w.design = designFor("fenster"); return "Design gelöscht";
    }
    case "schema": return setPath("design.schema", v) || "Farbschema unverändert";
    case "feinschliffZurueck": w.tune = {}; return "Alles wieder automatisch";
    case "zeigen": { const f = FMT_NAMES[low] || (FORMATS[v] ? v : null); if (!f) fail("Unbekanntes Format: " + v); fmt = f; page = 0; return "Zeige " + FORMATS[f].n; }
    case "speichernKnopf": setTimeout(() => $("#saveOne").scrollIntoView({ behavior: "smooth", block: "center" }), 50); return "Hier ist der Speichern-Knopf";
    case "rueckgaengig": if (!undo()) fail("Nichts zum Rückgängigmachen."); return "Rückgängig gemacht";
    default: fail("Unbekannte Aktion: " + type);
  }
}
const fail = m => { throw new Error(m); };

/* ---------- Klare Befehle ohne KI ---------- */
function parseLocal(input) {
  const s = input.trim().replace(/[.!]+$/, ""), low = s.toLowerCase();
  const C = [], A = [], set = (pfad, wert, plus) => C.push({ pfad, wert, plus });
  const fmtIn = /(?:\bim |\bbeim |\bin der |\bin )?\b(highlight|story|feed|karussell|ankündigung)\b/.exec(low);
  const everywhere = /überall/.test(low);
  const target = everywhere ? "alle" : fmtIn ? FMT_NAMES[fmtIn[1]] : fmt;
  let m;
  if (/^(mach )?rückgängig( machen)?$/.test(low)) A.push({ typ: "rueckgaengig" });
  else if (/^neue woche$/.test(low)) A.push({ typ: "neueWoche" });
  else if ((m = /^(?:lade|öffne) (?:die )?woche (.+)$/i.exec(s))) A.push({ typ: "laden", wert: m[1] });
  else if (/^zeig(e)?( mir)? /.test(low) && fmtIn) A.push({ typ: "zeigen", wert: fmtIn[1] });
  else if (/^alles (wieder )?automatisch$/.test(low)) A.push({ typ: "feinschliffZurueck" });
  else if ((m = /^vers (ausblenden|aus|einblenden|an)$/.exec(low))) set("week.versAus", /aus/.test(m[1]));
  else if ((m = /^bismillah\b.*\b(an|aus|ein)$/.exec(low))) (everywhere ? Object.keys(FORMATS) : [target]).forEach(f => set("bism." + f, m[1] !== "aus"));
  else if ((m = /^design (.+)$/i.exec(s)) && allDesigns().some(([, d]) => d.name.toLowerCase() === m[1].toLowerCase())) set("design.id", m[1]);
  else if ((m = /^farbschema[: ]+(.+)$/i.exec(s))) set("design.schema", m[1]);
  else if ((m = /^mach(?:e)? (.+) (fett|kursiv|gold)$/i.exec(s))) {
    const mark = { fett: "**", kursiv: "__", gold: "==" }[m[2].toLowerCase()], w = R().week;
    const key = ["bedeutung", "unter", "versDe"].find(k => w[k].toLowerCase().includes(m[1].toLowerCase()));
    if (!key) return null;
    set("week." + key, w[key].replace(new RegExp(m[1].replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), x => mark + x + mark));
  } else if ((m = /^uhrzeit\b\s*(?::|ab jetzt|auf|um)?\s*(\d{1,2})(?:[:.](\d\d))?(?: uhr)?$/.exec(low))) {
    const t = `${m[1].padStart(2, "0")}:${m[2] || "00"}`;
    set("week.uhr", t); if (/ab jetzt/.test(low)) set("fest.uhr", t);
  } else if ((m = /^datum\s*:?\s*(\d{1,2})\.\s?(\d{1,2})\.?\s?(\d{4})?$/.exec(low))) {
    let y = +m[3] || new Date().getFullYear();
    const iso = () => `${y}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
    if (!m[3] && iso() < today()) y++;
    set("week.datum", iso());
  } else if ((m = /^(begriff|referent|unterzeile|moschee|adresse|zusatz|quelle|zielgruppe 1|zielgruppe 2|name der reihe|qr-link)\s*:\s*(.+)$/i.exec(s))) {
    const map = { begriff: "week.begriff", referent: "fest.referent", unterzeile: "week.unter", moschee: "fest.moschee", adresse: "fest.adresse", zusatz: "week.uhrZusatz", quelle: "week.versQ", "zielgruppe 1": "fest.ziel1", "zielgruppe 2": "fest.ziel2", "name der reihe": "fest.reihe", "qr-link": "fest.qr" };
    set(map[m[1].toLowerCase()], m[2]);
  } else if ((m = /^(?:mach )?(?:den |das |die )?(begriff|arabische?|arabisch|inhalt|bild|text)\b.*?\b(größer|kleiner|höher|tiefer|runter|hoch|links|rechts)$/.exec(low))) {
    const what = m[1].startsWith("arab") ? "a" : { begriff: "t", inhalt: "c", bild: "i", text: "f" }[m[1]], dir = m[2];
    const k = /viel|deutlich/.test(low) ? 2.5 : /etwas|bisschen/.test(low) ? .7 : 1.2;
    let key, step;
    if (/größer|kleiner/.test(dir)) { key = what === "f" ? "fs" : what + "s"; step = .08; if (dir === "kleiner") step = -step; }
    else if (/links|rechts/.test(dir)) { if (what !== "a") return null; key = "ax"; step = dir === "links" ? -30 : 30; }
    else { key = what + "y"; step = /höher|hoch/.test(dir) ? -30 : 30; }
    if (!TUNE[key]) return null;
    set(`tune.${key === "fs" ? "hl" : target}.${key}`, undefined, step * k);
  } else return null;
  return { aenderungen: C, aktionen: A, nichtMoeglich: [] };
}

/* ---------- Inhaltsregel: KI darf religiöse Texte nur formatieren, kürzen oder wörtlich übernehmen ---------- */
const CONTENT_PATHS = ["week.bedeutung", "week.formen", "week.unter", "week.versAr", "week.versDe", "week.versQ"];
const tokens = s => String(s).replace(/\*\*|__|==/g, "").split(/\s+/).filter(Boolean);
function contentAllowed(oldText, newText, instruction) {
  const old = tokens(oldText), neu = tokens(newText), norm = t => t.replace(/[„“”"'‚‘]/g, "");
  const ins = " " + tokens(instruction).map(norm).join(" ") + " ";
  let i = 0, gap = [];
  const gapOk = () => !gap.length || ins.includes(" " + gap.map(norm).join(" ") + " ") && (gap = [], true);
  for (const t of neu) {
    const j = old.indexOf(t, i);
    /* altes Wort, außer es setzt eine wörtlich vorgegebene Passage fort */
    if (j >= 0 && !(gap.length && ins.includes(" " + [...gap, t].map(norm).join(" ") + " ") && j > i)) { if (!gapOk()) return false; gap = []; i = j + 1; }
    else gap.push(t);
  }
  return !!gapOk();
}

/* Änderungen prüfen und anwenden; meldet nur, was wirklich geändert wurde */
function apply(res, instruction, fromAI) {
  const done = [], problems = [...(res.nichtMoeglich || []).map(String)];
  const before = JSON.stringify(data);
  for (const a of res.aktionen || []) if (a.typ !== "rueckgaengig") try { done.push(action(a.typ, a.wert)); } catch (e) { problems.push(e.message); }
  for (const ch of res.aenderungen || []) try {
    let path = String(ch.pfad);
    if (fromAI && CONTENT_PATHS.includes(path) && !contentAllowed(R().week[path.slice(5)], ch.wert ?? "", instruction)) { problems.push(`Abgelehnt: ${spec(path).label}. Diesen Wortlaut hast du nicht vorgegeben.`); continue; }
    const d = setPath(path, ch.wert, ch.plus); if (d) done.push(d);
  } catch (e) { problems.push(e.message); }
  if (JSON.stringify(data) !== before) { undoStack.push(before); if (undoStack.length > 30) undoStack.shift(); lastUndoKey = ""; persist(); }
  if ((res.aktionen || []).some(a => a.typ === "rueckgaengig")) try { done.push(action("rueckgaengig")); } catch (e) { problems.push(e.message); }
  needArabic(); refresh();
  return { done, problems };
}

/* ---------- KI ---------- */
let aiOverride = null;
const apiKey = () => (window.claude ? "" : store.get(LS_KEY) || "");
const canAI = () => !!(aiOverride || sample || apiKey());
async function askAI(prompt) {
  if (aiOverride) return aiOverride(prompt);
  if (sample) return sample.json(prompt);
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "content-type": "application/json", "x-api-key": apiKey(), "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-5-6", max_tokens: 4000, messages: [{ role: "user", content: prompt }] }),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(j.error?.message || "API-Fehler " + res.status);
  const t = j.content.map(c => c.text || "").join("");
  return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
}
const optionList = f => f[3] ? "=" + f[3].map(o => o[0]).join("|") : "";
function aiPrompt(text) {
  const r = R();
  return `Du steuerst eine Flyer-Werkstatt. Setze den Befehl des Nutzers um und antworte NUR mit JSON:
{"aenderungen":[{"pfad":"…","wert":…}],"aktionen":[{"typ":"…","wert":"…"}],"nichtMoeglich":["…"]}
Pfade: week.(${[...WEEK_FIELDS, ...CONTENT_FIELDS].map(f => f[0])}); datum als JJJJ-MM-TT, uhr als HH:MM, versAus als true/false.
fest.(${FEST_FIELDS.map(f => f[0] + optionList(f))})
design.id=${allDesigns().map(([k, d]) => k + "(" + d.name + ")").join("|")}; design.schema=${Object.keys(SCHEMES).join("|")}; design.(${FONT_FIELDS.map(f => f[0] + (f[2] === "select" ? optionList(f) : f[3] ? "=" + f[3][0] + ".." + f[3][1] : ""))})
plan.(${PLAN_FIELDS.map(f => f[0] + (f[2] === "select" ? optionList(f) : ""))})
farben.(${Object.keys(COLOR_LABELS)}) als #rrggbb
bism.(${Object.keys(FORMATS)}) true/false
tune.<${Object.keys(FORMATS)}|alle>.(${Object.entries(TUNE).map(([k, t]) => `${k}=${t[0]} ${t[1]}..${t[2]}`)}); relative Änderung mit "plus" statt "wert". Negative Höhe = nach oben.
Aktionen: neueWoche, archivieren, laden(Begriff), neueReihe(Name), reiheWechseln(Name), wuerfeln, designSpeichern(Name), designZuruecksetzen, designLoeschen(Name), schema(id), feinschliffZurueck, zeigen(format), speichernKnopf, rueckgaengig.
Ohne Format-Angabe gilt das angezeigte Format "${fmt}", "überall" heißt alle. Was nicht geht, kommt ehrlich in nichtMoeglich.
STRENGE REGEL: Du schreibst niemals religiöse Inhalte. In bedeutung, formen, unter, versAr, versDe, versQ darfst du nur formatieren (**fett**, __kursiv__, ==gold==), Absätze setzen, Teile löschen oder Wortlaut übernehmen, der wörtlich im Befehl steht.
Aktueller Stand: ${JSON.stringify({ week: r.week, fest: r.fest, reihen: Object.values(data.reihen).map(x => x.fest.reihe), archiv: weeksOfSeries().map(([, w]) => w.begriff), eigeneDesigns: Object.values(data.designs).map(d => d.name) })}
Befehl des Nutzers: ${JSON.stringify(text)}`;
}
async function command(text) {
  const local = parseLocal(text);
  if (local) return apply(local, text, false);
  if (!canAI()) return { done: [], problems: ["Das habe ich nicht verstanden. Ohne KI gehen nur klare Befehle wie in den Beispielen."] };
  return apply(await askAI(aiPrompt(text)), text, true);
}
async function designByText(desc) {
  const r = await askAI(`Entwirf ein ruhiges, episches, islamisch-architektonisches Flyer-Design. Keine Sterne- oder Sonnen-Motive als Hauptsache, keine Lebewesen. Beschreibung: ${JSON.stringify(desc)}
Antworte NUR mit JSON {"aenderungen":[{"pfad":"…","wert":…}]}. Pfade: plan.(${PLAN_FIELDS.map(f => f[0] + (f[2] === "select" ? optionList(f) : f[2] === "bool" ? "=true|false" : "=0..1"))}), design.schema=${Object.keys(SCHEMES).join("|")}, design.(fontBegriff,fontReihe)=${Object.keys(FONTS).join("|")}, farben.(${Object.keys(COLOR_LABELS)}) als #rrggbb.`);
  const ch = (r.aenderungen || []).filter(c => /^(plan|farben)\.|^design\.(schema|fontBegriff|fontReihe)$/.test(c.pfad));
  ch.sort((a, b) => (b.pfad === "design.schema") - (a.pfad === "design.schema"));
  return apply({ aenderungen: ch }, desc, true);
}

/* ---------- Ein Satz -> fertiger Flyer ---------- */
const NUMS = ["eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const MONTHS = ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"];
const pad = n => String(n).padStart(2, "0");
// ponytail: Ersatz ohne KI, versteht nur Stichworte; freie Sprache übernimmt die KI
function parseFlyer(text) {
  let s = " " + text.replace(/[„“”"]/g, "") + " ";
  const f = { titel: "", datum: "", uhr: "", ort: "", referent: "", akt: false };
  const take = re => { const m = re.exec(s); if (m) s = s.slice(0, m.index) + " , " + s.slice(m.index + m[0].length); return m; };
  const date = (d, m, y) => { let year = +y || +today().slice(0, 4); const iso = () => `${year}-${pad(m)}-${pad(d)}`; if (!y && iso() < today()) year++; return iso(); };
  const day = take(new RegExp(`(?:am |nächsten |kommenden )?(${WEEKDAYS.join("|")}),?(?: den)?`, "i"));
  let m;
  if ((m = take(/(?:am |den )?(\d{1,2})\.\s?(\d{1,2})\.(\s?\d{4})?/))) f.datum = date(m[1], m[2], +m[3]);
  else if ((m = take(new RegExp(`(?:am |den )?(\\d{1,2})\\.?\\s+(${MONTHS.join("|")})(\\s\\d{4})?`, "i")))) f.datum = date(m[1], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[3]);
  else if (day) f.datum = nextDay(dayBefore(today()), WEEKDAYS.indexOf(day[1].toUpperCase()));
  else if (take(/\sheute(?: abend)?(?=[\s,.!])/i)) f.datum = today();
  if ((m = take(new RegExp(`(?:um )?halb (${NUMS.join("|")}|\\d{1,2})`, "i")))) { const h = +m[1] || NUMS.indexOf(m[1].toLowerCase()) + 1; f.uhr = `${pad((h - 1) % 12 + 12)}:30`; }
  else if ((m = take(/(?:um |ab )?(\d{1,2})[:.](\d\d)(?: ?uhr)?/i)) || (m = take(/(?:um |ab )?(\d{1,2}) ?uhr(?: (\d\d))?/i))) f.uhr = `${pad(m[1])}:${m[2] || "00"}`;
  const parts = s.replace(/\s(?=(?:mit|redner|referent|hoca ist|ort|in der|in|im|bei|thema|titel)[\s:])/gi, ",").split(/[,;!?]|\.\s/).map(x => x.trim().replace(/\.$/, "")).filter(Boolean);
  const rest = [];
  for (const p of parts) {
    if (!f.referent && (m = /^(?:mit|redner(?:in)?|referent(?:in)?|hoca ist)\s*:?\s*(?:ist )?(.+?)(?: hoca)?$/i.exec(p) || /^(.+?) hoca$/i.exec(p))) f.referent = m[1] + " Hoca";
    else if (!f.ort && (m = /^(?:ort:?|in der|in|im|bei)\s+(.+)$/i.exec(p))) f.ort = m[1];
    else if (!f.titel && (m = /(?:thema|titel)\s*:?\s*(?:ist )?(.+)$/i.exec(p))) f.titel = m[1];
    else rest.push(p);
  }
  const filler = /^(?:äh+m?|also|bitte|mal|mach(?:e)?|erstell(?:e)?|mir|uns|einen|nen|den|ein|ne|flyer|für|zum|zur|vortrag|sohbet|wir|haben|wie immer|abends|nachmittags|uhr)(?:\s+|$)/i;
  if (!f.titel) f.titel = rest.map(p => { while (filler.test(p)) p = p.replace(filler, ""); return p; }).find(Boolean) || "";
  f.titel = f.titel.charAt(0).toUpperCase() + f.titel.slice(1);
  f.akt = !/thema|vortrag|sohbet/i.test(text) && !lookupAr(f.titel);
  return f;
}
const speakPrompt = text => `Heute ist ${WEEKDAYS[new Date(today() + "T12:00").getDay()]}, ${today()}. Jemand aus einer Moschee-Jugend spricht oder tippt formlos. Antworte NUR mit JSON.
Will die Person den vorhandenen Flyer nur ändern (z. B. "Uhrzeit auf 20 Uhr", "mach ihn grün"), antworte {"aenderung":true}.
Sonst: {"titel":"…","art":"sohbet"|"aktivitaet","datum":"JJJJ-MM-TT"|"","uhr":"HH:MM"|"","ort":"…"|"","referent":"…"|""}
titel = Thema bzw. Name der Aktivität. "sohbet" = Vortrag zu einem islamischen Begriff, sonst "aktivitaet". titel, ort und referent nur mit Wörtern aus dem Satz, nichts dazuerfinden, Nichtgesagtes bleibt "". Uhrzeiten wie "halb acht" sind abends.
Satz: ${JSON.stringify(text)}`;
/* Nur Wörter, die wirklich gesagt wurden */
function said(value, text) {
  const words = x => String(x).toLocaleLowerCase("de").match(/[\p{L}\p{N}]+/gu) || [];
  const have = new Set([...words(text), "hoca"]);
  return words(value).every(w => have.has(w)) ? String(value || "").trim() : "";
}
function makeFlyer(f) {
  snapshot(); newWeek(f.titel);
  const r = R(), w = r.week;
  Object.assign(w, { akt: f.akt, referent: f.referent, ort: f.ort,
    datum: f.datum || (f.akt ? "" : nextDay(dayBefore(today()), +r.fest.tag)), uhr: f.uhr || (f.akt ? "" : r.fest.uhr) });
  if (f.akt) Object.assign(w, { ar: "", arQ: "hand" });
  if (!["feed", "story"].includes(fmt)) fmt = "story";
  persist(); needArabic(); refresh();
  const who = f.referent || (f.akt ? "" : r.fest.referent);
  const done = [`${f.titel} · ${w.datum ? dateDE(w.datum) : "ohne Datum"} · ${w.uhr || "ohne Uhrzeit"} · ${f.ort || r.fest.moschee}${who ? " · " + who : ""}`];
  const missing = [!w.datum && "Datum", !w.uhr && "Uhrzeit"].filter(Boolean);
  return { done, problems: missing.length ? [`${missing.join(" und ")} fehlt. Sag es einfach nach, z. B. „Datum: 24.12.“`] : [] };
}
async function speak(text) {
  if (parseLocal(text)) return command(text);
  let f;
  if (canAI()) {
    const a = await askAI(speakPrompt(text));
    if (a.aenderung) return command(text);
    f = { titel: said(a.titel, text), akt: a.art === "aktivitaet", ort: said(a.ort, text), referent: said(a.referent, text),
      datum: /^\d{4}-\d\d-\d\d$/.test(a.datum) ? a.datum : "", uhr: /^([01]\d|2[0-3]):[0-5]\d$/.test(a.uhr) ? a.uhr : "" };
    if (f.referent && !/hoca$/i.test(f.referent) && !f.akt) f.referent += " Hoca";
  } else f = parseFlyer(text);
  if (!f.titel) return { done: [], problems: ["Worum geht es? Sag zum Beispiel: „Thema Sabr“ oder „Fußballturnier Samstag 14 Uhr“."] };
  return makeFlyer(f);
}

/* ---------- Vorschau ---------- */
function draw(f = fmt) { return renderFormat(f, R().week, R().fest, assets); }
let raf = 0;
function preview() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    last = draw();
    page = Math.min(page, last.canvases.length - 1);
    $("#stage").replaceChildren(last.canvases[page]);
    $("#stage").dataset.story = FORMATS[fmt].h > 1500;
    const w = R().week, hints = [...last.warnings];
    if (w.arQ === "ki") hints.unshift("Das arabische Wort ist von der KI – bitte prüfen.");
    const c = colors(w.design);
    for (const [a, b, min, label] of [["begriff", "bg", 3, "Begriff"], ["text", "bg", 4.5, "Text"], ["leise", "bg", 3, "Leiser Text"], ["feld", "linie", 4.5, "Schrift im Feld"]])
      if (contrast(c[a], c[b]) < min) hints.push(label + " ist schlecht lesbar (Kontrast).");
    $("#hints").replaceChildren(...hints.map(h => el("li", { textContent: h })));
    const n = last.canvases.length;
    $("#pager").hidden = n < 2; $("#pageNo").textContent = `${page + 1} / ${n}`;
    for (const b of $("#tabs").children) b.setAttribute("aria-selected", b.dataset.f === fmt);
  });
}

/* ---------- Export ---------- */
const CRC = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc32 = b => { let c = -1; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
async function zip(files) {
  const parts = [], dir = []; let off = 0;
  const le = (...f) => { const a = []; for (const [v, n] of f) for (let i = 0; i < n; i++) a.push((v >>> (8 * i)) & 255); return new Uint8Array(a); };
  for (const { name, blob } of files) {
    const data = new Uint8Array(await blob.arrayBuffer()), nm = new TextEncoder().encode(name), crc = crc32(data);
    const common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [crc, 4], [data.length, 4], [data.length, 4], [nm.length, 2], [0, 2]];
    parts.push(le([0x04034b50, 4], ...common), nm, data);
    dir.push(le([0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [off, 4]), nm);
    off += 30 + nm.length + data.length;
  }
  const dirSize = dir.reduce((s, p) => s + p.length, 0);
  return new Blob([...parts, ...dir, le([0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [dirSize, 4], [off, 4], [0, 2])], { type: "application/zip" });
}
const fileSafe = s => s.replace(/[ﷺﷻ]/g, "").replace(/\s+/g, "-").replace(/[^\p{L}\p{N}-]/gu, "") || "Flyer";
async function filesFor(f) {
  const r = draw(f), w = R().week, base = `${w.datum}_${fileSafe(w.begriff)}_${FORMATS[f].f}`;
  return Promise.all(r.canvases.map(async (cv, i) => ({ name: `${base}${r.canvases.length > 1 ? "_" + (i + 1) : ""}.png`, blob: await new Promise(res => cv.toBlob(res, "image/png")) })));
}
async function deliver(files, zipName, forceZip) {
  const touch = matchMedia("(pointer: coarse)").matches;
  if (!downloads && touch && !forceZip && navigator.canShare) {
    const shared = files.map(f => new File([f.blob], f.name, { type: f.blob.type }));
    if (navigator.canShare({ files: shared })) {
      try { await navigator.share({ files: shared }); return; }
      catch (e) { if (e.name === "AbortError") return; if (e.name === "NotAllowedError") { offerShare(shared); return; } }
    }
  }
  const one = files.length === 1 && !forceZip ? files[0] : { name: zipName, blob: await zip(files) };
  if (downloads) return downloads.save({ filename: one.name, data: one.blob });
  if (window.claude) return toast("Speichern ist in dieser Ansicht nicht verfügbar. Öffne die Seite direkt auf claude.ai und melde dich an.");
  const a = el("a", { href: URL.createObjectURL(one.blob), download: one.name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
/* iOS verlangt einen frischen Tipp, wenn das Rendern zu lange gedauert hat */
function offerShare(files) {
  const b = $("#shareNow"); b.hidden = false;
  b.onclick = () => { b.hidden = true; navigator.share({ files }).catch(() => {}); };
}
async function save(formats, forceZip) {
  try {
    const files = [];
    for (const f of formats) files.push(...await filesFor(f));
    const w = R().week;
    await deliver(files, `${w.datum}_${fileSafe(w.begriff)}_${formats.length > 1 ? "alle" : FORMATS[formats[0]].f}.zip`, forceZip);
  } catch (e) { if (e.code !== "declined") toast("Speichern fehlgeschlagen: " + (e.message || e.code)); }
}
const backup = () => JSON.stringify({ app: "flyer-werkstatt", v: 2, data, archive, images });
function restore(text) {
  const b = JSON.parse(text), d = migrate(b.data || (b.fest || b.reihen ? b : null));
  if (!d) throw new Error("Das ist keine Sicherung der Werkstatt.");
  snapshot(); data = d;
  const list = Array.isArray(b.archive) ? b.archive : b.archive ? Object.values(b.archive) : b.archiv || [];
  for (const w of list) if (w.begriff) { const reihe = w.reihe || data.cur, id = `${w.datum}-${slug(w.begriff)}${reihe === "r1" ? "" : "-" + reihe}`; archive[id] = { ...week0(data.reihen[data.cur].fest), ...w, reihe, saved: w.saved || Date.now() }; persistWeek(id); }
  if (b.images) { images = b.images; persistImages(); loadImages(); }
  persist(); refresh();
}

/* ---------- Oberfläche ---------- */
let toastTimer = 0;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 5000); }
const openCard = id => { const d = $("#card-" + id); if (d) d.open = true; };
const binds = [];
function field(path, label, type, o) {
  let input;
  if (type === "select") input = el("select", {}, ...o.map(([v, l]) => el("option", { value: v, textContent: l })));
  else if (type === "area" || type === "arArea") input = el("textarea", { rows: o || 3 });
  else input = el("input", { type: type === "bool" ? "checkbox" : ["date", "time", "color", "range"].includes(type) ? type : "text" });
  if (type === "ar" || type === "arArea") { input.dir = "rtl"; input.lang = "ar"; input.className = "ar"; }
  if (type === "range") [input.min, input.max, input.step] = o;
  input.id = "f-" + path.replace(/\./g, "-");
  input.addEventListener(type === "select" || type === "bool" || type === "date" || type === "time" ? "change" : "input", () => {
    const v = type === "bool" ? input.checked : input.value;
    if ((type === "date" || type === "time") && !v) return;
    snapshot(path);
    if (path === "week.begriff") { setTerm(v); needArabic(); }
    else try { setPath(path, v); } catch { return; }
    persist(); sync(input); preview();
  });
  binds.push({ path, type, input });
  return el("label", { className: type === "bool" ? "check" : "" }, ...(type === "bool" ? [input, label] : [el("span", { textContent: label }), input]));
}
function sync(except) {
  const w = R().week, c = colors(w.design);
  for (const b of binds) {
    if (b.input === except || b.input === document.activeElement && b.type !== "bool" && b.type !== "select") continue;
    const s = spec(b.path); let v = s.obj[s.key];
    if (b.type === "bool") b.input.checked = !!v;
    else if (b.type === "color") b.input.value = v || c[s.key];
    else b.input.value = v ?? s.def ?? (s.type === "range" ? 0 : "");
  }
}
const btn = (text, onclick, cls = "") => el("button", { type: "button", textContent: text, onclick, className: cls });
const doIt = (type, value) => { snapshot(); try { toast(action(type, value)); } catch (e) { toast(e.message); } persist(); needArabic(); refresh(); };
function confirmBtn(text, fn) { /* zweiter Tipp bestätigt (confirm() ist im Artifact gesperrt) */
  const b = btn(text, () => { if (b.dataset.sure) { fn(); } else { b.dataset.sure = 1; b.textContent = "Wirklich? Nochmal tippen"; setTimeout(() => { delete b.dataset.sure; b.textContent = text; }, 3000); } }, "quiet");
  return b;
}
function buildTune() {
  const box = $("#tune");
  for (let i = binds.length; i--;) if (binds[i].path.startsWith("tune.")) binds.splice(i, 1);
  box.replaceChildren(el("p", { className: "muted", textContent: `Gilt nur für ${FORMATS[fmt].n}. Die Automatik bleibt die Grundlage.` }),
    ...Object.entries(TUNE).filter(([k]) => k !== "fs" || fmt === "hl").map(([k, t]) => {
      const row = el("div", { className: "tune" }, field(`tune.${fmt}.${k}`, t[0], "range", t.slice(1, 4)),
        btn("automatisch", () => { snapshot(); delete R().week.tune[fmt]?.[k]; delete R().week.tune.alle?.[k]; persist(); refresh(); }, "quiet"));
      return row;
    }),
    field("bism." + fmt, "Bismillah auf diesem Format", "bool"),
    btn("Alles automatisch", () => doIt("feinschliffZurueck"), "quiet"));
  for (let i = binds.length; i--;) if (binds[i].path.startsWith("bism.") && !binds[i].input.isConnected) binds.splice(i, 1);
}
function buildLists() {
  $("#designs").replaceChildren(...allDesigns().map(([id, d]) => { const b = btn(d.name, () => { snapshot(); R().week.design = designFor(id); persist(); refresh(); }, "chip"); b.setAttribute("aria-pressed", R().week.design.id === id); const c = colors(d.plan ? { schema: d.schema, farben: d.farben || {} } : d); b.style.setProperty("--a", c.begriff); b.style.setProperty("--b", c.bg2); return b; }));
  $("#schemes").replaceChildren(...Object.entries(SCHEMES).map(([id, s]) => { const b = btn(s[0], () => doIt("schema", id), "chip"); b.setAttribute("aria-pressed", R().week.design.schema === id); b.style.setProperty("--a", s[3]); b.style.setProperty("--b", s[2]); return b; }));
  $("#series").replaceChildren(...Object.entries(data.reihen).map(([id, r]) => { const b = btn(r.fest.reihe || "Reihe", () => { snapshot(); data.cur = id; page = 0; persist(); refresh(); }, "chip"); b.setAttribute("aria-pressed", id === data.cur); return b; }));
  const weeks = weeksOfSeries();
  $("#archive").replaceChildren(...(weeks.length ? weeks.map(([id, w]) => el("li", {}, el("span", { textContent: `${dateDE(w.datum)} · ${w.begriff.replace(/\n/g, " ")}` }), btn("Laden", () => doIt("laden", id)), confirmBtn("Löschen", () => { delete archive[id]; persistWeek(id); buildLists(); }))) : [el("li", { className: "muted", textContent: "Noch keine Wochen gespeichert." })]));
}
function simpleView() {
  const more = document.body.classList.contains("more");
  for (const b of $("#tabs").children) b.textContent = !more && b.dataset.f === "story" ? "WhatsApp / Insta-Story" : !more && b.dataset.f === "feed" ? "Insta-Beitrag" : FORMATS[b.dataset.f].n;
  $("#view").hidden = !more && !R().week.begriff;
  $("#quick h2").textContent = R().week.begriff ? "Was möchtest du ändern?" : "Was soll auf den Flyer?";
  $("#go").textContent = R().week.begriff ? "Änderung übernehmen" : "Flyer machen";
  $("#say").placeholder = R().week.begriff ? "Schreib nur, was sich ändert, z. B. „Uhrzeit: 20 Uhr“. Der Rest bleibt gleich." : "z. B. Thema Sabr mit Ferhat Hoca, Donnerstag halb acht";
  $("#more").textContent = more ? "Weniger anzeigen" : "Weitere Einstellungen (optional)";
  $("#more").setAttribute("aria-expanded", more);
  const w = R().week, f = R().fest;
  $("#check").textContent = w.begriff ? "Prüf kurz: " + [w.begriff, w.datum && dateDE(w.datum), w.uhr, w.ort || f.moschee, w.referent || (w.akt ? "" : f.referent)].filter(Boolean).join(" · ") : "";
}
function refresh() {
  buildTune(); buildLists(); sync(); simpleView(); preview();
  $("#arNote").textContent = R().week.arQ === "ki" ? "von der KI – bitte prüfen" : R().week.arQ === "dict" ? "aus dem Wörterbuch" : "";
  $("#designKI").hidden = !canAI();
}

const loadImg = src => new Promise(res => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
async function loadImages() {
  assets.logo = await loadImg(images.logo || window.ASSETS.logo);
  assets.photo = await loadImg(images.photo); preview();
}
function upload(label, key, max, type) {
  const input = el("input", { type: "file", accept: "image/*" });
  input.onchange = async () => {
    const file = input.files[0]; if (!file) return;
    const url = URL.createObjectURL(file), img = await loadImg(url); URL.revokeObjectURL(url);
    if (!img) return toast("Dieses Bild kann ich nicht lesen.");
    const k = Math.min(1, max / Math.max(img.width, img.height)), cv = mkCanvas(img.width * k, img.height * k);
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    images[key] = cv.toDataURL(type, .72); persistImages();
    if (key === "photo") { snapshot(); R().week.design.plan.hg = "foto"; persist(); refresh(); }
    await loadImages();
  };
  return el("div", { className: "row" }, el("label", {}, el("span", { textContent: label }), input), btn("Entfernen", () => { delete images[key]; persistImages(); loadImages(); }, "quiet"));
}
function report(r) {
  $("#result").replaceChildren(...r.done.map(t => el("li", { textContent: "✓ " + t })), ...r.problems.map(t => el("li", { className: "warn", textContent: t })),
    ...(r.done.length ? [el("li", {}, btn("Rückgängig", () => { undo(); $("#result").replaceChildren(); }, "quiet"))] : []),
    ...(!r.done.length && !r.problems.length ? [el("li", { textContent: "Nichts geändert." })] : []));
}
async function busy(button, fn) {
  button.disabled = true; const t = button.textContent; button.textContent = "Moment …";
  try { await fn(); } catch (e) { toast("KI: " + (e.message || e.code || "Fehler")); } finally { button.disabled = false; button.textContent = t; }
}
function buildUI() {
  $("#week").append(...WEEK_FIELDS.map(([k, l, t, o]) => field("week." + k, l, t, o)), el("p", { id: "arNote", className: "muted" }));
  $("#content").append(...CONTENT_FIELDS.map(([k, l, t, o]) => field("week." + k, l, t, o)));
  $("#fonts").append(...FONT_FIELDS.map(([k, l, t, o]) => field("design." + k, l, t, o)));
  $("#plan").append(...PLAN_FIELDS.map(([k, l, t, o]) => field("plan." + k, l, t, o)), upload("Eigenes Hintergrundfoto", "photo", 1400, "image/jpeg"));
  $("#colors").append(...Object.entries(COLOR_LABELS).map(([k, l]) => field("farben." + k, l, "color")), btn("Farben des Schemas", () => { snapshot(); R().week.design.farben = {}; persist(); refresh(); }, "quiet"));
  $("#fest").append(...FEST_FIELDS.map(([k, l, t, o]) => field("fest." + k, l, t || "text", o)), upload("Eigene Fußleiste (Bild in voller Breite)", "logo", 1600, "image/png"));
  $("#designActions").append(
    btn("Variante würfeln", () => doIt("wuerfeln")), btn("Als eigenes Design speichern", () => doIt("designSpeichern", $("#designName").value)),
    btn("Zurücksetzen", () => doIt("designZuruecksetzen"), "quiet"), confirmBtn("Eigenes Design löschen", () => doIt("designLoeschen")));
  $("#seriesActions").append(btn("Neue Reihe", () => doIt("neueReihe", $("#seriesName").value)), confirmBtn("Diese Reihe löschen", () => {
    if (Object.keys(data.reihen).length < 2) return toast("Die letzte Reihe bleibt.");
    snapshot(); delete data.reihen[data.cur]; data.cur = Object.keys(data.reihen)[0]; persist(); refresh();
  }));
  $("#tabs").append(...Object.entries(FORMATS).map(([f, d]) => { const b = btn(d.n, () => { fmt = f; page = 0; refresh(); }); b.dataset.f = f; b.setAttribute("role", "tab"); return b; }));
  $("#prev").onclick = () => { page = Math.max(0, page - 1); preview(); };
  $("#next").onclick = () => { page = Math.min(last.canvases.length - 1, page + 1); preview(); };
  $("#saveOne").onclick = () => save([fmt]);
  $("#saveAll").onclick = () => save(["feed", "story", "hl", "af", "as"], true);
  $("#saveCar").onclick = () => save(["car"], true);
  $("#more").onclick = () => {
    const open = document.body.classList.toggle("more");
    if (open) $("#card-woche").open = true;
    simpleView(); preview();
    if (open) requestAnimationFrame(() => $("#more").scrollIntoView());
  };
  $("#fix").onclick = () => { $("#result").replaceChildren(el("li", { textContent: "So steht’s gerade auf dem Flyer: " + $("#check").textContent.replace("Prüf kurz: ", "") })); scrollTo(0, 0); $("#say").focus(); };
  $("#otherDesign").onclick = () => { const ids = allDesigns().map(([id]) => id); snapshot(); R().week.design = designFor(ids[(ids.indexOf(R().week.design.id) + 1) % ids.length]); persist(); refresh(); };
  const run = () => { const t = $("#say").value.trim(); if (!t) return $("#say").focus(); busy($("#go"), async () => { const r = await speak(t); report(r); if (r.done.length) { $("#say").value = ""; $("#say").blur(); if (matchMedia("(max-width:760px)").matches) requestAnimationFrame(() => $("#view").scrollIntoView()); } }).then(simpleView); };
  $("#go").onclick = run;
  $("#say").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); run(); } });
  $("#chips").append(...["Uhrzeit: 19:30", "Begriff etwas größer", "Arabisch im Highlight höher", "Bismillah überall aus", "Design Laternen", "Farbschema Smaragd", "Neue Woche", "Zeig mir das Highlight", "Alles automatisch", "Rückgängig"].map(t => btn(t, () => { $("#say").value = t; run(); }, "chip")));
  $("#designKI").onclick = () => { const t = $("#designDesc").value.trim(); if (t) busy($("#designKI"), async () => report(await designByText(t))); };
  $("#backup").onclick = () => deliver([{ name: `flyer-sicherung_${today()}.json`, blob: new Blob([backup()], { type: "application/json" }) }], "sicherung.zip", false);
  $("#restore").onchange = async e => { try { restore(await e.target.files[0].text()); toast("Sicherung geladen."); } catch (err) { toast("Laden fehlgeschlagen: " + err.message); } e.target.value = ""; };
  $("#archiveNow").onclick = () => doIt("archivieren");
  if (!window.claude) {
    $("#keyBox").hidden = false; $("#apiKey").value = store.get(LS_KEY) || "";
    $("#apiKey").onchange = () => { store.set(LS_KEY, $("#apiKey").value.trim()); refresh(); };
  }
}

async function connect() {
  if (!window.claude?.use) return;
  claude.use("downloads").then(d => downloads = d);
  claude.use("sample").then(s => { sample = s; refresh(); });
  const localTs = data.ts;
  db = await claude.use("db");
  if (!db) return $("#sync").textContent = "Nur auf diesem Gerät gespeichert.";
  try {
    const [set, img, weeks] = await Promise.all([db.doc("app/settings").get(), db.doc("app/bilder").get(), db.collection("wochen").get()]);
    if (img.exists) { images = JSON.parse(img.data().json); loadImages(); }
    dbReady = true;
    const stored = Object.fromEntries(weeks.docs.map(d => [d.id, JSON.parse(d.data().json)]));
    if (set.exists) archive = stored; else { Object.assign(archive, stored); Object.keys(archive).forEach(persistWeek); }
    store.set(LS_ARCH, JSON.stringify(archive));
    const remote = set.exists ? migrate(JSON.parse(set.data().json)) : null;
    if (remote && remote.ts > localTs) { data = remote; store.set(LS, JSON.stringify(data)); } else if (data.ts) persist();
    refresh(); $("#sync").textContent = "Gespeichert in der Datenbank.";
  } catch (e) { $("#sync").textContent = "Datenbank nicht erreichbar, nur auf diesem Gerät gespeichert."; }
}
async function loadFonts() {
  await Promise.all(window.ASSETS.fonts.map(f => { const ff = new FontFace(f.family, `url(${f.data})`, { style: f.style, weight: f.weight, unicodeRange: f.range }); document.fonts.add(ff); return ff.load(); }));
}
async function init() {
  const parse = k => { try { return JSON.parse(store.get(k)); } catch { return null; } };
  data = migrate(parse(LS)) || data; archive = parse(LS_ARCH) || {}; images = parse(LS_IMG) || {};
  await loadFonts().catch(() => toast("Schriften konnten nicht geladen werden."));
  document.head.append(el("script", { src: "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js", onload: () => preview() }));
  buildUI(); await loadImages(); refresh(); connect();
  window.ready = true;
}
init();
