<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bus Cask Configurator</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@300;400&family=Oswald:wght@300;400;500&display=swap" rel="stylesheet">
<style>
/* VOICE: warm, eerlijk, ambachtelijk; een webshop die voelt als het pakhuis van Bus
   IDEA: de bodem van een eikenhouten vat, met krijt en sjabloon beschreven door de stoker
   PICTURE: een groot vatbodem-SVG dat live jouw naam, maat, vatsoort en prijs draagt
   COLOUR and TYPE: verkoold eiken bruin, kalkwit sjabloon, koper als accent; Allerta Stencil + Figtree
   LAYOUT: configurator met vatbodem bovenaan, daarna drie manieren, momenten, prijslijst, werkwijze, vragen */
:root{color-scheme:light dark;--bg:light-dark(#f4ede2,#1a110b);--ink:light-dark(#24170e,#f1e7d8);--oak:#3a2416;--oak2:#563521;--chalk:#f3ece1;--cu:#c8743a;--mute:light-dark(#6d5a4a,#b8a690);--card:light-dark(#fffaf2,#24180f);--line:light-dark(#dccdb8,#3b2a1d)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Figtree,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{line-height:1.05;text-wrap:balance;margin:0 0 .4em}h2{font-size:clamp(28px,4vw,40px);font-weight:800}h3{font-size:20px}
.band{padding:clamp(28px,4vw,64px) max(5vw,16px)}.in{max-width:1240px;margin:0 auto}
.st{font-family:"Allerta Stencil",Figtree,sans-serif;letter-spacing:.02em}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:999px;border:0;background:var(--cu);color:#fff;font:800 16px Figtree,sans-serif;cursor:pointer;white-space:nowrap}
.btn:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid var(--cu);outline-offset:2px}
.scroll{overflow-x:auto}[hidden]{display:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<style>
.top{background:var(--oak);color:var(--chalk);padding:14px max(5vw,16px)}
.top .in{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.top b{font-size:20px;margin-right:auto}.top a{color:var(--chalk);text-decoration:none;opacity:.85;font-size:15px}
</style>

<style>
.hero{background:var(--oak);color:var(--chalk);padding-top:8px}
.hero h1{font-size:clamp(34px,5vw,52px);font-weight:800}
.hero p.lead{max-width:60ch;color:#e4d4bf;margin:0 0 22px}
.cfg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:start}
.panel{background:#2a1a10;border-radius:18px;padding:clamp(16px,2.4vw,26px)}
.step{margin-bottom:18px}.step>span{display:block;font-weight:800;margin-bottom:8px}
.opts{display:flex;flex-wrap:wrap;gap:8px}
.opt{min-height:44px;padding:8px 14px;border-radius:12px;border:1.5px solid #6b4a32;background:transparent;color:var(--chalk);font:600 15px Figtree,sans-serif;cursor:pointer;text-align:left}
.opt small{display:block;font-weight:400;opacity:.75;font-size:13px}
.opt[aria-pressed=true]{background:var(--chalk);color:var(--oak);border-color:var(--chalk)}
.field{display:grid;gap:6px}.field input,.field select{min-height:44px;font:16px Figtree,sans-serif;border-radius:10px;border:1.5px solid #6b4a32;background:#1f140c;color:var(--chalk);padding:0 12px}
.chk{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer}.chk input{width:22px;height:22px;accent-color:var(--cu);flex:none;margin-top:2px}
.chk small{display:block;opacity:.75;font-size:13px}
.vis{position:sticky;top:16px}
.fig{position:relative;aspect-ratio:1/1;max-width:520px;margin:0 auto}.fig svg{width:100%;height:100%;display:block}
.sum{background:#2a1a10;border-radius:18px;padding:18px 20px;margin:16px auto 0;max-width:520px}
.price{font-size:clamp(40px,6vw,56px);font-weight:800;line-height:1;white-space:nowrap}
.sum dl{display:grid;grid-template-columns:1fr auto;gap:4px 14px;margin:12px 0 14px;font-size:15px}.sum dd{margin:0;text-align:right;white-space:nowrap}.sum dt{opacity:.8}
.note{font-size:13px;opacity:.75}
@media(max-width:860px){.cfg{grid-template-columns:minmax(0,1fr)}.vis{position:static;order:-1}}
</style>
<section class="band hero"><div class="in">
<p class="kick">Bus Cask Configurator</p><hr class="sb">
<h1>Jouw eigen vat Bus</h1>
<p class="lead">Thuis aan de tap of in je mancave, in onze kluis om te komen proeven, of rustig rijpend in het pakhuis. Van 10 tot 500 liter, gevuld met onze single estate new make of whisky uit Brabant.</p>
<div class="cfg">
 <div class="panel" id="config">
  <div class="step"><span>1. Waar rijpt je vat?</span><div class="opts" id="o-var"></div></div>
  <div class="step"><span>2. Hoe groot?</span><div class="opts" id="o-size"></div><div class="field aantalveld"><label for="aantal">Aantal vaten</label><select id="aantal"></select></div></div>
  <div class="step" id="s-mode" hidden><span>Wat heeft jouw voorkeur?</span><div class="opts" id="o-mode"></div></div>
  <div class="step" id="s-herk" hidden><span>Nieuw of al rijpend?</span><div class="opts" id="o-herk"></div></div>
  <div class="step"><span>3. Welk vat?</span><div class="opts" id="o-type"></div></div>
  <div class="step field"><span>4. Naam of tekst op je vat</span><input id="naam" maxlength="22" value="Familie Janssen" autocomplete="off"></div>
  <div class="step"><span>5. Maak het van jou</span>
   <label class="chk"><input type="checkbox" id="x-delen"><span>Samen met vrienden<small>Eén vat met jou als eigenaar. Deel de kosten en het proeven, met maximaal 10 personen</small></span></label>
   <div class="field" id="delen-n" hidden><label for="n" style="display:block;font-size:14px;color:#cfcfcf;margin-bottom:4px">Met hoeveel personen deel je het vat?</label><select id="n"></select><div id="pp" style="margin-top:10px;font:500 22px/1.2 Oswald,sans-serif;color:#c7a225"></div><small style="display:block;font-size:14px;color:#cfcfcf;margin-top:4px">Factuur en certificaat staan op jouw naam.</small></div>
   <label class="chk"><input type="checkbox" id="x-cadeau"><span>Als cadeau<small>Factuur op jouw naam, vat en certificaat op naam van de ontvanger</small></span></label>
  </div>
  <div class="step"><span>6. Hoe wil je betalen?</span><div class="opts" id="o-pay"></div><div id="s-pm"><label class="pmk" id="pmk">Betaalmethode</label><div class="opts" id="o-pm" role="group" aria-labelledby="pmk"></div></div></div>
  <div class="step" id="s-geg" hidden><span>7. Jouw gegevens</span>
   <div class="geg" id="geg-obl"><label>Welke obligatie wissel je in?<input id="g-lening" maxlength="120" placeholder="Bijvoorbeeld Sharefunders 2025"></label><label>Hoofdsom in euro<input id="g-obl" type="number" min="0" step="1" inputmode="numeric" placeholder="Bijvoorbeeld 2500"></label></div>
   <div class="geg"><label>Voornaam<input id="g-vn" maxlength="60" autocomplete="given-name"></label><label>Achternaam<input id="g-an" maxlength="80" autocomplete="family-name"></label></div>
   <div class="geg"><label>Bedrijf (als de factuur op een bedrijf moet)<input id="g-bedrijf" maxlength="100" autocomplete="organization"></label></div>
   <div class="geg"><label>E-mailadres<input id="g-email" type="email" maxlength="120" autocomplete="email"></label><label>Telefoon<input id="g-tel" type="tel" maxlength="30" autocomplete="tel"></label></div>
   <div class="geg"><label>Straat en huisnummer<input id="g-straat" maxlength="120" autocomplete="street-address"></label></div>
   <div class="geg"><label>Postcode<input id="g-pc" maxlength="12" autocomplete="postal-code"></label><label>Plaats<input id="g-plaats" maxlength="80" autocomplete="address-level2"></label></div>
  </div>
 </div>
 <div class="vis">
  <div class="fig" aria-label="Voorbeeld van je vatbodem"><svg id="cask" viewBox="0 0 520 520"></svg></div>
  <div class="sum">
   <div class="price" id="p-main"></div>
   <div class="note" id="p-sub"></div>
   <dl id="p-dl"></dl>
   <div class="codeblok"><label for="code" class="sub">Waardebon of kortingscode</label><div class="coderow"><input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Bijvoorbeeld BUS-XXXXXXXXXXXX"><button type="button" class="btn2" id="code-btn">Inwisselen</button></div><p class="codemsg" id="code-msg" aria-live="polite"></p><div id="code-lijst"></div></div>
   <button class="btn" id="koop" type="button">Koop dit vat</button>
   <p class="note" id="msg" aria-live="polite"></p>
  </div>
 </div>
</div>
</div></section>

<style>
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:22px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px}
.card svg{width:44px;height:44px;color:var(--cu)}
.card ul{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:8px}
.card li{display:flex;gap:10px}.card li::before{content:"";flex:none;width:8px;height:8px;margin-top:9px;border-radius:2px;background:var(--cu)}
.from{font-weight:800;font-size:22px;margin-top:12px;white-space:nowrap}.from small{font-weight:400;font-size:14px;color:var(--mute)}
@media(max-width:860px){.three{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="band" id="manieren"><div class="in">
<p class="kick">Thuis, kluis of pakhuis</p><hr class="sb">
<h2>Drie manieren om vateigenaar te worden</h2>
<p style="max-width:62ch;color:var(--mute)">Kies wat bij je past: zelf tappen, samen proeven op het landgoed, of het grote werk met een vat dat jaren rijpt.</p>
<div class="three">
 <div class="card"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5"><ellipse cx="24" cy="24" rx="15" ry="18"/><path d="M9 17h30M9 31h30M24 6v4"/><path d="M33 26h7v6"/></svg>
  <h3>Thuisvat</h3><p>Thuis aan de tap of in je mancave, van 10 tot 500 liter. Je haalt je vat gevuld op bij onze distillery en het rijpt verder bij jou. Proef elke maand hoe het verandert en tap zelf je glas.</p>
  <ul><li>Accijns en btw al inbegrepen</li><li>Rijpen: na 3 jaar is het whisky</li><li>Finishen: whisky vanaf dag één</li></ul>
  <div class="from">vanaf € 795 <small>10 liter</small></div></div>
 <div class="card"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="7" y="9" width="34" height="32" rx="3"/><circle cx="24" cy="25" r="7"/><path d="M24 18v3M24 29v3M17 25h3M28 25h3"/></svg>
  <h3>Kluisvat</h3><p>Je vat met 3-jarige Bus Whisky krijgt een finish in onze kluis op het landgoed. Kom langs en proef bij elk bezoek hoe het vat je whisky verandert.</p>
  <ul><li>Whisky vanaf dag één, finish naar keuze</li><li>Proeven uit je eigen vat bij elk bezoek</li><li>3 jaar kluisplek inbegrepen</li><li>Accijns en btw al betaald, fles mee naar huis</li></ul>
  <div class="from">vanaf € 945 <small>10 liter</small></div></div>
 <div class="card"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 22 24 9l19 13v19H5z"/><ellipse cx="17" cy="33" rx="5" ry="6"/><ellipse cx="31" cy="33" rx="5" ry="6"/></svg>
  <h3>Investeringsvat</h3><p>Een groot vat rijpt in ons pakhuis onder douaneverzegeling. Jij bent juridisch eigenaar, wij zorgen voor opslag en verzekering.</p>
  <ul><li>5 jaar opslag en verzekering inbegrepen</li><li>Accijns en btw pas bij bottelen</li><li>Bottelen met eigen etiket wanneer jij wilt</li><li>Naam op het vat en schildje in de ontvangstruimte</li></ul>
  <div class="from">vanaf € 2.445 <small>64 liter, excl. btw, onder accijnsschorsing</small></div></div>
</div>
</div></section>

<style>
.mom{background:var(--oak2);color:var(--chalk)}
.grid5{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-top:20px}@media(min-width:900px){.grid5{grid-template-columns:repeat(3,1fr)}}
.m{border:1.5px solid #7a5438;border-radius:16px;padding:18px}.m h3{font-size:18px}.m p{margin:0;font-size:15px;color:#e8d8c2}
.m button{margin-top:12px;min-height:44px;background:none;border:0;color:#f0b48a;font:800 15px Figtree,sans-serif;cursor:pointer;padding:0}
</style>
<section class="band mom" id="momenten"><div class="in">
<p class="kick">Voor ieder moment</p><hr class="sb">
<h2>Een vat voor elk moment</h2>
<div class="grid5" id="moments"></div>
</div></section>

<style>
table{border-collapse:collapse;width:100%;font-size:15px}th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
td.n,th.n{text-align:right;white-space:nowrap}thead th{font-size:13px;color:var(--mute);font-weight:600}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.tab{min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 15px Figtree,sans-serif;cursor:pointer}
.tab[aria-pressed=true]{background:var(--oak);color:var(--chalk);border-color:var(--oak)}
</style>
<section class="band" id="prijzen"><div class="in">
<p class="kick">Prijslijst 2027</p><hr class="sb">
<h2>Alle prijzen</h2>
<p style="color:var(--mute);max-width:65ch">Thuis en kluis inclusief accijns en btw. Pakhuisvaten liggen onder accijnsschorsing: prijzen excl. btw en accijns, die betaal je pas als het vat het pakhuis verlaat.</p>
<div class="tabs" id="ptabs"></div>
<div class="scroll"><table class="stack"><thead><tr><th>Vat</th><th>Vatsoorten</th><th>Levertijd</th><th class="n">Flessen 50 cl<a href="#voetnoot" style="color:inherit;text-decoration:none">*</a></th><th class="n">Prijs</th></tr></thead><tbody id="ptable"></tbody></table></div>
<p class="note" id="voetnoot" style="margin-top:10px">* Flessen: indicatie bij 46%, na 10% angels' share (verdamping tijdens het rijpen). Vulsterkte 65%. Accijnstarief 2027 is een raming; het definitieve tarief volgt in januari.</p>
</div></section>

<style>
.how{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:18px;counter-reset:s}
.how div{border-top:3px solid var(--cu);padding-top:12px}.how b{display:block;font-size:18px}
@media(max-width:860px){.how{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.how{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="band"><div class="in">
<p class="kick">Van bestelling tot fles</p><hr class="sb">
<h2>Zo werkt het</h2>
<div class="how">
 <div><b>Kies je vat</b>Maat, vatsoort en plek. Je reserveert online en ontvangt je vatnummer en vuldatum per mail.</div>
 <div><b>Vul het samen</b>We vullen één keer per maand, binnen 1 tot 6 weken na je bestelling. Kom erbij of ontvang foto's.</div>
 <div><b>Volg je whisky</b>Met een kluisvat proef je bij elk bezoek hoe je whisky zich ontwikkelt.</div>
 <div><b>Geniet of verkoop</b>Laat bottelen met je eigen etiket, laat langer rijpen of draag je vat over aan een andere eigenaar.</div>
</div>
</div></section>

<style>
details{border-bottom:1px solid var(--line);padding:6px 0}summary{cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center}
details p{margin:0 0 12px;color:var(--mute);max-width:70ch}
</style>
<section class="band" id="vragen"><div class="in">
<p class="kick">Goed om te weten</p><hr class="sb">
<h2>Vragen</h2>
<details><summary>Wanneer is het whisky?</summary><p>Na minimaal drie jaar rijping in een eikenhouten vat. Tot die tijd heet het Bus New Make. In een klein vat gaat rijping sneller, dus proef regelmatig.</p></details>
<details><summary>Wanneer wordt mijn vat gevuld?</summary><p>We vullen één keer per maand. Afhankelijk van je bestelmoment is je vat binnen 1 tot 6 weken gevuld. Na je bestelling mailen we je de vuldatum. Een butt van 500 liter stellen we samen op aanvraag.</p></details>
<details><summary>Wat zit er in mijn vat?</summary><p>Onze single estate new make op 65%, met minimaal 5 dagen vergisting en non chill filtered. Geen toevoegingen voor kleur of smaak.</p></details>
<details><summary>Wat is een finish?</summary><p>We vullen je vat met Bus Whisky die 3 jaar op een bourbonvat heeft gerijpt. In jouw kleinere vat, bijvoorbeeld een Oloroso- of PX-vat, krijgt hij er een extra laag smaak bij. Elke maand proef je het verschil.</p></details>
<details><summary>Hoe werkt proeven in de kluis?</summary><p>Je vat ligt op naam in onze kluis. Bij elk bezoek tapt een collega een glas voor je en je gezelschap. Een fles mee naar huis tappen kan altijd, de accijns is al betaald.</p></details>
<details><summary>Wat kost bottelen later?</summary><p>Je krijgt vooraf een vaste offerte per fles, met je eigen etiket. Bij een investeringsvat komen dan ook accijns en btw.</p></details>
<details><summary>Hoe werkt een vat samen met vrienden?</summary><p>Eén van jullie koopt het vat en is de enige eigenaar: de factuur en het certificaat staan op die naam. De anderen delen de kosten met de eigenaar en proeven mee. Het eigendom blijft in zijn geheel bij die ene eigenaar, zo blijft het helder voor iedereen.</p></details>
<details><summary>Kan ik mijn vat verkopen?</summary><p>Ja. Je vat is van jou en je verkoopt het zelf aan wie je wilt. Wij leggen de overdracht vast in onze administratie.</p></details>
<details><summary>Hoe krijg ik mijn thuisvaatje?</summary><p>Je haalt je vaatje gevuld en verzegeld op bij onze distillery. Neem je legitimatie mee, want alcohol geven we alleen mee aan 18-plussers.</p></details>
</div></section>



<footer class="band" style="background:var(--oak);color:var(--chalk);font-size:14px"><div class="in">Bus Whisky Distillers, Heideweg 1a, 5472 LC Loosbroek · caskprogram@buswhisky.com · Geniet, maar drink met mate. Geen 18, geen alcohol.</div></footer>

<script>
{
const V={
 thuis:{label:"Thuis",sub:"Bij jou thuis",sizes:{10:795,32:2095,64:3845,128:7495,200:11195,240:13945,500:28445},acc:true,btw:true},
 kluis:{label:"Kluis",sub:"Op ons landgoed",sizes:{10:945,32:2295,64:4095},acc:true,btw:true},
 agp:{label:"Pakhuis",sub:"Onder douaneverzegeling",sizes:{64:2445,128:4595,200:7000,240:8745,500:17745},acc:false,btw:false}
};
const ACC={10:116,32:370,64:741,128:1482,200:2316,240:2779,500:5789};
const REFILL={10:545,32:1595};
const FINT={10:795,32:2045,64:3745};const ACCF={10:107,32:342,64:684};const FLF={10:22,32:71,64:143};
const FINTYPES=["Oloroso","PX","Amontillado","Palo Cortado","Fino","Manzanilla","Moscatel","Rode wijn"];
const FL={10:24,32:77,64:155,128:309,200:483,240:580,500:1208};
const LT={10:"Gevuld binnen 6 weken",32:"Gevuld binnen 6 weken",64:"Gevuld binnen 6 weken",128:"Gevuld binnen 6 weken",200:"Gevuld binnen 6 weken",240:"Gevuld binnen 6 weken",500:"Op aanvraag"};
const NAAM={10:"Vaatje",32:"Blood tub",64:"Octave",128:"Quarter cask",200:"Bourbon barrel",240:"Sherry cask",500:"Butt"};
const KLEIN=["Oloroso","PX","Amontillado","Palo Cortado","Fino","Manzanilla","Moscatel","Rode wijn","Bourbon"];
const TYPES=l=>l<=128?KLEIN:l==200?["Bourbon"]:["Oloroso","PX"];
const eur=n=>"€ "+Math.round(n).toLocaleString("nl-NL");
const eur2=n=>"€ "+Number(n).toLocaleString("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2});
const CODEURL="https://buswhiskyevents.app.n8n.cloud/webhook/cask-code";
function oblkorting(p){return S.pay=="obligatie"?Math.round(p*OBLK*100)/100:0}
function korting(p){if(!S.kc)return 0;const k=S.kc.vorm=="procent"?p*S.kc.waarde/100:S.kc.waarde;return Math.round(Math.max(0,Math.min(k,p*0.25-oblkorting(p)))*100)/100}
function oblbedrag(){const v=Number(($("g-obl")||{}).value||0);return S.pay=="obligatie"&&v>0?Math.round(v*100)/100:0}
function bonaf(r){return S.bon?Math.round(Math.max(0,Math.min(S.bon.saldo,r))*100)/100:0}
const PM=[["ideal","iDEAL"],["bancontact","Bancontact"],["creditcard","Creditcard"]];
const S={v:"thuis",l:10,t:"Oloroso",pay:"direct",pm:"ideal",h:"nieuw",m:"rijpen"};
const MODES=()=>S.v=="kluis"||S.l<64?["finish"]:(S.v=="thuis"&&S.l==64?["rijpen","finish"]:["rijpen"]);
const FIN=()=>S.m=="finish";
const AANT=()=>Math.max(1,+(($("aantal")||{}).value||1));
const PRIJS=()=>(FIN()&&S.v=="thuis"?FINT[S.l]:V[S.v].sizes[S.l])*AANT();
const MODETXT={rijpen:["Rijpen","New make spirit recht uit de ketel"],finish:["Finishen","3-jarige Bus Whisky krijgt een finish"]};
const HERK=[["nieuw","Vul je eigen vat","Beleven: wij vullen het vat met jou"],["bestaand","Koop een bestaand vat","Beleggen: 0 tot 1 jaar oud, uit voorraad"]];
const BEST=()=>S.h=="bestaand";
const LTX=()=>BEST()?"Direct beschikbaar, al gevuld":LT[S.l];
const PAY=l=>(l==500?[]:[["direct","Direct betalen","iDEAL of creditcard"]]).concat([["factuur","Op factuur","Betalen binnen 7 dagen"],["obligatie","Obligatie inwisselen","Met 10% extra korting"]]);
function metaV(id,w){const i=String(id||"");let k=0;const f=()=>{try{const p=window.parent;if(p.fbq&&p.Cookiebot&&p.Cookiebot.consent.marketing){if(i&&sessionStorage.getItem("bus_cask_m")==i)return;if(i)sessionStorage.setItem("bus_cask_m",i);p.fbq("track","SubmitApplication",Object.assign({content_name:"eigen vat"},w>0?{value:w,currency:"EUR"}:{}));return}}catch(e){}if(++k<40)setTimeout(f,500)};f()}
const OBLK=0.10;const AANVRAAGURL="https://buswhiskyevents.app.n8n.cloud/webhook/cask-aanvraag";
const RESTXT=()=>"We houden "+(AANT()>1?"deze vaten":"dit vat")+" voor je gereserveerd tot de betaaltermijn van je factuur is verlopen.";
const RESTTXT="Voor je restant krijg je een waardebon met 10% bonus, te besteden in de webshop, het restaurant of de B&B.";const BONUS=0.10;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
for(let i=1;i<=10;i++)$("aantal").insertAdjacentHTML("beforeend",`<option value="${i}">${i} ${i==1?"vat":"vaten"}</option>`);
for(let i=2;i<=10;i++)$("n").insertAdjacentHTML("beforeend",`<option value="${i}">${i} personen, jij inbegrepen</option>`);
function opts(){
 $("o-var").innerHTML=Object.entries(V).map(([k,o])=>`<button class="opt" type="button" data-v="${k}" aria-pressed="${S.v==k}">${o.label}<small>${o.sub}</small></button>`).join("");
 const sz=Object.keys(V[S.v].sizes).map(Number);if(!sz.includes(S.l))S.l=sz[0];
 $("o-size").innerHTML=sz.map(l=>`<button class="opt" type="button" data-l="${l}" aria-pressed="${S.l==l}">${l} L<small>${NAAM[l]}</small></button>`).join("");
 const HK=true;$("s-herk").hidden=!HK;if(!HK)S.h="nieuw";
 $("o-herk").innerHTML=HERK.map(([k,a,b])=>`<button class="opt" type="button" data-h="${k}" aria-pressed="${S.h==k}">${a}<small>${b}</small></button>`).join("");
 const md=MODES();if(!md.includes(S.m))S.m=md[0];$("s-mode").hidden=S.v=="agp"||md.length<1||(S.v=="thuis"&&S.l>64);
 $("o-mode").innerHTML=md.map(k=>`<button class="opt" type="button" data-m2="${k}" aria-pressed="${S.m==k}">${MODETXT[k][0]}<small>${MODETXT[k][1]}</small></button>`).join("");
 
 const ts=FIN()?FINTYPES:TYPES(S.l);if(!ts.includes(S.t))S.t=ts[0];
 $("o-type").innerHTML=ts.map(t=>`<button class="opt" type="button" data-t="${t}" aria-pressed="${S.t==t}">${t}</button>`).join("");
 const pays=PAY(S.l);if(!pays.some(p=>p[0]==S.pay))S.pay=pays[0][0];
 $("o-pay").innerHTML=pays.map(([k,a,b])=>`<button class="opt" type="button" data-p="${k}" aria-pressed="${S.pay==k}">${a}<small>${b}</small></button>`).join("");
 $("s-pm").hidden=S.pay!="direct";$("o-pm").innerHTML=PM.map(([k,a])=>`<button class="opt" type="button" data-pm="${k}" aria-pressed="${S.pm==k}">${a}</button>`).join("");
 $("s-geg").hidden=false;$("geg-obl").hidden=S.pay!="obligatie";
 
}
function cask(){
 const SCH={10:0.564,32:0.673,64:0.745,128:0.845,200:0.9,240:0.909,500:1};$("cask").style.transform="scale("+(SCH[S.l]||0.48)+")";
 const nm=esc(($("naam").value||"Jouw naam").toUpperCase());
 const staves=Array.from({length:9},(_,i)=>{const x=60+i*44;return `<line x1="${x+44}" y1="70" x2="${x+44}" y2="450" stroke="#2a1a10" stroke-width="2" opacity=".5"/>`}).join("");
 $("cask").innerHTML=`<defs><radialGradient id="w" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#8a5a36"/><stop offset=".7" stop-color="#6a4226"/><stop offset="1" stop-color="#3e2614"/></radialGradient><clipPath id="c"><circle cx="260" cy="260" r="200"/></clipPath></defs>
 <circle cx="266" cy="270" r="232" fill="#000" opacity=".28"/>
 <circle cx="260" cy="260" r="232" fill="#2b1c12"/><circle cx="260" cy="260" r="222" fill="none" stroke="#7d7f80" stroke-width="14"/><circle cx="260" cy="260" r="222" fill="none" stroke="#b7b9b8" stroke-width="3" opacity=".6"/>
 <circle cx="260" cy="260" r="200" fill="url(#w)"/><g clip-path="url(#c)">${staves}</g>
 <circle cx="260" cy="400" r="16" fill="#3e2614" stroke="#24150b" stroke-width="3"/>
 <g fill="#f3ece1" font-family="Oswald,sans-serif" text-anchor="middle">
 <text x="260" y="150" font-size="26" opacity=".9">BUS WHISKY</text>
 <text x="260" y="182" font-size="15" opacity=".75">BRABANT NL · SINGLE ESTATE</text>
 <text x="260" y="248" font-size="${nm.length>16?26:34}">${nm}</text>
 <text x="260" y="296" font-size="22">${S.l} L · ${esc(S.t.toUpperCase())}${FIN()?" FINISH":""}</text>
 <text x="260" y="330" font-size="17" opacity=".8">${V[S.v].label.toUpperCase()} · ${FIN()?"3 JAAR BOURBON CASK":"65%"} · ${BEST()?"2026":"2027"}</text></g>`;
}
function sum(){
 const o=V[S.v],p=PRIJS(),delen=$("x-delen").checked,n=delen?+$("n").value:1,term=S.pay=="termijn";
 $("delen-n").hidden=!delen;
 const ok=oblkorting(p),kort=korting(p),bon=bonaf(p-ok-kort),tb=Math.round((p-ok-kort-bon)*100)/100;
 const obl=oblbedrag(),inw=Math.min(obl,tb),bij=Math.round((tb-inw)*100)/100,rest=Math.round((obl-inw)*100)/100;
 S.calc={p,ok,kort,bon,tb,obl,bij,rest};
 let main=S.pay=="obligatie"&&obl>0?bij:(term?tb/12:tb);
 $("p-main").textContent=(Number.isInteger(Math.round(main*100)/100)?eur(main):eur2(main))+(term?" p/m":"");
 $("p-sub").textContent=(term?"12 maanden · ":"")+(o.btw?"incl. accijns en btw":"excl. btw, onder accijnsschorsing");
 const rows=[["Vat",(AANT()>1?AANT()+"x ":"")+`${S.l} liter ${NAAM[S.l].toLowerCase()}, ${S.t}`+(FIN()?" finish":"")+(BEST()?", al gevuld (0 tot 1 jaar)":"")],["Inhoud",FIN()?"3-jarige Bus Whisky van een bourbonvat":"Bus new make, 65%"],["Levertijd",LTX()],["Totaal",(S.l==500?"indicatie ":"")+eur(p)+(o.btw?"":" excl. btw, onder accijnsschorsing")]];
 if(delen){const pp=main/n;$("pp").textContent=(Number.isInteger(Math.round(pp*100)/100)?eur(pp):eur2(pp))+(term?" p/m":"")+" per persoon";}
 if(ok)rows.push(["Obligatiekorting 10%","- "+eur2(ok)]);
 if(kort)rows.push(["Kortingscode "+S.kc.code+(kort<(S.kc.vorm=="procent"?p*S.kc.waarde/100:S.kc.waarde)?" (max 25%)":""),"- "+eur2(kort)]);
 if(bon)rows.push(["Waardebon "+S.bon.code,"- "+eur2(bon)]);
 if(kort||bon||ok)rows.push([S.pay=="obligatie"?"Waarde vat na korting":"Te betalen",eur2(tb)+(o.btw?"":" excl. btw")]);
 if(S.pay=="obligatie"&&obl>0){rows.push(["Obligatie ingewisseld","- "+eur2(inw)]);if(bij>0)rows.push(["Restantbedrag op factuur",eur2(bij)]);if(rest>0){rows.push(["Restant obligatie",eur2(rest)]);rows.push(["Jouw waardebon, met 10% bonus",eur2(Math.round(rest*(1+BONUS)*100)/100)]);}}
 if(o.acc)rows.push(["Waarvan accijns",eur((FIN()?ACCF:ACC)[S.l]*AANT())]);
 rows.push(["Betalen",{direct:"direct, met "+PM.find(m=>m[0]==S.pm)[1],termijn:"12 maanden zonder rente",factuur:"op factuur, binnen 7 dagen",obligatie:obl>0&&bij==0?"volledig met je obligatie":"met je obligatie, verschil op factuur"}[S.pay]]);
 rows.push(["Opbrengst straks","circa "+(FIN()?FLF:FL)[S.l]*AANT()+" flessen 50 cl"]);
 if(S.v=="kluis")rows.push(["Inbegrepen","3 jaar kluisplek, proeven"]);
 if(S.v=="agp")rows.push(["Inbegrepen","5 jaar opslag, verzekering"]);
 if(S.v=="thuis")rows.push(["Ophalen","bij onze distillery"+(S.l>=128?", op afspraak":"")]);
 
 if(delen)rows.push(["Eigenaar","jij, als enige op factuur en certificaat"]);
 if($("x-cadeau").checked)rows.push(["Cadeau","certificaat op naam ontvanger"]);
 $("koop").textContent=S.l==500?"Vraag dit vat aan":S.pay=="factuur"?"Reserveer dit vat":"Koop dit vat";$("msg").textContent=S.pay=="obligatie"&&rest>0?RESTTXT:S.pay=="factuur"&&S.l!=500?RESTXT():"";
 $("p-dl").innerHTML=rows.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("");
}
function all(){opts();cask();sum()}
window.__S=S;window.__sum=sum;window.__eur2=eur2;window.__CODEURL=CODEURL;
$("config").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b)return;if(b.dataset.v)S.v=b.dataset.v;if(b.dataset.l)S.l=+b.dataset.l;if(b.dataset.t)S.t=b.dataset.t;if(b.dataset.p)S.pay=b.dataset.p;if(b.dataset.pm)S.pm=b.dataset.pm;if(b.dataset.h)S.h=b.dataset.h;if(b.dataset.m2)S.m=b.dataset.m2;all()});
$("config").addEventListener("input",()=>{cask();sum()});
$("koop").addEventListener("click",async()=>{
 {
  const g=id=>($(id).value||"").trim();const ver=[["g-vn","voornaam"],["g-an","achternaam"],["g-email","e-mailadres"],["g-straat","straat en huisnummer"],["g-pc","postcode"],["g-plaats","plaats"]].concat(S.pay=="obligatie"?[["g-lening","welke obligatie"],["g-obl","bedrag dat je inwisselt"]]:[]);
  const mis=ver.filter(([id])=>!g(id)||(id=="g-obl"&&!(Number(g(id))>0)));
  if(g("g-email")&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g("g-email")))mis.push(["g-email","een geldig e-mailadres"]);
  if(mis.length){$("msg").textContent="Vul nog in: "+[...new Set(mis.map(m=>m[1]))].join(", ")+".";$(mis[0][0]).focus();return}
  const c=S.calc||{},opt=[$("x-delen").checked?"samen met "+$("n").value+" personen":"",$("x-cadeau").checked?"als cadeau":""].filter(Boolean).join(", ");
  const body={betaalwijze:S.pay,methode:S.pay=="direct"?S.pm:"",voornaam:g("g-vn"),achternaam:g("g-an"),bedrijf:g("g-bedrijf"),email:g("g-email"),telefoon:g("g-tel"),straat:g("g-straat"),postcode:g("g-pc"),plaats:g("g-plaats"),obligatielening:g("g-lening"),obligatie_bedrag:g("g-obl"),
   aantal:AANT(),vat:V[S.v].label+", "+(AANT()>1?AANT()+"x ":"")+S.l+" liter "+NAAM[S.l].toLowerCase()+", "+S.t+(FIN()?" finish":"")+(BEST()?", bestaand vat":""),naam_op_vat:g("naam"),vatprijs:c.p,korting:Math.round(((c.ok||0)+(c.kort||0))*100)/100,te_betalen:c.tb,bijbetalen:S.pay=="obligatie"?c.bij:c.tb,restant_obligatie:S.pay=="obligatie"?c.rest:0,opties:opt,code:[S.kc&&S.kc.code,S.bon&&S.bon.code].filter(Boolean).join(" ")};
  const b=$("koop");b.disabled=true;$("msg").textContent="Even versturen...";
  try{const r=await fetch(AANVRAAGURL,{method:"POST",body:JSON.stringify(body)}).then(x=>x.json());
   if(r.ok&&r.checkout){try{sessionStorage.setItem("bus_cask_v",String(c.tb||0))}catch(e){}$("msg").textContent="Je gaat nu naar de betaalpagina...";try{window.top.location.href=r.checkout}catch(e){window.location.href=r.checkout}return}
   if(r.ok)metaV(r.id,c.tb);if(r.ok)$("msg").textContent=S.pay=="obligatie"?"Dank je wel! We hebben je aanvraag ontvangen. We controleren je obligatie en mailen je binnen 2 werkdagen de bevestiging met je vatnummer"+(c.bij>0?" en de factuur voor het restantbedrag.":c.rest>0?" en je waardebon van "+eur2(Math.round(c.rest*(1+BONUS)*100)/100)+".":"."):"Dank je wel! We hebben je aanvraag ontvangen. Binnen 2 werkdagen mailen we je de factuur en je vatnummer."+(S.pay=="factuur"&&S.l!=500?" "+RESTXT():"");
   else $("msg").textContent=(r.velden||[]).includes("betaling")?"Betalen lukt even niet. Probeer het zo nog eens, of kies Op factuur.":"Vul nog in: "+(r.velden||[]).join(", ")+".";}
  catch(e){$("msg").textContent="Versturen lukt even niet. Probeer het zo nog eens."}
  b.disabled=false;return}
 $("msg").textContent=S.pay=="factuur"&&S.l!=500?"Concept: je ontvangt direct je vatnummer en de factuur per mail. Zodra je betaling binnen is, staat je vat vast: "+LTX().toLowerCase()+".":S.l==500?"Concept: je aanvraag komt binnen bij het Cask-team. Binnen 2 werkdagen hoor je welk vat we voor je reserveren en wanneer we vullen.":"Concept: hier start straks de betaling via Mollie. Je krijgt direct je vatnummer"+(BEST()?" van een vat dat al rijpt.":" en de vuldatum: "+LT[S.l].toLowerCase()+".")});
const MOM=[
 ["Geboortevat","Vul een vat in het geboortejaar. Op de 18e verjaardag ligt er een fles met het eigen geboortejaar klaar.","agp",64],
 ["Bruiloftvat","Vul je vat op de trouwdag en open het op je eerste lustrum, samen met je gasten van toen.","agp",64],
 ["In memoriamvat","Een vat ter nagedachtenis aan een dierbare. Proef samen met familie op de momenten die ertoe doen en haal herinneringen op.","kluis",32],
 ["Vriendenvat","Eén vat in de kluis op jouw naam, en samen met je vrienden proeven bij elk bezoek.","kluis",64],
 ["Bedrijfsvat","Eigen etiket voor relatiegeschenken, en een proefavond met je team op het landgoed.","agp",240],
 ["Proefvaatje voor slijter en horeca","Een 10 liter vaatje Bus op de bar of toonbank: zelf tappen en laten proeven.","thuis",10]
];
$("moments").innerHTML=MOM.map((m,i)=>`<div class="m"><h3>${m[0]}</h3><p>${m[1]}</p><button type="button" data-m="${i}">Stel samen</button></div>`).join("");
$("moments").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const m=MOM[b.dataset.m];S.v=m[2];S.l=m[3];
 if(m[0]=="Vriendenvat"){$("x-delen").checked=true;$("n").value="10"}all();document.getElementById("config").scrollIntoView({behavior:"smooth"})});
let tab="thuis";
function table(){
 $("ptabs").innerHTML=Object.entries(V).map(([k,o])=>`<button class="tab" type="button" data-k="${k}" aria-pressed="${tab==k}">${o.label}</button>`).join("");
 const o=V[tab];let r=Object.entries(o.sizes).filter(([l])=>tab=="kluis"||+l>=64).map(([l,p])=>`<tr><td>${l} L ${NAAM[l].toLowerCase()}${tab=="kluis"?" finish":""}</td><td>${(tab=="kluis"?FINTYPES:TYPES(+l)).join(", ")}</td><td>${LT[l]}</td><td class="n">${(tab=="kluis"?FLF:FL)[l]}</td><td class="n"><b>${eur(p)}</b>${o.btw?"":"<small class=\"susp\">excl. btw, onder accijnsschorsing</small>"}</td></tr>`);
 if(tab=="thuis")r=r.concat(Object.entries(FINT).map(([l,p])=>`<tr><td>${l} L ${NAAM[l].toLowerCase()} finish</td><td>${FINTYPES.join(", ")}</td><td>${LT[l]}</td><td class="n">${FLF[l]}</td><td class="n"><b>${eur(p)}</b></td></tr>`));
 $("ptable").innerHTML=r.join("");
}
$("ptabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;tab=b.dataset.k;table()});
all();table();
(async()=>{let q="";try{q=window.top.location.search}catch(e){q=window.location.search}const ref=new URLSearchParams(q).get("betaling");if(!ref)return;
 const m=$("msg");m.textContent="Even je betaling controleren...";m.scrollIntoView({block:"center"});
 for(let i=0;i<6;i++){try{const r=await fetch("https://buswhiskyevents.app.n8n.cloud/webhook/cask-betaalstatus?ref="+encodeURIComponent(ref)).then(x=>x.json());const s=String(r.status||"");
  if(s.indexOf("betaald")==0){let w=0;try{w=Number(sessionStorage.getItem("bus_cask_v"))||0}catch(e){}metaV(ref,w);m.textContent="Dank je wel! Je betaling is binnen. Binnen 2 werkdagen mailen we je je vatnummer en de vuldatum."+(r.betaalwijze=="termijn"?" De volgende termijnen schrijven we maandelijks automatisch af.":"");return}
  if(s.indexOf("betaling ")==0&&s!="betaling gestart"){m.textContent="Je betaling is nog niet gelukt. Stel je vat opnieuw samen en probeer het nog eens, of kies Op factuur.";return}}catch(e){}
  await new Promise(x=>setTimeout(x,2500))}
 m.textContent="We wachten nog op de bevestiging van je betaling. Zodra die binnen is, mailen we je je vatnummer en de vuldatum.";})();
}
</script>
<script>{const h=()=>{try{parent.postMessage({busCaskH:document.documentElement.scrollHeight},"*")}catch(e){}};new ResizeObserver(h).observe(document.body);addEventListener("load",h);h();document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();const t=document.querySelector(a.getAttribute("href"));if(t)try{parent.postMessage({busCaskScroll:t.getBoundingClientRect().top+scrollY},"*")}catch(x){}}});}</script>
<style id="bus-huisstijl">
/* Bus huisstijl volgens buswhisky.com: zwart en #101010 om en om, oker #c7a225, Oswald koppen, Noto Serif subtitels, systeemletter voor tekst, rechte hoeken */
:root{color-scheme:dark;--bg:#000;--ink:#fff;--oak:#000;--oak2:#101010;--chalk:#fff;--cu:#c7a225;--mute:#cfcfcf;--card:#101010;--line:#2a2a2a}
body{background:#000;color:#fff;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
.in{max-width:1280px;padding:0 16px}.band,.band.hero{padding:48px 0}
.band:nth-of-type(even){background:#101010}.band:nth-of-type(odd){background:#000}
.kick{font:300 24px/32px "Noto Serif",Georgia,serif;color:#fff;margin:0 0 4px;width:fit-content}
hr.sb{width:113px;border:0;border-top:2px solid #e5e7eb;margin:0 0 6px}
h1,.hero h1{font:500 clamp(44px,6vw,80px)/1 Oswald,sans-serif;text-transform:uppercase;color:#fff;margin:4px 0 18px}
h2{font:300 40px/1.5 Oswald,sans-serif;text-transform:uppercase;color:#c7a225;margin:0 0 24px}
h3,.m h3,.card h3{font:300 24px/32px "Noto Serif",Georgia,serif;color:#fff;text-transform:none}
.step>span,thead th,summary,.how b,.st{font-family:Oswald,sans-serif;text-transform:uppercase;font-weight:400;letter-spacing:0}
.step>span{font-size:18px;color:#c7a225}
.price,.from{font-family:Oswald,sans-serif;font-weight:500}.from{color:#c7a225}.from small{font-family:inherit;color:#cfcfcf}
.hero p.lead,.m p,p{color:#fff}.note,[style*="var(--mute)"]{color:#cfcfcf!important}
a{color:#c7a225}em{color:#c7a225;font-weight:700;font-style:normal}
.btn{border-radius:0;border:1px solid #c7a225;background:#c7a225;color:#fff;font:400 20px/28px Oswald,sans-serif;text-transform:uppercase;padding:4px 24px;min-height:0}.btn:hover{background:#b08f1e}
.panel,.sum{background:#101010;border:0;border-radius:0}
.band:nth-of-type(even) .panel,.band:nth-of-type(even) .sum,.band:nth-of-type(even) .card,.band:nth-of-type(even) .m{background:#000}
.card,.m{background:#101010;border:0;border-bottom:2px solid #c7a225;border-radius:0}
.opt{border-radius:0;border:1px solid #444;background:transparent;color:#fff;font-family:inherit}.opt:hover{border-color:#c7a225}
.opt[aria-pressed=true]{background:#c7a225;border-color:#c7a225;color:#fff}
.field input,.field select{border-radius:0;background:#000;border:1px solid #444;color:#fff;font-family:inherit}
.card svg{color:#c7a225}.card li::before{border-radius:0;background:#c7a225}
.m button{color:#c7a225;font:400 18px Oswald,sans-serif;text-transform:uppercase}
.tab{border-radius:0;background:transparent;color:#fff;border:1px solid #444;font:400 18px Oswald,sans-serif;text-transform:uppercase}
.tab[aria-pressed=true]{background:#c7a225;border-color:#c7a225;color:#fff}
.how div{border-top:2px solid #c7a225}
details{border-bottom:1px solid #2a2a2a}summary{font-size:18px}
.btn:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline-color:#c7a225}
</style>
<style id="bus-extra">
#s-pm{margin-top:12px}#s-pm[hidden]{display:none}.pmk{display:block;font-size:14px;color:#cfcfcf;margin-bottom:6px}#o-pm{display:flex;flex-wrap:nowrap;gap:8px;max-width:495px}#o-pm .opt{flex:1 1 0;min-width:0;min-height:44px;padding:8px 6px;align-items:center;text-align:center;white-space:nowrap}
h1,.hero h1{color:#c7a225}
@media(max-width:860px){.vis{display:contents}.vis .fig{order:-1;max-width:300px;margin:0 auto}#config{order:0}.vis .sum{order:1}}
#cask{transition:transform .35s ease;transform-origin:50% 50%}.vis .fig{width:100%;max-width:640px;flex:none}@media(prefers-reduced-motion:reduce){#cask{transition:none}}
.opts{align-items:stretch}.opt{min-height:56px;display:inline-flex;flex-direction:column;justify-content:center;padding:8px 14px}
.coderow input,.btn2{height:48px;min-height:48px}.sum .btn{height:48px;display:inline-flex;align-items:center}
@media(min-width:861px){.cfg{align-items:stretch}.vis{position:static;display:flex;flex-direction:column}.vis .sum{margin-top:auto;margin-bottom:0;width:100%}}
.aantalveld{margin-top:10px;max-width:220px}.aantalveld label{display:block;font-size:14px;color:#cfcfcf;margin-bottom:4px}.aantalveld select{width:100%;min-height:44px;background:#000;border:1px solid #444;color:#fff;padding:0 10px;font:16px inherit}
.geg{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px}.geg label{flex:1 1 200px;display:flex;flex-direction:column;gap:4px;font-size:14px;color:#cfcfcf}.geg input{min-height:44px;background:#000;border:1px solid #444;color:#fff;padding:0 12px;font:16px inherit;border-radius:0}.geg[hidden]{display:none}
.susp{display:block;font-size:12px;color:#cfcfcf;font-weight:400}
.card,.m{display:flex;flex-direction:column}.card .from{margin-top:auto;padding-top:14px}.card ul{margin-bottom:0}.m p{margin-bottom:14px}.m button{margin-top:auto;align-self:flex-start}
.codeblok{margin:0 0 16px;padding-top:14px;border-top:1px solid #2a2a2a}.codeblok .sub{display:block;font:400 16px Oswald,sans-serif;text-transform:uppercase;margin-bottom:6px}
.coderow{display:flex;gap:8px}.coderow input{flex:1;min-height:44px;background:#000;border:1px solid #444;color:#fff;padding:0 12px;font:16px inherit;border-radius:0;text-transform:uppercase}
.btn2{min-height:44px;padding:0 18px;border:1px solid #fff;background:#fff;color:#333;font:400 18px Oswald,sans-serif;text-transform:uppercase;border-radius:0;cursor:pointer;white-space:nowrap}.btn2:hover{background:#e6e6e6}.btn2:disabled{opacity:.6}
.codemsg{font-size:14px;margin:6px 0 0;color:#cfcfcf;min-height:1em}
.chip{display:inline-flex;gap:6px;align-items:center;border:1px solid #c7a225;padding:3px 4px 3px 10px;margin:8px 8px 0 0;font-size:14px}.chip button{background:none;border:0;color:#c7a225;font-size:20px;line-height:1;cursor:pointer;min-width:28px;min-height:28px}
</style>

<script>
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function lijst(){$("code-lijst").innerHTML=[window.__S.kc&&["kc","Kortingscode "+window.__S.kc.code],window.__S.bon&&["bon","Waardebon "+window.__S.bon.code]].filter(Boolean).map(([k,t])=>`<span class="chip">${esc(t)}<button type="button" data-x="${k}" aria-label="Verwijder ${esc(t)}">&times;</button></span>`).join("")}
async function inwissel(){const c=$("code").value.trim();if(!c)return;const b=$("code-btn");b.disabled=true;$("code-msg").textContent="Even controleren...";
 try{const r=await fetch(window.__CODEURL,{method:"POST",body:new URLSearchParams({code:c})}).then(x=>x.json());
  if(r.ok){if(r.soort=="korting")window.__S.kc=r;else window.__S.bon=r;$("code").value="";$("code-msg").textContent=r.soort=="korting"?"Kortingscode toegepast.":"Waardebon toegepast, saldo "+window.__eur2(r.saldo)+".";lijst();window.__sum();}
  else $("code-msg").textContent=r.bericht||"Deze code herkennen we niet.";}
 catch(e){$("code-msg").textContent="Controleren lukt even niet. Probeer het zo nog eens.";}
 b.disabled=false}
$("code-btn").addEventListener("click",inwissel);
$("code").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();inwissel()}});
$("code-lijst").addEventListener("click",e=>{const x=e.target.closest("[data-x]");if(!x)return;if(x.dataset.x=="kc")window.__S.kc=null;else window.__S.bon=null;$("code-msg").textContent="";lijst();window.__sum()});
}
</script>
</body>
</html>
