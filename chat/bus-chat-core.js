// BUS Whisky website-chatbot. Bron: github.com/dhurkmans716/buswhisky-data/chat/bus-chat.js
// Wordt op buswhisky.com geladen met EEN regel: <script type="module" src="https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@main/chat/bus-chat.js"></script>
// Aanpassen via n8n-hulptool "BUS Chatwidget publiceren"; de website hoeft daarvoor niet te veranderen.
// Chatmodule dynamisch laden (31 okt 2026): de rest van dit bestand draait meteen, ook als de module nog onderweg is.
var createChat = null;
// Buildnummer: de reserveerwidget-iframe (n8n) vergelijkt dit en laadt deze kern opnieuw in een pagina met een verouderde gecachete versie.
window.__busBuild = Math.max(window.__busBuild || 0, 2026122801);
/* VISITBUS_KLIKID_20261219 */
// 19 dec 2026 (Dennis: "laat de klik ID aanzetten"). De boekingswidget op visitbus.nl draait in een iframe van buswhisky.com en kan
// daardoor de Google-klik-ID van de pagina niet lezen; een boeking werd dus niet aan de advertentie gekoppeld. Dit blok geeft de ID mee
// in het adres van de iframe. De widget (bw-herkomst-js), checkout en bedankpagina verwerken hem al. Alleen met marketingtoestemming,
// alleen op visitbus.nl en alleen voor bezoekers met een klik-ID; voor alle anderen verandert er niets.
(function(){try{if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window||window.__bwKlikId)return;window.__bwKlikId=1;
var OK=/^[A-Za-z0-9_.~-]{10,500}$/;
function ck(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));var d=m?decodeURIComponent(m[1]).split('.'):[];return d.length>2?d.slice(2).join('.'):''}
function mag(){try{return!!(window.Cookiebot&&window.Cookiebot.consent&&window.Cookiebot.consent.marketing)}catch(e){return false}}
function ids(){if(!mag())return{};var q=new URLSearchParams(location.search),r={},v={gclid:q.get('gclid')||ck('_gcl_aw'),gbraid:q.get('gbraid')||'',wbraid:q.get('wbraid')||ck('_gcl_gb')};
 for(var k in v)if(v[k]&&OK.test(v[k]))r[k]=v[k];return r}
function plus(u){try{var s=String(u);if(!/^https:\/\/(www\.)?buswhisky\.com\/reserveren\/widget(\?|$)/.test(s))return u;var r=ids(),x=null;
 for(var k in r){if(!x)x=new URL(s);if(!x.searchParams.has(k))x.searchParams.set(k,r[k])}return x?x.href:u}catch(e){return u}}
var P=HTMLIFrameElement.prototype,D=Object.getOwnPropertyDescriptor(P,'src'),SA=P.setAttribute;if(!D||!D.set||!D.configurable)return;
Object.defineProperty(P,'src',{configurable:true,enumerable:D.enumerable,get:D.get,set:function(u){D.set.call(this,plus(u))}});
P.setAttribute=function(n,u){return SA.call(this,n,String(n).toLowerCase()==='src'?plus(u):u)};
}catch(e){}})();
/* VISITBUS_BOEKKLIK_20261219 */
// 19 dec 2026: boekknoppen in de paginatekst (a href="#reserveren?...") openden de pop-up, maar de rem tegen vanzelf openen
// (__busGeenAutoOpen) sloot hem de eerste 15 s meteen weer. Een echte klik op zo'n link telt nu als gewild. Op window, want dat
// loopt voor de klikafhandeling van de site op document.
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window||window.__bwBoekKlik)return;window.__bwBoekKlik=1;
window.addEventListener('click',function(e){try{if(e.isTrusted&&e.target&&e.target.closest&&e.target.closest('a[href*="#reserveren"],a[href*="#gstpln"],a[href*="/reserveren"],[data-booking-widget-open]'))window.__busOpenKlik=Date.now()}catch(x){}},true)})();
/* VISITBUS_LOKAAL_20261130 */
// 30 nov 2026 (Dennis: "zorg dat er geen executies in n8n nodig zijn tot er daadwerkelijk een datum gekozen is om te gaan
// boeken"). visitbus.nl: de ingebouwde widget (inline=1) wordt in de browser gebouwd met render.js (dezelfde code als n8n) in
// een afgeschermde iframe (sandbox + srcdoc). M&E-kaarten komen uit widget/r/me-<cat>-vb.json. Pas bij een datum of aantal
// personen, of bij Reserveer / Vraag offerte / Vraag optie aan, gaat de iframe naar de echte widget op buswhisky.com (n8n),
// met dezelfde keuze erin. Lukt lokaal bouwen niet binnen 6 s, dan gaat alles zoals voorheen via n8n.
(function(){if(!/(^|\.)(visitbus\.nl|buswhisky\.com)$/i.test(location.hostname)||window.top!==window||window.__bwVbZet)return;
// 5 dec 2026 (Dennis: akkoord publiceren): ook op buswhisky.com, met de gewone productlijst (me-<cat>-nl.json, whisky in de namen).
var SUF=/buswhisky\.com$/i.test(location.hostname)?'nl':'vb';
var RAW='https://raw.githubusercontent.com/dhurkmans716/buswhisky-data/widget-static/widget/r/',JSD='https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@';
var D=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'src');
function zetSrc(fr,u){try{fr.removeAttribute('sandbox');fr.removeAttribute('srcdoc')}catch(e){}fr.__bwLokaal=false;if(window.__bwReden)u=window.__bwReden(u,'inline');if(D&&D.set)D.set.call(fr,u);else fr.setAttribute('src',u)}
function meBron(){try{var m=JSON.parse(localStorage.getItem('bw-r-index')||'null');if(m&&/^[0-9a-f]{40}$/.test(m.commit))return JSD+m.commit+'/widget/r/'}catch(e){}return RAW}
// Draait IN de afgeschermde iframe (eerste script in <head>).
function BOOT(A){try{
 var O=window.URLSearchParams,QS=new URL(A.echt).search;
 function P(i){if(i===undefined||i===''||i===location.search)i=QS;return new O(i)}P.prototype=O.prototype;try{Object.setPrototypeOf(P,O)}catch(e){}window.URLSearchParams=P;
 // 2 dec 2026 (Dennis: Lees meer op mobiel deed niets): render.js leest new URL(location.href); in srcdoc is dat about:srcdoc, dus
 // arrangement/detail vielen weg en de detailpagina toonde alleen de dichte tegel. Lees daarom de echte widget-URL.
 var OU=window.URL;function NU(u,b){if(b===undefined&&String(u)===location.href&&/^about:/.test(location.href))u=A.echt;return b===undefined?new OU(u):new OU(u,b)}NU.prototype=OU.prototype;try{Object.setPrototypeOf(NU,OU)}catch(e){}window.URL=NU;
 function naar(extra,waarom){try{var u=new URL(A.echt);Object.keys(extra||{}).forEach(function(k){var v=extra[k];if(v==null||v==='')u.searchParams.delete(k);else u.searchParams.set(k,String(v))});parent.postMessage({bwEcht:u.href,waarom:waarom||''},'*')}catch(e){}}
 function vanUrl(x){var e={};try{var s=String(x),i=s.indexOf('?');new O(i>=0?s.slice(i).split('#')[0]:'').forEach(function(v,k){e[k]=v})}catch(err){}return e}
 window.__bwNav=function(x){naar(vanUrl(x),'nav');return true};
 var of=window.fetch;
 window.fetch=function(u,o){try{var s=String((u&&u.url)||u),m=s.match(/\/webhook\/bus-me-widget\/products\?(.*)$/);
  if(m&&(!o||!o.method||String(o.method).toUpperCase()==='GET')){var q=new O(m[1]),cat=q.get('category')||'';
   if(/^(bedrijfsuitjes|vergaderingen)$/.test(cat)&&(q.get('lang')||'nl')==='nl'){var self=this,args=arguments;
    var haal=function(b){return of(b+'me-'+cat+'-'+(A.suf||'vb')+'.json',{credentials:'omit'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j||!j.data||!j.data.products||!j.data.products.length||Date.now()-Number(j.ts)>604800000)throw 0;return new Response(JSON.stringify(j.data),{status:200,headers:{'Content-Type':'application/json'}})})};
    if(A.pre&&A.preCat===cat&&A.pre.products)return Promise.resolve(new Response(JSON.stringify(A.pre),{status:200,headers:{'Content-Type':'application/json'}}));return haal(A.me).catch(function(){return A.me!==A.raw?haal(A.raw):Promise.reject(0)}).catch(function(){return of.apply(self,args)})}}}catch(e){}
  return of.apply(this,arguments)};
 function waarde(id){var e=document.getElementById(id);return e?e.value:''}
 function kaartId(el){var c=el&&el.closest&&el.closest('#cards>.card,[data-id],[data-code]');return c?(c.getAttribute('data-id')||c.getAttribute('data-code')||''):''}
 window.addEventListener('change',function(e){var t=e.target;if(t&&(t.id==='date'||t.id==='pax')){e.stopImmediatePropagation();naar({date:waarde('date'),pax:waarde('pax'),time:null},'datum')}},true);
 window.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
  var day=t.closest('#busCal .cal-day[data-date]');if(day){if(day.disabled||/past|disabled/.test(day.className))return;e.preventDefault();e.stopImmediatePropagation();naar({date:day.getAttribute('data-date'),pax:waarde('pax')||'2',time:null},'datum');return}
  var nd=t.closest('#cards .nextdate[data-date]');if(nd){e.preventDefault();e.stopImmediatePropagation();naar({date:nd.getAttribute('data-date'),pax:waarde('pax')||'2'},'datum');return}
  var b=t.closest('button,a,[role=button]');if(!b)return;var tx=(b.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
  if(b.classList.contains('bw-me-more')||/^lees (meer|minder)/.test(tx))return;
  if(b.closest('.bw-me-actions')||/^(vraag offerte|vraag optie|offerte aanvragen|optie aanvragen)/.test(tx)){var id=kaartId(b);if(!id)return;e.preventDefault();e.stopImmediatePropagation();naar({arrangement:id,ids:id,detail:'1',filter:null,typen:null,bwklik:/optie/.test(tx)?'optie':'offerte'},'offerte');return}
  if(b.classList.contains('bw-reserveer')||/^reserveer/.test(tx)){var id2=kaartId(b);e.preventDefault();e.stopImmediatePropagation();naar({arrangement:id2||null,date:waarde('date')||null,pax:waarde('pax')||null},'reserveer');return}
 },true);
 window.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();var id=kaartId(e.target);naar(id?{arrangement:id,ids:id,detail:'1'}:{},'formulier')},true);
 // 2 dec 2026 (Dennis): bedrijfsuitjes standaard gesorteerd op prijs oplopend, met keuze Sorteren in de filterrij.
 var QQ=new O(QS);if(QQ.get('sort')==='prijs'&&!QQ.get('arrangement')){var RI=1;
  var prijs=function(c){var e=c.querySelector('.price .now')||c.querySelector('.price');var s=String(e?e.textContent:'').replace(/[^0-9,.]/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.');var n=parseFloat(s);return isNaN(n)||!n?Infinity:n};
  var sorteer=function(){var cs=document.getElementById('cards');if(!cs)return;var k=[].slice.call(cs.children).filter(function(x){return x.classList&&x.classList.contains('card')});if(k.length<2)return;
   var z=k.map(function(c,i){return {c:c,p:prijs(c),i:i}}).sort(function(a,b){if(a.p===b.p)return a.i-b.i;if(a.p===Infinity)return 1;if(b.p===Infinity)return -1;return RI*(a.p-b.p)});
   if(z.every(function(x,i){return x.c===k[i]}))return;var ref=k[k.length-1].nextSibling;z.forEach(function(x){cs.insertBefore(x.c,ref)})};
  var keuze=function(){var f=document.querySelector('.bw-inl-fil');if(!f||f.querySelector('[data-f="sort"]'))return;var l=document.createElement('label');l.textContent='Sorteren';var se=document.createElement('select');se.setAttribute('data-f','sort');
   [['1','Prijs laag naar hoog'],['-1','Prijs hoog naar laag']].forEach(function(o){var op=document.createElement('option');op.value=o[0];op.textContent=o[1];se.appendChild(op)});se.value=String(RI);
   se.addEventListener('change',function(e){e.stopPropagation();RI=+se.value||1;sorteer()});l.appendChild(se);f.insertBefore(l,f.firstChild);var wis=f.querySelector('[data-f="wis"]');if(wis)wis.addEventListener('click',function(){setTimeout(function(){se.value=String(RI)},0)})};
  var tik=0,plan=function(){clearTimeout(tik);tik=setTimeout(function(){sorteer();keuze()},60)};
  var go=function(){plan();try{new MutationObserver(plan).observe(document.body,{childList:true,subtree:true})}catch(e){}};
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
}catch(err){}}
var PRE={},PREP={};function voorhaal(c){if(!PREP[c])PREP[c]=fetch(RAW+'me-'+c+'-'+SUF+'.json',{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.data&&j.data.products&&j.data.products.length&&Date.now()-Number(j.ts)<604800000)PRE[c]=j;return j}).catch(function(){return null});return PREP[c]}
function laad(fr,url){try{(window.__bwT=window.__bwT||{}).laad=Math.round(performance.now())}catch(x){}
 var q={};try{new URL(url).searchParams.forEach(function(v,k){q[k]=v})}catch(e){return zetSrc(fr,url)}
 if(typeof window.__bwRenderLokaal!=='function')return zetSrc(fr,url);
 var klaar=false,to=setTimeout(function(){if(!klaar){klaar=true;zetSrc(fr,url)}},6000);
 var vc=String(q.category||'').toLowerCase(),vp=/^(bedrijfsuitjes|vergaderingen)$/.test(vc)&&(q.lang||'nl')==='nl'?voorhaal(vc):null;
 window.__bwRenderLokaal(q).then(function(h){return vp?Promise.race([vp,new Promise(function(r){setTimeout(r,1500)})]).then(function(){return h}):h}).then(function(h){if(klaar)return;klaar=true;clearTimeout(to);
  try{(window.__bwT=window.__bwT||{}).html=Math.round(performance.now())}catch(x){}if(!h||h.length<1000)return zetSrc(fr,url);
  var b='<script>('+BOOT.toString()+')('+JSON.stringify({echt:url,me:meBron(),raw:RAW,pre:PRE[vc]?PRE[vc].data:null,preCat:vc,suf:SUF}).replace(/</g,'\\x3c')+')<\/script>';
  var m=h.match(/<head[^>]*>/i);h=m?h.replace(m[0],m[0]+b):b+h;
  if(window.__bwInlineCss)h+='<style id="bw-donker">'+window.__bwInlineCss+'</style>';
  if(window.__bwInlineJs)h+='<script>'+window.__bwInlineJs+'<\/script>';
  fr.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation'+(window.__bwDevSO?' allow-same-origin':''));
  fr.__bwLokaal=true;fr.__bwEcht=url;fr.srcdoc=h;
 },function(){if(!klaar){klaar=true;clearTimeout(to);zetSrc(fr,url)}});
}
window.__bwVbZet=function(fr,url){setTimeout(function(){try{laad(fr,url)}catch(e){zetSrc(fr,url)}},0)};
window.addEventListener('message',function(e){var m=e.data||{};if(!m.bwEcht)return;var l=document.querySelectorAll('iframe');
 for(var i=0;i<l.length;i++){var f=l[i];if(f.contentWindow!==e.source||!f.__bwLokaal)continue;var u=String(m.bwEcht);
  if(!/^https:\/\/(www\.)?buswhisky\.com\/reserveren\/widget\?/.test(u))return;
  try{if((m.waarom==='reserveer'||m.waarom==='nav')&&window.__bwVbProgMobiel&&window.__bwVbProg){var qr=new URL(u).searchParams,ar0=qr.get('arrangement');if(ar0){window.__bwVbProg(ar0,'',qr.get('category')||'','',u);return}}}catch(x){}
  try{if(m.waarom==='offerte'&&window.__bwVbProg&&(window.__bwVbProgMobiel||window.matchMedia('(min-width:1024px)').matches)){var q=new URL(u).searchParams,ar=q.get('arrangement');if(ar){window.__bwVbProg(ar,'Programma',q.get('category')||'',q.get('bwklik')||'');return}}}catch(x){}
  zetSrc(f,u);try{var r=f.getBoundingClientRect();if(r.top<0||r.top>window.innerHeight*0.6)window.scrollTo({top:Math.max(0,r.top+window.scrollY-110),behavior:'smooth'})}catch(x){}return}});
})();
/* VISITBUS_CAMPER_20261203 */
// 3 dec 2026 (Dennis: "zorg dat mensen op deze pagina meerdere dagen kunnen reserveren zoals ook op buswhisky.com"). Op visitbus.nl
// openen links naar #camperplaats (en ?open=camperplaats) dezelfde camperkalender als op buswhisky.com (hele periode, camperflow),
// in een pop-up in de visitbus-huisstijl (rechte hoeken).
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window||window.__camperPopup)return;window.__camperPopup=true;
var CAL='https://dhurkmans716.github.io/camper/camper-kalender_2.html',modal,frame;
var css='#camperplaats-modal{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2147483647;display:none;align-items:center;justify-content:center;padding:16px}'
+'#camperplaats-modal .cp-box{position:relative;width:100%;max-width:960px;height:90vh;background:#fff;border-radius:0;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4)}'
+'#camperplaats-modal iframe{border:0;width:100%;height:100%;display:block}'
+'@media(max-width:600px){#camperplaats-modal{padding:0}#camperplaats-modal .cp-box{max-width:none;width:100%;height:100vh;height:100dvh}}';
function taal(){var l=(document.documentElement.lang||'nl').toLowerCase().slice(0,2);return(l==='en'||l==='de')?l:'nl'}
function bouw(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);modal=document.createElement('div');modal.id='camperplaats-modal';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
 var box=document.createElement('div');box.className='cp-box';frame=document.createElement('iframe');frame.title='Camperplaats reserveren';box.appendChild(frame);modal.appendChild(box);document.body.appendChild(modal);
 modal.addEventListener('click',function(e){if(e.target===modal)dicht()})}
function open(){if(!modal)bouw();var l=taal(),u=CAL+'?embed=1'+(l!=='nl'?'&lang='+l:'');if(frame.getAttribute('data-loaded')!==u){frame.src=u;frame.setAttribute('data-loaded',u)}modal.style.display='flex';document.body.style.overflow='hidden'}
function dicht(){if(modal){modal.style.display='none';document.body.style.overflow=''}}
window.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('.open-camperplaats,a[href="#camperplaats"],a[href$="#camperplaats"]');if(!t)return;e.preventDefault();e.stopImmediatePropagation();open()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')dicht()});
window.addEventListener('message',function(e){if(e&&e.data==='camper-close')dicht()});
function auto(){var go=false;try{if(location.hash==='#camperplaats')go=true;if(new URLSearchParams(location.search).get('open')==='camperplaats')go=true}catch(e){}if(go){open();try{history.replaceState(null,'',location.pathname)}catch(e){}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',auto);else auto();})();
/* VISITBUS_REVIEWS_FOOTER_20261130 */
// 30 nov 2026 (Dennis: visitbus.nl alcoholneutraal, nooit de naam De Heische Hoeve). Google-reviews op visitbus.nl die een drankje
// of de oude naam noemen worden niet getoond (de tekst van een gast passen we niet aan); is er geen review over, dan verdwijnt het
// blok. Footerkolom "Volg ons" en de knop "Bekijk alle reviews" verdwijnen zolang ze nergens heen linken (href="#").
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window)return;
var NEE=/heische\s*hoeve|whisky|bier|wijn|proe[fv]|borrel|drank|cocktail|\bgin\b|tappen|shot|alcohol/i;
function schoon(){try{
 [].forEach.call(document.querySelectorAll('h2,h3,h4'),function(h){if(!/op google/i.test(h.textContent||''))return;var sec=h.closest('.container')||h.parentElement;if(!sec)return;var g=sec.querySelector('.grid');if(!g)return;var zicht=0;
  [].forEach.call(g.children,function(it){var t=(it.textContent||'').replace(/Bus Whisky/gi,'');if(NEE.test(t))it.style.display='none';else if(it.style.display!=='none')zicht++});
  if(!zicht){var b=sec.closest('.bg-black')||sec;b.style.display='none'}});
 [].forEach.call(document.querySelectorAll('a[href="#"]'),function(a){if(/bekijk alle reviews/i.test(a.textContent||''))a.style.display='none'});
 [].forEach.call(document.querySelectorAll('a[href="/activiteiten"],a[href="/activiteiten/"]'),function(a){a.setAttribute('href','/bedrijfsuitjes');if(/alle activiteiten/i.test(a.textContent||''))a.textContent='Alle bedrijfsuitjes'});
 [].forEach.call(document.querySelectorAll('footer div'),function(d){if(d.children.length!==2||!/^\s*volg ons\s*$/i.test((d.firstElementChild||{}).textContent||''))return;var as=d.querySelectorAll('a');if(as.length&&[].every.call(as,function(a){return a.getAttribute('href')==='#'}))d.style.display='none'});
}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schoon,{once:true});else schoon();setTimeout(schoon,1200);})();
/* VISITBUS_INLINE_AANBOD_20261126 */
// 26 nov 2026 (Dennis: "vormgeving en customer journey van de widget integraal in de website"). Op visitbus.nl staat het
// aanbod als de echte reserveerwidget direct onder de header (inline=1, kaarten in een raster, datum en personen bovenaan,
// offerte/optie/reserveren in de kaart). De Rosegaar-slider en -lijst met arrangementen verdwijnen op die pagina's.
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window)return;
var OLM='18522570,20327328,19972945',HD='67674,19972803,18522570,20327328,19972945',
MA='19617961,19310420,960185,18712057,20275497,18212800,20275419,18985953,19617909,19893479',
OV='19893954,18795159,18361936,19638837,18385479,18494490,961017';return;// vervangen door V2 hieronder
var P={'/bedrijfsuitjes':['bedrijfsuitjes','','Al onze bedrijfsuitjes'],'/bedrijfsuitjes/ochtend-lunch-middag':['bedrijfsuitjes',OLM,'Ochtend, lunch en middag'],'/ochtend-lunch-middag':['bedrijfsuitjes',OLM,'Ochtend, lunch en middag'],
'/halve-dag':['bedrijfsuitjes',MA,'Middag en avond'],'/hele-dag':['bedrijfsuitjes',HD,'Een hele dag op pad'],'/met-overnachting':['bedrijfsuitjes',OV,'Bedrijfsuitjes met overnachting'],
'/bedrijfsuitje-met-overnachting':['bedrijfsuitjes',OV,'Bedrijfsuitjes met overnachting'],'/gratis-busvervoer':['bedrijfsuitjes','','Al onze bedrijfsuitjes'],
'/vergaderen':['vergaderingen','','Onze vergaderarrangementen'],'/vergaderarrangementen':['vergaderingen','','Onze vergaderarrangementen'],'/vergaderzalen':['vergaderingen','','Onze vergaderarrangementen'],
'/heisessies-strategiedagen':['vergaderingen','17793283,17793235,17793261,17796664','Arrangementen voor heisessies en strategiedagen'],
'/vergaderen-met-overnachting':['vergaderingen','17793235,17793261,17796664,17796744','Vergaderen met overnachting']};
var pad=location.pathname.replace(/\/+$/,'')||'/',c=P[pad];if(!c)return;
var ORI='https://buswhisky.com',fr=null;
function verberg(root){[].forEach.call(root.children,function(x,i){if(i===0||x.id==='bw-inline-aanbod'||x.tagName==='STYLE'||x.tagName==='SCRIPT')return;var t=x.textContent||'';
 if(x.querySelector('.outings-slider-next,.swiper-container-outings')||x.querySelectorAll('a[href*="/activiteiten/"]').length>=2||/Wat voor uitje zoek je/i.test(t))x.style.display='none'})}
function bouw(){if(document.getElementById('bw-inline-aanbod'))return true;var hero=document.querySelector('.content > .relative.overflow-hidden')||document.querySelector('.content > div');if(!hero||!hero.parentElement)return false;
 var root=hero.parentElement,w=document.createElement('div');w.id='bw-inline-aanbod';w.style.background='#fff';
 w.innerHTML='<div class="container pt-16 pb-16"><div class="text-center"><h4 class="py-4 mb-6"></h4></div></div>';w.querySelector('h4').textContent=c[2];
 fr=document.createElement('iframe');fr.title=c[2];fr.setAttribute('scrolling','no');fr.setAttribute('allow','payment');
 fr.style.cssText='display:block;width:100%;border:0;height:900px;min-height:400px;background:transparent;overflow:hidden';
 fr.src=ORI+'/reserveren/widget?category='+c[0]+'&lang=nl&launcher=0&modal=1&inline=1'+(c[1]?'&ids='+c[1]:'');
 w.firstChild.appendChild(fr);root.insertBefore(w,hero.nextSibling);verberg(root);setTimeout(function(){verberg(root)},1500);return true}
window.addEventListener('message',function(e){if(!fr||e.source!==fr.contentWindow)return;var m=e.data||{};if(!m.bwInline)return;
 if(m.h>200)fr.style.height=Math.ceil(m.h)+'px';
 if(typeof m.top==='number'){var y=fr.getBoundingClientRect().top+window.scrollY+m.top-110;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}});
function start(){if(bouw())return;var n=0,iv=setInterval(function(){if(bouw()||++n>40)clearInterval(iv)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();

/* VISITBUS_INLINE_AANBOD_V2_20261126 */
// 26 nov 2026 (Dennis: "vormgeving en customer journey van de widget integraal in de website"). Op visitbus.nl staat het
// aanbod als de echte reserveerwidget direct onder de header (inline=1, gelijke tegels, filterrij boven de bedrijfsuitjes).
// Lees meer opent de eigen pagina /activiteiten/<slug>, waar het arrangement groot in de widget staat (detail=1) met daaronder
// offerte/optie inclusief datum en personen. De Rosegaar-slider, -lijst en -productblok verdwijnen op die pagina's.
// De gewone widget (pop-up) verandert hierdoor niet: alles in de widget zit achter inline=1.
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window)return;
var OLM='18522570,20327328,19972945',HD='67674,19972803,18522570,20327328,19972945',
MA='19617961,19310420,960185,18712057,20275497,18212800,20275419,18985953,19617909,19893479',
OV='19893954,18795159,18361936,19638837,18385479,18494490,961017',TYP='o:'+OLM+';m:'+MA+';h:'+HD+';n:'+OV;
var B='bedrijfsuitjes',V='vergaderingen';
var KOP_BU=['Bekijk hier alle arrangementen','Je kunt online eenvoudig beschikbaarheid checken, een offerte aanvragen, de datum in optie nemen of meteen een reservering maken.'];
// 2 dec 2026 (Dennis): /bedrijfsuitjes begint zoals buswhisky.com (video, intro, voorbeeldprogramma, dan het aanbod met deze kop);
// Hele dag toont ALLE bedrijfsuitjes, ook met overnachting; bedrijfsuitjes standaard op prijs oplopend (sort=prijs).
var P={'/bedrijfsuitjes':[B,'','',TYP],
'/bedrijfsuitjes/ochtend-lunch-middag':[B,OLM,'Ochtend, lunch en middag',TYP],'/ochtend-lunch-middag':[B,OLM,'Ochtend, lunch en middag',TYP],
'/halve-dag':[B,MA,'Middag en avond',TYP],'/hele-dag':[B,'','Al onze bedrijfsuitjes',TYP],'/met-overnachting':[B,OV,'Bedrijfsuitjes met overnachting',TYP],
'/bedrijfsuitje-met-overnachting':[B,OV,'Bedrijfsuitjes met overnachting',TYP],
'/weekendje-weg':['bb','8k2E2xk,BUS-WINTERWEEKEND-ZA-2026,RJxp2qM,BUS-WINTERWEEKEND-ZO-2026,8xaX6xY,5qXESKN,9v16vHU,Ltnx4j2,G4353Cd,RYD4wmp,CfXFwbt','Onze B&B weekendarrangementen'],'/bed-breakfast':['bb','8k2E2xk,BUS-WINTERWEEKEND-ZA-2026,RJxp2qM,BUS-WINTERWEEKEND-ZO-2026,8xaX6xY,5qXESKN,9v16vHU,Ltnx4j2,G4353Cd,RYD4wmp,CfXFwbt','Onze B&B weekendarrangementen'],
'/vergaderen':[V,'',''],'/vergaderarrangementen':[V,'','Onze vergaderarrangementen'],'/vergaderzalen':[V,'','Onze vergaderarrangementen'],
'/heisessies-strategiedagen':[V,'17793283,17793235,17793261,17796664','Arrangementen voor heisessies en strategiedagen'],
'/vergaderen-met-overnachting':[V,'17793235,17793261,17796664,17796744','Vergaderen met overnachting']};
var S={18522570:'lunch-4x4-ecotrail-whiskytour',20327328:'lunch-laser-kleiduifschieten-whiskytour',19617961:'laser-kleiduifschieten-middag',19310420:'suppen-kanovaren-fluisterboot',
960185:'whisky-weilandgames',18712057:'4x4-ecotrail-avond',20275497:'4x4-ecotrail-middag',18212800:'4x4-ecotrail-whiskytour-pubquiz-avond',20275419:'4x4-ecotrail-whiskytour-pubquiz-middag',
67674:'ontdekkingstocht-door-brabant',18985953:'summer-event',19617909:'4x4-ecotrail-laser-kleiduifschieten-whisky-middag',19893479:'4x4-ecotrail-laser-kleiduifschieten-pubquiz-avond',
19972945:'4x4-ecotrail-kleiduifschieten-whiskygames',19972803:'4x4-ecotrail-kleiduifschieten-suppen-kanovaren',19893954:'winterse-dropping-pubquiz-overnachting',
18795159:'4x4-ecotrail-overnachting',18361936:'suppen-kanovaren-fluisterboot-overnachting',19638837:'4x4-ecotrail-laserkleiduifschieten-tour-whiskystokerij-pubquiz-overnachting',
18385479:'weekend-actief-in-brabant',18494490:'whisky-4x4-weekend',961017:'de-whisky-weilandgames-overnachting',17793283:'12-uurs-vergaderarrangement-alles-inclusief',
17793235:'24-uurs-arrangement-1-pers-kamer-alles-inclusief',17793261:'32-uurs-arrangement-1-pers-kamer-alles-inclusief',17796664:'48-uurs-arrangement-1-pers-kamer-alles-inclusief',
17796744:'56-uurs-arrangement-1-pers-kamer-alles-inclusief'};
var pad=location.pathname.replace(/\/+$/,'')||'/',c=P[pad],det=null;
if(!c){var m=pad.match(/^\/activiteiten\/([^\/]+)$/);if(m)for(var k in S)if(S[k]===m[1])det=k;if(!det||!window.matchMedia('(max-width:1023px)').matches)return;c=[/^1779/.test(det)?V:B,det,'',''];try{var vs=document.createElement('style');vs.textContent='.content>.py-20:not(:first-child){display:none!important}';(document.head||document.documentElement).appendChild(vs)}catch(e){}}
var ORI='https://buswhisky.com',fr=null;
function verberg(root){[].forEach.call(root.children,function(x,i){if(i===0||x.id==='bw-inline-aanbod'||x.tagName==='STYLE'||x.tagName==='SCRIPT')return;var t=x.textContent||'';
 if(det?/\bpy-20\b/.test(x.className):(x.querySelector('.outings-slider-next,.swiper-container-outings')||x.querySelectorAll('a[href*="/activiteiten/"]').length>=2||/Wat voor uitje zoek je/i.test(t)))x.style.display='none'})}
function bouw(){if(document.getElementById('bw-inline-aanbod'))return true;var hero=document.querySelector('.content > .relative.overflow-hidden')||document.querySelector('.content > div');if(!hero||!hero.parentElement)return false;
 var root=hero.parentElement,w=document.createElement('div');w.id='bw-inline-aanbod';w.style.background='#fff';
 w.innerHTML='<div class="container pt-16 pb-16"><div class="text-center"><h4 class="py-4 mb-6"></h4></div></div>';var h4=w.querySelector('h4');if(c[2])h4.textContent=c[2];else h4.parentNode.remove();
 if(c[4]&&c[2]){var sub=document.createElement('p');sub.textContent=c[4][0];sub.style.cssText='font-size:15px;opacity:.75;margin:0';h4.parentNode.insertBefore(sub,h4);h4.classList.remove('mb-6');var tx=document.createElement('p');tx.textContent=c[4][1];tx.style.cssText='max-width:720px;margin:0 auto 28px;line-height:1.6';h4.parentNode.appendChild(tx)}
 fr=document.createElement('iframe');fr.title=c[2]||'Arrangement';fr.setAttribute('scrolling','no');fr.setAttribute('allow','payment');
 fr.style.cssText='display:block;width:100%;border:0;height:900px;min-height:400px;background:transparent;overflow:hidden';
 window.__bwVbZet(fr,ORI+'/reserveren/widget?category='+c[0]+'&lang=nl&launcher=0&modal=1&inline=1'+(det?'&arrangement='+det+'&ids='+det+'&detail=1':(c[1]?'&ids='+c[1]:'')+(c[0]===B?'&filter=1&sort=prijs':'')+(c[3]?'&typen='+encodeURIComponent(c[3]):'')));
 // Intro- en programmablokken (zoals buswhisky.com) blijven boven het aanbod staan.
 var na=hero;if(!det&&c[2])while(na.nextElementSibling&&/altijd inbegrepen|voorbeeldprogramma/i.test(na.nextElementSibling.textContent||''))na=na.nextElementSibling;
 w.firstChild.appendChild(fr);root.insertBefore(w,na.nextSibling);verberg(root);setTimeout(function(){verberg(root)},1500);return true}
window.addEventListener('message',function(e){if(!fr||e.source!==fr.contentWindow)return;var m=e.data||{};if(!m.bwInline)return;
 if(m.h>200)fr.style.height=Math.ceil(m.h)+'px';
 if(m.lees&&window.__bwVbProg&&window.matchMedia('(min-width:1024px)').matches){window.__bwVbProg(String(m.lees),m.titel||'Programma',c[0]);return}
 if(m.lees&&S[m.lees]){location.href='/activiteiten/'+S[m.lees];return}
 if(typeof m.top==='number'){var y=fr.getBoundingClientRect().top+window.scrollY+m.top-110;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}});
function start(){if(bouw())return;var n=0,iv=setInterval(function(){if(bouw()||++n>40)clearInterval(iv)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();
/* VISITBUS_INLINE_SECTIES_V3_20261126 */
// 26 nov 2026 (Dennis): Meer bij Bus (rondleidingen, workshops) en Camperplaatsen tonen het aanbod als de echte widget,
// in dezelfde gelijke tegels als bedrijfsuitjes en weekendje weg (inline=1). Op /meer-bij-bus vervangt elk widgetblok de
// eigen sectie (ankers #rondleidingen en #workshops blijven werken); theatershow blijft zoals hij is. Pop-up verandert niet.
(function(){if(!/(^|\.)visitbus\.nl$/i.test(location.hostname)||window.top!==window)return;
var ORI='https://buswhisky.com',pad=location.pathname.replace(/\/+$/,'')||'/';
var M={'/meer-bij-bus':[['rondleidingen','tours','42SA1mn,79BAxWL,R9QCpTf','Rondleidingen'],['workshops','tours','8qDW2f7,VQqxkyQ,PW7hBwF','Workshops stoken']]};
// 3 dec 2026 (Dennis): Camping Culinair op /camperplaatsen is een eigen sfeerblok met reserveerknop, geen widgettegel meer.
var L=M[pad];if(!L)return;var frs=[];
function blok(s){var w=document.createElement('div');w.className='bw-inline-sectie';w.style.background='#F7F4EE';
 w.innerHTML='<div class="container pt-16 pb-16"><div class="text-center"><h4 class="py-4 mb-6"></h4></div></div>';w.querySelector('h4').textContent=s[3];
 var fr=document.createElement('iframe');fr.title=s[3];fr.setAttribute('scrolling','no');fr.setAttribute('allow','payment');
 fr.style.cssText='display:block;width:100%;border:0;height:700px;min-height:300px;background:transparent;overflow:hidden';
 window.__bwVbZet(fr,ORI+'/reserveren/widget?category='+s[1]+'&lang=nl&launcher=0&modal=1&inline=1&ids='+s[2]);fr.__bwCat=s[1];w.firstChild.appendChild(fr);frs.push(fr);return w}
function bouw(){if(document.querySelector('.bw-inline-sectie'))return true;var ct=document.querySelector('.content');if(!ct||!ct.children.length)return false;
 var ok=false;L.forEach(function(s){var w=blok(s);if(s[0]){var o=document.getElementById(s[0]);if(!o)return;var t=o;while(t.parentElement&&t.parentElement!==ct)t=t.parentElement;if(t.parentElement!==ct)return;
  o.removeAttribute('id');w.id=s[0];ct.insertBefore(w,t);t.style.display='none';ok=true}else{var h=ct.querySelector(':scope > .relative.overflow-hidden')||ct.firstElementChild;ct.insertBefore(w,h.nextSibling);ok=true}});
 if(ok&&location.hash){var a=document.getElementById(location.hash.slice(1));if(a)setTimeout(function(){window.scrollTo({top:a.getBoundingClientRect().top+window.scrollY-90})},300)}return ok}
window.addEventListener('message',function(e){var fr=null;frs.forEach(function(f){if(f.contentWindow===e.source)fr=f});if(!fr)return;var m=e.data||{};if(!m.bwInline)return;
 // 3 dec 2026 (Dennis): tegels op /meer-bij-bus en /camperplaatsen openen op desktop de brede pop-up, net als B&B en M&E.
 if(m.lees&&window.__bwVbProg&&window.matchMedia('(min-width:1024px)').matches){window.__bwVbProg(String(m.lees),m.titel||'Programma',fr.__bwCat||'',m.klik||'');return}
 if(m.h>200)fr.style.height=Math.ceil(m.h)+'px';
 if(typeof m.top==='number'){var y=fr.getBoundingClientRect().top+window.scrollY+m.top-110;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}});
function start(){if(bouw())return;var n=0,iv=setInterval(function(){if(bouw()||++n>40)clearInterval(iv)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();})();
/* VISITBUS_CHAT_STYLE_FIX_20261118 */
(function(){if(!/(^|\\.)visitbus\\.nl$/i.test(location.hostname))return;var rules='.chat-window-wrapper .chat-window .chat-header{display:block!important;visibility:visible!important;opacity:1!important;background:#141414!important;color:#fff!important;min-height:56px!important;padding:12px 48px 12px 16px!important;box-sizing:border-box!important}.chat-window-wrapper .chat-window .chat-header h1,.chat-window-wrapper .chat-window .chat-header h2,.chat-window-wrapper .chat-window .chat-header .chat-heading{color:#fff!important;font-size:16px!important;font-weight:700!important;line-height:24px!important;margin:0!important}.chat-window-wrapper .chat-window .bw-powered,.chat-window-wrapper .chat-window .bw-powered *{font-family:Arial,sans-serif!important;font-size:11px!important;line-height:14px!important;font-weight:500!important;text-transform:none!important;letter-spacing:0!important}.chat-window-wrapper .chat-window .bw-powered{display:flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;min-height:24px!important;padding:5px 6px!important;background:#000!important;color:#fff!important;box-sizing:border-box!important;text-align:center!important}.chat-window-wrapper .chat-window .bw-powered svg{width:12px!important;height:12px!important;flex:0 0 12px!important}.chat-window-wrapper .chat-window .chat-layout{min-height:0!important;flex:1 1 auto!important}@media(max-width:480px){.chat-window-wrapper .chat-window .bw-powered,.chat-window-wrapper .chat-window .bw-powered *{font-size:10px!important;line-height:13px!important}}';function go(){if(document.getElementById('bus-visitbus-chat-style'))return;var s=document.createElement('style');s.id='bus-visitbus-chat-style';s.textContent=rules;(document.head||document.documentElement).appendChild(s)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go,{once:true});else go();})();

// Leeftijdscheck + cookiekeuze: eigen module BUS_AGECHECK_CONSENT_V5 (4 nov 2026). Ook hier laden voor bezoekers met een oude gecachete lader.
import('https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@61a3b3f1/chat/bus-agegate.js').catch(function (e) { console.error('[BUS] agecheck vaste versie mislukt, @main laden', e); return import('https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@main/chat/bus-agegate.js?v=' + Math.floor(Date.now() / 600000)); }).catch(function (e) { console.error('[BUS] agecheck laden mislukt', e); });
var __busChatModule = import('https://cdn.jsdelivr.net/npm/@n8n/chat@1.44.7/dist/chat.bundle.es.js').then(function (m) { createChat = m.createChat; });

// === EERSTE TIK OP RESERVEREN/CADEAUBON OP MOBIEL (Dennis 31 okt 2026) ===
// app.js laadt bij pointerenter de widget alvast voor. Op een aanraakscherm verandert de pagina dan precies
// onder de vinger, waardoor iOS de eerste tik als hover ziet en geen klik geeft (pas de tweede tik opende).
// Op touch slaan we dat voorladen over; de klik laadt de widget zelf.
(function () {
  if (window.__busGeenTouchVoorladen) return;
  window.__busGeenTouchVoorladen = true;
  // Sinds 9 nov 2026 ook voor muis, behalve als de statische widgetkopie vers is (zie WIDGET ZONDER N8N-RUN).
  document.addEventListener('pointerenter', function (e) {
    // Muis: voorladen mag weer zodra de statische kopie vers is, want dan kost het geen n8n-run.
    if (e.pointerType === 'mouse' && window.__busWidgetVers && window.__busWidgetVers()) return;
    var t = e.target;
    if (t && t.closest && t.closest('[data-booking-widget-open]')) e.stopImmediatePropagation();
  }, true);
})();
// === WIDGET ZONDER N8N-RUN (Dennis 9 nov 2026: "wel de lusten, niet de lasten") ===
// De kale widget (nog geen categorie, arrangement of datum gekozen) en de webshop (flesknop, shop=1) komen uit een statische
// kopie die de kwartierbundel in n8n elk kwartier op GitHub zet (branch widget-static). Voorladen en klikken kosten dan geen n8n-run.
// Is de kopie er niet of ouder dan 2 uur, dan gaat alles zoals altijd via n8n (Guestplan controleert de tijd bij het boeken opnieuw).
(function () {
  if (window.__busWidgetStatisch) return;
  window.__busWidgetStatisch = true;
  var BRON = window.__busWidgetBron || 'https://raw.githubusercontent.com/dhurkmans716/buswhisky-data/widget-static/widget/';
  // 11 nov 2026: 's nachts (21-07 uur) publiceert de kwartierbundel niet; dan mag de laatste kopie van de avond blijven gelden.
  var MAX = (function () { var h = new Date().getUTCHours(); return (h >= 20 || h < 7) ? 11 * 60 : 120; })() * 60000;
  var VERBODEN = ['category', 'type', 'arrangement', 'service_code', 'service', 'pax', 'date', 'diag', 'code', 'giftcard', 'fz', 'actie', 'product', 'besteld', 'shopfout', 'nr', 'msg', 'time', 'choose_date'];
  var kopie = {}, vers = {};
  function paginaTaal() { return 'nl'; }
  // === FASE 2 (Dennis 11 nov 2026): elke widgetpagina die n8n de afgelopen 25 minuten heeft opgebouwd (deeplink, datum,
  // personen, categorie) staat als statische kopie op GitHub (map k/, index k/index.json). Bestaat er een verse kopie voor
  // precies deze sleutel, dan komt de pagina daarvandaan en kost hij geen n8n-run. Anders gaat alles zoals altijd via n8n.
  // Aan/uit: localStorage bw-fase2 = 1 of 0 overschrijft window.__busFase2Standaard.
  function FASE2() { try { var v = localStorage.getItem('bw-fase2'); if (v === '1') return true; if (v === '0') return false; } catch (e) {} return window.__busFase2Standaard !== false; } // 11 nov 2026: fase 2 standaard aan na geslaagde test in Chrome
  var SLEUTELS = ['category', 'type', 'lang', 'arrangement', 'service_code', 'service', 'gift', 'shop', 'pax', 'date', 'launcher', 'modal'];
  function fnvK(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); }
  function sleutelVan(u) { return SLEUTELS.map(function (k) { var v = u.searchParams.get(k); return k + '=' + (v == null ? '' : v); }).join('&'); }
  function algemeen(u) { if (!FASE2()) return null; return { url: u.pathname + u.search, l: 'k:' + fnvK(sleutelVan(u)) }; }
  // Overdag hooguit 45 minuten oud (de kwartierbundel ververst elk kwartier), 's nachts (21-07 uur) geldt de stand van de avond.
  function maxK() { var h = new Date().getUTCHours(); return (h >= 20 || h < 7) ? 11 * 3600000 : 45 * 60000; }
  var kIdx = null, kIdxT = 0, kKop = {};
  function kIndex() {
    if (!kIdx || Date.now() - kIdxT > 300000) {
      kIdxT = Date.now();
      kIdx = fetch(BRON + 'k/index.json', { cache: 'no-cache', credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .catch(function () { kIdx = null; return {}; });
    }
    return kIdx;
  }
  function haalK(h) {
    return kIndex().then(function (ix) {
      var t = Number((ix && ix[h]) || 0);
      if (!t || Date.now() - t > maxK()) return null;
      if (!kKop[h] || kKop[h].t !== t) {
        kKop[h] = { t: t, p: fetch(BRON + 'k/' + h + '.json', { cache: 'no-cache', credentials: 'omit' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; }) };
      }
      return kKop[h].p.then(function (j) { return (j && j.html && j.html.length > 1000 && Date.now() - Number(j.ts) < maxK()) ? j : null; });
    });
  }
  // De kale widget is voor alle talen dezelfde HTML (de vertaling gebeurt in de widget zelf, op basis van het pad).
  // Alleen een expliciete lang-parameter geeft andere HTML; die gaat gewoon via n8n.
  function taalVan(u) { var l = (u.searchParams.get('lang') || '').toLowerCase(); return (!l || l === 'nl') ? 'nl' : null; }
  function haal(l) {
    if (String(l).indexOf('k:') === 0) return haalK(String(l).slice(2));
    if (!kopie[l]) {
      kopie[l] = fetch(BRON + l + '.json', { cache: 'no-cache', credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { var ok = !!(j && j.html && j.html.length > 1000 && Date.now() - Number(j.ts) < MAX); vers[l] = ok; if (!ok) kopie[l] = null; return ok ? j : null; })
        .catch(function () { vers[l] = false; kopie[l] = null; return null; });
    }
    return kopie[l];
  }
  // Productlijst van de webshop (anders een run op /webhook/bus-me-widget/shop bij elke opening). Mag 6 uur oud zijn:
  // voorraad en prijs worden bij het afrekenen in Driver toch opnieuw gecontroleerd.
  var shopData = null;
  function haalData() {
    if (!shopData) {
      shopData = fetch(BRON + 'shopdata-nl.json', { cache: 'no-cache', credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (!(j && j.data && j.data.products && j.data.products.length && Date.now() - Number(j.ts) < 6 * 3600000)) { shopData = null; return null; } return j.data; })
        .catch(function () { shopData = null; return null; });
    }
    return shopData;
  }

  // === WIDGET IN DE BROWSER (Dennis 22 nov 2026: "fase 2 compleet") ===
  // De kwartierbundel zet elk kwartier widget/r/render.js (exact dezelfde code als de n8n-widgetworkflow, automatisch gebouwd)
  // en widget/r/snap.json (de diensten) op widget-static. Deze pagina bouwt de widget daarmee zelf: openen, deeplinks,
  // categorie, datum en personen kosten geen n8n-run meer. n8n draait pas bij Reserveer (live controle voor de betaling) en
  // voor restaurant-deeplinks met live tijden. Lukt iets niet, dan gaat alles zoals voorheen via n8n.
  // Aan/uit: localStorage bw-render = 1 of 0 overschrijft window.__busRenderStandaard.
  function RENDER() { try { var v = localStorage.getItem('bw-render'); if (v === '1') return true; if (v === '0') return false; } catch (e) {} return window.__busRenderStandaard === true; }
  if (window.__busRenderStandaard === undefined) window.__busRenderStandaard = true;
  var RB = BRON + 'r/', LUXON = 'https://cdn.jsdelivr.net/npm/luxon@3.7.2/build/es6/luxon.min.mjs', LUXON_VOL = 'https://cdn.jsdelivr.net/npm/luxon@3.7.2/build/es6/luxon.mjs';
  // 22 nov 2026 (Dennis, akkoord publiceren): render.js en snap.json via jsDelivr op de vaste commit uit index.json
  // (onveranderlijk, een jaar in de browsercache, wereldwijde CDN); raw.githubusercontent alleen nog als terugval.
  // Elke download heeft een time-out, zodat een hangende verbinding de widget nooit blokkeert (dan valt hij terug op n8n).
  var JSD = 'https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@';
  function bwNu() { try { return performance.now(); } catch (e) { return Date.now(); } }
  function bwHaal(u, ms, soort) {
    var ac = null; try { ac = new AbortController(); } catch (e) {}
    var to = setTimeout(function () { try { if (ac) ac.abort(); } catch (e) {} }, ms);
    var o = { credentials: 'omit' }; if (ac) o.signal = ac.signal; if (soort === 'index') o.cache = 'no-cache';
    var p = fetch(u, o).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return soort === 'text' ? r.text() : r.json(); });
    var tm = new Promise(function (x, rej) { setTimeout(function () { rej(new Error('timeout ' + ms)); }, ms + 50); });
    return Promise.race([p, tm]).then(function (v) { clearTimeout(to); return v; }, function (e) { clearTimeout(to); throw e; });
  }
  var bwLaad = { start: 0, index: null, render: null, snap: null, luxon: null, host: '', fout: '' };
  // 28 dec 2026 (executiebudget): gaat de widget toch via n8n, dan staat de reden in de URL (bwr=...), leesbaar in de n8n-executies.
  window.__bwReden = function (v, pad) { try { v = String(v); if (!/\/reserveren\/widget\?/.test(v) || /[?&]bwr=/.test(v)) return v; var i = v.indexOf('#'), r = pad + '.' + (bwLaad.fout || (bwLaad.start ? (rKlaar ? 'render' : 'bezig') : 'nietgestart')); r = 'bwr=' + encodeURIComponent(r.slice(0, 40)); return i < 0 ? v + '&' + r : v.slice(0, i) + '&' + r + v.slice(i); } catch (e) { return v; } };
  window.__bwLaadTiming = bwLaad;
  function bwBestand(man, naam, q, soort) {
    var t0 = bwNu();
    var raw = function () { return bwHaal(RB + naam + q, 6000, soort).then(function (v) { bwLaad[naam === 'render.js' ? 'render' : 'snap'] = Math.round(bwNu() - t0); bwLaad.host = bwLaad.host || 'raw'; if (bwLaad.host === 'jsd') bwLaad.host = 'gemengd'; return v; }); };
    if (!man.commit || !/^[0-9a-f]{40}$/.test(String(man.commit))) return raw();
    return bwHaal(JSD + man.commit + '/widget/r/' + naam, 4000, soort).then(function (v) { bwLaad[naam === 'render.js' ? 'render' : 'snap'] = Math.round(bwNu() - t0); if (!bwLaad.host) bwLaad.host = 'jsd'; else if (bwLaad.host === 'raw') bwLaad.host = 'gemengd'; return v; }, raw);
  }
  function bwLuxon() {
    var t0 = bwNu();
    var tm = function (p, ms) { return Promise.race([p, new Promise(function (x, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]); };
    return tm(import(LUXON), 5000).catch(function () { return tm(import(LUXON_VOL), 6000); }).then(function (m) { bwLaad.luxon = Math.round(bwNu() - t0); return m; });
  }
  function bwIndex() {
    var t0 = bwNu();
    return bwHaal(RB + 'index.json?t=' + Math.floor(Date.now() / 60000), 3000, 'index').then(function (man) {
      bwLaad.index = Math.round(bwNu() - t0);
      try { if (man && man.render) localStorage.setItem('bw-r-index', JSON.stringify(man)); } catch (e) {}
      return man;
    }, function (e) {
      // index.json niet bereikbaar: laatste bekende index uit deze browser (rMax bewaakt de versheid).
      bwLaad.index = -1;
      try { var m = JSON.parse(localStorage.getItem('bw-r-index') || 'null'); if (m && m.commit) return m; } catch (x) {}
      throw e;
    });
  }
  function bwKlasse(ms) { return ms < 500 ? '0-0,5s' : ms < 1000 ? '0,5-1s' : ms < 2000 ? '1-2s' : ms < 4000 ? '2-4s' : '4s+'; }
  function bwGa4(naam, ms, extra) {
    try {
      var g = typeof window.gtag === 'function' ? window.gtag : function () { (window.dataLayer = window.dataLayer || []).push(arguments); };
      var p = { value: Math.max(0, Math.round(ms)), bw_ms: Math.max(0, Math.round(ms)), bw_klasse: bwKlasse(ms), bw_toestel: /iPhone|iPad|iPod/.test(navigator.userAgent) ? 'iOS' : /Android/.test(navigator.userAgent) ? 'Android' : /Windows/.test(navigator.userAgent) ? 'Windows' : /Mac OS/.test(navigator.userAgent) ? 'Mac' : 'overig', bw_build: String(window.__busBuild || '') };
      for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) p[k] = extra[k];
      g('event', naam, p);
    } catch (e) {}
  }
  window.__bwGa4 = bwGa4;
  // Diensten mogen overdag 2 uur oud zijn, 's nachts geldt de stand van de avond (capaciteit controleert de checkout live).
  function rMax() { var h = new Date().getUTCHours(); return (h >= 20 || h < 7) ? 11 * 3600000 : 2 * 3600000; }
  var rStack = null, rKlaar = false;
  function rLaad() {
    if (!RENDER()) return Promise.resolve(null);
    if (!rStack) {
      bwLaad.start = bwNu(); bwLaad.host = ''; bwLaad.fout = '';
      var lxP = bwLuxon();
      rStack = bwIndex()
        .then(function (man) {
          if (!man || man.uit === true || !man.render || !man.snapTs || Date.now() - Number(man.snapTs) > rMax()) { bwLaad.fout = 'index'; return null; }
          return Promise.all([
            bwBestand(man, 'render.js', '?h=' + encodeURIComponent(man.render), 'text'),
            bwBestand(man, 'snap.json', '?t=' + encodeURIComponent(man.snapTs), 'json'),
            lxP
          ]).then(function (a) {
            var js = a[0], sj = a[1], lx = a[2];
            if (!js || !sj || !sj.data || !lx || !lx.DateTime || Date.now() - Number(sj.ts) > rMax()) return null;
            if (window.__bwRenderWidgetHash !== man.render) { (new Function(js))(); window.__bwRenderWidgetHash = man.render; }
            if (typeof window.__bwRenderWidget !== 'function') return null;
            rKlaar = true;
            return { snap: sj.data, DateTime: lx.DateTime, f: window.__bwRenderWidget, h: man.render };
          });
        })
        .catch(function (e) { bwLaad.fout = String((e && e.message) || e).slice(0, 40); try { console.warn('[BUS] widget-renderer niet beschikbaar', e); } catch (x) {} return null; });
      rStack.then(function (s) {
        // GA4 (22 nov 2026): hoe lang het voorladen duurde, via welke host, en per bestand.
        bwGa4('bw_laad', bwNu() - bwLaad.start, { bw_bron: s ? 'browser' : 'mislukt', bw_host: bwLaad.host || 'geen', bw_fout: bwLaad.fout || '', bw_index_ms: bwLaad.index, bw_render_ms: bwLaad.render, bw_snap_ms: bwLaad.snap, bw_luxon_ms: bwLaad.luxon });
      });
      rStack.then(function (s) { if (!s) setTimeout(function () { rStack = null; }, 60000); });
    }
    return rStack;
  }
  function rGeschikt(v) {
    try {
      var u = new URL(v, location.href);
      if (u.origin !== location.origin || !/\/reserveren\/widget\/?$/.test(u.pathname) || u.searchParams.has('diag')) return null;
      var q = {}; u.searchParams.forEach(function (val, k) { q[k] = val; });
      return { url: u.pathname + u.search, q: q };
    } catch (e) { return null; }
  }
  function rRender(q) {
    return rLaad().then(function (s) {
      if (!s) return null;
      var t0 = Date.now();
      return Promise.resolve(s.f(q, s.snap, s.DateTime)).then(function (h) { window.__bwLaatsteRender = { ms: Date.now() - t0, ok: !!h, q: q }; return h || null; })
        .catch(function (e) { try { console.warn('[BUS] widget lokaal bouwen mislukt', e); } catch (x) {} return null; });
    });
  }
  window.__bwRenderLaad = rLaad; window.__bwRenderLokaal = rRender;
  window.__busWidgetVers = function () { if (rKlaar) return true; if (RENDER()) rLaad(); var l = paginaTaal(); if (vers[l] === undefined) haal(l); return vers[l] === true; };
  function geschikt(v) {
    try {
      var u = new URL(v, location.href);
      if (u.origin !== location.origin || !/\/reserveren\/widget\/?$/.test(u.pathname)) return null;
      if (u.searchParams.get('modal') !== '1' || u.searchParams.get('launcher') !== '0') return algemeen(u);
      for (var i = 0; i < VERBODEN.length; i++) if (u.searchParams.has(VERBODEN[i])) return algemeen(u);
      var shop = u.searchParams.get('shop');
      if (shop && shop !== '1') return algemeen(u);
      // intent hoort alleen bij de webshop (voorkomt dichtklappen bij voorladen); bij de gewone widget is het een deeplink.
      if (!shop && u.searchParams.has('intent')) return algemeen(u);
      if (!taalVan(u)) return algemeen(u);
      return { url: u.pathname + u.search, l: shop ? 'shop' : 'nl' };
    } catch (e) { return null; }
  }
  // GA4 bw_open (22 nov 2026): tijd van de tik op Reserveren/Cadeaubon/fles tot de widget in het paneel staat, met de bron
  // (browser = lokaal gebouwd, kopie = statische kopie, n8n = terugvalpad). Een keer per tik.
  function bwTik(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-booking-widget-open],#bwShopLauncher') : null;
    if (!t) return;
    if (e.type === 'click') {
      if (!e.isTrusted) return;
      var tik = window.__bwTik = { t: bwNu(), soort: t.getAttribute('data-booking-widget-open') || 'shop', gemeld: false, klaar: rKlaar };
      // Stond de widget al klaar in het paneel (voorgeladen), dan verandert er niets aan de iframe: meet dan tot het paneel open is.
      setTimeout(function () {
        if (tik.gemeld || window.__bwTik !== tik) return;
        var host = document.getElementById('booking-widget'), ifr = host && host.querySelector('iframe');
        if (ifr && ifr.__busGeschreven && !ifr.__bwBezig && host.classList.contains('is-open')) { ifr.__bwBron = 'al-geladen'; bwOpenMeld(ifr); }
      }, 120);
      return;
    }
    if (RENDER()) rLaad(); // voorladen start al bij aanraken, muis of focus
  }
  document.addEventListener('click', bwTik, true);
  document.addEventListener('touchstart', bwTik, { capture: true, passive: true });
  document.addEventListener('pointerdown', bwTik, { capture: true, passive: true });
  document.addEventListener('mouseover', bwTik, { capture: true, passive: true });
  document.addEventListener('focusin', bwTik, true);
  function bwOpenMeld(ifr) {
    var k = window.__bwTik;
    if (!k || k.gemeld) return;
    var ms = bwNu() - k.t;
    if (ms < 0 || ms > 30000) return;
    k.gemeld = true;
    bwGa4('bw_open', ms, { bw_bron: ifr.__bwBron || 'onbekend', bw_onderdeel: k.soort, bw_voorgeladen: k.klaar ? 'ja' : 'nee' });
  }
  function haak(ifr) {
    if (!ifr || ifr.__busHaak) return;
    var d = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
    if (!d || !d.set) return;
    ifr.__busHaak = true;
    // Bij een statische pagina blijft het echte src-attribuut staan; code die getAttribute('src') leest ziet de virtuele URL (11 nov 2026).
    var gaSrc = ifr.getAttribute;
    ifr.getAttribute = function (n) { if (String(n).toLowerCase() === 'src' && ifr.__busVirtSrc != null) return ifr.__busVirtSrc; return gaSrc.apply(ifr, arguments); };
    var beurt = 0;
    function echt(v) {
      ifr.__busVirtSrc = null;
      if (v && v !== 'about:blank') { v = window.__bwReden(v, 'paneel'); ifr.__bwBron = 'n8n'; ifr.addEventListener('load', function () { ifr.__bwBezig = false; bwOpenMeld(ifr); }, { once: true }); }
      d.set.call(ifr, v);
    }
    function schrijf(url, html, data) {
      ifr.__busVirtSrc = url; // statische pagina: voor de rest van de site (boeklinks, app.js) staat de iframe op deze URL
      var w = ifr.contentWindow, doc = w.document, geladen = false;
      var lt = function () { geladen = true; };
      ifr.addEventListener('load', lt, { once: true });
      doc.open();
      try { w.history.replaceState(null, '', url); } catch (e) {}
      try {
        var of = w.fetch;
        w.fetch = function (u, o) {
          try {
            var s = String((u && u.url) || u);
            if (data && /\/webhook\/bus-me-widget\/shop\?lang=nl$/.test(s)) return Promise.resolve(new w.Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } }));
            // 22 nov 2026: andere datum of personen (SPA in de widget) lokaal bouwen in plaats van een n8n-run.
            var mth = String((o && o.method) || (u && u.method) || 'GET').toUpperCase();
            var rg = mth === 'GET' && RENDER() ? rGeschikt(new URL(s, w.location.href).href) : null;
            if (rg) { var self = this, args = arguments; return rRender(rg.q).then(function (h) { return h ? new w.Response(h, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : of.apply(self, args); }); }
          } catch (e) {}
          return of.apply(this, arguments);
        };
      } catch (e) {}
      doc.write(html);
      doc.close();
      ifr.__busGeschreven = true;
      ifr.__bwBezig = false;
      bwOpenMeld(ifr);
      setTimeout(function () { if (!geladen) { ifr.removeEventListener('load', lt); ifr.dispatchEvent(new Event('load')); } }, 60);
    }
    Object.defineProperty(ifr, 'src', {
      configurable: true, enumerable: true,
      get: function () { return ifr.__busVirtSrc != null ? new URL(ifr.__busVirtSrc, location.href).href : d.get.call(ifr); },
      set: function (v) {
        var mijn = ++beurt;
        if (v && v !== 'about:blank') ifr.__bwBezig = true;
        var rg = RENDER() ? rGeschikt(v) : null;
        var g = geschikt(v);
        if (!g && !rg) { echt(v); return; }
        var shopV = !!(rg && rg.q.shop === '1') || !!(g && g.l === 'shop');
        Promise.all([rg ? rRender(rg.q) : null, shopV ? haalData() : null]).then(function (r0) {
          if (mijn !== beurt) return null;
          // 22 nov 2026: lokaal gebouwd (geen n8n-run); anders de oude weg (statische kopie of n8n).
          if (r0[0]) return [{ html: r0[0], url: rg.url, lokaal: true }, r0[1]];
          if (!g) { echt(v); return null; }
          return Promise.all([haal(g.l), g.l === 'shop' ? (r0[1] || haalData()) : null]);
        }).then(function (r) {
          if (!r) return;
          var j = r[0], data = r[1];
          if (mijn !== beurt) return;
          if (!j) { echt(v); return; }
          if (j.lokaal) g = { url: j.url };
          ifr.__bwBron = j.lokaal ? 'browser' : 'kopie';
          var leeg = false;
          try { leeg = !ifr.__busGeschreven && ifr.contentWindow.location.href === 'about:blank'; } catch (e) {}
          if (leeg) { schrijf(g.url, j.html, data); return; }
          // Vers venster nodig (anders blijven oude scriptvariabelen staan): eerst naar about:blank.
          ifr.addEventListener('load', function opBlank() {
            var nu = ''; try { nu = ifr.contentWindow.location.href; } catch (e) {}
            if (nu !== 'about:blank') return;
            ifr.removeEventListener('load', opBlank);
            if (mijn !== beurt) return;
            ifr.__busGeschreven = false;
            schrijf(g.url, j.html, data);
          });
          echt('about:blank');
        });
      }
    });
  }
  window.__busHaakIframe = haak;
  // Navigatie binnen de widget (datum, personen, arrangement, categorie) komt via window.__bwNav in de widgetpagina hier binnen,
  // zodat ook die stap eerst de statische kopie probeert. Geeft false als dat niet kan; dan navigeert de widget zelf.
  window.__busWidgetNaar = function (url, win) {
    if (!FASE2()) return false;
    var l = document.querySelectorAll('iframe'), ifr = null;
    for (var i = 0; i < l.length; i++) { try { if (l[i].contentWindow === win) { ifr = l[i]; break; } } catch (e) {} }
    if (!ifr || !ifr.__busHaak) return false;
    try { ifr.src = new URL(url, win.location.href).href; return true; } catch (e) { return false; }
  };
  function start(p) {
    var host = document.getElementById('booking-widget');
    var ifr = host && host.querySelector('iframe');
    if (!ifr) { if ((p || 0) < 40) setTimeout(function () { start((p || 0) + 1); }, 250); return; }
    haak(ifr);
    try { if (navigator.connection && navigator.connection.saveData) return; } catch (e) {}
    var go = function () { haalData(); rLaad().then(function (s) { if (s) return; haal(paginaTaal()); haal('shop'); if (FASE2()) kIndex(); }); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { start(0); }); else start(0);
})();
if (!window.__busChatGeladen) {
window.__busChatGeladen = true;
(function () {
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat@1.44.7/dist/style.css'; document.head.appendChild(l);
  var s = document.createElement('style'); s.id = 'bus-chat-huisstijl'; s.textContent = "\n                /* --- Bus Whisky huisstijl (donker + whisky-amber) --- */\n                :root {\n                    --chat--color-primary:            #C9A227;\n                    --chat--color-primary-shade-50:   #b8931f;\n                    --chat--color-primary-shade-100:  #a7841b;\n                    --chat--color-secondary:          #C9A227;\n                    --chat--toggle--background:       #C9A227;\n                    --chat--toggle--hover--background:#b8931f;\n                    --chat--header--background:       #141414;\n                    --chat--header--color:            #ffffff;\n                    --chat--heading--color:           #ffffff;\n                    --chat--subtitle--color:          #d9d2c6;\n                    --chat--message--user--background:#C9A227;\n                    --chat--message--user--color:     #111111;\n                    --chat--window--width:            380px;\n                    --chat--window--height:           580px;\n                    /* Grotere chatknop */\n                    --chat--toggle--size: 48px;\n                    /* Verzendknop (pijltje) in huisstijl-goud i.p.v. groen */\n                    --chat--input--send--button--background:       #C9A227;\n                    --chat--input--send--button--color:            #111111;\n                    --chat--input--send--button--background-hover: #b8931f;\n                    --chat--input--send--button--color-hover:      #111111;\n                }\n                /* --- Widget LINKSONDER in plaats van rechtsonder --- */\n                .chat-window-wrapper {\n                    left: 1rem !important;\n                    right: auto !important;\n                }\n                .chat-window-wrapper .chat-window-toggle {\n                    margin-left: 0 !important;\n                    margin-right: auto !important;\n                }\n                /* Links in botberichten altijd goed zichtbaar en klikbaar */\n                .chat-messages-list a, .chat-message a {\n                    color: #C9A227 !important;\n                    text-decoration: underline !important;\n                    word-break: break-word;\n                }\n                /* Verzendknop hard overschrijven (val terug op selector als de variabele niet pakt) */\n                .chat-input-send-button,\n                .chat-inputs-controls button,\n                .chat-input [class*=\"send\"] {\n                    background: #C9A227 !important;\n                    color: #111111 !important;\n                    fill: #111111 !important;\n                }\n                .chat-input-send-button:hover,\n                .chat-inputs-controls button:hover {\n                    background: #b8931f !important;\n                }\n                .chat-input-send-button svg,\n                .chat-inputs-controls button svg,\n                .chat-input [class*=\"send\"] svg,\n                .chat-input-send-button svg path,\n                .chat-inputs-controls button svg path {\n                    color: #111111 !important;\n                    fill: #111111 !important;\n                }\n            \n/* Op desktop op dezelfde hoogte als de reserveringsknoppen (md:bottom-6) */\n@media (min-width:768px){.chat-window-wrapper{left:1.5rem!important;bottom:1.5rem!important}}\n"; document.head.appendChild(s);
})();

                

                // --- Taal bepalen uit het URL-pad: /en/... of /de/..., anders Nederlands ---
                var pad = window.location.pathname;
                var TALEN = ['nl', 'en', 'de', 'fr', 'es', 'zh', 'pl', 'cs', 'ko', 'vi'];
                var pad = window.location.pathname;
                var htmlTaal = (document.documentElement.getAttribute('lang') || '').toLowerCase().slice(0, 2);
                var padTaal = (pad.match(/^\/([a-z]{2})(\/|$)/) || [])[1] || 'nl';
                var taal = TALEN.indexOf(htmlTaal) >= 0 ? htmlTaal : (TALEN.indexOf(padTaal) >= 0 ? padTaal : 'nl');

                var teksten = {
                    nl: {
                        welkom: [
                            'Hoi! Ik ben Claude van Bus Whisky 👋',
                            'Vraag me gerust naar beschikbaarheid meetings & events, restaurant en B&B reserveringen of nieuwe whiskyreleases. Hoe kan ik je helpen?'
                        ],
                        subtitle: 'We helpen je graag verder.',
                        getStarted: 'Nieuw gesprek',
                        inputPlaceholder: 'Typ je vraag…',
                        close: 'Sluiten',
                        closeAria: 'Chat sluiten'
                    },
                    en: {
                        welkom: [
                            "Hi! I'm Claude from Bus Whisky 👋",
                            'Feel free to ask me about availability for meetings & events, restaurant and B&B bookings, or new whisky releases. How can I help you?'
                        ],
                        subtitle: "We're happy to help.",
                        getStarted: 'New chat',
                        inputPlaceholder: 'Type your question…',
                        close: 'Close',
                        closeAria: 'Close chat'
                    },
                    de: {
                        welkom: [
                            'Hallo! Ich bin Claude von Bus Whisky 👋',
                            'Fragen Sie mich gerne nach Verfügbarkeit für Meetings & Events, Restaurant- und B&B-Reservierungen oder neuen Whisky-Releases. Wie kann ich Ihnen helfen?'
                        ],
                        subtitle: 'Wir helfen Ihnen gerne weiter.',
                        getStarted: 'Neues Gespräch',
                        inputPlaceholder: 'Ihre Frage eingeben…',
                        close: 'Schließen',
                        closeAria: 'Chat schließen'
                    },
                    fr: {
                        welkom: [
                            "Bonjour ! Je suis Claude de Bus Whisky 👋",
                            "N'hésitez pas à me poser vos questions sur les disponibilités pour les réunions et événements, les réservations au restaurant et au B&B, ou les nouvelles éditions de whisky. Comment puis-je vous aider ?"
                        ],
                        subtitle: 'Nous sommes là pour vous aider.',
                        getStarted: 'Nouvelle conversation',
                        inputPlaceholder: 'Posez votre question…',
                        close: 'Fermer',
                        closeAria: 'Fermer le chat'
                    },
                    es: {
                        welkom: [
                            '¡Hola! Soy Claude de Bus Whisky 👋',
                            'Pregúntame lo que quieras sobre disponibilidad para reuniones y eventos, reservas en el restaurante y el B&B o nuevas ediciones de whisky. ¿En qué puedo ayudarte?'
                        ],
                        subtitle: 'Estaremos encantados de ayudarte.',
                        getStarted: 'Nueva conversación',
                        inputPlaceholder: 'Escribe tu pregunta…',
                        close: 'Cerrar',
                        closeAria: 'Cerrar el chat'
                    },
                    zh: {
                        welkom: [
                            '您好！我是 Bus Whisky 的 Claude 👋',
                            '欢迎向我咨询会议与活动的可预订情况、餐厅和民宿预订，或最新的威士忌发布。有什么可以帮您？'
                        ],
                        subtitle: '我们很乐意为您提供帮助。',
                        getStarted: '新对话',
                        inputPlaceholder: '请输入您的问题…',
                        close: '关闭',
                        closeAria: '关闭聊天'
                    },
                    pl: {
                        welkom: [
                            'Cześć! Jestem Claude z Bus Whisky 👋',
                            'Zapytaj mnie o dostępność na spotkania i wydarzenia, rezerwacje w restauracji i B&B albo o nowe edycje whisky. W czym mogę pomóc?'
                        ],
                        subtitle: 'Chętnie pomożemy.',
                        getStarted: 'Nowa rozmowa',
                        inputPlaceholder: 'Wpisz swoje pytanie…',
                        close: 'Zamknij',
                        closeAria: 'Zamknij czat'
                    },
                    cs: {
                        welkom: [
                            'Dobrý den! Jsem Claude z Bus Whisky 👋',
                            'Klidně se mě zeptejte na dostupnost pro setkání a akce, rezervace v restauraci a B&B nebo na nové edice whisky. Jak vám mohu pomoci?'
                        ],
                        subtitle: 'Rádi vám pomůžeme.',
                        getStarted: 'Nový rozhovor',
                        inputPlaceholder: 'Napište svou otázku…',
                        close: 'Zavřít',
                        closeAria: 'Zavřít chat'
                    },
                    ko: {
                        welkom: [
                            '안녕하세요! Bus Whisky의 Claude입니다 👋',
                            '미팅 및 이벤트 예약 가능 여부, 레스토랑과 B&B 예약, 새로운 위스키 출시에 대해 편하게 물어보세요. 무엇을 도와드릴까요?'
                        ],
                        subtitle: '기꺼이 도와드리겠습니다.',
                        getStarted: '새 대화',
                        inputPlaceholder: '질문을 입력하세요…',
                        close: '닫기',
                        closeAria: '채팅 닫기'
                    },
                    vi: {
                        welkom: [
                            'Xin chào! Tôi là Claude của Bus Whisky 👋',
                            'Bạn cứ hỏi tôi về lịch trống cho hội họp và sự kiện, đặt bàn nhà hàng và phòng B&B, hoặc các phiên bản whisky mới. Tôi có thể giúp gì cho bạn?'
                        ],
                        subtitle: 'Chúng tôi rất sẵn lòng hỗ trợ.',
                        getStarted: 'Cuộc trò chuyện mới',
                        inputPlaceholder: 'Nhập câu hỏi của bạn…',
                        close: 'Đóng',
                        closeAria: 'Đóng cửa sổ chat'
                    }
                };
                var t = teksten[taal];

                __busChatModule.then(function () {
                    createChat({
                        webhookUrl: 'https://buswhiskyevents.app.n8n.cloud/webhook/b88f324f-e6e4-470b-a73c-4b1ecbe50721/chat',
                        mode: 'window',
                        enableStreaming: false,
                        showWelcomeScreen: false,
                        loadPreviousSession: false,
                        defaultLanguage: 'en', // i18n-sleutel van de widget, altijd 'en' laten staan
                        initialMessages: t.welkom,
                        metadata: { taal: taal, site: location.hostname }, // gaat mee naar n8n; de bot start hierdoor in de juiste taal
                        i18n: {
                            en: {
                                title: 'Bus Whisky',
                                subtitle: t.subtitle,
                                footer: '',
                                getStarted: t.getStarted,
                                inputPlaceholder: t.inputPlaceholder,
                                closeButtonTooltip: t.close
                            }
                        }
                    });

                    // --- Nette gouden knop met een duidelijk pictogram (GEEN logo op de knop) ---
                    var st = document.createElement('style');
                    st.textContent =
                        '.chat-window-toggle{background:#C9A227!important;box-shadow:0 4px 16px rgba(0,0,0,.45),0 0 0 2px #000!important;}' +
                        '.chat-window-toggle:hover{background:#b8931f!important;}' +
                        'body:not(.bw-open) .chat-window-toggle svg{color:#141414!important;fill:#141414!important;width:24px!important;height:24px!important;}';
                    document.head.appendChild(st);

                    // --- Groot logo in de zwarte kopbalk ---
                    var HEADER_LOGO = "data:image/png;base64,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";
                    var stH = document.createElement('style');
                    stH.textContent =
                        // Compacte, horizontale kopbalk: titel + ondertitel links uitgelijnd, logo vast rechts.
                        '.chat-header{display:block!important;position:relative!important;text-align:left!important;padding:9px 78px 44px 20px!important;}' +
                        '.chat-header *{text-align:left!important;line-height:1.2!important;}' +
                        '.chat-header>*{align-items:flex-start!important;justify-content:flex-start!important;}' +
                        '.chat-header .chat-heading{margin:0!important;font-size:21px!important;font-weight:700!important;}' +
                        '.chat-header .chat-subtitle,.chat-header p{font-size:14px!important;margin:-4px 0 0 0!important;}' +
                        '.bw-logo{position:absolute!important;right:54px!important;top:50%!important;transform:translateY(-50%)!important;height:56px!important;width:auto!important;}' +
                        // Altijd zichtbare, tikbare sluitknop rechtsboven (ook op mobiel)
                        '.bw-close{position:absolute!important;top:8px!important;right:12px!important;z-index:2147483001!important;width:30px!important;height:30px!important;border:0!important;border-radius:50%!important;background:rgba(255,255,255,.15)!important;color:#fff!important;font-size:22px!important;line-height:28px!important;text-align:center!important;cursor:pointer!important;padding:0!important;}' +
                        '.bw-close:hover{background:rgba(255,255,255,.3)!important;}' +
                        // Open/sluit-knop altijd bovenop zodat hij nooit onbereikbaar is
                        '.chat-window-toggle{z-index:2147483000!important;}' +
                        // Op mobiel het venster net iets kleiner dan volledig, zodat de sluitknop altijd zichtbaar blijft
                        '@media (max-width:640px){.chat-window{height:90vh!important;max-height:90vh!important;}}' +
                        // Powered by-regel onderin het chatvenster (Dennis 30 okt 2026)
                        ".chat-window-wrapper .chat-window{flex-direction:column!important}.chat-window-wrapper .chat-window .chat-layout{min-height:0}.bw-powered{flex:none;display:flex;align-items:center;justify-content:center;gap:6px;background:#000;color:#fff;font:500 11px/1.2 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif;letter-spacing:.02em;padding:6px 10px;margin:0}.bw-powered svg{width:13px;height:13px;flex:none}";
                    document.head.appendChild(stH);

                    // Zet het logo én een sluitknop (×) in de kopbalk; herplaats ze als de
                    // widget opnieuw rendert, zodat de bezoeker de chat altijd kan sluiten.
                    window.setInterval(function () {
                        var heading = document.querySelector('.chat-window .chat-heading, .chat-heading');
                        if (!heading) return;
                        var hdr = heading.closest('.chat-header') || heading.parentNode;
                        if (!hdr) return;
                        if (false && !hdr.querySelector('.bw-logo')) {
                            var img = document.createElement('img');
                            img.className = 'bw-logo';
                            img.src = HEADER_LOGO;
                            img.alt = 'Bus Whisky';
                            hdr.appendChild(img);
                        }
                        if (!hdr.querySelector('.bw-close')) {
                            var x = document.createElement('button');
                            x.className = 'bw-close';
                            x.type = 'button';
                            x.setAttribute('aria-label', t.closeAria);
                            x.innerHTML = '&times;';
                            x.addEventListener('click', function () {
                                var t = document.querySelector('.chat-window-toggle');
                                if (t) { t.click(); }
                            });
                            hdr.appendChild(x);
                        }
                    }, 500);

                    // Is het chatvenster ECHT zichtbaar (open)? — kijkt naar zichtbaarheid,
                    // niet alleen of het element bestaat (dat bestaat namelijk altijd).
                    function chatIsOpen() {
                        var w = document.querySelector('.chat-window');
                        return !!(w && w.offsetHeight > 0 && w.getClientRects().length);
                    }

                    // Houd de body-klasse in sync met de echte open/dicht-status
                    window.setInterval(function () {
                        document.body.classList.toggle('bw-open', chatIsOpen());
                    }, 300);

                    // --- Chat opent automatisch na 30 seconden, hooguit 1x terug na wegklikken ---
                    // De knop verschijnt na 15s; 15s later (dus ~30s na paginalaad) klapt de
                    // chat vanzelf open. Klikt de bezoeker hem weg, dan komt hij in deze sessie
                    // nog EEN keer vanzelf terug (op een volgende pagina). Klikt hij hem daarna
                    // weer weg, dan blijft hij de rest van de sessie dicht. Zelf openen via de
                    // gouden knop werkt altijd. Teller staat in sessionStorage (per tabblad).
                    var BW_MAX_WEGKLIKKEN = 2;
                    var BW_SLEUTEL = 'bw_chat_weggeklikt';
                    function bwLees() { try { return parseInt(window.sessionStorage.getItem(BW_SLEUTEL) || '0', 10) || 0; } catch (e) { return 0; } }
                    function bwSchrijf(v) { try { window.sessionStorage.setItem(BW_SLEUTEL, String(v)); } catch (e) {} }
                    var bwUserOpened = false;
                    var bwWasOpen = false;
                    window.setInterval(function () {
                        var open = chatIsOpen();
                        if (open) { bwUserOpened = true; }
                        if (bwWasOpen && !open) { bwSchrijf(bwLees() + 1); } // open -> dicht = weggeklikt
                        bwWasOpen = open;
                    }, 500);
                    function bwOpenChat() {
                        if (bwUserOpened || chatIsOpen() || document.documentElement.classList.contains('booking-widget-open') || document.documentElement.classList.contains('bw-prog-open') || document.getElementById('bw-prog')) return; // 3 dec 2026: niet over de brede arrangement-pop-up (visitbus) heen
                        // 1 dec 2026: niet vanzelf openen als de gast in een widget of formulier bezig is of op een offertepagina staat.
                        if ((document.activeElement && /^(IFRAME|INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) || document.getElementById('bw-vb-offerte') || document.getElementById('bw-mijn') || /\/offerte(\/|$)|offerte-aanvragen/.test(location.pathname)) return;
                        if (bwLees() >= BW_MAX_WEGKLIKKEN) return; // al 2x weggeklikt: deze sessie niet meer
                        var toggle = document.querySelector('.chat-window-toggle');
                        if (toggle) { toggle.click(); }
                    }
                    window.setTimeout(bwOpenChat, /(^|\.)visitbus\.nl$/i.test(location.hostname) ? 300000 : 30000); // ~30s na paginalaad; visitbus.nl 5 min (Dennis 23 dec 2026: pas als een aanvraag normaal al is afgerond)

                    // === LINKS KLIKBAAR MAKEN =========================================
                    // Zet Markdown-links [tekst](url) én kale URL's om naar echte,
                    // aanklikbare links die in een nieuw tabblad openen.
                    function bwReplace(node) {
                        var text = node.nodeValue;
                        var re = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)|(https?:\/\/[^\s<>()]+)/g;
                        if (!re.test(text)) return;
                        re.lastIndex = 0;
                        var frag = document.createDocumentFragment();
                        var last = 0, m;
                        while ((m = re.exec(text)) !== null) {
                            if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
                            var a = document.createElement('a');
                            var trail = '';
                            if (m[1]) { a.textContent = m[1]; a.href = m[2]; }
                            else {
                                var u = m[3];
                                trail = (u.match(/[.,;:!?]+$/) || [''])[0];
                                if (trail) u = u.slice(0, u.length - trail.length);
                                a.textContent = u; a.href = u;
                            }
                            // Alle links (ook de boekingspagina's) openen in een nieuw tabblad,
                            // zodat de echte beschikbaarheid en prijzen altijd betrouwbaar laden.
                            a.target = '_blank'; a.rel = 'noopener noreferrer';
                            frag.appendChild(a);
                            if (trail) frag.appendChild(document.createTextNode(trail));
                            last = re.lastIndex;
                        }
                        if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
                        node.parentNode.replaceChild(frag, node);
                    }
                    function bwLinkify() {
                        var root = document.querySelector('.chat-window');
                        if (!root) return;
                        try {
                            var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
                            var targets = [], n;
                            while ((n = walker.nextNode())) {
                                if (n.parentNode && n.parentNode.closest && n.parentNode.closest('a')) continue;
                                if (/\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\//.test(n.nodeValue)) targets.push(n);
                            }
                            targets.forEach(bwReplace);
                        } catch (e) {}
                    }
                    window.setInterval(bwLinkify, 800);

                    // === UNIFORM DESIGN met de reserveerwidget (Dennis 30 okt 2026): kleuren, lettertype, header ===
                    var stU = document.createElement('style'); stU.id = 'bw-uniform'; stU.textContent = ".chat-window-wrapper .chat-window{border:0!important;border-radius:8px!important;overflow:hidden!important;box-shadow:0 25px 50px -12px rgba(0,0,0,.45)!important;background:#F7F4EE!important;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif!important;color:#1d1d1b!important}.chat-window-wrapper .chat-window *{font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Arial,sans-serif!important}.chat-window-wrapper .chat-window .chat-header{background:#F7F4EE!important;color:#1d1d1b!important;padding:16px 16px 14px!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;border:0!important;min-height:0!important;text-align:center!important}.chat-window-wrapper .chat-window .chat-header *{text-align:center!important}.chat-window-wrapper .chat-window .chat-header .chat-heading{font-size:18px!important;font-weight:700!important;line-height:1.2!important;color:#1d1d1b!important;margin:0!important;justify-content:center!important}.chat-window-wrapper .chat-window .chat-header p,.chat-window-wrapper .chat-window .chat-header .chat-subtitle,.chat-window-wrapper .chat-window .chat-header .chat-close-button,.bw-logo{display:none!important}.chat-window-wrapper .chat-window .chat-header .bw-close{display:grid!important;place-items:center!important;position:absolute!important;top:12px!important;right:12px!important;width:28px!important;height:28px!important;padding:0!important;border:0!important;border-radius:50%!important;background-color:rgba(0,0,0,.7)!important;color:#fff!important;font-size:0!important;line-height:0!important;cursor:pointer!important;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E\")!important;background-repeat:no-repeat!important;background-position:center!important;background-size:14px 14px!important}.chat-window-wrapper .chat-window .chat-header .bw-close:hover{background-color:#000!important}.chat-window-wrapper .chat-window .chat-header{position:relative!important}.chat-window-wrapper .chat-window .chat-layout,.chat-window-wrapper .chat-window .chat-body,.chat-window-wrapper .chat-window .chat-messages-list{background:#F7F4EE!important}.chat-window-wrapper .chat-window .chat-message{font-size:16px!important;line-height:1.45!important;border-radius:8px!important;box-shadow:none!important}.chat-window-wrapper .chat-window .chat-message.chat-message-from-bot{background:#fff!important;color:#1d1d1b!important;border:1px solid #d8d1c7!important}.chat-window-wrapper .chat-window .chat-message.chat-message-from-user{background:#1d1d1b!important;color:#fff!important;border:0!important}.chat-window-wrapper .chat-window .chat-message.chat-message-from-user *{color:#fff!important}.chat-window-wrapper .chat-window .chat-message.chat-message-from-bot a{color:#8a673f!important}.chat-window-wrapper .chat-window .chat-inputs{background:#fff!important;border-top:1px solid #d8d1c7!important}.chat-window-wrapper .chat-window .chat-inputs textarea{font-size:16px!important;color:#1d1d1b!important;background:#fff!important}.chat-window-wrapper .chat-window .chat-inputs textarea::placeholder{color:#625d56!important}.chat-window-wrapper .chat-window .chat-inputs .chat-input-send-button,.chat-window-wrapper .chat-window .chat-inputs .chat-inputs-controls button{background:#1d1d1b!important;color:#fff!important;fill:#fff!important}.chat-window-wrapper .chat-window .chat-inputs .chat-input-send-button:hover,.chat-window-wrapper .chat-window .chat-inputs .chat-inputs-controls button:hover{background:#000!important}.chat-window-wrapper .chat-window .chat-inputs .chat-input-send-button svg,.chat-window-wrapper .chat-window .chat-inputs .chat-input-send-button svg path,.chat-window-wrapper .chat-window .chat-inputs .chat-inputs-controls button svg,.chat-window-wrapper .chat-window .chat-inputs .chat-inputs-controls button svg path{color:#fff!important;fill:#fff!important}.chat-window-wrapper .chat-window .chat-header h1,.chat-window-wrapper .chat-window .chat-header .chat-heading h1{font-size:18px!important;font-weight:700!important;line-height:1.2!important;padding:0!important;margin:0!important;color:#1d1d1b!important;letter-spacing:0!important;text-transform:none!important}@media (min-width:641px){.chat-window-wrapper .chat-window{height:min(640px,calc(100dvh - 112px))!important;max-height:none!important}}"; document.head.appendChild(stU);

                    // === POWERED BY-REGEL onderin het chatvenster (Dennis 30 okt 2026) ===
                    var BW_POWERED = "<div class=\"bw-powered\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"#C9A227\" d=\"M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z\"/><path fill=\"#C9A227\" d=\"M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z\"/><path fill=\"#C9A227\" d=\"M5 14.5l.7 1.6 1.6.7-1.6.7L5 19.1l-.7-1.6-1.6-.7 1.6-.7z\"/></svg><span>Powered by Bus Angels’ Share</span><svg style=\"transform:scaleX(-1)\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"#C9A227\" d=\"M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z\"/><path fill=\"#C9A227\" d=\"M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9z\"/><path fill=\"#C9A227\" d=\"M5 14.5l.7 1.6 1.6.7-1.6.7L5 19.1l-.7-1.6-1.6-.7 1.6-.7z\"/></svg></div>";
                    window.setInterval(function () {
                        var w = document.querySelector('.chat-window');
                        if (!w || w.querySelector('.bw-powered')) return;
                        w.insertAdjacentHTML('beforeend', BW_POWERED);
                    }, 500);
                }); // chatknop zodra de chatmodule binnen is (Dennis 31 okt 2026; was 15 s vertraging)
            
}

// === RESERVEERPANEEL NOOIT AUTOMATISCH OPENEN (Dennis 30 okt 2026) ===
// De site (app.js, Rosegaar) opent #booking-widget bij het eerste bezoek per sessie vanzelf.
// Dat mag niet: alleen openen na een klik op Reserveren/Cadeaubon of een boeklink.
(function () {
  if (window.__busGeenAutoOpen) return;
  window.__busGeenAutoOpen = true;
  try { sessionStorage.setItem('booking-widget-dismissed', '1'); } catch (e) {}
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-booking-widget-open]') : null;
    if (t) window.__busOpenKlik = Date.now();
  }, true);
  function gewild() {
    var nu = Date.now();
    return (window.__busOpenKlik && nu - window.__busOpenKlik < 3000) || (window.__busBoekIntent && nu - window.__busBoekIntent < 20000);
  }
  function dicht(host) {
    if (!host.classList.contains('is-open') || gewild()) return;
    var x = host.querySelector('[data-booking-widget-close]');
    if (x) x.click();
  }
  function start(n) {
    var host = document.getElementById('booking-widget');
    if (!host) { if (n < 100) setTimeout(function () { start(n + 1); }, 50); return; }
    dicht(host);
    var tot = Date.now() + 15000;
    var mo = new MutationObserver(function () { if (Date.now() > tot) { mo.disconnect(); return; } dicht(host); });
    mo.observe(host, { attributes: true, attributeFilter: ['class'] });
  }
  start(0);
})();

// === BOEKLINKS NAAR DE EIGEN BUS-WIDGET (30 okt 2026) ===
// Vangt elke boeklink op de site op en opent ons eigen reserveringspaneel (#booking-widget, /reserveren/widget)
// op het juiste arrangement. Ondersteunt permanent de oude Guestplan-ankers en het nieuwe formaat:
//   #gstpln_openWidget?serviceCode=CODE[&partySize=N]   (oud, Guestplan)
//   #gstpln_openGiftCardWidget                           (oud, Guestplan cadeaubon)
//   #reserveren?arrangement=CODE[&pax=N]  of  #reserveren (nieuw, algemeen overzicht)
//   #cadeaubon                                           (nieuw, cadeaubon)
//   /pad?arrangement=CODE#reserveren                     (nieuw, van buiten de site)
//   widget.guestplan.com/?...serviceCode=CODE            (oude directe Guestplan-link)
// Werkt ook bij het laden van een pagina met zo'n hash of ?arrangement= in de URL.
(function () {
  if (window.__busBoekLinks) return;
  window.__busBoekLinks = true;

  function lees(href) {
    if (!href) return null;
    var u;
    try { u = new URL(href, location.href); } catch (e) { return null; }
    var hash = (u.hash || '').replace(/^#/, '');
    var hq = new URLSearchParams(hash.indexOf('?') >= 0 ? hash.slice(hash.indexOf('?') + 1) : '');
    var hnaam = hash.split('?')[0].toLowerCase();
    var sq = u.searchParams;
    var eigen = u.origin === location.origin;
    // De arrangementlinks op de landingspagina openen de bestaande widget boven deze pagina.
    if ((u.hostname === 'buswhisky.com' || u.hostname === 'www.buswhisky.com') &&
        u.pathname.replace(/\/+$/, '') === '/reserveren/widget') {
      return { soort: 'book', code: sq.get('arrangement') || sq.get('product') || sq.get('service_code') || sq.get('service'),
               category: sq.get('category') || sq.get('type'), pax: sq.get('pax'), lang: sq.get('lang') };
    }
    if (/guestplan\.com$/i.test(u.hostname)) {
      if (sq.get('openGiftCardWidget')) return { soort: 'gift' };
      var gc = sq.get('serviceCode');
      return gc ? { soort: 'book', code: gc, pax: sq.get('partySize') } : { soort: 'book' };
    }
    if (hnaam === 'gstpln_opengiftcardwidget' || hnaam === 'cadeaubon') return eigen ? { soort: 'gift' } : null;
    if (hnaam === 'gstpln_openwidget') return eigen ? { soort: 'book', code: hq.get('serviceCode') || hq.get('arrangement'), pax: hq.get('partySize') || hq.get('pax') } : null;
    if (hnaam === 'reserveren') {
      if (!eigen) return null;
      // 11 nov 2026: categorie mee (programmaknoppen op de M&E-pagina's zijn hashlinks, zodat crawlers geen n8n-run veroorzaken).
      return { soort: 'book', code: hq.get('arrangement') || sq.get('arrangement'), pax: hq.get('pax') || sq.get('pax'), category: hq.get('category') || hq.get('type') || sq.get('category') };
    }
    return null;
  }

  function openFallback(url) {
    if (!document.body) return;
    var shade=document.getElementById('bus-booking-fallback-overlay');
    if (!shade) {
      shade=document.createElement('div');
      shade.id='bus-booking-fallback-overlay';
      shade.setAttribute('role','dialog');
      shade.setAttribute('aria-label','Reserveren bij Bus Whisky');
      shade.style.cssText='position:fixed;inset:0;z-index:2147483400;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:12px;';
      var box=document.createElement('div');
      box.style.cssText='position:relative;width:min(460px,100%);height:min(710px,calc(100dvh - 24px));background:#f7f4ee;border-radius:12px;overflow:hidden;box-shadow:0 15px 50px #0007;';
      var close=document.createElement('button');
      close.type='button';close.setAttribute('aria-label','Sluiten');close.textContent='×';
      close.style.cssText='position:absolute;right:8px;top:8px;z-index:2;width:34px;height:34px;border:0;border-radius:18px;background:#111;color:white;font-size:25px;line-height:29px;cursor:pointer';
      close.addEventListener('click',function(){shade.remove();});
      shade.addEventListener('click',function(e){if(e.target===shade)shade.remove();});
      shade.addEventListener('keydown',function(e){if(e.key==='Escape'){e.preventDefault();shade.remove();}});
      var iframe=document.createElement('iframe');
      iframe.setAttribute('title','BUS reserveren');
      iframe.setAttribute('allow','payment');
      iframe.style.cssText='width:100%;height:100%;border:0;display:block;';
      box.appendChild(iframe);box.appendChild(close);shade.appendChild(box);
      document.body.appendChild(shade);
    }
    shade.querySelector('iframe').src=url;
  }

  function open(d, poging) {
    poging = poging || 0;
    var host = document.getElementById('booking-widget');
    var ifr = host && host.querySelector('iframe');
    var knop = host && host.querySelector('[data-booking-widget-open="' + d.soort + '"]');
    var p = new URLSearchParams();
    if (d.soort === 'gift') { p.set('gift', '1'); } else { if (d.code) p.set('arrangement', d.code); if (d.pax) p.set('pax', d.pax); }
    if (d.soort === 'book' && d.category) p.set('category', d.category);
    p.set('launcher', '0'); p.set('modal', '1'); p.set('intent', '1');
    var lang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (lang && lang !== 'nl') p.set('lang', lang);
    var url = ((host && host.dataset.url) || '/reserveren/widget') + '?' + p.toString();
    if (!host || !ifr || !knop) {
      if (poging < 20) { setTimeout(function () { open(d, poging + 1); }, 250); return; }
      openFallback(url);
      return;
    }
    window.__busBoekIntent = Date.now();
    window.__busLuiReset = null;
    if (!host.classList.contains('is-open')) knop.click();
    if (!host.classList.contains('is-open') && poging < 20) { setTimeout(function () { open(d, poging + 1); }, 250); return; }
    host.classList.remove('is-ready');
    ifr.src = url;
  }

  window.BUSBoekLink = { open: open, lees: lees };

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var d = lees(href);
    if (!d) return;
    // Herkende boeklink: altijd ter plekke openen, ook als de link naar een andere pagina wijst (zoals Guestplan deed).
    e.preventDefault();
    e.stopImmediatePropagation();
    open(d);
  }, true);

  var bijStart = lees(location.href);
  if (!bijStart) {
    var sa = new URLSearchParams(location.search);
    if (sa.get('arrangement')) bijStart = { soort: 'book', code: sa.get('arrangement'), pax: sa.get('pax') };
  }
  if (bijStart) window.__busBoekIntent = Date.now();
  function bijLaden() {
    if (!bijStart) return;
    window.__busBoekIntent = Date.now();
    setTimeout(function () { open(bijStart); zeker(bijStart, 0); }, 400);
  }
  // Bij het laden kan de host het paneel daarna nog op het standaardoverzicht zetten: controleren en zo nodig opnieuw.
  function zeker(d, n) {
    var t0 = sluitTeller;
    setTimeout(function () {
      if (t0 !== sluitTeller) return; // gast heeft het paneel intussen gesloten: niet opnieuw openen
      var host = document.getElementById('booking-widget');
      var ifr = host && host.querySelector('iframe');
      var l = '';
      l = (ifr && ifr.getAttribute('src')) || '';
      var goed = d.soort === 'gift' ? /[?&]gift=1/.test(l) : (!d.code || l.indexOf('arrangement=' + d.code) >= 0);
      if (!goed && n < 5) { open(d); zeker(d, n + 1); }
    }, 1500);
  }
  // Na sluiten: een deeplink-paneel terugzetten naar een vers overzicht, zodat de knop Reserveren daarna alle arrangementen toont.
  // De host laadt de iframe alleen opnieuw bij een wissel reserveren/cadeaubon en hergebruikt anders de arrangement-URL.
  var sluitTeller = 0;
  function urlOpschonen() {
    try {
      var u = new URL(location.href);
      var w = false;
      if (u.searchParams.has('arrangement')) { u.searchParams.delete('arrangement'); u.searchParams.delete('pax'); w = true; }
      if (lees(location.href)) { u.hash = ''; w = true; }
      if (w) history.replaceState(history.state, '', u.pathname + (u.searchParams.toString() ? '?' + u.searchParams.toString() : '') + u.hash);
    } catch (e) {}
  }
  function resetNaSluiten(host) {
    sluitTeller++;
    bijStart = null;
    urlOpschonen();
    var ifr = host.querySelector('iframe');
    var src = (ifr && ifr.getAttribute('src')) || '';
    try { if (ifr && ifr.contentWindow && ifr.contentWindow.location.href !== 'about:blank') src = ifr.contentWindow.location.search; } catch (e) {}
    if (!ifr || !/[?&](arrangement|intent)=/.test(src)) return;
    // Niet meteen herladen (kostte een n8n-run per sluiten); pas bij de volgende klik op een widgetknop.
    var p = new URLSearchParams();
    if (/[?&]gift=1/.test(src)) p.set('gift', '1');
    p.set('launcher', '0'); p.set('modal', '1');
    var lang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (lang && lang !== 'nl') p.set('lang', lang);
    window.__busLuiReset = (host.dataset.url || '/reserveren/widget') + '?' + p.toString();
  }
  document.addEventListener('click', function (e) {
    var url = window.__busLuiReset;
    if (!url) return;
    var t = e.target && e.target.closest ? e.target.closest('[data-booking-widget-open]') : null;
    if (!t) return;
    window.__busLuiReset = null;
    var host = document.getElementById('booking-widget');
    var ifr = host && host.querySelector('iframe');
    if (ifr) { host.classList.remove('is-ready'); ifr.src = url; }
  }, true);
  function bewaakSluiten(poging) {
    var host = document.getElementById('booking-widget');
    if (!host) { if ((poging || 0) < 40) setTimeout(function () { bewaakSluiten((poging || 0) + 1); }, 250); return; }
    var wasOpen = host.classList.contains('is-open');
    new MutationObserver(function () {
      var nu = host.classList.contains('is-open');
      if (wasOpen && !nu) resetNaSluiten(host);
      wasOpen = nu;
    }).observe(host, { attributes: true, attributeFilter: ['class'] });
  }
  bewaakSluiten(0);

  if (document.readyState === 'complete') bijLaden(); else window.addEventListener('load', bijLaden);
  window.addEventListener('hashchange', function () { var d = lees(location.href); if (d) open(d); });
})();

// === POP-UPS UNIFORM + ZWARTE ACHTERGROND ACHTER DE KNOPPEN (Dennis 31 okt 2026) ===
// Mobiel: chat en reserveer/cadeaubon dezelfde kaart (16px marge, knoppen eronder) en zwart achter de knoppen
// zolang een pop-up open is. Zelfde CSS zet de widget-iframe (TDOHm6WLSfFVNSEo, node "Mobiel uniform met chat").
(function () {
  if (window.__busPopUniform) return;
  window.__busPopUniform = true;
  var CSS = ".chat-window-wrapper{pointer-events:none!important}.chat-window-wrapper .chat-window,.chat-window-wrapper .chat-window-toggle{pointer-events:auto!important}#bw-zwart{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:#000;z-index:39}@media(max-width:640px){html.bw-chat-open #bw-zwart{display:block}}@media(max-width:639px){html.booking-widget-open #bw-zwart{display:block}html #booking-widget #booking-widget-panel,html #booking-widget.is-gift #booking-widget-panel{top:16px!important;left:16px!important;right:16px!important;bottom:80px!important;width:auto!important;height:auto!important;max-height:none!important;border-radius:8px!important}html #booking-widget.is-open>div.fixed:not(#booking-widget-panel){display:flex!important}html #booking-widget.is-open #bwCollapse{display:grid!important;left:16px!important;right:auto!important;bottom:16px!important}html.booking-widget-open body .chat-window-wrapper{display:flex!important;left:72px!important}html #booking-widget.is-open [data-booking-widget-open=\"book\"]{padding-right:14px!important;gap:6px!important}}@media(max-width:385px){html #booking-widget.is-open [data-booking-widget-open=\"book\"]{padding-left:16px!important}html #booking-widget.is-open [data-booking-widget-open=\"book\"] svg{display:none!important}}";
  var st = document.getElementById('bw-uniform-mobiel');
  if (!st) { st = document.createElement('style'); st.id = 'bw-uniform-mobiel'; document.head.appendChild(st); }
  st.textContent = CSS;
  var sc = document.createElement('style'); sc.id = 'bw-zwart-chat'; sc.textContent = 'html.bw-chat-open .chat-window-wrapper{z-index:9999!important}'; document.head.appendChild(sc);
  function zwart() {
    if (document.getElementById('bw-zwart') || !document.body) return;
    var z = document.createElement('div'); z.id = 'bw-zwart'; z.setAttribute('aria-hidden', 'true'); document.body.appendChild(z);
  }
  (function(w,d){if(w.__busPopWissel)return;w.__busPopWissel=1;function chatOpen(){var c=d.querySelector('.chat-window-wrapper .chat-window');if(!c||!c.getClientRects().length)return false;var s=w.getComputedStyle(c);return s.display!=='none'&&s.visibility!=='hidden'&&s.opacity!=='0'}d.addEventListener('click',function(e){if(!e.isTrusted||!e.target||!e.target.closest)return;if(e.target.closest('.chat-window-toggle')){var h=d.getElementById('booking-widget');if(h&&h.classList.contains('is-open')){var x=h.querySelector('[data-booking-widget-close]');if(x)x.click()}}else if(e.target.closest('[data-booking-widget-open]')&&chatOpen()){var t=d.querySelector('.chat-window-toggle');if(t)t.click()}},true)})(window, document);

  // Chatknop blijft staan als de chat is uitgevouwen (Dennis 31 okt 2026): inklappijl buitenaan, chatknop ernaast.
  var sk = document.createElement('style'); sk.id = 'bw-chatknop-css';
  sk.textContent = '#bwChatKnop{display:none;position:fixed;left:72px;bottom:16px;z-index:2147483000;width:48px;height:48px;border:0;border-radius:50%;background:#C9A227;color:#111;place-items:center;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45),0 0 0 2px #000}#bwChatKnop svg{width:24px;height:24px}@media(max-width:640px){html.bw-chat-open #bwChatKnop{display:grid}html.bw-chat-open #booking-widget [data-booking-widget-open="book"]{padding-right:14px!important;gap:6px!important}}@media(max-width:385px){html.bw-chat-open #booking-widget [data-booking-widget-open="book"]{padding-left:16px!important}html.bw-chat-open #booking-widget [data-booking-widget-open="book"] svg{display:none!important}}';
  document.head.appendChild(sk);
  var bwKnopIcoon = '';
  function chatKnop(open) {
    var tg = document.querySelector('.chat-window-toggle');
    if (tg && !open && tg.innerHTML.indexOf('<svg') >= 0) bwKnopIcoon = tg.innerHTML;
    var k = document.getElementById('bwChatKnop');
    if (!k && document.body) {
      k = document.createElement('button'); k.id = 'bwChatKnop'; k.type = 'button'; k.setAttribute('aria-label', 'Chat'); k.title = 'Chat';
      k.addEventListener('click', function () { var ta = document.querySelector('.chat-window textarea'); if (ta) ta.focus(); });
      document.body.appendChild(k);
    }
    if (k && bwKnopIcoon && k.innerHTML !== bwKnopIcoon) k.innerHTML = bwKnopIcoon;
  }
  window.setInterval(function () {
    zwart();
    var w = document.querySelector('.chat-window-wrapper .chat-window');
    var open = false;
    if (w && w.getClientRects().length) { var cs = getComputedStyle(w); open = cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0'; }
    document.documentElement.classList.toggle('bw-chat-open', open);
    chatKnop(open);
  }, 250);
})();

// === WEBSHOP-KNOP NAAST DE CADEAUBON (Dennis 31 okt 2026) ===
// Flessenknop naast de cadeaubonknop; opent de reserveerwidget met alleen de webshop (shop=1).
// AAN/UIT: zet WEBSHOP.aan op false (overal uit) of zet paden in WEBSHOP.uitOpPaden (begin van het pad, * aan het eind mag).
// Ook uit: ander domein dan buswhisky.com, een element met data-bus-shop="uit" op de pagina, of webshop=0 in de URL.
(function () {
  var WEBSHOP = { aan: true, uitOpPaden: [] };
  try {
    if (!WEBSHOP.aan) return;
    if (!/(^|[.])buswhisky[.]com$/i.test(location.hostname)) return;
    if (/[?&]webshop=(0|uit|nee)(&|$)/i.test(location.search)) return;
    var pad = location.pathname;
    for (var i = 0; i < WEBSHOP.uitOpPaden.length; i++) {
      var u = String(WEBSHOP.uitOpPaden[i] || ''); if (!u) continue;
      var ster = u.slice(-1) === '*'; if (ster) u = u.slice(0, -1);
      if ((ster || u.slice(-1) === '/') ? pad.indexOf(u) === 0 : (pad === u || pad.indexOf(u + '/') === 0)) return;
    }
  } catch (e) { return; }
  var LABEL = { nl: 'Whisky kopen', en: 'Buy whisky', de: 'Whisky kaufen', fr: 'Acheter du whisky', es: 'Comprar whisky' };
  var taal = String(document.documentElement.lang || 'nl').slice(0, 2).toLowerCase();
  var label = LABEL[taal] || LABEL.en;
  // 1 nov 2026: Mollie laat zich niet in een iframe tonen. De webshop rekent daarom af in het volledige venster (net als reserveren
  // en de cadeaubon); 'Webshop afrekenen in widget' bewaart vooraf sessionStorage bw-shop-retour {u,p,t}. Komt de gast terug op een
  // Driver-pagina (bedankpagina, of /bestellen na een afkeuring), dan wordt die verborgen en gaat de gast direct terug naar de pagina
  // waar hij was, met de widget open op de bevestiging (besteld) of op de checkout met de melding (fout).
  // Knop 'Kom proeven in Loosbroek' op de bedankpagina: #bw-open=book opent de reserveringswidget.
  if (/bw-open=book/.test(location.hash)) {
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
    (function klik(n) { var k = document.querySelector('[data-booking-widget-open="book"]'); if (k && document.readyState === 'complete') { setTimeout(function () { k.click(); }, 400); return; } if (n < 60) setTimeout(function () { klik(n + 1); }, 150); })(0);
  }
  (function () {
    var hm = location.hash.match(/bw-shop=(besteld|fout)(?:&nr=([0-9A-Za-z%-]+))?(?:&msg=([^&]*))?/);
    if (hm) {
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
      window.__bwShopNa = { s: hm[1], nr: hm[2] || '', msg: hm[3] || '' };
      return;
    }
    // localStorage (ook leesbaar als de bank-app de terugkeer in een nieuw tabblad opent), sessionStorage als terugval.
    var R = null; try { R = JSON.parse(localStorage.getItem('bw-shop-retour') || sessionStorage.getItem('bw-shop-retour') || 'null'); } catch (e) {}
    // 1 nov 2026 15:00: de bank-app opent de terugkeer soms in een ander (niet-incognito) tabblad zonder deze vlag. De bedankpagina
    // komt er dan toch: zonder vlag alleen op Driver's bedankpagina, en een afkeuring blijft dan Driver's eigen pagina.
    if (R && (!R.u || Date.now() - (R.t || 0) > 7200000)) R = null;
    var pad = location.pathname;
    var html0 = document.documentElement.innerHTML || '';
    // Driver's bedankpagina herkennen aan de betaalcomponent (adres van die pagina is niet vast), /bestellen en /winkelwagen bij afkeuring.
    var BED = /payment-thank-you|paymentThankYou|thankyou-wrapper|mollie-id|Bedankt voor je bestelling|Bestelling bevestigd/i;
    // Alleen echte pagina-inhoud tellen: gewone scripts en stijlen bevatten soms dezelfde woorden (bijv. een zoekpatroon).
    function isBed(h) {
      try {
        var dd = new DOMParser().parseFromString(h, 'text/html');
        dd.querySelectorAll('script:not([type="text/x-template"]),style,noscript').forEach(function (x) { x.remove(); });
        return BED.test(dd.documentElement.innerHTML || '');
      } catch (e) { return BED.test(h); }
    }
    var bedankt = isBed(html0);
    var BEDPAD = /bestelling-geplaatst|bedankt|thank/i;
    if (!bedankt && !/winkelwagen|bestellen|bestelling|betaling|bedankt|thank/i.test(pad)) return;
    if (!R && !bedankt && !BEDPAD.test(pad)) return;
    function ruim() { try { localStorage.removeItem('bw-shop-retour'); sessionStorage.removeItem('bw-shop-retour'); sessionStorage.removeItem('bw-shop-order'); } catch (e) {} }
    function terugFout(msg) {
      if (!R) { var o = document.getElementById('bwBedankt'); if (o) o.remove(); document.documentElement.classList.remove('bw-bedankt-aan'); document.documentElement.style.visibility = ''; return; }
      ruim();
      location.replace(String(R.u).split('#')[0] + '#bw-shop=fout' + (msg ? '&msg=' + encodeURIComponent(msg.slice(0, 300)) : ''));
    }
    // 1 nov 2026 (Dennis): eigen, enthousiaste bedankpagina. Die legt zich direct over Driver's bedankpagina (geen tweede paginalading).
    // De betaalstatus komt uit Driver's eigen statusadres (mollie_id), niet uit de paginatekst: het Vue-sjabloon op die pagina bevat
    // ook de teksten voor een mislukte betaling, waardoor build 0103 een geslaagde betaling als mislukt zag.
    var T = {
      nl: { even: 'Even je betaling checken', proost: 'Proost', bin: 'Je bestelling is binnen!', sub: 'Wij pakken hem met liefde voor je in. De bevestiging staat zo in je mailbox.', subAf: 'Wij zetten hem met liefde voor je klaar in Loosbroek. De bevestiging staat zo in je mailbox.', nr: 'Bestelnummer', engel: 'Terwijl jouw fles onderweg is, rijpen er in Brabant honderden vaten rustig verder. De engelen nemen hun deel, jij straks het jouwe.', engelAf: 'Terwijl jouw fles klaarstaat, rijpen er in Brabant honderden vaten rustig verder. De engelen nemen hun deel, jij straks het jouwe.', verwerk: 'Je betaling wordt nog verwerkt door de bank. Dat komt vanzelf goed.', verder: 'Verder kijken', proef: 'Kom proeven in Loosbroek' },
      en: { even: 'Checking your payment', proost: 'Cheers', bin: 'Your order is in!', sub: 'We are packing it for you with love. Your confirmation will be in your inbox shortly.', subAf: 'We are getting it ready for you in Loosbroek. Your confirmation will be in your inbox shortly.', nr: 'Order number', engel: 'While your bottle is on its way, hundreds of casks keep maturing quietly in Brabant. The angels take their share, soon you take yours.', engelAf: 'While your bottle waits for you, hundreds of casks keep maturing quietly in Brabant. The angels take their share, soon you take yours.', verwerk: 'Your bank is still processing the payment. It will sort itself out.', verder: 'Keep browsing', proef: 'Come and taste in Loosbroek' },
      de: { even: 'Zahlung wird geprüft', proost: 'Prost', bin: 'Deine Bestellung ist da!', sub: 'Wir packen sie mit Liebe für dich ein. Die Bestätigung ist gleich in deinem Postfach.', subAf: 'Wir legen sie mit Liebe in Loosbroek für dich bereit. Die Bestätigung ist gleich in deinem Postfach.', nr: 'Bestellnummer', engel: 'Während deine Flasche unterwegs ist, reifen in Brabant Hunderte Fässer in Ruhe weiter. Die Engel nehmen ihren Anteil, du bald deinen.', engelAf: 'Während deine Flasche auf dich wartet, reifen in Brabant Hunderte Fässer in Ruhe weiter. Die Engel nehmen ihren Anteil, du bald deinen.', verwerk: 'Deine Bank verarbeitet die Zahlung noch. Das klappt von selbst.', verder: 'Weiter stöbern', proef: 'Komm zur Verkostung nach Loosbroek' }
    };
    var t = T[taal] || T.en;
    var css = '#bwBedankt{position:fixed;inset:0;z-index:2147483646;background:radial-gradient(120% 80% at 50% 0%,#2a2214 0%,#141414 55%,#0d0d0d 100%);color:#F7F4EE;display:flex;align-items:safe center;justify-content:center;overflow:auto;-webkit-font-smoothing:antialiased;opacity:1}'
      + 'html.bw-bedankt-aan body>*:not(#bwBedankt){visibility:hidden!important}html.bw-bedankt-aan,html.bw-bedankt-aan body{overflow:hidden!important;background:#141414!important}'
      + '#bwBedankt .bwb-in{position:relative;z-index:2;width:100%;max-width:460px;padding:28px 24px 24px;text-align:center;box-sizing:border-box}'
      + '#bwBedankt .bwb-glas{width:120px;height:167px;margin:0 auto 4px;background:url(https://buswhisky.com/images/products/6/_large_66f54775e5040.webp) -259px -239px/900px 678px no-repeat;mix-blend-mode:screen;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 72%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 72%,transparent 100%);animation:bwbGlas 1s cubic-bezier(.2,.8,.2,1) both}@keyframes bwbGlas{from{opacity:0;transform:translateY(10px) scale(.94)}to{opacity:1;transform:none}}'
      + '#bwBedankt .bwb-drank{transform:translateY(64px);transition:transform 1.6s cubic-bezier(.2,.8,.2,1)}#bwBedankt.bwb-vol .bwb-drank{transform:translateY(0)}'
      + '#bwBedankt .bwb-tekst{opacity:0;transform:translateY(14px);transition:opacity .7s ease .5s,transform .7s ease .5s}#bwBedankt.bwb-klaar .bwb-tekst{opacity:1;transform:none}'
      + '#bwBedankt .bwb-laad{font:500 15px/1.4 inherit;letter-spacing:.04em;color:#d9d2c6;transition:opacity .4s}#bwBedankt.bwb-klaar .bwb-laad{opacity:0;height:0;overflow:hidden}'
      + '#bwBedankt h1{font-family:Oswald,"Oswald",Impact,sans-serif;font-weight:600;text-transform:uppercase;font-size:clamp(40px,12vw,58px);line-height:1;margin:6px 0 6px;color:#C9A227;letter-spacing:.02em}'
      + '#bwBedankt h2{font-size:22px;line-height:1.25;margin:0 0 12px;font-weight:700;color:#fff}'
      + '#bwBedankt p{font-size:16px;line-height:1.5;margin:0 0 14px;color:#e9e3d8}'
      + '#bwBedankt .bwb-nr{display:inline-block;margin:6px 0 18px;padding:10px 18px;border:1px solid rgba(201,162,39,.55);border-radius:999px;font-size:15px;letter-spacing:.03em;color:#fff}#bwBedankt .bwb-nr b{color:#C9A227}'
      + '#bwBedankt .bwb-engel{font-size:14px;color:#bdb4a5;font-style:italic;margin:2px auto 20px;max-width:360px}'
      + '#bwBedankt .bwb-vw{font-size:13px;color:#bdb4a5}'
      + '#bwBedankt .bwb-knop{display:block;width:100%;box-sizing:border-box;padding:14px 20px;border-radius:999px;font-family:Oswald,Impact,sans-serif;text-transform:uppercase;font-size:20px;letter-spacing:.03em;text-decoration:none;cursor:pointer;border:0;margin:0 0 12px}'
      + '#bwBedankt .bwb-k1{background:#C9A227;color:#111}#bwBedankt .bwb-k2{background:transparent;color:#C9A227;border:1.5px solid #C9A227}'
      + '#bwBedankt .bwb-voet{margin-top:18px;font-size:13px;letter-spacing:.05em;color:#d9d2c6}'
      + '#bwBedankt .bwb-v{position:absolute;bottom:-20px;width:6px;height:6px;border-radius:50%;background:#C9A227;opacity:0;z-index:1;animation:bwbStijg linear infinite;box-shadow:0 0 8px #C9A227}'
      + '@keyframes bwbStijg{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.85}100%{transform:translateY(-105vh) scale(1.1);opacity:0}}'
      + '#bwBedankt .bwb-bel{animation:bwbBel 2.4s ease-in infinite}@keyframes bwbBel{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-46px);opacity:0}}'
      + '@media (prefers-reduced-motion:reduce){#bwBedankt .bwb-glas{animation:none}#bwBedankt .bwb-v,#bwBedankt .bwb-bel{animation:none;display:none}#bwBedankt .bwb-drank,#bwBedankt .bwb-tekst{transition:none}}';
    // 1 nov 2026 (Dennis): echte foto van het BUS Whisky-glas in plaats van een getekend glas. Uitsnede van de productfoto Mini Tasting
    // (Driver); mix-blend-mode screen laat de zwarte doos achter het glas wegvallen, een ovaal masker maakt de randen zacht.
    var glas = '<div class="bwb-glas" role="img" aria-label="BUS Whisky glas"></div>';
    var O = null;
    function bouw() {
      if (O) return O;
      var s = document.createElement('style'); s.id = 'bwBedanktCss'; s.textContent = css; (document.head || document.documentElement).appendChild(s);
      document.documentElement.classList.add('bw-bedankt-aan');
      O = document.createElement('div'); O.id = 'bwBedankt'; O.setAttribute('role', 'dialog'); O.setAttribute('aria-live', 'polite');
      var v = ''; for (var i = 0; i < 18; i++) v += '<i class="bwb-v" style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (5 + Math.random() * 6).toFixed(1) + 's;animation-delay:' + (Math.random() * 6).toFixed(1) + 's;width:' + (3 + Math.random() * 5).toFixed(1) + 'px;height:' + (3 + Math.random() * 5).toFixed(1) + 'px"></i>';
      O.innerHTML = v + '<div class="bwb-in">' + glas + '<div class="bwb-laad">' + t.even + '&hellip;</div><div class="bwb-tekst"></div></div>';
      document.body.appendChild(O);
      return O;
    }
    if (bedankt) { if (document.body) bouw(); else document.addEventListener('DOMContentLoaded', bouw); }
    function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function toonBedankt(d) {
      ruim();
      bouw();
      var af = d.afhalen, naam = d.naam ? ', ' + esc(d.naam) : '';
      var home = R ? String(R.u).split('#')[0] : location.origin + (taal && taal !== 'nl' ? '/' + taal + '/' : '/');
      O.querySelector('.bwb-tekst').innerHTML = '<h1>' + t.proost + naam + '!</h1><h2>' + t.bin + '</h2><p>' + (af ? t.subAf : t.sub) + '</p>'
        + (d.nr ? '<div class="bwb-nr">' + t.nr + ' <b>#' + esc(d.nr) + '</b></div>' : '')
        + '<p class="bwb-engel">' + (af ? t.engelAf : t.engel) + '</p>' + (d.pending ? '<p class="bwb-vw">' + t.verwerk + '</p>' : '')
        + '<a class="bwb-knop bwb-k1" href="' + esc(home) + '">' + t.verder + '</a><a class="bwb-knop bwb-k2" href="' + esc(home) + '#bw-open=book">' + t.proef + '</a>'
        + '<div class="bwb-voet">&#10022; Powered by Bus Angels&rsquo; Share &#10022;</div>';
      O.classList.add('bwb-vol');
      setTimeout(function () { O.classList.add('bwb-klaar'); setTimeout(function () { var l = O.querySelector('.bwb-laad'); if (l) l.remove(); }, 450); }, 900);
      // diag-baken weg (9 nov 2026): elk baken was een betaalde n8n-run.
    }
    function attr(h, n) { var m = h.match(new RegExp('\\s' + n + '="([^"]*)"', 'i')); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"') : ''; }
    function gegevens(h) {
      var q = '(?:&quot;|")', d = {};
      var nrm = h.match(new RegExp('(?:order_number|ordernumber|order_nr|reference)' + q + '\\s*:\\s*' + q + '?([0-9][0-9A-Za-z-]{2,})', 'i'));
      d.nr = nrm ? nrm[1] : '';
      var fn = h.match(new RegExp('(?:invoice_first_name|first_name)' + q + '\\s*:\\s*' + q + '([^"&]{1,40})' + q, 'i'));
      d.naam = fn ? fn[1].trim() : '';
      try { d.naam = JSON.parse('"' + d.naam + '"'); } catch (e) {}
      d.afhalen = new RegExp('shipping_method' + q + '\\s*:\\s*' + q + '?[^,}]*(?:pickup|afhal|ophal|collect)', 'i').test(h) || /afhalen in loosbroek|pick-?up/i.test((h.match(/shipping[^]{0,200}/i) || [''])[0]);
      d.mollie = attr(h, 'mollie-id'); d.endpoint = attr(h, 'endpoint'); d.pendingId = attr(h, 'pending-identifier');
      var stm = h.match(new RegExp('payment_status' + q + '\\s*:\\s*\\{[^}]*?identifier' + q + '\\s*:\\s*' + q + '([A-Za-z_]+)', 'i'));
      d.status = stm ? stm[1] : '';
      return d;
    }
    function isFout(s) { return /cancel|fail|expir|declin|refus|annul|mislukt/i.test(s || ''); }
    function beslis(d) {
      var start = Date.now();
      function klaarMet(s, pending) {
        if (isFout(s)) { terugFout(taal === 'nl' ? 'De betaling is niet afgerond. Probeer het gerust nog een keer.' : 'The payment was not completed. Please try again.'); return; }
        d.status = s || d.status; d.pending = !!pending; toonBedankt(d);
      }
      if (d.status && d.status !== d.pendingId && !d.mollie) { klaarMet(d.status); return; }
      if (!d.endpoint || !d.mollie) { klaarMet(d.status, d.status && d.status === d.pendingId); return; }
      (function poll() {
        fetch(d.endpoint + (d.endpoint.indexOf('?') < 0 ? '?' : '&') + 'mollie_id=' + encodeURIComponent(d.mollie), { credentials: 'same-origin', headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' } })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            var id = (j && (j.identifier || (j.status && j.status.identifier) || j.status)) || '';
            if (id && id !== d.pendingId) { klaarMet(String(id)); return; }
            if (Date.now() - start > 12000) { klaarMet('', true); return; }
            setTimeout(poll, 1200);
          })
          .catch(function () { if (Date.now() - start > 6000) klaarMet(d.status, true); else setTimeout(poll, 1200); });
      })();
    }
    // Afkeuring van Driver (/bestellen of /winkelwagen met $notify): verbergen en terug naar de checkout in de widget.
    if (!bedankt) {
      document.documentElement.style.visibility = 'hidden';
      var vt = setTimeout(function () { document.documentElement.style.visibility = ''; }, 8000);
      var fk = function () {
        var nm = (document.documentElement.innerHTML || '').match(/[$]notify[(][{] *message: *'([^']{1,600})'/), msg = '';
        if (nm) { msg = nm[1]; [['Invoice salutation', 'Aanhef'], ['Invoice first name', 'Voornaam'], ['Invoice last name', 'Achternaam'], ['Invoice email', 'E-mailadres'], ['Invoice street', 'Straat'], ['Invoice house number', 'Huisnummer'], ['Invoice zip', 'Postcode'], ['Invoice city', 'Plaats'], ['Invoice country', 'Land'], ['Invoice phone', 'Telefoonnummer'], ['Shipping method', 'Verzendmethode'], ['Payment method', 'Betaalmethode']].forEach(function (v) { msg = msg.split(v[0]).join(v[1]); }); }
        terugFout(msg);
      };
      // Vue kan de bedankcomponent al vervangen hebben: de ruwe HTML van deze pagina beslist dan of het toch de bedankpagina is.
      fetch(location.href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        if (isBed(h) && !/[$]notify[(]/.test(h)) { clearTimeout(vt); bouw(); document.documentElement.style.visibility = ''; beslis(gegevens(h)); }
        else if (R && /winkelwagen|bestellen/i.test(pad)) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fk); else fk(); }
        else { clearTimeout(vt); document.documentElement.style.visibility = ''; }
      }).catch(function () { clearTimeout(vt); document.documentElement.style.visibility = ''; });
      return;
    }
    // Vue kan het element met de props al vervangen hebben; dan de ruwe HTML van dezelfde pagina ophalen.
    var d0 = gegevens(html0);
    if (d0.mollie || d0.nr) beslis(d0);
    else fetch(location.href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) { beslis(gegevens(h)); }).catch(function () { beslis(d0); });
  })();
  var SVG = '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4M10.5 2v5.2c0 .6-.3 1.1-.8 1.5C8.6 9.6 8 10.9 8 12.3V20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7.7c0-1.4-.6-2.7-1.7-3.6-.5-.4-.8-.9-.8-1.5V2"/><path d="M8 14h8v4H8z"/></svg>';
  // Desktop: bij een open paneel staat de inklapknop rechts op de plek van de laatste knop; schuif de fles ernaast.
  var st = document.getElementById('bw-shop-launcher-css'); if (!st) { st = document.createElement('style'); st.id = 'bw-shop-launcher-css'; document.head.appendChild(st); } st.textContent = "@media (min-width:640px){#booking-widget.is-open #bwShopLauncher{margin-right:56px}}@media (max-width:639px){html #booking-widget.bw-met-shop [data-booking-widget-open=\"book\"],html #booking-widget.bw-met-shop.is-open [data-booking-widget-open=\"book\"]{padding-left:16px!important;padding-right:14px!important}html #booking-widget.bw-met-shop [data-booking-widget-open=\"book\"] svg{display:none!important}}@media (max-width:370px){html body #booking-widget.bw-met-shop [data-booking-widget-open=\"book\"],html body #booking-widget.bw-met-shop.is-open [data-booking-widget-open=\"book\"]{padding-left:12px!important;padding-right:12px!important}html body #booking-widget.bw-met-shop>div.fixed:not(#booking-widget-panel){gap:6px!important}}";
  // Mobiel: met de fles erbij past de rij alleen als Reserveren zonder icoon staat (anders schuift hij onder de chatknop).
  // 1 nov 2026 (Dennis): geen laadtijd en geen flits van de reserveringswidget. De webshop laadt op de achtergrond in een eigen,
  // onzichtbare iframe (#bwShopFrame) boven de reserveringsiframe; de fles schuift die direct in beeld. Reserveren, cadeaubon of
  // sluiten haalt hem weg, behalve tijdens een lopende bestelling (sessionStorage bw-shop-order, zie n8n 'Webshop terug in widget').
  // intent=1 in de URL: anders klapt het sluitscript in de widget ('Niet automatisch openen') een al open paneel dicht bij het voorladen.
  window.__busShopVoor = 1;
  var SF = null, sfKlaar = false, bezig = false;
  function hw() { return document.getElementById('booking-widget'); }
  function hoofd() { var h = hw(); return h && h.querySelector('#booking-widget-panel iframe:not(#bwShopFrame)'); }
  function vlag() { var t = 0; try { t = +sessionStorage.getItem('bw-shop-order') || 0; } catch (e) {} return t && Date.now() - t < 7200000; }
  function shopUrl() {
    var h = hw(), u = ((h && h.dataset && h.dataset.url) || '/reserveren/widget') + '?launcher=0&modal=1&shop=1&intent=1';
    if (taal && taal !== 'nl') u += '&lang=' + taal;
    return u;
  }
  function voorladen() {
    if (SF) return SF;
    var f = hoofd(); if (!f || !f.parentNode) return null;
    SF = document.createElement('iframe');
    SF.id = 'bwShopFrame'; SF.title = label; SF.setAttribute('allow', 'payment'); SF.setAttribute('tabindex', '-1');
    SF.className = 'block w-full h-full border-0';
    SF.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;border:0;z-index:5;visibility:hidden;background:#F7F4EE';
    SF.addEventListener('load', function () {
      var h2 = ''; try { h2 = SF.contentWindow.location.href; } catch (e) { h2 = 'x'; }
      if (h2 === 'about:blank') return;
      sfKlaar = true;
      setTimeout(geefProduct, 0);
      var h = hw(); if (h && h.classList.contains('bw-shop-actief')) { SF.style.visibility = 'visible'; var m = hoofd(); if (m) m.style.visibility = ''; h.classList.add('is-ready'); }
    });
    var na = window.__bwShopNa; window.__bwShopNa = null;
    // 9 nov 2026: eerst in de pagina en aan de haak van WIDGET ZONDER N8N-RUN, dan pas de src (statische kopie als die vers is).
    f.parentNode.appendChild(SF);
    if (window.__busHaakIframe) window.__busHaakIframe(SF);
    SF.src = shopUrl() + (na ? (na.s === 'besteld' ? '&besteld=1' + (na.nr ? '&nr=' + na.nr : '') : '&shopfout=1' + (na.msg ? '&msg=' + na.msg : '')) : '');
    return SF;
  }
  function toon() {
    var h = hw(); if (!h) return false;
    var s = voorladen(); if (!s) return false;
    h.classList.add('bw-shop-actief');
    s.removeAttribute('tabindex');
    if (sfKlaar) { s.style.visibility = 'visible'; h.classList.add('is-ready'); }
    else { var m = hoofd(); if (m) m.style.visibility = 'hidden'; h.classList.remove('is-ready'); }
    return true;
  }
  function verberg() {
    var h = hw(); if (!h || !SF) return;
    h.classList.remove('bw-shop-actief');
    SF.style.visibility = 'hidden'; SF.setAttribute('tabindex', '-1');
    var m = hoofd(); if (m) m.style.visibility = '';
    var q = ''; try { q = SF.contentWindow.location.search + '|' + SF.contentWindow.location.pathname; } catch (e) { q = 'x'; }
    if (/besteld=1|shopfout=1/.test(q) || q.indexOf('/reserveren/widget') < 0) { sfKlaar = false; SF.src = shopUrl(); }
  }
  function waak() {
    var h = hw(); if (!h || h.__bwShopWaak) return; h.__bwShopWaak = 1;
    new MutationObserver(function () {
      if (!h.classList.contains('is-open') && h.classList.contains('bw-shop-actief') && !vlag()) setTimeout(function () { if (!h.classList.contains('is-open')) verberg(); }, 350);
    }).observe(h, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('click', function (e) {
      if (bezig) return;
      var t = e.target && e.target.closest && e.target.closest('[data-booking-widget-open]');
      if (t && h.classList.contains('bw-shop-actief')) { try { sessionStorage.removeItem('bw-shop-order'); } catch (x) {} verberg(); }
    }, true);
  }
  function startVoorladen() {
    // 9 nov 2026 (n8n-executiebudget): NIET meer bij elk paginabezoek voorladen; elke voorlading is een betaalde n8n-executie
    // (43% van alle widgetruns). Nu pas bij intentie: hover, aanraken of focus op de flesknop. Aanraken gaat de klik ~100-300 ms
    // voor, dus de shop staat er vrijwel meteen. Loopt er een bestelling (bw-shop-order), dan wel direct voorladen.
    try { if (navigator.connection && navigator.connection.saveData) return; } catch (e) {}
    var gedaan = false;
    var go = function () { if (gedaan) return; waak(); if (voorladen()) gedaan = true; };
    if (vlag()) { if (document.readyState === 'complete') go(); else window.addEventListener('load', go); return; }
    var b = document.getElementById('bwShopLauncher'); if (!b) return;
    ['pointerenter', 'pointerdown', 'touchstart', 'focus'].forEach(function (ev) { b.addEventListener(ev, go, { passive: true }); });
  }
  function zetShop(poging, product) {
    // Terugval als de voorgeladen iframe er (nog) niet kan komen: oude werkwijze in de hoofdiframe.
    var f = document.querySelector('iframe[src*="/reserveren/widget"]:not(#bwShopFrame)');
    if (!f) { if (poging < 20) setTimeout(function () { zetShop(poging + 1, product); }, 100); return; }
    var url = new URL(f.getAttribute('src') || '/reserveren/widget', location.href);
    ['gift', 'category', 'type', 'arrangement', 'service', 'service_code', 'intent', 'product'].forEach(function (k) { url.searchParams.delete(k); });
    url.searchParams.set('launcher', '0'); url.searchParams.set('modal', '1'); url.searchParams.set('shop', '1');
    if (product) { url.searchParams.set('product', product); url.searchParams.set('intent', '1'); wilProduct = ''; }
    f.src = url.pathname + url.search;
  }
  // === PRODUCTLINKS NAAR DE WEBSHOP IN DE WIDGET (Dennis 2 nov 2026) ===
  // Een klik op een productlink van de site (Meer info, titel of foto: https://buswhisky.com/<slug>/<driverId>) opent de
  // webshop in de widget met dat product bovenaan en uitgevouwen (n8n TDOHm6WLSfFVNSEo, script bw-sp-js: __bwToonProduct).
  // Alleen voor producten die de webshop echt verkoopt (lijst uit de voorgeladen webshop, anders de laatst bekende lijst);
  // uitverkochte producten, ctrl/cmd/shift/middelklik en target=_blank gaan gewoon naar de productpagina.
  // Deeplink van buiten: #webshop?product=<id> (of alleen #webshop voor het overzicht).
  var PIDS = ['12', '80', '8', '38', '92', '5', '19', '18', '20', '30', '6', '7', '4', '78', '85', '86', '87'];
  var wilProduct = '';
  function shopIds() {
    try { var fn = SF && SF.contentWindow && SF.contentWindow.__bwShopIds; var l = fn ? fn() : null; if (l && l.length) { try { localStorage.setItem('bw-shop-ids', l.join(',')); } catch (e) {} return l; } } catch (e) {}
    try { var c = localStorage.getItem('bw-shop-ids'); if (c) return c.split(','); } catch (e) {}
    return PIDS;
  }
  function productVan(a) {
    var href = a.getAttribute('href') || ''; if (!href || href.charAt(0) === '#') return '';
    var tg = (a.getAttribute('target') || '').toLowerCase(); if (tg && tg !== '_self' && tg !== '_top' && tg !== '_parent') return '';
    var u; try { u = new URL(href, location.href); } catch (e) { return ''; }
    if (!/(^|[.])buswhisky[.]com$/i.test(u.hostname)) return '';
    var m = u.pathname.match(/^[/](?:[a-z]{2}[/])?[a-z0-9][a-z0-9-]*[/]([0-9]{1,6})[/]?$/i); if (!m) return '';
    return shopIds().indexOf(m[1]) >= 0 ? m[1] : '';
  }
  // 10 dec 2026 (Bram, akkoord Dennis): staat het product al koopbaar op de pagina zelf (blok met aantalveld, zoals op
  // /slijterij en de vertalingen), dan gaan Meer info, titel en foto gewoon naar de productpagina. Geen dubbele webshop.
  function koopbaarOpPagina(a) {
    var p = a.parentElement;
    for (var i = 0; i < 6 && p && p !== document.body; i++, p = p.parentElement) {
      if (p.querySelector('input[type="number"]')) return true;
    }
    return false;
  }
  function geefProduct() {
    if (!wilProduct || !SF || !sfKlaar) return;
    var id = wilProduct, fn = null;
    try { fn = SF.contentWindow.__bwToonProduct; } catch (e) {}
    wilProduct = '';
    if (typeof fn === 'function') { try { fn(id); } catch (e) {} return; }
    // Oudere widget-HTML zonder __bwToonProduct: opnieuw laden met product in de URL.
    sfKlaar = false; SF.src = shopUrl() + '&product=' + encodeURIComponent(id);
    var h = hw(); if (h && h.classList.contains('bw-shop-actief')) { SF.style.visibility = 'hidden'; h.classList.remove('is-ready'); }
  }
  function openProduct(id) {
    var h = hw(), bk = document.querySelector('[data-booking-widget-open="book"]');
    if (!h || !bk) return false;
    wilProduct = id ? String(id) : '';
    window.__busOpenKlik = Date.now(); window.__busBoekIntent = Date.now();
    waak();
    if (!h.classList.contains('is-open')) { bezig = true; try { bk.click(); } finally { bezig = false; } }
    if (toon()) { geefProduct(); } else zetShop(0, wilProduct);
    return true;
  }
  if (!window.__bwProductLinks) {
    window.__bwProductLinks = 1;
    window.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || a.closest('#booking-widget')) return;
      if (document.querySelector('[data-bus-shop="uit"],meta[name="bus-shop"][content="uit"]')) return;
      var id = productVan(a); if (!id) return;
      if (koopbaarOpPagina(a)) return;
      if (!openProduct(id)) return;
      e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    }, true);
    var hashProduct = function () {
      if (!/^#webshop([?&]|$)/i.test(location.hash)) return;
      var m = location.hash.match(/[?&]product=([0-9]{1,6})/), id = m ? m[1] : '';
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
      if (document.querySelector('[data-bus-shop="uit"],meta[name="bus-shop"][content="uit"]')) return;
      (function probeer(n) { var k = document.querySelector('[data-booking-widget-open="book"]'); if (k && hw() && document.readyState === 'complete') { setTimeout(function () { openProduct(id); }, 400); return; } if (n < 60) setTimeout(function () { probeer(n + 1); }, 150); })(0);
    };
    hashProduct(); window.addEventListener('hashchange', hashProduct);
  }
  function plaats() {
    if (document.querySelector('[data-bus-shop="uit"],meta[name="bus-shop"][content="uit"]')) return true;
    if (document.getElementById('bwShopLauncher')) return true;
    var g = document.querySelector('[data-booking-widget-open="gift"]');
    if (!g) return false;
    var b = g.cloneNode(false);
    b.removeAttribute('data-booking-widget-open'); b.removeAttribute('aria-controls'); b.removeAttribute('aria-expanded');
    b.id = 'bwShopLauncher'; b.type = 'button'; b.title = label; b.setAttribute('aria-label', label);
    b.innerHTML = SVG;
    g.parentNode.insertBefore(b, g.nextSibling);
    var hw = document.getElementById('booking-widget'); if (hw) hw.classList.add('bw-met-shop');
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      window.__busOpenKlik = Date.now(); window.__busBoekIntent = Date.now();
      var bk = document.querySelector('[data-booking-widget-open="book"]');
      waak();
      bezig = true; try { if (bk) bk.click(); } finally { bezig = false; }
      if (!toon()) zetShop(0);
    });
    if (window.__bwShopNa) { waak(); setTimeout(function () { b.click(); }, 300); } else startVoorladen();
    return true;
  }
  if (!plaats()) { var n = 0, iv = setInterval(function () { if (plaats() || ++n > 40) clearInterval(iv); }, 250); }
// BUS_CORE_V3_ANCHOR
})();

// BUS_UNIFIED_AGE_CONSENT_V4 UITGESCHAKELD 4 nov 2026: vervangen door BUS_AGECHECK_CONSENT_V5 in bus-agegate.js
(function(){
'use strict';
return;
window.__busUnifiedAgeConsentV4=true;
var KEY='bus_age_18plus_v3', YEAR_MS=365*24*60*60*1000;
var modal=null,style=null,closing=false,submitted=false;
function ageOK(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');return !!(o&&o.ok===true&&Number(o.ts)>0&&Date.now()-Number(o.ts)<YEAR_MS)}catch(e){return false}}
function recordAge(){try{localStorage.setItem(KEY,JSON.stringify({ok:true,ts:Date.now()}))}catch(e){}}
function consentOK(){return !!(window.Cookiebot&&(Cookiebot.hasResponse||Cookiebot.consented||Cookiebot.declined))}
function hideNative(){if(document.getElementById('bus-unified-hide-native'))return;var s=document.createElement('style');s.id='bus-unified-hide-native';s.textContent='#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay,#CybotCookiebotDialogPoweredByText,#CookiebotWidget{display:none!important}';document.head.appendChild(s)}
function removeNativeHide(){var s=document.getElementById('bus-unified-hide-native');if(s)s.remove()}
function removeModal(){if(modal){modal.remove();modal=null}if(style){style.remove();style=null}closing=false}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function build(){
 if(!document.body||modal)return;
 hideNative();
 style=document.createElement('style');style.id='bus-unified-v4-style';
 style.textContent='#bus-unified-overlay{position:fixed!important;inset:0!important;z-index:2147483646!important;background:rgba(0,0,0,.78)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;box-sizing:border-box!important;overflow:auto!important;font-family:Arial,Helvetica,sans-serif!important}#bus-unified-card{background:#171717!important;color:#fff!important;border:1px solid #bd9c27!important;border-radius:15px!important;padding:23px 22px!important;box-sizing:border-box!important;width:min(100%,440px)!important;max-height:calc(100dvh - 32px)!important;overflow:auto!important;box-shadow:0 12px 50px #0008!important}#bus-unified-card *{box-sizing:border-box!important}#bus-unified-card h2{font-size:29px!important;line-height:1.15!important;color:#fff!important;margin:9px 0!important;font-weight:500!important}#bus-unified-card p{font-size:14px!important;line-height:1.45!important;color:#ddd!important;margin:7px 0 18px!important}#bus-unified-card .bus-brand{font-size:15px!important;letter-spacing:3px!important;font-weight:bold!important;color:#d8b435!important}#bus-unified-card label{color:#fff!important;font-weight:600!important;font-size:15px!important}#bus-unified-year,#bus-unified-day,#bus-unified-month{background:#fff!important;color:#111!important;width:100%!important;min-height:49px!important;border-radius:8px!important;border:2px solid #bbb!important;padding:9px 11px!important;font-size:19px!important;margin:8px 0 12px!important}#bus-unified-card .bus-cookie-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:10px 0!important;border-bottom:1px solid #555!important}#bus-unified-card .bus-cookie-row span{font-size:15px!important;color:#fff!important}#bus-unified-card input[type=checkbox]{appearance:auto!important;accent-color:#d5ac27!important;width:24px!important;height:24px!important;min-width:24px!important;cursor:pointer!important}#bus-unified-next{display:block!important;width:100%!important;background:#d5ac27!important;border:0!important;border-radius:26px!important;color:#111!important;font-size:19px!important;font-weight:700!important;min-height:51px!important;margin-top:18px!important;cursor:pointer!important}#bus-unified-error{min-height:0!important;color:#ffc0c0!important;font-size:14px!important;margin:8px 0!important}#bus-unified-card .bus-foot{margin:12px 0 0!important;color:#bbb!important;font-size:12px!important}#bus-unified-card .bus-subtitle{font-weight:600!important;color:#eee!important;margin:14px 0 5px!important}';
 document.head.appendChild(style);
 modal=document.createElement('div');modal.id='bus-unified-overlay';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Leeftijdscheck en cookievoorkeuren');
 var co=window.Cookiebot&&Cookiebot.consent||{};
 modal.innerHTML='<div id="bus-unified-card"><div class="bus-brand">BUS WHISKY</div><h2>Welkom bij BUS</h2><p>Goede whisky heeft tijd nodig. Jij ook.</p><label for="bus-unified-year">In welk jaar ben je geboren?</label><input id="bus-unified-year" type="text" inputmode="numeric" autocomplete="bday-year" maxlength="4" placeholder="Geboortejaar" aria-required="true"><div id="bus-unified-date" style="display:none"><p>Vul ook je geboortedag en -maand in om je leeftijd te bevestigen.</p><div style="display:flex;gap:12px"><div style="width:50%"><label for="bus-unified-day">Dag</label><input id="bus-unified-day" inputmode="numeric" type="number" min="1" max="31" placeholder="DD"></div><div style="width:50%"><label for="bus-unified-month">Maand</label><input id="bus-unified-month" inputmode="numeric" type="number" min="1" max="12" placeholder="MM"></div></div></div><div class="bus-subtitle">Cookievoorkeuren</div><div class="bus-cookie-row"><span>Noodzakelijk</span><input type="checkbox" checked disabled aria-label="Noodzakelijk, altijd actief"></div><div class="bus-cookie-row"><span>Voorkeuren</span><input id="bus-cookie-preferences" type="checkbox" '+(co.preferences?'checked':'')+'></div><div class="bus-cookie-row"><span>Statistieken</span><input id="bus-cookie-statistics" type="checkbox" '+(co.statistics?'checked':'')+'></div><div class="bus-cookie-row"><span>Marketing</span><input id="bus-cookie-marketing" type="checkbox" '+(co.marketing?'checked':'')+'></div><div id="bus-unified-error" role="alert"></div><button id="bus-unified-next" type="button">Verder</button><p class="bus-foot">Met Verder bevestig je dat je 18+ bent en sla je je gekozen cookievoorkeuren op. Geniet verantwoord. NIX18.</p></div>';
 document.body.appendChild(modal);
 var y=modal.querySelector('#bus-unified-year');
 if(ageOK()){y.value=String(new Date().getFullYear()-25);y.closest('label') /* no-op */}
 modal.querySelector('#bus-unified-next').addEventListener('click',submit);
 y.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();submit()}});
}
function error(msg){var a=modal&&modal.querySelector('#bus-unified-error');if(a)a.textContent=msg}
function submit(){
 if(!modal||closing)return;
 error('');
 var y=modal.querySelector('#bus-unified-year'),val=y.value.trim(),year=Number(val),now=new Date(),cy=now.getFullYear(),boundary=cy-18;
 if(!/^[0-9]{4}$/.test(val)||year<1900||year>cy){error('Vul een geldig geboortejaar in.');y.focus();return}
 if(year>boundary){error('Je moet minimaal 18 jaar zijn om de website te bezoeken.');return}
 if(year===boundary){
  modal.querySelector('#bus-unified-date').style.display='block';
  var day=Number(modal.querySelector('#bus-unified-day').value),month=Number(modal.querySelector('#bus-unified-month').value),date=new Date(year,month-1,day,12);
  if(!day||!month||date.getFullYear()!==year||date.getMonth()!==month-1||date.getDate()!==day){error('Vul je geboortedag en -maand in.');return}
  if(new Date(year,month-1,day)>now){error('Je moet minimaal 18 jaar zijn om de website te bezoeken.');return}
 }
 if(!window.Cookiebot||typeof Cookiebot.submitCustomConsent!=='function'){error('Cookievoorkeuren worden nog geladen. Probeer het opnieuw.');return}
 closing=true;var button=modal.querySelector('#bus-unified-next');button.disabled=true;button.textContent='Opslaan…';
 var pref=modal.querySelector('#bus-cookie-preferences').checked,stat=modal.querySelector('#bus-cookie-statistics').checked,mark=modal.querySelector('#bus-cookie-marketing').checked;
 try{
  Cookiebot.submitCustomConsent(pref,stat,mark);
  // Cookiebot owns consent storage; age verification is stored only after invoking its API successfully.
  recordAge();submitted=true;
  removeModal();removeNativeHide();
 }catch(e){closing=false;button.disabled=false;button.textContent='Verder';error('Cookievoorkeuren opslaan is niet gelukt. Probeer opnieuw.')}
}
function start(){
 if(!document.body){document.addEventListener('DOMContentLoaded',start,{once:true});return}
 if(ageOK()&&consentOK()){removeNativeHide();return}
 build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.addEventListener('CookiebotOnDialogDisplay',function(){if(modal)hideNative()});
window.addEventListener('CookiebotOnConsentReady',function(){if(modal)hideNative()});
})();

// ===== FANZONE_AANMELDFORM_20261202 =====
// 2 dec 2026 (Dennis): "invoervelden meteen op de site, zoals bij de nieuwsbrief". Eén aanmeldformulier voor de Bus Fanzone
// (EUR 10 welkomsttegoed, bron=deel) dat zowel in de footer staat als in de fanzonelaag bij ?fanzone=1&aanmelden=1&bron=...
// 2 dec 09:10 (Dennis): alleen voornaam, achternaam en mail (conversie); adres en telefoon vult de fan aan in de fanzone
// ("Maak je profiel af" voordat tegoed gebruikt wordt). Nieuwe fan gaat meteen ingelogd de fanzone in (login uit het
// antwoord van n8n, Deellink 10 nov); een bestaande fan krijgt zijn inloglink per mail.
// Het formulier wordt in de browser gebouwd (geen n8n-run om het te tonen) en post rechtstreeks naar /webhook/fanzone-api;
// buswhisky.com geldt daar als eigen origin, dus zonder formuliertoken. Straat en plaats vult PDOK in op postcode+huisnummer.
(function () {
  if (window.__busFzAanmeld) return;
  var API = 'https://buswhiskyevents.app.n8n.cloud/webhook/fanzone-api';
  var PRIV = 'Als fan ontvang je mails van Bus Whisky over je tegoed en aanbiedingen. Afmelden kan altijd onderaan elke mail.';
  function css(doc) {
    if (doc.getElementById('bfa-css')) return;
    var s = doc.createElement('style'); s.id = 'bfa-css';
    s.textContent = '.bfa{--bfa-goud:#C7A225;--bfa-rand:rgba(255,255,255,.35);--bfa-veld:rgba(13,11,9,.55);--bfa-tekst:#fff}'
      + '.bfa.bfa-zone{--bfa-goud:#E3A857;--bfa-rand:#5A3B1E;--bfa-veld:#14110F;--bfa-tekst:#F3EBDD}'
      + '.bfa form{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0}'
      + '.bfa form{grid-template-columns:1fr}@media(min-width:768px){.bfa:not(.bfa-zone) form{grid-template-columns:1fr 1fr 1.3fr}}'
      + '.bfa .bfa-v{display:flex;flex-direction:column;gap:4px;min-width:0}'
      + '.bfa .bfa-v span,.bfa legend{font:500 13px/1.3 Inter,system-ui,sans-serif;color:var(--bfa-tekst);opacity:.9}'
      + '.bfa input[type=text],.bfa input[type=email],.bfa input[type=tel]{width:100%;box-sizing:border-box;height:46px;padding:0 12px;border-radius:8px;border:1px solid var(--bfa-rand);background:var(--bfa-veld);color:var(--bfa-tekst);font:16px/1.2 Inter,system-ui,sans-serif;outline:none}'
      + '.bfa input:focus{border-color:var(--bfa-goud);box-shadow:0 0 0 2px rgba(199,162,37,.35)}'
      + '.bfa .bfa-jn{grid-column:span 2;border:0;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;min-width:0}'
      + '.bfa .bfa-jn legend{grid-column:1/-1;padding:0;margin-bottom:4px}'
      + '.bfa .bfa-jn label{position:relative;margin:0}.bfa .bfa-jn input{position:absolute;opacity:0;width:1px;height:1px}'
      + '.bfa .bfa-jn b{display:flex;align-items:center;justify-content:center;height:46px;border-radius:8px;border:1px solid var(--bfa-rand);background:var(--bfa-veld);color:var(--bfa-tekst);font:600 15px/1 Inter,system-ui,sans-serif;cursor:pointer}'
      + '.bfa .bfa-jn input:checked+b{background:var(--bfa-goud);border-color:var(--bfa-goud);color:#14110F}.bfa .bfa-jn input:focus-visible+b{outline:2px solid var(--bfa-goud);outline-offset:2px}'
      + '.bfa .bfa-heel{grid-column:1/-1}'
      + '.bfa .bfa-knop{grid-column:1/-1;height:50px;border:0;border-radius:8px;background:var(--bfa-goud);color:#14110F;font:600 18px/1 Oswald,Inter,system-ui,sans-serif;text-transform:uppercase;letter-spacing:.5px;cursor:pointer}'
      + '.bfa.bfa-zone .bfa-knop{font:700 16px/1 Inter,system-ui,sans-serif;text-transform:none;letter-spacing:0;border-radius:12px}'
      + '.bfa .bfa-knop[disabled]{opacity:.6;cursor:default}'
      + '.bfa .bfa-klein{grid-column:1/-1;margin:0;font:13px/1.5 Inter,system-ui,sans-serif;color:var(--bfa-tekst);opacity:.75}'
      + '.bfa .bfa-melding{grid-column:1/-1;margin:0;padding:12px 14px;border-radius:8px;background:rgba(13,11,9,.7);border:1px solid var(--bfa-goud);color:var(--bfa-tekst);font:15px/1.5 Inter,system-ui,sans-serif}'
      + '.bfa .bfa-melding[hidden]{display:none}'
      + '.bfa .bfa-klaar{font:15px/1.6 Inter,system-ui,sans-serif;color:var(--bfa-tekst)}.bfa .bfa-klaar strong{display:block;font-size:20px;margin-bottom:6px;color:var(--bfa-goud)}';
    (doc.head || doc.documentElement).appendChild(s);
  }
  function veld(id, naam, label, type, extra) {
    return '<label class="bfa-v" for="' + id + '"><span>' + label + '</span><input id="' + id + '" name="' + naam + '" type="' + type + '" ' + (extra || '') + ' required></label>';
  }
  function jn(naam, vraag) {
    return '<fieldset class="bfa-jn"><legend>' + vraag + '</legend><label><input type="radio" name="' + naam + '" value="ja" required><b>Ja</b></label><label><input type="radio" name="' + naam + '" value="nee"><b>Nee</b></label></fieldset>';
  }
  // root: element waarin het formulier komt. o: {zone:true voor de fanzonelaag, plek:'footer'|'link', bron:'deel', klaar:fn}
  window.__busFzAanmeld = function (root, o) {
    o = o || {}; var doc = root.ownerDocument || document; css(doc);
    var p = 'bfa' + Math.random().toString(36).slice(2, 7) + '-';
    root.classList.add('bfa'); if (o.zone) root.classList.add('bfa-zone');
    root.innerHTML = '<form novalidate>'
      + veld(p + 'vn', 'naam', 'Voornaam', 'text', 'autocomplete="given-name" maxlength="40"')
      + veld(p + 'an', 'achternaam', 'Achternaam', 'text', 'autocomplete="family-name" maxlength="60"')
      + veld(p + 'em', 'email', 'Mailadres', 'email', 'autocomplete="email" inputmode="email" maxlength="120"')
      + '<p class="bfa-melding" role="status" hidden></p>'
      + '<button class="bfa-knop" type="submit">' + (o.knop || 'Word fan en krijg &euro; 10') + '</button>'
      + '<p class="bfa-klein">' + PRIV + '</p></form>';
    var f = root.querySelector('form'), m = root.querySelector('.bfa-melding'), k = root.querySelector('.bfa-knop');
    function $(n) { return f.querySelector('[name="' + n + '"]'); }
    function meld(t) { m.textContent = t; m.hidden = !t; }
    function ga(e, d) { try { if (window.gtag) gtag('event', e, d || {}); } catch (x) {} }
    var gestart = false;
    f.addEventListener('focusin', function () { if (!gestart) { gestart = true; ga('bw_fanzone_aanmelden_start', { bw_plek: o.plek || '' }); } });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); meld('');
      var leeg = [].slice.call(f.querySelectorAll('input[type=text],input[type=email],input[type=tel]')).filter(function (i) { return !String(i.value || '').trim(); });
      var mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String($('email').value || '').trim());
      if (leeg.length) { meld('Vul je voornaam, achternaam en mailadres in, dan staat je € 10 klaar.'); leeg[0].focus(); return; }
      if (!mailOk) { meld('Vul een geldig mailadres in.'); $('email').focus(); return; }
      var b = new URLSearchParams(); b.set('actie', 'aanmelden'); b.set('bron', o.bron || 'deel'); b.set('k', '');
      ['naam', 'achternaam', 'email'].forEach(function (n) { b.set(n, String($(n).value || '').trim()); });
      var tekst = k.innerHTML; k.disabled = true; k.textContent = 'Je fanzone wordt klaargezet...';
      fetch(API, { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: b.toString() })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.ok) {
            ga('bw_fanzone_aanmelden', { bw_plek: o.plek || '' });
            var vn = String($('naam').value || '').trim().replace(/[<>&"]/g, '');
            var tok = (j.login && /^[A-Za-z0-9_-]{30,80}$/.test(String(j.login))) ? String(j.login) : '';
            if (tok && window.busFz && window.busFz.openFanzone) {
              root.innerHTML = '<div class="bfa-klaar"><strong>Welkom bij Bus' + (vn ? ', ' + vn : '') + '!</strong>Je fanzone met je € 10 tegoed gaat open.</div>';
              if (typeof o.klaar === 'function') o.klaar(true);
              window.busFz.openFanzone({ login: tok });
              return;
            }
            root.innerHTML = '<div class="bfa-klaar"><strong>' + (j.bestaand ? 'Je bent al fan' : 'Welkom bij Bus') + (vn ? ', ' + vn : '') + '!</strong>Check je mail: daarin staat de knop naar je fanzone. Zie je hem niet binnen een paar minuten, kijk dan even in je spam.</div>';
            if (typeof o.klaar === 'function') o.klaar(false);
            return;
          }
          k.disabled = false; k.innerHTML = tekst;
          meld((j && j.bericht) ? String(j.bericht) : 'Dit lukte nu even niet. Probeer het zo nog eens.');
        }).catch(function () { k.disabled = false; k.innerHTML = tekst; meld('Dit lukte nu even niet. Probeer het zo nog eens.'); });
    });
    return f;
  };
})();
// ===== einde FANZONE_AANMELDFORM_20261202 =====
// === BUS FANZONE OP BUSWHISKY.COM (Dennis 7 nov 2026) ===
// De fanzone draait hier, over de site heen (?fanzone=1). De pagina komt als JSON van n8n (fanzone?fmt=json) en staat in een
// iframe met srcdoc, zodat hij op buswhisky.com zelf draait: reserveren, de webshop en het Dutch Whisky Event openen in de
// widget OVER de fanzone, de winkelmand is gewoon die van de site en na het betalen kom je terug op ?fanzone=1.
// Inloggen: de losse n8n-pagina stuurt een ingelogde fan door naar /?fanzone=1#fzs=<sessie>. De sessie staat daarna in
// localStorage busFzSess. Sluiten (kruisje in de fanzone) haalt ?fanzone=1 weg. Terugknop "Terug naar je fanzone"
// verschijnt 2 uur lang op andere pagina's nadat je vanuit de fanzone iets opende.
(function () {
  'use strict';
  try { if (window.top !== window || window.__busFzHost) return; } catch (e) { return; }
  window.__busFzHost = 1;
  if (!/(^|[.])buswhisky[.]com$/i.test(location.hostname) && !window.__busFzTest) return;
  var BASE = 'https://buswhiskyevents.app.n8n.cloud/webhook/fanzone';
  var KS = 'busFzSess', KT = 'busFzTerug', KP = 'busFanProfielV1';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  var TOK = /^[A-Za-z0-9_-]{30,80}$/;
  var q = new URLSearchParams(location.search);
  var hp = new URLSearchParams(String(location.hash || '').replace(/^#/, ''));
  var hs = hp.get('fzs') || q.get('fzs');
  if (hs && TOK.test(hs)) ls(KS, hs);
  // 10 nov 2026: de inlogmail linkt naar /?fanzone=1#fzl=<token>; de fanzonelaag logt dan zelf in, zonder n8n-tussenpagina's.
  var hl = hp.get('fzl') || q.get('fzl'); if (!(hl && TOK.test(hl))) hl = '';
  var KH = 'busFzHtml', vteller = 0, aangeraakt = false;
  var start = { tab: hp.get('tab') || q.get('tab') || '', fles: hp.get('fles') || q.get('fles') || '', product: hp.get('product') || q.get('product') || '', hash: hp.get('hash') || '', m: hp.get('m') || '', login: hl };
  var wil = q.get('fanzone') === '1' || !!hs || !!hl;
  if (hs || hl) { try { var uz = new URL(location.href); uz.searchParams.delete('fzs'); history.replaceState(history.state, '', uz.pathname + uz.search); } catch (e) {} }
  var ov = null, fr = null, laad = null, nr = 0;
  function css() {
    if (document.getElementById('bus-fz-css')) return;
    var s = document.createElement('style'); s.id = 'bus-fz-css';
    s.textContent = '#busFz{position:fixed;inset:0;z-index:45;background:#0D0B09;display:block}#busFz iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#0D0B09}'
      + '#busFz .bfz-laad{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;border:3px solid rgba(227,168,87,.2);border-top-color:#E3A857;animation:bfzDraai .8s linear infinite;pointer-events:none}#busFz .bfz-laad[hidden]{display:none}'
      + '@keyframes bfzDraai{to{transform:rotate(360deg)}}#busFz .bfz-fout{position:absolute;left:16px;right:16px;top:40%;padding:18px;border-radius:16px;background:#18130F;border:1px solid #3A2B1E;color:#F3EBDD;font:15px/1.5 Inter,system-ui,sans-serif;text-align:center}#busFz .bfz-fout a{color:#E3A857}'
      + 'html.bus-fz-aan,html.bus-fz-aan body{overflow:hidden!important}html.bus-fz-aan #bwChatKnop,html.bus-fz-aan .chat-window-toggle,html.bus-fz-aan .chat-window-wrapper,html.bus-fz-aan #bwZwart,html.bus-fz-aan #bw-zwart{display:none!important}'
      + '#busFzTerug{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:41;display:flex;align-items:center;gap:8px;height:48px;padding:0 18px;border-radius:999px;border:0;background:#14110F;color:#E3A857;font:600 15px/1 Inter,system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.45),0 0 0 2px #E3A857;cursor:pointer}';
    (document.head || document.documentElement).appendChild(s);
  }
  function metParam(aan) {
    try { var u = new URL(location.href); if (aan) u.searchParams.set('fanzone', '1'); else { u.searchParams.delete('fanzone'); u.searchParams.delete('fles'); u.searchParams.delete('product'); u.searchParams.delete('tab'); } history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
  }
  function bouw() {
    if (ov) return;
    css();
    ov = document.createElement('div'); ov.id = 'busFz'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Bus Fanzone');
    fr = document.createElement('iframe'); fr.title = 'Bus Fanzone'; fr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); fr.setAttribute('allow', 'clipboard-write; fullscreen; autoplay; encrypted-media; picture-in-picture; web-share');
    laad = document.createElement('div'); laad.className = 'bfz-laad';
    ov.appendChild(fr); ov.appendChild(laad);
    (document.body || document.documentElement).appendChild(ov);
    document.documentElement.classList.add('bus-fz-aan');
    var t = document.getElementById('busFzTerug'); if (t) t.remove();
  }
  function fout(tekst) {
    if (!ov) return; laad.hidden = true;
    var s = ls(KS), d = document.createElement('div'); d.className = 'bfz-fout';
    d.innerHTML = tekst + '<br><br><a href="' + BASE + (s ? '?s=' + encodeURIComponent(s) + '&solo=1' : '?solo=1') + '">Open de fanzone los</a> of <a href="#" data-dicht>sluit</a>';
    d.querySelector('[data-dicht]').onclick = function (e) { e.preventDefault(); sluit(); };
    var oud = ov.querySelector('.bfz-fout'); if (oud) oud.remove(); ov.appendChild(d);
  }
  function raak(w) { try { ['click', 'keydown', 'input'].forEach(function (t) { w.addEventListener(t, function () { aangeraakt = true; }, true); }); } catch (e) {} }
  function toon(html, hash, o) {
    o = o || {};
    if (o.bewaar && html.indexOf('window.BUSFZ=') >= 0) { try { localStorage.setItem(KH, JSON.stringify({ s: ls(KS), t: Date.now(), h: html })); } catch (e) { ls(KH, null); } }
    if (o.wissel && fr && ov) {
      if (aangeraakt) return;
      var mijnW = ++nr, oudF = fr, nf = document.createElement('iframe');
      nf.title = oudF.title; nf.setAttribute('referrerpolicy', oudF.getAttribute('referrerpolicy') || ''); nf.setAttribute('allow', oudF.getAttribute('allow') || '');
      nf.style.visibility = 'hidden'; ov.insertBefore(nf, laad);
      nf.onload = function () {
        nf.onload = null;
        if (mijnW !== nr || aangeraakt || !ov) { nf.remove(); return; }
        var y = 0, hh = ''; try { y = oudF.contentWindow.scrollY || 0; hh = oudF.contentWindow.location.hash || ''; } catch (e) {}
        try { if (hh) nf.contentWindow.location.hash = hh; if (y) nf.contentWindow.scrollTo(0, y); } catch (e) {}
        nf.style.visibility = ''; oudF.remove(); fr = nf; raak(nf.contentWindow);
      };
      nf.srcdoc = html; return;
    }
    var mijn = ++nr; laad.hidden = true; var oud = ov.querySelector('.bfz-fout'); if (oud) oud.remove();
    fr.onload = function () { if (mijn !== nr) return; raak(fr.contentWindow); try { if (hash) fr.contentWindow.location.hash = hash; fr.contentWindow.focus(); } catch (e) {} };
    fr.srcdoc = html;
  }
  function verwerk(p, hash, o) {
    o = o || {}; var mijnV = ++vteller;
    if (!o.wissel) { aangeraakt = true; laad.hidden = false; }
    p.then(function (r) { return r.json(); }).then(function (j) {
      if (mijnV !== vteller || !ov) return;
      if (j && j.naar) { ga(j.naar); return; }
      if (j && j.html) { toon(j.html, hash, o); return; }
      if (o.wissel) return;
      if (j && j.bericht) { fout(String(j.bericht).replace(/[<>&]/g, '')); return; }
      fout('Dit lukte nu even niet.');
    }).catch(function () { if (mijnV !== vteller || o.wissel) return; fout('De fanzone is nu even niet bereikbaar.'); });
  }
  function ga(u) {
    var x; try { x = new URL(String(u), BASE); } catch (e) { return; }
    if (x.origin + x.pathname !== BASE) { location.href = x.href; return; }
    var s = x.searchParams.get('s');
    if (s && TOK.test(s)) ls(KS, s); else if (!x.searchParams.get('l') && !x.searchParams.get('q')) { ls(KS, null); ls(KH, null); }
    x.searchParams.set('fmt', 'json');
    var hash = String(x.hash || '').replace(/^#/, ''); x.hash = '';
    var alleenS = !!s; x.searchParams.forEach(function (v, k) { if (k !== 's' && k !== 'fmt') alleenS = false; });
    verwerk(fetch(x.href, { credentials: 'omit', cache: 'no-store' }), hash, { bewaar: alleenS && !hash });
  }
  function post(action, o) {
    var x; try { x = new URL(String(action), BASE); } catch (e) { return; }
    var b = new URLSearchParams(); for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) b.append(k, o[k] == null ? '' : String(o[k]));
    b.set('fmt', 'json');
    verwerk(fetch(x.href, { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: b.toString() }));
  }
  function profiel(fz) {
    var fan = String(fz || '').split('.')[0];
    if (!fan) return Promise.resolve(false);
    var o = null; try { o = JSON.parse(ls(KP) || 'null'); } catch (e) { o = null; }
    if (o && o.ok && o.tot > Date.now() && o.fz_fan === fan) return Promise.resolve(false);
    return fetch(BASE + '?a=profiel&fz=' + encodeURIComponent(fz), { credentials: 'omit', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (p) {
      if (!p || !p.ok) return false;
      p.tot = Date.now() + 30 * 86400000; p.fz_fan = fan; ls(KP, JSON.stringify(p)); return true;
    }).catch(function () { return false; });
  }
  function herlaadWidget() {
    var fs = document.querySelectorAll('#booking-widget iframe');
    for (var i = 0; i < fs.length; i++) { var s = fs[i].getAttribute('src'); if (s) fs[i].setAttribute('src', s); }
  }
  function openWidget(o) {
    o = o || {}; var hash = o.hash || '', fz = o.fz || '';
    if (o.href) { try { var x = new URL(o.href); hash = x.hash || '#reserveren'; fz = x.searchParams.get('fz') || fz; } catch (e) { return; } }
    if (!/^#(webshop|reserveren|cadeaubon|gstpln)/.test(hash)) hash = '#reserveren';
    ls(KT, String(Date.now()));
    profiel(fz).then(function (nieuw) {
      if (nieuw) herlaadWidget();
      if (location.hash === hash) { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
      location.hash = hash;
    });
  }
  // 10 nov 2026 (Dennis): een WhatsApp-link opende op de telefoon een nieuw tabblad (wa.me); terug in de browser zag je een
  // wit scherm. Op de telefoon gaat een WhatsApp-tekst nu via het deelmenu van de telefoon, je blijft gewoon in de fanzone.
  function mobiel() { var u = navigator.userAgent || ''; return /iP(hone|ad|od)|Android/i.test(u) || (/Macintosh/.test(u) && (navigator.maxTouchPoints || 0) > 1); }
  function extern(u) {
    if (/^(mailto|tel|sms):/i.test(u)) { location.href = u; return; }
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(u) && mobiel() && navigator.share) {
      var t = ''; try { t = new URL(u).searchParams.get('text') || ''; } catch (e) { t = ''; }
      if (t) { try { navigator.share({ text: t }).catch(function (e) { if (e && e.name === 'NotAllowedError') { try { window.open(u, '_blank', 'noopener'); } catch (x) {} } }); return; } catch (e) {} }
    }
    try { window.open(u, '_blank', 'noopener'); } catch (e) { location.href = u; }
  }
  function kopieer(t) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(String(t)).catch(oud); return; } } catch (e) {}
    oud();
    function oud() { var a = document.createElement('textarea'); a.value = String(t); a.style.cssText = 'position:fixed;top:-100px;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); }
  }
  function sluit() { if (ov) ov.remove(); ov = null; fr = null; document.documentElement.classList.remove('bus-fz-aan'); metParam(false); ls(KT, null); }
  function open(s0) {
    s0 = s0 || {};
    bouw(); metParam(true);
    if (s0.login) {
      verwerk(fetch(BASE + '-api', { method: 'POST', credentials: 'omit', cache: 'no-store', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'actie=inloggen&fmt=json&l=' + encodeURIComponent(s0.login) }));
      return;
    }
    var s = ls(KS), u = BASE + '?fmt=json' + (s ? '&s=' + encodeURIComponent(s) : '');
    // 10 nov 2026: meteen de laatst bekende fanzone tonen (zelfde sessie, max 24 uur oud) en stil verversen.
    var c = null, kaal = !s0.fles && !s0.product && !s0.tab && !s0.m && !s0.hash;
    if (kaal && s) { try { c = JSON.parse(localStorage.getItem(KH) || 'null'); } catch (e) { c = null; } }
    if (c && c.s === s && c.h && Date.now() - c.t < 86400000) {
      aangeraakt = false; toon(c.h, '');
      verwerk(fetch(u, { credentials: 'omit', cache: 'no-store' }), '', { wissel: true, bewaar: true });
      return;
    }
    if (s0.fles) u += '&tab=flessen&fles=' + encodeURIComponent(s0.fles);
    else if (s0.product) u += '&product=' + encodeURIComponent(s0.product);
    else if (s0.tab && /^[a-z]{2,12}$/.test(s0.tab)) u += '&tab=' + s0.tab;
    if (s0.m && /^[a-z_]{1,20}$/.test(s0.m)) u += '&m=' + s0.m;
    verwerk(fetch(u, { credentials: 'omit', cache: 'no-store' }), /^[a-z0-9/_-]{1,60}$/i.test(s0.hash || '') ? s0.hash : '', { bewaar: kaal });
  }
  window.busFz = { go: ga, post: post, open: openWidget, extern: extern, kopieer: kopieer, sluit: sluit, openFanzone: open };
  function terugKnop() {
    var t = Number(ls(KT) || 0);
    if (!t || Date.now() - t > 7200000 || !ls(KS) || document.getElementById('busFzTerug')) return;
    css();
    var b = document.createElement('button'); b.type = 'button'; b.id = 'busFzTerug'; b.textContent = 'Terug naar je fanzone';
    b.onclick = function () { b.remove(); open({}); };
    (document.body || document.documentElement).appendChild(b);
  }
  // --- Snelkoppeling op je telefoon en video's op de site zelf (7 nov 2026) ---
  // Bij ?fanzone=1 zet de site een app-manifest (Android), apple-touch-icon en app-titel (iPhone) in de head, zodat
  // "Zet op beginscherm" een eigen BUS Fanzone-icoon geeft dat de fanzone opent. Bij sluiten gaat de head terug.
  // iPhone: geen manifest, dan bewaart iOS de huidige URL; die krijgt vlak voor het toevoegen #fzs=<sessie>, zodat de
  // app (eigen opslag op iOS) meteen ingelogd opent. Android: de installatievraag van Chrome wordt opgevangen en
  // op verzoek van de fanzone getoond. busFz.video(id) speelt een YouTube-film in een laag op de site zelf.
  var bip = null, pwaWeg = [], pwaEigen = [];
  window.addEventListener('beforeinstallprompt', function (e) { try { e.preventDefault(); } catch (x) {} bip = e; });
  window.addEventListener('appinstalled', function () { bip = null; });
  function standalone() { try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) { return false; } }
  function isIos() { var u = navigator.userAgent || ''; return /iP(hone|ad|od)/.test(u) || (/Macintosh/.test(u) && (navigator.maxTouchPoints || 0) > 1); }
  function pwaHead() {
    var hd = document.head; if (!hd || pwaEigen.length) return;
    var sel = 'link[rel="manifest"],link[rel="apple-touch-icon"],link[rel="apple-touch-icon-precomposed"],meta[name="apple-mobile-web-app-title"],meta[name="apple-mobile-web-app-capable"],meta[name="mobile-web-app-capable"],meta[name="apple-mobile-web-app-status-bar-style"],meta[name="theme-color"]';
    var oud = hd.querySelectorAll(sel);
    for (var i = 0; i < oud.length; i++) { pwaWeg.push(oud[i]); oud[i].parentNode.removeChild(oud[i]); }
    function voeg(t, a) { var x = document.createElement(t); for (var k in a) x.setAttribute(k, a[k]); x.setAttribute('data-bus-fz', '1'); hd.appendChild(x); pwaEigen.push(x); }
    voeg('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    voeg('meta', { name: 'mobile-web-app-capable', content: 'yes' });
    voeg('meta', { name: 'apple-mobile-web-app-title', content: 'BUS Fanzone' });
    voeg('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' });
    voeg('meta', { name: 'theme-color', content: '#14110F' });
    voeg('link', { rel: 'apple-touch-icon', sizes: '180x180', href: BASE + '?a=icon&px=180' });
    voeg('link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: BASE + '?a=icon&px=192' });
    if (!isIos()) voeg('link', { rel: 'manifest', href: BASE + '?a=manifest' });
  }
  function pwaTerug() {
    var hd = document.head; if (!hd) return;
    pwaEigen.forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); pwaEigen = [];
    pwaWeg.forEach(function (x) { hd.appendChild(x); }); pwaWeg = [];
  }
  function zonderFzs() { if (/(^#|&)fzs=/.test(location.hash)) { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} } }
  function install() {
    if (!bip) return Promise.resolve('geen');
    var p = bip; bip = null;
    try { p.prompt(); } catch (e) { return Promise.resolve('geen'); }
    return Promise.resolve(p.userChoice).then(function (c) { return (c && c.outcome) || 'onbekend'; }, function () { return 'onbekend'; });
  }
  function iosKlaar() { var s = ls(KS); if (s && TOK.test(s)) { try { history.replaceState(history.state, '', location.pathname + location.search + '#fzs=' + s); } catch (e) {} } }
  function video(id) {
    id = String(id || ''); if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    css();
    if (!document.getElementById('bus-fz-vcss')) {
      var st = document.createElement('style'); st.id = 'bus-fz-vcss';
      st.textContent = '#busFzVid{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.94);display:flex;align-items:center;justify-content:center;padding:56px 12px calc(16px + env(safe-area-inset-bottom))}'
        + '#busFzVid .bfz-vr{position:relative;width:100%;max-width:1000px;aspect-ratio:16/9;max-height:100%;background:#000;border-radius:12px;overflow:hidden}'
        + '#busFzVid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
        + '#busFzVid .bfz-vdicht{position:absolute;top:calc(8px + env(safe-area-inset-top));right:10px;width:44px;height:44px;border-radius:50%;border:1px solid #5A4430;background:#14110F;color:#F3EBDD;font:28px/1 system-ui,sans-serif;cursor:pointer}';
      (document.head || document.documentElement).appendChild(st);
    }
    var o = document.getElementById('busFzVid'); if (o) o.remove();
    o = document.createElement('div'); o.id = 'busFzVid'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Bus TV');
    var r = document.createElement('div'); r.className = 'bfz-vr';
    var f = document.createElement('iframe'); f.title = 'Bus TV';
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen'); f.setAttribute('allowfullscreen', '');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&origin=' + encodeURIComponent(location.origin) + '&widget_referrer=' + encodeURIComponent(location.origin + '/');
    var b = document.createElement('button'); b.type = 'button'; b.className = 'bfz-vdicht'; b.setAttribute('aria-label', 'Sluit de film'); b.innerHTML = '&times;';
    function dicht() { document.removeEventListener('keydown', esc); if (o.parentNode) o.remove(); try { if (fr) fr.contentWindow.focus(); } catch (e) {} }
    function esc(e) { if (e.key === 'Escape') dicht(); }
    b.onclick = dicht; o.onclick = function (e) { if (e.target === o) dicht(); }; document.addEventListener('keydown', esc);
    r.appendChild(f); o.appendChild(r); o.appendChild(b); (document.body || document.documentElement).appendChild(o); b.focus();
  }
  var openOud = open, sluitOud = sluit;
  open = function (s0) { pwaHead(); return openOud(s0); };
  sluit = function () { var v = document.getElementById('busFzVid'); if (v) v.remove(); pwaTerug(); var r = sluitOud(); zonderFzs(); return r; };
  window.busFz.openFanzone = open; window.busFz.sluit = sluit;
  window.busFz.install = install; window.busFz.kanInstall = function () { return !!bip; };
  window.busFz.standalone = standalone; window.busFz.ios = isIos; window.busFz.iosKlaar = iosKlaar; window.busFz.video = video;
  window.addEventListener('message', function (e) {
    var d = e.data || {}; if (!fr || e.source !== fr.contentWindow || typeof d !== 'object') return;
    if (d.busFz === 'pwa-install') install().then(function (r) { try { fr.contentWindow.postMessage({ busFz: 'pwa-result', r: r }, '*'); } catch (x) {} });
    else if (d.busFz === 'video') video(d.id);
  });
  // --- Deelknop van de browser (Dennis 10 nov 2026) ---
  // Safari (iPhone) en Chrome delen en bookmarken de canonical-link van de pagina, niet de adresbalk. Op de homepage
  // wees die naar /homepage (404). Buiten de fanzone zetten we /homepage terug naar de echte homepage; in de fanzone
  // wordt de canonical de aanmeldlink met de vriendencode van de fan (?fanzone=1&aanmelden=1&ref=VF-...), zodat wie
  // de fanzone via de deelknop deelt een vriend naar de aanmeldpagina stuurt (EUR 10 welkomsttegoed). Nooit de sessie.
  // Alleen bij "Zet op beginscherm" (iosKlaar) staat de sessie 90 seconden in de canonical, zodat het icoon ingelogd opent.
  var DEEL = 'https://buswhisky.com/?fanzone=1&aanmelden=1', canonOud = null, ogOud = null, deelIv = null, iosTot = 0;
  function canonEl() { return document.querySelector('link[rel="canonical"]'); }
  function homeCanon() {
    var c = canonEl(); if (!c || c.getAttribute('data-bus-fz')) return;
    var h = c.getAttribute('href') || '', m = h.match(/^(https?:\/\/(?:www\.)?buswhisky\.com(?:\/[a-z]{2})?)\/homepage\/?([?#].*)?$/i);
    if (m) c.setAttribute('href', m[1] + '/');
  }
  function deelRef() {
    try { var d = fr && fr.contentDocument; if (d && d.documentElement) { var m = d.documentElement.innerHTML.match(/aanmelden=1&(?:amp;)?ref=(VF-[A-Z0-9]{4,16})/i); if (m) return m[1].toUpperCase(); } } catch (e) {}
    return '';
  }
  function deelZet() {
    if (!ov) return; var hd = document.head; if (!hd) return;
    var r = deelRef(), s = ls(KS);
    var u = (iosTot > Date.now() && s && TOK.test(s)) ? 'https://buswhisky.com/?fanzone=1&fzs=' + encodeURIComponent(s) : (r ? DEEL + '&ref=' + encodeURIComponent(r) : DEEL + '&bron=deel');
    var c = canonEl();
    if (!c) { c = document.createElement('link'); c.setAttribute('rel', 'canonical'); c.setAttribute('data-bus-fz', '1'); hd.appendChild(c); }
    else if (canonOud === null && !c.getAttribute('data-bus-fz')) canonOud = c.getAttribute('href') || '';
    if (c.getAttribute('href') !== u) c.setAttribute('href', u);
    var o = document.querySelector('meta[property="og:url"]');
    if (o) { if (ogOud === null) ogOud = o.getAttribute('content') || ''; if (o.getAttribute('content') !== u) o.setAttribute('content', u); }
  }
  function deelUit() {
    if (deelIv) { clearInterval(deelIv); deelIv = null; } iosTot = 0;
    var c = canonEl();
    if (c) { if (c.getAttribute('data-bus-fz')) c.parentNode.removeChild(c); else if (canonOud !== null) c.setAttribute('href', canonOud); }
    var o = document.querySelector('meta[property="og:url"]'); if (o && ogOud !== null) o.setAttribute('content', ogOud);
    canonOud = null; ogOud = null; homeCanon();
  }
  var openDeel = open, sluitDeel = sluit, iosKlaarOud = iosKlaar;
  open = function (s0) { var r = openDeel(s0); deelZet(); if (!deelIv) deelIv = setInterval(deelZet, 1000); return r; };
  sluit = function () { var r = sluitDeel(); deelUit(); return r; };
  iosKlaar = function () { iosTot = Date.now() + 90000; deelZet(); return iosKlaarOud(); };
  window.busFz.openFanzone = open; window.busFz.sluit = sluit; window.busFz.iosKlaar = iosKlaar;
  homeCanon(); setTimeout(homeCanon, 1500); setTimeout(homeCanon, 5000);
  // ===== FANZONE_AANMELDLINK_20261202 =====
  // 2 dec 2026 (Dennis: "de link blijft draaien"): ?fanzone=1&aanmelden=1 haalde eerst de inlogpagina op (n8n, ca. 4 s) en
  // pas daarna de aanmeldpagina (nog eens ca. 4 s), met een kale draaicirkel. Nu: bron=deel toont meteen het formulier uit de
  // kern (geen n8n nodig), andere bronnen en vriendencodes (ref=VF-...) gaan in een keer naar de aanmeldpagina.
  function aanmParams() {
    if (q.get('aanmelden') !== '1' && hp.get('aanmelden') !== '1') return null;
    if (ls(KS)) return null;
    var bron = String(q.get('bron') || hp.get('bron') || '').toLowerCase(), ref = String(q.get('ref') || hp.get('ref') || ''), k = String(q.get('k') || hp.get('k') || '');
    if (ref && !/^VF-[A-Z0-9]{4,16}$/i.test(ref)) ref = '';
    if (!ref && !/^[a-z]{2,20}$/.test(bron)) return null;
    return { bron: bron, ref: ref, k: k };
  }
  function zonderAanmParams() {
    try { var u = new URL(location.href); ['aanmelden', 'bron', 'ref', 'k'].forEach(function (n) { u.searchParams.delete(n); }); u.searchParams.set('fanzone', '1'); history.replaceState(history.state, '', u.pathname + u.search); } catch (e) {}
  }
  function aanmLokaal() {
    bouw(); zonderAanmParams(); laad.hidden = true; fr.style.display = 'none';
    if (!document.getElementById('bfz-lok-css')) {
      var s = document.createElement('style'); s.id = 'bfz-lok-css';
      s.textContent = '#busFz .bfz-lok{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#14110F;color:#F3EBDD;font-family:Inter,system-ui,sans-serif}'
        + '#busFz .bfz-lok-w{max-width:560px;margin:0 auto;padding:18px 20px calc(40px + env(safe-area-inset-bottom))}'
        + '#busFz .bfz-lok-kop{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}'
        + '#busFz .bfz-lok-logo{font:700 20px/1 Oswald,Inter,sans-serif;letter-spacing:1px}#busFz .bfz-lok-logo span{color:#E3A857;font-size:13px;letter-spacing:2px;margin-left:8px}'
        + '#busFz .bfz-lok-x{width:44px;height:44px;border-radius:50%;border:1px solid #5A3B1E;background:#14110F;color:#F3EBDD;font:26px/1 system-ui,sans-serif;cursor:pointer}'
        + '#busFz .bfz-lok h1{margin:6px 0 8px;font:400 32px/1.1 "DM Serif Display",Georgia,serif}'
        + '#busFz .bfz-lok-sub{margin:0 0 18px;color:#CDBFAE;font-size:15px;line-height:1.5}'
        + '#busFz .bfz-lok-kaart{padding:20px;border-radius:20px;background:#2A1D12;border:1px solid #5A3B1E}'
        + '#busFz .bfz-lok-log{margin:18px 0 0;text-align:center;font-size:14px;color:#A8998A}#busFz .bfz-lok-log a{color:#E3A857}';
      (document.head || document.documentElement).appendChild(s);
    }
    var w = document.createElement('div'); w.className = 'bfz-lok';
    w.innerHTML = '<div class="bfz-lok-w"><div class="bfz-lok-kop"><div class="bfz-lok-logo">BUS WHISKY<span>FANZONE</span></div><button type="button" class="bfz-lok-x" aria-label="Sluiten">&times;</button></div>'
      + '<h1>Word fan en krijg &euro; 10</h1><p class="bfz-lok-sub">Meld je aan als Bus-fan en ga meteen je fanzone in. Je krijgt &euro; 10 tegoed voor je volgende bezoek aan ons restaurant, de B&amp;B of een rondleiding, en je eigen flessenwand in de fanzone.</p>'
      + '<div class="bfz-lok-kaart"></div><p class="bfz-lok-log">Al fan? <a href="#" data-login>Log in op je fanzone</a></p></div>';
    ov.appendChild(w);
    w.querySelector('.bfz-lok-x').onclick = function () { sluit(); };
    w.querySelector('[data-login]').onclick = function (e) { e.preventDefault(); w.remove(); fr.style.display = ''; open({}); };
    window.__busFzAanmeld(w.querySelector('.bfz-lok-kaart'), { zone: true, plek: 'link', bron: 'deel', klaar: function (ingelogd) { if (ingelogd) { w.remove(); fr.style.display = ''; } } });
    try { if (window.gtag) gtag('event', 'bw_fanzone_aanmeldlink', { bw_bron: 'deel' }); } catch (e) {}
  }
  function aanmDirect(a) {
    bouw(); zonderAanmParams(); pwaHead();
    ga(BASE + '?aanmelden=1' + (a.ref ? '&ref=' + encodeURIComponent(a.ref) : '&bron=' + encodeURIComponent(a.bron) + (a.k ? '&k=' + encodeURIComponent(a.k) : '')));
  }
  function aanmGo() {
    var a = aanmParams(); if (!a) return false;
    if (!a.ref && a.bron === 'deel' && window.__busFzAanmeld) aanmLokaal(); else aanmDirect(a);
    return true;
  }
  // ===== einde FANZONE_AANMELDLINK_20261202 =====
  function go() { if (wil && aanmGo()) return; if (wil) open(start); else terugKnop(); }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

;/* 16 nov 2026: de camperkalender (github.io-iframe) vraagt via postMessage om naar Mollie te gaan. Een cross-origin iframe
   mag na een trage aanvraag het hoofdvenster vaak niet meer zelf navigeren (iOS), deze pagina wel. Alleen bekende https-hosts. */
(function(){if(window.__busCamperNav)return;window.__busCamperNav=1;window.addEventListener('message',function(e){try{if(e.origin!=='https://dhurkmans716.github.io')return;var d=e.data||{};if(d.type!=='BUS_CAMPER_NAV')return;var u=new URL(String(d.url));var h=u.hostname;var ok=u.protocol==='https:'&&(/(^|\.)mollie\.com$/.test(h)||/(^|\.)buswhisky\.com$/.test(h)||h==='buswhiskyevents.app.n8n.cloud'||h==='dhurkmans716.github.io');if(!ok)return;window.location.assign(u.href)}catch(x){}})})();
;/* 24 nov 2026: Meta-advertentieklik bewaren. Komt een bezoeker binnen via een advertentie (?fbclid=), dan bewaren we de klik-ID
   voor deze sessie (bw_fbc). De widget stuurt hem mee met de boeking, zodat de serverside Purchase aan de advertentie gekoppeld
   wordt, ook als de pixel nog niet geladen was. Met marketingtoestemming zetten we ook de standaard pixelcookie _fbc. */
(function(){if(window.__busFbc)return;window.__busFbc=1;
function lees(){try{return sessionStorage.getItem('bw_fbc')||''}catch(e){return''}}
function cookie(){try{var m=document.cookie.match(/(?:^|; )_fbc=([^;]*)/);return m?decodeURIComponent(m[1]):''}catch(e){return''}}
function toestemming(){try{return!!(window.Cookiebot&&window.Cookiebot.consent&&window.Cookiebot.consent.marketing)}catch(e){return false}}
function zetCookie(){var v=lees();if(!v||!toestemming())return;var c=cookie();if(c&&c.split('.').slice(3).join('.')===v.split('.').slice(3).join('.'))return;try{document.cookie='_fbc='+encodeURIComponent(v)+'; path=/; max-age=7776000; SameSite=Lax'+(/(^|\.)buswhisky\.com$/.test(location.hostname)?'; domain=.buswhisky.com':'')+(location.protocol==='https:'?'; Secure':'')}catch(e){}}
try{var id=new URLSearchParams(location.search).get('fbclid');if(id&&/^[A-Za-z0-9_\-]{10,500}$/.test(id)){var oud=lees();if(oud.split('.').slice(3).join('.')!==id)sessionStorage.setItem('bw_fbc','fb.1.'+Date.now()+'.'+id)}}catch(e){}
zetCookie();window.addEventListener('CookiebotOnAccept',zetCookie);window.addEventListener('CookiebotOnConsentReady',zetCookie);})();

// ===== VISITBUS_OFFERTE_20261201 (1 dec 2026, Dennis: akkoord publiceren visitbus) =====
// Offertewizard bij een arrangement: einddatum automatisch (24/32-uurs 1 nacht, 48-uurs 2), vandaag niet kiesbaar,
// standaard Zakelijk. Algemeen offerteformulier [form-1]: datumveld toont "Gewenste datum" en kan pas vanaf morgen.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/.test(location.hostname)) return;
    if (window.__bwOfferteFix) return; window.__bwOfferteFix = 1;
    var isoDag = function (n) { var d = new Date(); d.setDate(d.getDate() + (n || 0)); var m = d.getMonth() + 1, dd = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd; };
    var plus = function (iso, n) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10); };
    var nachten = function (naam) {
      var m = /(\d+)\s*-?\s*uurs/i.exec(naam || ''); if (m) return Math.max(1, Math.floor(+m[1] / 24));
      m = /(\d+)\s*-?\s*daags/i.exec(naam || ''); if (m) return Math.max(1, +m[1] - 1);
      return 1;
    };
    var fixWizard = function (el) {
      if (el.__bwDatumFix) return;
      var st = el._x_dataStack && el._x_dataStack[0];
      if (!st || typeof st.selectDate !== 'function') return;
      el.__bwDatumFix = 1;
      try { if (st.statusMap && st.today) { st.statusMap[st.today] = 'unavailable'; if (typeof st.generate === 'function') st.generate(); } } catch (e) {}
      try { if (st.customerType === 'private' && !st.companyName && !st.firstName && !st.lastName) st.customerType = 'business'; } catch (e) {}
      if (!st.isMultiDay) return;
      var n = nachten(st.arrangementName), orig = st.selectDate;
      st.selectDate = function (day) {
        orig.call(this, day);
        try { if (day && this.selectedDate === day.date && !this.selectedEndDate) { var e = plus(day.date, n); orig.call(this, { date: e, status: this.getStatus(e) }); } } catch (x) {}
      };
    };
    var fixDatum = function (inp) {
      if (inp.__bwDatum) return; inp.__bwDatum = 1;
      var ph = inp.getAttribute('placeholder') || 'Gewenste datum';
      inp.min = isoDag(1);
      if (!inp.value) { inp.type = 'text'; inp.placeholder = ph; }
      var naarDatum = function () { if (inp.type !== 'date') { inp.type = 'date'; inp.min = isoDag(1); try { if (inp.showPicker) inp.showPicker(); } catch (e) {} } };
      inp.addEventListener('focus', naarDatum);
      inp.addEventListener('click', naarDatum);
      inp.addEventListener('blur', function () { if (!inp.value) { inp.type = 'text'; inp.placeholder = ph; } });
    };
    var scan = function () {
      var w = document.querySelectorAll('[x-data^="quoteWizard"]'); for (var i = 0; i < w.length; i++) fixWizard(w[i]);
      var d = document.querySelectorAll('form input[name="gewenste datum"]'); for (var j = 0; j < d.length; j++) fixDatum(d[j]);
    };
    var t = 0, plan = function () { clearTimeout(t); t = setTimeout(scan, 80); };
    scan();
    document.addEventListener('alpine:initialized', plan);
    document.addEventListener('livewire:navigated', plan);
    window.addEventListener('load', plan);
    var tel = 0, iv = setInterval(function () { scan(); if (++tel > 40) clearInterval(iv); }, 500);
    try { new MutationObserver(plan).observe(document.body || document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  } catch (e) { try { console.warn('[BUS] offertefix', e); } catch (x) {} }
})();
// ===== einde VISITBUS_OFFERTE_20261201 =====

// ===== VISITBUS_KAART_PROGRAMMA_20261201 (1 dec 2026, Dennis: "bouwen") =====
// Knoppen "Bekijk compleet programma" in de arrangementkaarten (.bw-arr) op visitbus.nl.
// Desktop (breder dan 1023 px): een brede pop-up in het midden met het arrangement groot in onze widget (inline=1, detail=1):
// programma, datum, personen en offerte/optie in een scherm. De bezoeker blijft op de pagina en vergelijkt makkelijk verder.
// Mobiel: ongewijzigd, de gewone reserveerwidget (schermvullend). De pop-up-widget zelf verandert niet (alles achter inline=1).
// Meting: GA4-event bw_programma_open (apparaat desktop/mobiel, arrangement); de aanvraag zelf blijft vraag_offerte_aan.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || window.__bwVbKaartProg) return;
    window.__bwVbKaartProg = 1;
    var ORI = 'https://buswhisky.com', ov = null, fr = null, doos = null, vorigeFocus = null;
    function meet(id, apparaat) {
      var p = { content_id: id || '', content_type: 'vergaderingen', apparaat: apparaat };
      try { if (typeof window.gtag === 'function') window.gtag('event', 'bw_programma_open', p); else (window.dataLayer = window.dataLayer || []).push(function () { return arguments; }('event', 'bw_programma_open', p)); } catch (x) {}
    }
    function css() {
      if (document.getElementById('bw-prog-css')) return;
      var s = document.createElement('style'); s.id = 'bw-prog-css';
      s.textContent = '#bw-prog{position:fixed;inset:0;z-index:2147483000;background:rgba(20,18,16,.72);display:flex;align-items:center;justify-content:center;padding:3vh 2vw;opacity:0;transition:opacity .2s ease}' +
        '#bw-prog.open{opacity:1}' +
        '#bw-prog .bw-prog-doos{position:relative;width:min(1100px,96vw);height:min(920px,94vh);background:#fff;border-radius:0;box-shadow:0 24px 70px rgba(0,0,0,.45);overflow:hidden;display:flex;flex-direction:column;transform:translateY(12px);transition:transform .2s ease}' +
        '#bw-prog.open .bw-prog-doos{transform:none}' +
        '#bw-prog .bw-prog-kop{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;background:#1a1a1a;color:#fff}' +
        '#bw-prog .bw-prog-kop span{font-size:15px;letter-spacing:.04em;text-transform:uppercase;font-weight:700}' +
        '#bw-prog .bw-prog-dicht{background:none;border:0;color:#fff;font-size:28px;line-height:1;cursor:pointer;padding:0 4px;outline:none;box-shadow:none;border-radius:0;-webkit-appearance:none;appearance:none}#bw-prog .bw-prog-dicht:focus,#bw-prog .bw-prog-dicht:focus-visible{outline:none;box-shadow:none}#bw-prog .bw-prog-dicht:hover{opacity:.7}' +
        '#bw-prog .bw-prog-body{flex:1;overflow-y:auto;padding:0;overflow:hidden}' +
        '#bw-prog iframe{display:block;width:100%;border:0;height:100%;background:transparent}' +
        'html.bw-prog-open{overflow:hidden}' +
        // 4 dec 2026 (Dennis: Offerte-klik reageert traag): direct een laadscherm tot de widget er staat.
        '#bw-prog .bw-prog-body{position:relative}#bw-prog .bw-prog-laad{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#fff;color:#1a1a1a;font-size:16px;transition:opacity .25s ease;z-index:2}#bw-prog .bw-prog-laad.weg{opacity:0;pointer-events:none}#bw-prog .bw-prog-laad i{width:38px;height:38px;border:3px solid #eadfcd;border-top-color:#c68828;border-radius:50%;animation:bwdraai .8s linear infinite}@keyframes bwdraai{to{transform:rotate(360deg)}}';
      (document.head || document.documentElement).appendChild(s);
    }
    function sluit() {
      if (!ov) return;
      ov.classList.remove('open'); document.documentElement.classList.remove('bw-prog-open');
      var o = ov; ov = null; fr = null; doos = null;
      setTimeout(function () { try { o.remove(); } catch (x) {} }, 200);
      try { if (vorigeFocus && vorigeFocus.focus) vorigeFocus.focus(); } catch (x) {}
    }
    function open(id, titel, cat, klik) {
      css(); if (ov) sluit();
      vorigeFocus = document.activeElement;
      ov = document.createElement('div'); ov.id = 'bw-prog'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
      ov.innerHTML = '<div class="bw-prog-doos"><div class="bw-prog-kop"><span></span><button type="button" class="bw-prog-dicht" aria-label="Sluiten">&times;</button></div><div class="bw-prog-body"></div></div>';
      ov.querySelector('.bw-prog-kop span').textContent = titel || 'Arrangement';
      doos = ov.querySelector('.bw-prog-body');
      fr = document.createElement('iframe'); fr.title = titel || 'Arrangement'; fr.setAttribute('scrolling', 'auto'); fr.setAttribute('allow', 'payment');
      doos.appendChild(fr);
      ov.addEventListener('click', function (e) { if (e.target === ov) sluit(); });
      ov.querySelector('.bw-prog-dicht').addEventListener('click', sluit);
      document.body.appendChild(ov); document.documentElement.classList.add('bw-prog-open');
      requestAnimationFrame(function () { if (ov) ov.classList.add('open'); });
      try { ov.querySelector('.bw-prog-dicht').focus({ preventScroll: true }); } catch (x) {}
      var u = ORI + '/reserveren/widget?category=' + (cat || 'vergaderingen') + '&lang=nl&launcher=0&modal=1&inline=1&arrangement=' + id + '&ids=' + id + '&detail=1&breed=1' + (klik ? '&bwklik=' + klik : '');
      var laad = document.createElement('div'); laad.className = 'bw-prog-laad'; laad.innerHTML = '<i></i><span>Je arrangement wordt geladen</span>'; doos.appendChild(laad);
      var klaarLaad = function () { if (laad.classList.contains('weg')) return; laad.classList.add('weg'); setTimeout(function () { try { laad.remove(); } catch (x) {} }, 300); };
      fr.addEventListener('load', function () { setTimeout(klaarLaad, 150); }); setTimeout(klaarLaad, 12000);
      fr.setAttribute('src', u); // echte widget: alleen die toont het volledige programma

    }
    try { if (!document.querySelector('link[rel=preconnect][href="https://buswhisky.com"]')) { var pc = document.createElement('link'); pc.rel = 'preconnect'; pc.href = 'https://buswhisky.com'; (document.head || document.documentElement).appendChild(pc); } } catch (x) {}
    window.__bwVbProg = open; document.addEventListener('keydown', function (e) { if (ov && e.key === 'Escape') sluit(); });
    window.addEventListener('message', function (e) {
      if (!fr || e.source !== fr.contentWindow) return; var m = e.data || {}; if (!m.bwInline) return;
      // iframe scrollt zelf (100% hoogte); hoogteberichten van de widget negeren
    });
    // Capture op window: gaat voor de document-handler van Rosegaar (booking-widget.js) die #reserveren-links naar de pop-up stuurt.
    window.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // 2 dec 2026: ook de Offerte/Optie-knoppen op de arrangementpagina's (/vergaderen/<slug>, /bedrijfsuitjes/<slug>) openen op desktop de brede pop-up.
      var a = e.target && e.target.closest ? e.target.closest('.bw-arr a[href*="arrangement="], a[href^="#reserveren"][href*="arrangement="][href*="bwklik="]') : null; if (!a) return;
      var mm = (a.getAttribute('href') || '').match(/[?&]arrangement=(\d+)/); if (!mm) return;
      var hr = a.getAttribute('href') || '', kc = (hr.match(/[?&]category=([a-z]+)/) || [])[1] || '', kk = (hr.match(/[?&]bwklik=(optie|offerte)/) || [])[1] || '';
      var desktop = window.matchMedia('(min-width:1024px)').matches;
      meet(mm[1], desktop ? 'desktop' : 'mobiel');
      if (!desktop) return; // mobiel: gewone reserveerwidget, schermvullend
      e.preventDefault(); e.stopImmediatePropagation();
      var k = a.closest('.k'), h = k ? k.querySelector('h3') : null;
      open(mm[1], h ? h.textContent.trim() : '', kc, kk);
    }, true);
    // 2 dec 2026: oude activiteitpagina's (/activiteiten/<slug>, titel "Product", canonical naar de backend) gaan naar de nieuwe arrangementpagina.
    try {
      var OUD = {'12-uurs-vergaderarrangement-alles-inclusief':'/vergaderen/12-uurs-vergaderarrangement','24-uurs-arrangement-1-pers-kamer-alles-inclusief':'/vergaderen/24-uurs-vergaderarrangement','32-uurs-arrangement-1-pers-kamer-alles-inclusief':'/vergaderen/32-uurs-vergaderarrangement','48-uurs-arrangement-1-pers-kamer-alles-inclusief':'/vergaderen/48-uurs-vergaderarrangement','56-uurs-arrangement-1-pers-kamer-alles-inclusief':'/vergaderen/56-uurs-vergaderarrangement','lunch-laser-kleiduifschieten-whiskytour':'/bedrijfsuitjes/4x4-ecotrail-lunch-laser-kleiduifschieten-tour','4x4-ecotrail-middag':'/bedrijfsuitjes/4x4-ecotrail-middag','4x4-ecotrail-whiskytour-pubquiz-middag':'/bedrijfsuitjes/4x4-ecotrail-tour-pubquiz-middag','4x4-ecotrail-kleiduifschieten-whiskygames':'/bedrijfsuitjes/4x4-ecotrail-kleiduifschieten-weilandgames','4x4-ecotrail-kleiduifschieten-suppen-kanovaren':'/bedrijfsuitjes/4x4-ecotrail-kleiduifschieten-suppen-kanovaren','winterse-dropping-pubquiz-overnachting':'/bedrijfsuitjes/winterse-dropping-pubquiz-overnachting','4x4-ecotrail-laser-kleiduifschieten-pubquiz-avond':'/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-pubquiz-avond','4x4-ecotrail-laserkleiduifschieten-tour-whiskystokerij-pubquiz-overnachting':'/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-tour-stokerij-pubquiz-overnachting','laser-kleiduifschieten-middag':'/bedrijfsuitjes/laser-kleiduifschieten-middag','4x4-ecotrail-laser-kleiduifschieten-whisky-middag':'/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-tour-middag','suppen-kanovaren-fluisterboot':'/bedrijfsuitjes/suppen-kanovaren-fluisterboot','summer-event':'/bedrijfsuitjes/summer-event','4x4-ecotrail-overnachting':'/bedrijfsuitjes/4x4-ecotrail-overnachting','4x4-ecotrail-avond':'/bedrijfsuitjes/4x4-ecotrail-avond','lunch-4x4-ecotrail-whiskytour':'/bedrijfsuitjes/lunch-4x4-ecotrail-tour','whisky-4x4-weekend':'/bedrijfsuitjes/4x4-tour-weekend','weekend-actief-in-brabant':'/bedrijfsuitjes/weekend-actief-in-brabant','suppen-kanovaren-fluisterboot-overnachting':'/bedrijfsuitjes/suppen-kanovaren-fluisterboot-overnachting','4x4-ecotrail-whiskytour-pubquiz-avond':'/bedrijfsuitjes/4x4-ecotrail-tour-pubquiz-avond','whisky-weilandgames':'/bedrijfsuitjes/weilandgames','weilandgames':'/bedrijfsuitjes/weilandgames','ontdekkingstocht-door-brabant':'/bedrijfsuitjes/ontdekkingstocht-door-brabant'};
      var om = location.pathname.match(/^\/activiteiten\/([^\/]+)\/?$/);
      if (om && OUD[om[1]]) location.replace(OUD[om[1]] + location.hash);
      // Links naar die oude pagina's direct naar de nieuwe laten wijzen.
      var vervang = function () { [].forEach.call(document.querySelectorAll('a[href*="/activiteiten/"]'), function (x) { var hm = (x.getAttribute('href') || '').match(/\/activiteiten\/([^\/?#]+)\/?$/); if (hm && OUD[hm[1]]) x.setAttribute('href', OUD[hm[1]]); }); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vervang); else vervang();
    } catch (x) {}
  } catch (e) { try { console.warn('[BUS] kaart-programma visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_KAART_PROGRAMMA_20261201 =====
// ===== VISITBUS_OKER_20261203 (3 dec 2026, Dennis: "huisstijl hard bewaakt") =====
// Op visitbus.nl krijgen de vaste knoppen (Reserveren, cadeaubon, chat) dezelfde oker als de knoppen Offerte en Optie
// (#c68828, theme-primary van de site), met zwarte tekst en iconen (Dennis 3 dec 12:56). buswhisky.com houdt zijn eigen goud.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || document.getElementById('bw-vb-oker')) return;
    var s = document.createElement('style'); s.id = 'bw-vb-oker';
    s.textContent = 'html body #booking-widget .bw-launchers button,html body #bwChatKnop,html body #n8n-chat .chat-window-toggle{background:#c68828!important;background-color:#c68828!important;color:#000!important}html body #booking-widget .bw-launchers button svg,html body #booking-widget .bw-launchers button span,html body #bwChatKnop svg{color:#000!important}' +
      'html body #booking-widget .bw-launchers button:hover,html body #bwChatKnop:hover,html body #n8n-chat .chat-window-toggle:hover{background:#a8721f!important;background-color:#a8721f!important;color:#000!important}' +
      'html body #booking-widget .bw-spinner{border-top-color:#c68828!important}' +
      // 3 dec 2026: knoppen naar #bw-inline-aanbod (Alle arrangementen, Arrangementen) landen onder de vaste menubalk (85 px).
      'html #bw-inline-aanbod{scroll-margin-top:85px}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { try { console.warn('[BUS] oker visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_OKER_20261203 =====
// ===== VISITBUS_HOME_ZOEK_20261203 (3 dec 2026, Dennis: "zoekformulier weg" op de homepage) =====
// Het Rosegaar-zoekformulier "Ik ben op zoek naar" (form x-data=outingsForm) staat vast in het sjabloon van de homepage
// en is niet via WordPress of Drive-R uit te zetten; op visitbus.nl/ verbergen we het.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || document.getElementById('bw-vb-homezoek')) return;
    var p = location.pathname.replace(/\/+$/, '');
    if (p !== '' && p !== '/nl') return;
    var s = document.createElement('style'); s.id = 'bw-vb-homezoek';
    s.textContent = 'html body form[x-data^="outingsForm"]{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { try { console.warn('[BUS] homezoek visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_HOME_ZOEK_20261203 =====
// ===== VISITBUS_MIJN_20261216 (16 dec 2026, Dennis: visitbus-variant van de Mijn Heische Hoeve-link) =====
// visitbus.nl/mijn-reservering?h=..&id=..&cid=.. (ook /mijn-bus) (zelfde parameters als heischehoeve.com/mijn-offerte) toont de KMT-klantpagina
// in een iframe (name="bwmijn") binnen de visitbus-huisstijl. De pagina zelf is een Rosegaar-404 (dus nooit geindexeerd);
// dit blok vervangt de 404-inhoud. GTM-tag op heischehoeve.com (GTM-MT8TFMP) haalt binnen het iframe menu, logo, footer en
// knoppen weg, zet "Mijn Heische Hoeve" om naar "Mijn Reservering" en meldt de hoogte via postMessage {bwMijn:1,h}.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window) return;
    var p = location.pathname.replace(/\/+$/, '').replace(/^\/nl(?=\/)/, '');
    if (p !== '/mijn-reservering' && p !== '/mijn-bus' && p !== '/mijn-offerte') return;
    var q = new URLSearchParams(location.search);
    var h = q.get('h'), id = (q.get('id') || '').replace(/[^0-9]/g, ''), cid = (q.get('cid') || '').replace(/[^0-9]/g, '');
    if (!h || !id || document.getElementById('bw-mijn')) return;
    var src = 'https://www.heischehoeve.com/mijn-offerte?h=' + encodeURIComponent(h) + '&id=' + id + (cid ? '&cid=' + cid : '');
    try { document.title = 'Mijn Reservering | Bus Meetings & Events'; } catch (e) {}
    try { var m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m); } catch (e) {}
    var css = document.createElement('style');
    css.textContent =
      'html body .content > *:not(#bw-mijn){display:none!important}' +
      '#bw-mijn{background:#fff;padding:150px 16px 64px}' +
      '#bw-mijn .bw-mijn-in{max-width:960px;margin:0 auto}' +
      '#bw-mijn .bw-mijn-laad{display:flex;align-items:center;gap:12px;color:#555;font-size:15px;padding:40px 0}' +
      '#bw-mijn .bw-mijn-laad i{width:22px;height:22px;border:3px solid #e6dcc8;border-top-color:#B8862E;border-radius:50%;animation:bwmijnd .8s linear infinite}' +
      '@keyframes bwmijnd{to{transform:rotate(360deg)}}' +
      '#bw-mijn iframe{display:block;width:100%;height:900px;border:0;opacity:0;transition:opacity .2s}' +
      '#bw-mijn.klaar iframe{opacity:1}#bw-mijn.klaar .bw-mijn-laad{display:none}' +
      '@media (max-width:767px){#bw-mijn{padding-left:8px;padding-right:8px}}';
    (document.head || document.documentElement).appendChild(css);
    function bouw() {
      if (document.getElementById('bw-mijn')) return true;
      var c = document.querySelector('.content');
      if (!c) return false;
      var sec = document.createElement('section'); sec.id = 'bw-mijn';
      sec.innerHTML = '<div class="bw-mijn-in"><div class="bw-mijn-laad"><i></i><span>Je reservering wordt geladen…</span></div></div>';
      var f = document.createElement('iframe');
      f.name = 'bwmijn'; f.title = 'Mijn Reservering'; f.src = src; f.setAttribute('loading', 'eager');
      sec.firstChild.appendChild(f);
      c.insertBefore(sec, c.firstChild);
      // zwarte band achter de (transparante) visitbus-menubalk, hoogte = de header zelf
      function kop() {
        try {
          var k = document.querySelector('header .absolute'), hk = k ? Math.round(k.getBoundingClientRect().height) : 0;
          if (hk < 60 || hk > 400) hk = 120;
          sec.style.background = 'linear-gradient(#000 0,#000 ' + hk + 'px,#fff ' + hk + 'px)';
          sec.style.paddingTop = (hk + 40) + 'px';
        } catch (e) {}
      }
      kop(); setTimeout(kop, 600); window.addEventListener('resize', kop);
      var geladen = 0;
      f.addEventListener('load', function () {
        geladen++;
        if (geladen > 1) { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
        setTimeout(function () { sec.className = 'klaar'; }, 5000);
      });
      window.addEventListener('message', function (e) {
        try {
          if (!/^https:\/\/(www\.)?heischehoeve\.com$/i.test(e.origin)) return;
          var d = e.data || {};
          if (!d.bwMijn) return;
          var hh = Math.max(300, Math.min(20000, Number(d.h) || 0));
          if (hh) f.style.height = hh + 'px';
          sec.className = 'klaar';
        } catch (x) {}
      });
      return true;
    }
    if (!bouw()) {
      var t = 0, iv = setInterval(function () { if (bouw() || ++t > 60) clearInterval(iv); }, 100);
      document.addEventListener('DOMContentLoaded', bouw);
    }
  } catch (e) { try { console.warn('[BUS] mijn visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_MIJN_20261216 =====
// ===== VISITBUS_TEGELS_GELIJK_20261203 (3 dec 2026, Dennis: "zorg dat de tegels even groot zijn") =====
// Tegelparen (WP-layout two_blocks: grid lg:grid-cols-2 gap-16 met foto + tekstvak p-10) op visitbus.nl even hoog;
// het tekstvak vult de tegel en de knop staat in beide tegels onderaan.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || document.getElementById('bw-vb-tegels')) return;
    var g = 'html body .grid.lg\\:grid-cols-2.gap-16>div';
    var s = document.createElement('style'); s.id = 'bw-vb-tegels';
    s.textContent = g + '{display:flex;flex-direction:column}' + g + '>div.p-10{flex:1 1 auto;display:flex;flex-direction:column;align-items:flex-start}' + g + '>div.p-10>:last-child{margin-top:auto}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { try { console.warn('[BUS] tegels visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_TEGELS_GELIJK_20261203 =====
// ===== VISITBUS_REVIEWS_POSITIEF_20261203 (3 dec 2026, Dennis: "alleen positieve reviews"; Havé-Digitap, Eindhoven Airport en LEXCOM weg) =====
// 4 dec 2026 (Dennis: "op pagina B&B review over B&B, bedrijfsuitjes over bedrijfsuitjes etcetera"): het reviewgrid op visitbus.nl
// toont nu 3 willekeurige reviews per onderwerp van de pagina, uit reviews/google-positief.json (5 sterren, vb=true) en
// reviews/gastenboek.json (cijfer 10, KMT-gastenboek per arrangement). Vergaderen en bedrijfsuitjes uit het gastenboek
// (op arrangementnaam), B&B, restaurant en camper uit Google (op tekst). Te weinig voor een onderwerp: aanvullen met de mix.
// Lukt laden niet, dan het oude gedrag: de Drive-R-reviews filteren (geen n8n, alleen raw GitHub, 1 uur browsercache).
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || window.__bwVbReviews) return;
    window.__bwVbReviews = true;
    var UIT = /hav[eé]\s*-?\s*digitap|eindhoven\s*airport|lexcom/i;
    var NEE = /heische\s*hoeve|wh?[iy]s+h?k|whisy|bier|wijn|proe[fv]|borrel|drank|drinken|gedronken|cocktail|\bgin\b|tappen|shot|alcohol|tasting|brouwerij|dorstvlegel/i;
    var MIN = /min-?\s*punt|minpunt|verbeterpunt|vlekken|hygi|koud|klein|jammer|helaas|teleur|minder|slecht|klacht|matig|enigszins|kraak|vies|vuil|lawaai|te duur|gedateerd|kanttekening|niet (goed|schoon|lekker|warm)|\bmaar\b|echter|wel erg|alleen (was|de|het)|duurde|grote kant|ondanks|\bbut\b/i;
    // Zakelijke Google-reviews niet op de B&B- en restaurantpagina; reviews uit de lockdowntijd nergens.
    var ZAK = /bedrijf|collega|\bteam|afdeling|hackathon|personeel(s)?uit|vergader|wedding|bruiloft|trouw/i, OUD = /lockdown|corona|covid/i;
    var POS = ['border-gray-800 lg:pr-20 lg:border-r-2', 'border-gray-800 lg:px-20 lg:border-r-2', 'border-gray-800 lg:pl-20'];
    var BRON = 'https://raw.githubusercontent.com/dhurkmans716/buswhisky-data/main/reviews/';
    var T = {
      bb: /overnacht|ontbijt|kamer|weekend|nachtje|verblijf|\bbed\b|b&b|geslapen|slapen|hotel/i,
      restaurant: /restaurant|diner|gerecht|gangen|menu|chef|gegeten|eten|lunch/i,
      camper: /camper|camping/i,
      rondleiding: /rondleiding|\btour\b|stokerij|distilleerderij|\bgids\b/i
    };
    var pad = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
    var ONDERWERP = /vergader|heisessie|strategie/.test(pad) ? ['vergader'] :
      /overnachting/.test(pad) ? ['uitje_nacht', 'uitje'] :
      /bedrijfsuit|uitje|hele-dag|halve-dag|busvervoer|ochtend/.test(pad) ? ['uitje'] :
      /bed-breakfast|weekend|b-b|overnacht/.test(pad) ? ['bb'] :
      /restaurant|lunch|diner/.test(pad) ? ['restaurant'] :
      /camper/.test(pad) ? ['camper'] :
      /rondleiding|meer-bij-bus/.test(pad) ? ['rondleiding'] : ['mix'];
    function grids(doc) {
      var out = [];
      [].forEach.call(doc.querySelectorAll('h2,h3,h4'), function (h) {
        if (!/op google/i.test(h.textContent || '')) return;
        var c = h.closest('.container'); var g = c && c.querySelector('.grid');
        if (g) out.push(g);
      });
      return out;
    }
    function schoon(t) { return String(t || '').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim(); }
    function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    function goedTekst(t, n) { return !OUD.test(t) && t.length >= 50 && t.length <= 450 && !UIT.test(t) && !UIT.test(n) && !NEE.test(t) && !NEE.test(n) && !MIN.test(t); }
    function haalJson(f) {
      return fetch(BRON + f + '?h=' + Math.floor(Date.now() / 3600000), { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
    }
    function lijsten(g, gb) {
      var L = { vergader: [], uitje: [], uitje_nacht: [], bb: [], restaurant: [], camper: [], rondleiding: [], mix: [] }, gezien = {};
      function zetIn(k, it) { var s = it.naam.toLowerCase() + '|' + it.tekst.slice(0, 40); if (L[k].indexOf(it) < 0) L[k].push(it); if (!gezien[s]) { gezien[s] = 1; L.mix.push(it); } }
      ((gb && gb.reacties) || []).forEach(function (r) {
        if (!r || Number(r.cijfer) !== 10) return;
        var t = schoon(r.tekst), n = schoon(r.naam), a = String(r.arrangementNaam || '');
        if (!n || !goedTekst(t, n) || /bruiloft/i.test(a)) return;
        var it = { naam: n, tekst: t };
        if (/vergader|\d+-uurs/i.test(a)) zetIn('vergader', it);
        else { zetIn('uitje', it); if (/overnacht|weekend/i.test(a)) zetIn('uitje_nacht', it); }
      });
      ((g && g.reviews) || []).forEach(function (r) {
        if (!r || !r.vb) return;
        var t = schoon(r.tekst), n = schoon(r.naam);
        if (!n || !goedTekst(t, n)) return;
        var it = { naam: n, tekst: t }, hit = false;
        Object.keys(T).forEach(function (k) { if (T[k].test(t) && !(k === 'bb' && T.camper.test(t)) && !((k === 'bb' || k === 'restaurant') && ZAK.test(t))) { zetIn(k, it); hit = true; } });
        if (!hit) zetIn('mix', it);
      });
      return L;
    }
    function kies(L, max) {
      max = max || 3;
      var uit = [], s = {};
      function neem(arr) { schud(arr.slice()).forEach(function (it) { var k = it.naam + '|' + it.tekst.slice(0, 40); if (uit.length < max && !s[k]) { s[k] = 1; uit.push(it); } }); }
      if (ONDERWERP[0] === 'mix') {
        // Homepage: een zakelijke uitje-review, een vergaderreview en een B&B-review, daarna aanvullen.
        ['uitje', 'vergader', 'bb'].forEach(function (k) { var a = schud(L[k].slice()); for (var i = 0; i < a.length; i++) { var q = a[i].naam + '|' + a[i].tekst.slice(0, 40); if (!s[q]) { s[q] = 1; uit.push(a[i]); break; } } });
      } else ONDERWERP.forEach(function (k) { neem(L[k] || []); });
      neem(L.mix);
      return uit;
    }
    function bouwItem(it, i) {
      var d = document.createElement('div'); d.className = POS[i] || POS[2];
      var h = document.createElement('h5'); h.className = 'text-theme-primary !normal-case'; h.textContent = it.tekst;
      var a = document.createElement('div'); a.className = 'text-white pt-4 font-light'; a.textContent = it.naam;
      d.appendChild(h); d.appendChild(a); return d;
    }
    // Oude gedrag als terugval: Drive-R-reviews filteren en zo nodig de pagina opnieuw ophalen.
    function info(it) {
      var t = (it.querySelector('h5') || it).textContent || '';
      var a = ((it.querySelector('div') || {}).textContent || '').trim();
      return { t: t, a: a, ok: !!t.trim() && !UIT.test(a) && !UIT.test(t) && !NEE.test(t.replace(/Bus Whisky/gi, '')) && !NEE.test(a) && !MIN.test(t) };
    }
    function zet(g, items) {
      while (g.firstChild) g.removeChild(g.firstChild);
      items.slice(0, 3).forEach(function (it, i) { it.className = POS[i] || POS[2]; it.style.display = ''; g.appendChild(it); });
      var sec = g.closest('.bg-black') || g.closest('.container');
      if (sec) sec.style.display = items.length ? '' : 'none';
      g.style.visibility = '';
    }
    function terugval(g) {
      var goed = [], gezien = {};
      [].slice.call(g.children).forEach(function (it) { var i = info(it); gezien[i.a] = 1; if (i.ok) goed.push(it); });
      zet(g, goed);
      if (goed.length >= 3) return;
      var poging = 0;
      (function haal() {
        if (goed.length >= 3 || poging >= 3) { zet(g, goed); return; }
        poging++;
        fetch(location.pathname + '?bwr=' + Date.now() + poging, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (html) {
          var d = new DOMParser().parseFromString(html, 'text/html');
          grids(d).forEach(function (g2) {
            [].slice.call(g2.children).forEach(function (it) {
              var i = info(it); if (gezien[i.a]) return; gezien[i.a] = 1;
              if (i.ok && goed.length < 3) goed.push(document.importNode(it, true));
            });
          });
          zet(g, goed); haal();
        }).catch(function () { zet(g, goed); });
      })();
    }
    // 4 dec 2026 (Dennis: "filter"): het losse reviewblok (oker, kop "review", 1 review uit Drive-R) krijgt ook een review
    // uit dezelfde selectie; lukt dat niet, dan filteren we de Drive-R-review en verbergen het blok als die niet door de beugel kan.
    function singles(doc) {
      return [].filter.call(doc.querySelectorAll('.container'), function (c) { var f = c.firstElementChild; return f && /^\s*review\s*$/i.test(f.textContent || '') && c.querySelector('h3'); });
    }
    function zetSingle(c, it) {
      var h = c.querySelector('h3'), a = h && h.parentElement && h.parentElement.nextElementSibling;
      if (it) { h.textContent = it.tekst; if (a) a.textContent = it.naam; }
      else { var t = h ? h.textContent : '', n = a ? a.textContent : ''; if (!t.trim() || UIT.test(t) || UIT.test(n) || NEE.test(t.replace(/Bus Whisky/gi, '')) || MIN.test(t)) { var sec = c.closest('.bg-theme-primary') || c; sec.style.display = 'none'; } else if (a) a.textContent = n.split(' \u00b7 ')[0]; }
      c.style.visibility = '';
    }
    function run() {
      var gs = grids(document), ss = singles(document); if (!gs.length && !ss.length) return;
      ss.forEach(function (c) { c.style.visibility = 'hidden'; });
      gs.forEach(function (g) { g.style.visibility = 'hidden'; });
      var klaar = false;
      var stop = setTimeout(function () { if (klaar) return; klaar = true; gs.forEach(terugval); ss.forEach(function (c) { zetSingle(c, null); }); }, 4000);
      Promise.all([haalJson('google-positief.json').catch(function () { return null; }), haalJson('gastenboek.json').catch(function () { return null; })]).then(function (r) {
        if (klaar) return;
        var L = lijsten(r[0], r[1]), keus = kies(L, 3 + ss.length);
        if (keus.length < 3) throw 0;
        klaar = true; clearTimeout(stop);
        gs.forEach(function (g) { zet(g, keus.slice(0, 3).map(bouwItem)); g.setAttribute('data-bw-reviews', ONDERWERP.join(',')); });
        ss.forEach(function (c, i) { zetSingle(c, keus[3 + i] || null); });
      }).catch(function () { if (klaar) return; klaar = true; clearTimeout(stop); gs.forEach(terugval); ss.forEach(function (c) { zetSingle(c, null); }); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  } catch (e) { try { console.warn('[BUS] reviews visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_REVIEWS_POSITIEF_20261203 =====
// ===== VISITBUS_SEO_20261205 (5 dec 2026, Dennis: visitbus.nl strak voor SEO en GEO) =====
// Gestructureerde data (JSON-LD) op visitbus.nl: Organization/LocalBusiness op elke pagina, LodgingBusiness op /bed-breakfast,
// Restaurant op /restaurant, Campground op /camperplaatsen, Product met Offer (prijs excl. btw uit KMT) op de arrangementpagina's,
// FAQPage uit de FAQ-accordeon in de pagina en BreadcrumbList. Feiten alleen uit KMT, WordPress, canon.md en Google (beoordeling).
// Plus: lege alt-teksten van vaste sjabloonbeelden vullen met de paginakop.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || window.__bwVbSeo) return;
    window.__bwVbSeo = true;
    var BASIS = 'https://visitbus.nl';
    var ADRES = { '@type': 'PostalAddress', streetAddress: 'Heideweg 1A', postalCode: '5472 LC', addressLocality: 'Loosbroek', addressRegion: 'Noord-Brabant', addressCountry: 'NL' };
    var GEO = { '@type': 'GeoCoordinates', latitude: 51.6633478, longitude: 5.5145905 };
    var ORG = { '@type': ['Organization', 'LocalBusiness'], '@id': BASIS + '/#organisatie', name: 'Bus', url: BASIS + '/', telephone: '+31 413 229 153', email: 'info@buswhisky.com', address: ADRES, geo: GEO,
      sameAs: ['https://www.buswhisky.com/', 'https://maps.google.com/?cid=16051191501577863599'],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: 4.5, reviewCount: 467, bestRating: 5, worstRating: 1 } };
    var ARR = {"/bedrijfsuitjes/lunch-4x4-ecotrail-tour": ["Lunch, 4x4 Ecotrail en tour", 72.5, 4, 80], "/bedrijfsuitjes/4x4-ecotrail-lunch-laser-kleiduifschieten-tour": ["4x4 Ecotrail, lunch, laser kleiduifschieten en tour", 92.5, 4, 80], "/bedrijfsuitjes/laser-kleiduifschieten-middag": ["Laser kleiduifschieten, middag", 119.5, 4, 250], "/bedrijfsuitjes/suppen-kanovaren-fluisterboot": ["Suppen, kanovaren en fluisterboot", 119.5, 15, 150], "/bedrijfsuitjes/weilandgames": ["Weilandgames", 119.5, 20, 450], "/bedrijfsuitjes/4x4-ecotrail-avond": ["4x4 Ecotrail, avond", 129.5, 4, 250], "/bedrijfsuitjes/4x4-ecotrail-middag": ["4x4 Ecotrail, middag", 129.5, 4, 250], "/bedrijfsuitjes/4x4-ecotrail-tour-pubquiz-avond": ["4x4 Ecotrail, tour en pubquiz, avond", 149.5, 15, 120], "/bedrijfsuitjes/4x4-ecotrail-tour-pubquiz-middag": ["4x4 Ecotrail, tour en pubquiz, middag", 149.5, 15, 120], "/bedrijfsuitjes/ontdekkingstocht-door-brabant": ["Ontdekkingstocht door Brabant", 159.5, 15, 120], "/bedrijfsuitjes/summer-event": ["Summer event", 159.5, 70, 200], "/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-tour-middag": ["4x4 Ecotrail, laser kleiduifschieten en tour, middag", 169.5, 8, 120], "/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-pubquiz-avond": ["4x4 Ecotrail, laser kleiduifschieten en pubquiz, avond", 179.5, 15, 120], "/bedrijfsuitjes/4x4-ecotrail-kleiduifschieten-weilandgames": ["4x4 Ecotrail, kleiduifschieten en weilandgames", 209.5, 15, 450], "/bedrijfsuitjes/4x4-ecotrail-kleiduifschieten-suppen-kanovaren": ["4x4 Ecotrail, kleiduifschieten, suppen en kanovaren", 209.5, 15, 150], "/bedrijfsuitjes/winterse-dropping-pubquiz-overnachting": ["Winterse dropping, pubquiz en overnachting", 259.5, 20, 500], "/bedrijfsuitjes/4x4-ecotrail-overnachting": ["4x4 Ecotrail en overnachting", 269.5, 10, 100], "/bedrijfsuitjes/suppen-kanovaren-fluisterboot-overnachting": ["Suppen, kanovaren, fluisterboot en overnachting", 289.5, 15, 100], "/bedrijfsuitjes/4x4-ecotrail-laser-kleiduifschieten-tour-stokerij-pubquiz-overnachting": ["4x4 Ecotrail, laser kleiduifschieten, tour, pubquiz en overnachting", 309.5, 10, 100], "/bedrijfsuitjes/weekend-actief-in-brabant": ["Weekend actief in Brabant", 509.5, 15, 100], "/bedrijfsuitjes/4x4-tour-weekend": ["4x4 en tour weekend", 509.5, 15, 100], "/vergaderen/12-uurs-vergaderarrangement": ["12-uurs vergaderarrangement", 150, 5, 200], "/vergaderen/24-uurs-vergaderarrangement": ["24-uurs vergaderarrangement", 350, 5, 28], "/vergaderen/32-uurs-vergaderarrangement": ["32-uurs vergaderarrangement", 425, 5, 28], "/vergaderen/48-uurs-vergaderarrangement": ["48-uurs vergaderarrangement", 650, 5, 28], "/vergaderen/56-uurs-vergaderarrangement": ["56-uurs vergaderarrangement", 725, 5, 28]};
    var pad = location.pathname.replace(/\/+$/, '') || '/';
    function tekst(el) { return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim(); }
    function zet(id, obj) { var s = document.getElementById(id); if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id; document.head.appendChild(s); } s.textContent = JSON.stringify(obj); }
    function metaDesc() { var m = document.querySelector('meta[name="description"]'); return m ? m.getAttribute('content') : ''; }
    function beeld() { var m = document.querySelector('meta[property="og:image"]'); if (m && m.getAttribute('content')) return m.getAttribute('content'); var im = Array.prototype.filter.call(document.images, function (i) { return /\/(uploads|mediabank)\//.test(i.currentSrc || i.src) && !/\.svg/i.test(i.src); })[0]; return im ? (im.currentSrc || im.src) : BASIS + '/mediabank/images/logo_footer.svg'; }
    function bouw() {
      var g = [ORG];
      var url = BASIS + (pad === '/' ? '/' : pad);
      if (pad === '/bed-breakfast') g.push({ '@type': 'LodgingBusiness', '@id': BASIS + '/bed-breakfast#bb', name: 'B&B van Bus', url: url, parentOrganization: { '@id': ORG['@id'] }, address: ADRES, geo: GEO, telephone: ORG.telephone, numberOfRooms: 28, description: metaDesc() });
      if (pad === '/restaurant') g.push({ '@type': 'Restaurant', '@id': BASIS + '/restaurant#restaurant', name: 'Boerderijrestaurant van Bus', url: url, parentOrganization: { '@id': ORG['@id'] }, address: ADRES, geo: GEO, telephone: ORG.telephone, servesCuisine: ['Biologisch', 'Streekproducten'], acceptsReservations: true, priceRange: '€ 24,50 - € 69,50', description: metaDesc() });
      if (pad === '/camperplaatsen') g.push({ '@type': 'Campground', '@id': BASIS + '/camperplaatsen#camper', name: 'Camperplaats van Bus', url: url, parentOrganization: { '@id': ORG['@id'] }, address: ADRES, geo: GEO, telephone: ORG.telephone, priceRange: '€ 18,50 per nacht bij 2 personen', description: metaDesc() });
      var a = ARR[pad];
      if (a) g.push({ '@type': 'Product', '@id': url + '#arrangement', name: a[0], description: metaDesc(), brand: { '@type': 'Brand', name: 'Bus' }, image: beeld(), url: url,
        offers: { '@type': 'Offer', url: url, price: a[1].toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', eligibleQuantity: { '@type': 'QuantitativeValue', minValue: a[2], maxValue: a[3], unitText: 'personen' },
          priceSpecification: { '@type': 'UnitPriceSpecification', price: a[1].toFixed(2), priceCurrency: 'EUR', valueAddedTaxIncluded: false, referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'persoon' } }, seller: { '@id': ORG['@id'] } } });
      // FAQPage uit de accordeon
      var vragen = [];
      document.querySelectorAll('button[data-accordion-target]').forEach(function (b) { var q = tekst(b.querySelector('span') || b); var t = document.querySelector(b.getAttribute('data-accordion-target')); var ant = tekst(t); if (q && ant) vragen.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ant } }); });
      if (vragen.length) g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: vragen });
      // Breadcrumbs
      if (pad !== '/') {
        var delen = pad.split('/').filter(Boolean); var items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: BASIS + '/' }];
        var NAMEN = { bedrijfsuitjes: 'Bedrijfsuitjes', vergaderen: 'Vergaderen' };
        var h1 = tekst(document.querySelector('h1'));
        delen.forEach(function (d, i) { var laatste = i === delen.length - 1; items.push({ '@type': 'ListItem', position: i + 2, name: laatste ? (a ? a[0] : (h1 || d)) : (NAMEN[d] || d), item: BASIS + '/' + delen.slice(0, i + 1).join('/') }); });
        g.push({ '@type': 'BreadcrumbList', '@id': url + '#kruimelpad', itemListElement: items });
      }
      zet('bw-vb-ld', { '@context': 'https://schema.org', '@graph': g });
      // Lege alt-teksten van sjabloonbeelden
      var kop = tekst(document.querySelector('h1'));
      document.querySelectorAll('img:not([alt]),img[alt=""]').forEach(function (im) { var s = im.getAttribute('src') || ''; if (/logo/i.test(s)) im.setAttribute('alt', 'Bus'); else if (/\.svg(\?|$)/i.test(s)) { im.setAttribute('alt', ''); im.setAttribute('role', 'presentation'); } else if (kop) im.setAttribute('alt', kop + ' bij Bus in Loosbroek'); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bouw, { once: true }); else bouw();
    document.addEventListener('livewire:navigated', function () { pad = location.pathname.replace(/\/+$/, '') || '/'; bouw(); });
  } catch (e) { try { console.warn('[BUS] seo visitbus', e); } catch (x) {} }
})();
// ===== WIDGET_TOURLABELS_20261205 (Dennis 5 dec 2026): rondleidingen kort op 1 regel, dagen en tijden in de foto =====
(function () {
  try {
    if (window.__bwTourLabels) return; window.__bwTourLabels = 1;
    var L = {
      '42SA1mn': { t: 'Rondleiding Whiskystokerij 16.00', b: 'Dagelijks · 16.00 uur' },
      '79BAxWL': { t: 'Rondleiding Whiskystokerij 14.30', b: 'Za & zo · 14.30 uur' },
      'R9QCpTf': { t: 'Rondleiding Whiskystokerij 17.30', b: 'Vr · 17.30 uur' },
      '8qDW2f7': { b: 'Laatste zaterdag v.d. maand · 13.00 uur' },
      'VQqxkyQ': { b: '1e donderdag v.d. maand · 13.00 uur' },
      'PW7hBwF': { b: '1e maandag v.d. maand · 17.00 uur' }
    };
    var CSS = '.card .media{position:relative}.bw-dagtijd{position:absolute;left:10px;top:10px;z-index:3;background:rgba(0,0,0,.8);color:#fff;font:600 13px/1.25 Outfit,Arial,sans-serif;padding:6px 10px;border-radius:6px;letter-spacing:.01em;pointer-events:none;max-width:calc(100% - 20px)}.card h2.bw-tl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media(max-width:380px){.card h2.bw-tl{font-size:17px}}';
    function pas(d) {
      try {
        var kaarten = d.querySelectorAll('article.card[data-code]');
        if (!kaarten.length) return;
        if (!d.getElementById('bw-tl-css')) { var s = d.createElement('style'); s.id = 'bw-tl-css'; s.textContent = CSS; (d.head || d.documentElement).appendChild(s); }
        for (var i = 0; i < kaarten.length; i++) {
          var k = kaarten[i], l = L[k.getAttribute('data-code')]; if (!l) continue;
          if (l.t) { var h = k.querySelector('.body h2'); if (h && h.textContent !== l.t) { h.textContent = l.t; h.className = 'bw-tl'; } }
          if (l.b) { var m = k.querySelector('.media'); if (m && !m.querySelector('.bw-dagtijd')) { var sp = d.createElement('span'); sp.className = 'bw-dagtijd'; sp.textContent = l.b; m.insertBefore(sp, m.firstChild); } }
        }
      } catch (e) {}
    }
    function koppel(d) {
      if (!d || d.__bwTl) return; d.__bwTl = 1; pas(d);
      try { var wacht = 0; new MutationObserver(function () { if (wacht) return; wacht = 1; setTimeout(function () { wacht = 0; pas(d); }, 60); }).observe(d.documentElement, { childList: true, subtree: true }); } catch (e) {}
    }
    function scan() {
      try { if (document.querySelector('article.card[data-code]')) koppel(document); } catch (e) {}
      var fs = document.getElementsByTagName('iframe');
      for (var i = 0; i < fs.length; i++) { try { var d = fs[i].contentDocument; if (d && d.documentElement) { if (d.querySelector('article.card[data-code]')) koppel(d); } } catch (e) {} }
    }
    scan(); setInterval(scan, 800);
  } catch (e) {}
})();

// ===== VISITBUS_WIDGET_OFFERTE_20261201 (1 dec 2026, Dennis: akkoord publiceren widget visitbus) =====
// Offerte en beschikbaarheid op visitbus.nl via onze eigen widget in plaats van de rood/groen-kalender van Rosegaar:
// /activiteiten/<slug>/offerte toont de widget van dat arrangement met het formulier open (inline=1, bwklik=offerte of optie);
// "Bekijk beschikbaarheid" en de tab Beschikbaarheid gaan naar die pagina met het optieformulier.
// Een geslaagde aanvraag in de widget (postMessage bwConversie) wordt hier het GA4-event vraag_offerte_aan (G-0S69HE9T00).
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window) return;
    if (window.__bwVbWidgetOfferte) return; window.__bwVbWidgetOfferte = 1;
    var gemeld = {};
    window.addEventListener('message', function (e) {
      var m = e.data || {}; if (!m.bwConversie) return;
      if (!/^https:\/\/(www\.)?buswhisky\.com$/.test(e.origin) && e.origin !== 'null') return;
      var sleutel = m.bwConversie + '|' + m.id + '|' + Math.floor(Date.now() / 10000); if (gemeld[sleutel]) return; gemeld[sleutel] = 1;
      var p = { bron: 'bus-widget', soort: m.bwConversie, content_category: m.cat || '', content_id: m.id || '', aantal_personen: m.pax || 0 };
      try { if (typeof window.gtag === 'function') window.gtag('event', 'vraag_offerte_aan', p); else (window.dataLayer = window.dataLayer || []).push(function () { return arguments; }('event', 'vraag_offerte_aan', p)); } catch (x) {}
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'bus_me_' + m.bwConversie, bus_category: m.cat || '', bus_product_id: m.id || '', bus_pax: m.pax || null }); } catch (x) {}
      try { if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_category: m.cat || '' }); } catch (x) {}
    });
    var S={18522570:'lunch-4x4-ecotrail-whiskytour',20327328:'lunch-laser-kleiduifschieten-whiskytour',19617961:'laser-kleiduifschieten-middag',19310420:'suppen-kanovaren-fluisterboot',
960185:'whisky-weilandgames',18712057:'4x4-ecotrail-avond',20275497:'4x4-ecotrail-middag',18212800:'4x4-ecotrail-whiskytour-pubquiz-avond',20275419:'4x4-ecotrail-whiskytour-pubquiz-middag',
67674:'ontdekkingstocht-door-brabant',18985953:'summer-event',19617909:'4x4-ecotrail-laser-kleiduifschieten-whisky-middag',19893479:'4x4-ecotrail-laser-kleiduifschieten-pubquiz-avond',
19972945:'4x4-ecotrail-kleiduifschieten-whiskygames',19972803:'4x4-ecotrail-kleiduifschieten-suppen-kanovaren',19893954:'winterse-dropping-pubquiz-overnachting',
18795159:'4x4-ecotrail-overnachting',18361936:'suppen-kanovaren-fluisterboot-overnachting',19638837:'4x4-ecotrail-laserkleiduifschieten-tour-whiskystokerij-pubquiz-overnachting',
18385479:'weekend-actief-in-brabant',18494490:'whisky-4x4-weekend',961017:'de-whisky-weilandgames-overnachting',17793283:'12-uurs-vergaderarrangement-alles-inclusief',
17793235:'24-uurs-arrangement-1-pers-kamer-alles-inclusief',17793261:'32-uurs-arrangement-1-pers-kamer-alles-inclusief',17796664:'48-uurs-arrangement-1-pers-kamer-alles-inclusief',
17796744:'56-uurs-arrangement-1-pers-kamer-alles-inclusief'};
    var pad = location.pathname.replace(/\/+$/, ''), mm = pad.match(/^\/activiteiten\/([^\/]+)(\/offerte)?$/); if (!mm) return;
    var id = null; for (var k in S) if (S[k] === mm[1]) id = k; if (!id) return;
    var cat = /^1779/.test(id) ? 'vergaderingen' : 'bedrijfsuitjes';
    // 1 dec 2026 (Dennis): prijzen bij vergaderingen en bedrijfsuitjes zijn excl. BTW; de Rosegaar-template zet er vast "incl. BTW" bij.
    (function () {
      function fix(root) {
        try {
          var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT), n, lijst = [];
          while ((n = w.nextNode())) if (/\bincl\.?\s*btw\b/i.test(n.nodeValue)) lijst.push(n);
          lijst.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/\b(i)ncl(\.?\s*)(btw)\b/gi, function (a, i, s2, b) { return (i === 'I' ? 'E' : 'e') + 'xcl' + s2 + b; }); });
        } catch (x) {}
      }
      function go() { fix(document.body); try { new MutationObserver(function () { fix(document.body); }).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (x) {} }
      if (document.body) go(); else document.addEventListener('DOMContentLoaded', go, { once: true });
    })();
    if (!mm[2]) {
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
        var h = a.getAttribute('href') || '', besch = /#product-availability$/.test(h), off = /\/activiteiten\/[^\/?#]+\/offerte(\?|#|$)/.test(h);
        if (!besch && !off) return;
        e.preventDefault(); e.stopImmediatePropagation();
        location.href = '/activiteiten/' + mm[1] + '/offerte' + (besch ? '?bw=optie' : '');
      }, true);
      return;
    }
    var kl = /(^|[?&])bw=optie(&|$)/.test(location.search) ? 'optie' : 'offerte', fr = null, ORI = 'https://buswhisky.com';
    var st = document.createElement('style'); st.textContent = '[x-data^="quoteWizard"]{display:none!important}#bw-vb-offerte{background:#F7F4EE}#bw-vb-offerte .bw-terug{display:inline-block;margin:0 0 14px;font-size:14px;color:#1d1d1b;text-decoration:underline}';
    (document.head || document.documentElement).appendChild(st);
    function bouw() {
      if (document.getElementById('bw-vb-offerte')) return true;
      var wiz = document.querySelector('[x-data^="quoteWizard"]'); if (!wiz || !wiz.parentElement) return false;
      var w = document.createElement('div'); w.id = 'bw-vb-offerte';
      w.innerHTML = '<div class="container pt-8 pb-16"><a class="bw-terug" href="/activiteiten/' + mm[1] + '">&lsaquo; Terug naar het arrangement</a></div>';
      fr = document.createElement('iframe'); fr.title = 'Offerte aanvragen'; fr.setAttribute('scrolling', 'no'); fr.setAttribute('allow', 'payment');
      fr.style.cssText = 'display:block;width:100%;border:0;height:1100px;min-height:500px;background:transparent;overflow:hidden';
      var u = ORI + '/reserveren/widget?category=' + cat + '&lang=nl&launcher=0&modal=1&inline=1&arrangement=' + id + '&ids=' + id + '&detail=1&bwklik=' + kl;
      fr.src = u;
      w.firstChild.appendChild(fr); wiz.parentElement.insertBefore(w, wiz);
      return true;
    }
    window.addEventListener('message', function (e) {
      if (!fr || e.source !== fr.contentWindow) return; var m = e.data || {}; if (!m.bwInline) return;
      if (m.h > 200) fr.style.height = Math.ceil(m.h) + 'px';
      if (typeof m.top === 'number') { var y = fr.getBoundingClientRect().top + window.scrollY + m.top - 110; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
    });
    function start() { if (bouw()) return; var n = 0, iv = setInterval(function () { if (bouw() || ++n > 40) clearInterval(iv); }, 250); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  } catch (e) { try { console.warn('[BUS] widget-offerte visitbus', e); } catch (x) {} }
})();
// ===== einde VISITBUS_WIDGET_OFFERTE_20261201 =====

// ===== FOOTER_FANZONE_20261201 =====
// 1 dec 2026 (Dennis): het nieuwsbriefblok in de footer van buswhisky.com ("Informeer mij als eerste over nieuwe releases")
// promoot voortaan de Bus Fanzone. Fans krijgen de mails toch (fanzone en nieuwsbrief zijn gekoppeld) plus EUR 10 welkomsttegoed
// via de websiteaanmelding (bron=deel). De footer zelf zit in het Rosegaar-sjabloon; we vervangen alleen de inhoud van
// #footer-newsletter, alleen op Nederlandstalige pagina's (de fanzone is Nederlandstalig). Ingelogde fan: knop naar de fanzone.
(function () {
  try {
    if (window.top !== window || !/(^|[.])buswhisky[.]com$/i.test(location.hostname)) return;
    if (/^\/(en|de|fr|es|it)(\/|$)/i.test(location.pathname)) return;
    var SIGN = 'https://buswhisky.com/?fanzone=1&aanmelden=1&bron=deel', MIJN = 'https://buswhisky.com/?fanzone=1';
    function fan() { try { return /^[A-Za-z0-9_-]{30,80}$/.test(localStorage.getItem('busFzSess') || ''); } catch (e) { return false; } }
    function bouw() {
      var b = document.getElementById('footer-newsletter'); if (!b) return false;
      if (b.getAttribute('data-bus-fz') === '1') return true;
      var f = fan();
      b.setAttribute('data-bus-fz', '1');
      if (!f && window.__busFzAanmeld) {
        // 2 dec 2026 (Dennis): invoervelden meteen in de footer, zoals bij de oude nieuwsbrief.
        b.innerHTML = '<p class="text-theme-grey-lightest text-3xl font-heading pb-3 uppercase">Word fan en krijg &euro; 10 tegoed</p>'
          + '<p class="text-theme-grey-lightest text-lg" style="opacity:.9;margin-bottom:18px">Als fan hoor je als eerste over nieuwe releases en bestel je ze 48 uur eerder. Plus The House of Bus, Bus Magazine en je eigen flessenwand.</p>'
          + '<div data-bus-fz-form="1"></div>';
        window.__busFzAanmeld(b.querySelector('[data-bus-fz-form]'), { plek: 'footer', bron: 'deel' });
        return true;
      }
      b.innerHTML = '<style>#footer-newsletter .bfz-r{align-items:stretch}@media(min-width:768px){#footer-newsletter .bfz-r{align-items:flex-end}}</style>'
        + '<div class="bfz-r flex flex-col md:flex-row gap-5">'
        + '<div style="flex:1 1 auto;min-width:0;width:100%"><p class="text-theme-grey-lightest text-3xl font-heading pb-3 uppercase">'
        + (f ? 'Welkom terug in de Bus Fanzone' : 'Word fan en krijg &euro; 10 tegoed') + '</p>'
        + '<p class="text-theme-grey-lightest text-lg" style="opacity:.9">'
        + (f ? 'Je tegoed, nieuwe releases 48 uur eerder, The House of Bus en je eigen flessenwand staan voor je klaar.'
             : 'Als fan hoor je als eerste over nieuwe releases en bestel je ze 48 uur eerder. Plus The House of Bus, Bus Magazine en je eigen flessenwand.')
        + '</p></div>'
        + '<a href="' + (f ? MIJN : SIGN) + '" class="button button-primary font-heading" style="display:inline-flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;min-width:260px;padding:0 24px" data-bus-fz-footer="1">'
        + (f ? 'Naar mijn fanzone' : 'Word fan en krijg &euro; 10') + '</a></div>';
      try { var a = b.querySelector('a'); a.addEventListener('click', function () { try { if (window.gtag) gtag('event', 'bw_footer_fanzone', { bw_fan: f ? 'ja' : 'nee' }); } catch (x) {} }); } catch (e) {}
      return true;
    }
    function start() { if (bouw()) return; var n = 0, iv = setInterval(function () { if (bouw() || ++n > 40) clearInterval(iv); }, 250); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
    setTimeout(function () { var b = document.getElementById('footer-newsletter'); if (b && b.getAttribute('data-bus-fz') !== '1') bouw(); }, 4000);
  } catch (e) { try { console.warn('[BUS] footer fanzone', e); } catch (x) {} }
})();
// ===== einde FOOTER_FANZONE_20261201 =====

// ===== BUSWHISKY_INLINE_AANBOD_20261205 (5 dec 2026, Dennis: "akkoord publiceren", geen verlies van SEO/GEO, zwart blijft zwart) =====
// buswhisky.com/bedrijfsuitjes-events, /vergaderen, /bed-breakfast-brabant-whiskystokerij en /tours-tastings-workshops (alleen NL): direct onder de header het arrangementenoverzicht zoals op
// visitbus.nl (inline=1, lokaal gebouwd zonder n8n-run, filters en sortering op prijs), maar in de zwarte huisstijl van
// buswhisky.com met goud (#C7A225), zodat het duidelijk afwijkt van het witte visitbus.nl.
// SEO/GEO: er verdwijnt NIETS uit de pagina. Alle teksten, koppen, FAQ, JSON-LD en links blijven staan. Het overzicht komt er
// alleen bij. De vaste prijs- en tevredenheidsregels in de bestaande arrangementblokken worden gelijkgetrokken met de live
// productlijst (zelfde bron als de widget), zodat pagina en widget nooit meer verschillende prijzen tonen.
// Desktop: Lees meer, Offerte, Optie en "Bekijk compleet programma" openen een brede zwarte pop-up met programma en formulier.
// Mobiel: Lees meer opent dezelfde pop-up schermvullend; Offerte/Optie openen het formulier in het overzicht zelf;
// de gewone reserveerwidget (pop-up) verandert niet.
// Meting: geslaagde aanvraag (bwConversie) wordt GA4 vraag_offerte_aan + dataLayer bus_me_<soort> + Meta Lead.
(function () {
  try {
    if (!/(^|\.)buswhisky\.com$/i.test(location.hostname) || window.top !== window || window.__bwBwInline) return;
    var pad = location.pathname.replace(/\/+$/, '').toLowerCase();
    var B = 'bedrijfsuitjes', V = 'vergaderingen';
    var OLM = '18522570,20327328,19972945', HD = '67674,19972803,18522570,20327328,19972945',
      MA = '19617961,19310420,960185,18712057,20275497,18212800,20275419,18985953,19617909,19893479',
      OV = '19893954,18795159,18361936,19638837,18385479,18494490,961017', TYP = 'o:' + OLM + ';m:' + MA + ';h:' + HD + ';n:' + OV;
    var BB = '8k2E2xk,BUS-WINTERWEEKEND-ZA-2026,RJxp2qM,BUS-WINTERWEEKEND-ZO-2026,8xaX6xY,5qXESKN,9v16vHU,Ltnx4j2,G4353Cd,RYD4wmp,CfXFwbt,DCvKFbD,5P5MjqZ,VJS1PKA,VJS1PKD';
    var P = { '/bedrijfsuitjes-events': [B, '&filter=1&sort=prijs&typen=' + encodeURIComponent(TYP)], '/vergaderen': [V, ''], '/bed-breakfast-brabant-whiskystokerij': ['bb', '&ids=' + BB], '/tours-tastings-workshops': ['tours', '&ids=42SA1mn,79BAxWL,R9QCpTf,8qDW2f7,VQqxkyQ,PW7hBwF,Uc6FXYq,Fc7ZW1'] };
    var c = P[pad]; if (!c) return;
    if ((document.documentElement.lang || 'nl').toLowerCase().slice(0, 2) !== 'nl') return;
    if (typeof window.__bwVbZet !== 'function') return;
    window.__bwBwInline = 1;
    var ORI = location.origin, G = '#C7A225', GH = '#d9b43a';
    // Zwarte huisstijl IN de widget (lokaal gebouwd in srcdoc, of de echte widget op hetzelfde domein).
    var DK = [
      'html,body,html.bw-inline,html.bw-inline body,html.bw-inline main.app,html.bw-inline .app{background:transparent!important;color:#f3efe7!important}',
      'html.bw-inline body,html.bw-inline button,html.bw-inline input,html.bw-inline select,html.bw-inline textarea{color-scheme:dark}',
      'html.bw-inline #cards>.card,html.bw-inline .card{background:#141414!important;border:1px solid #2b2b2b!important;color:#f3efe7!important;box-shadow:none!important}',
      'html.bw-inline #cards>.card:hover{border-color:' + G + '!important}',
      'html.bw-inline .card h1,html.bw-inline .card h2,html.bw-inline .card h3,html.bw-inline .card h4,html.bw-inline .card .title,html.bw-inline .card .name{color:#fff!important;font-family:Oswald,"Arial Narrow",sans-serif!important;letter-spacing:.02em}',
      'html.bw-inline .card p,html.bw-inline .card .desc,html.bw-inline .card .tx,html.bw-inline .card li,html.bw-inline .card span,html.bw-inline .card div{color:inherit}',
      'html.bw-inline .card .bw-min,html.bw-inline .card .bw-min .mi,html.bw-inline .bw-min svg{color:' + G + '!important;fill:' + G + '!important}',
      'html.bw-inline .card .muted,html.bw-inline .card small,html.bw-inline .bw-recent .rm{color:#b9b2a6!important}',
      'html.bw-inline .price,html.bw-inline .price .now{background:' + G + '!important;color:#000!important}',
      'html.bw-inline a,html.bw-inline .bw-me-more,html.bw-inline .bw-rv-meer{color:' + G + '!important}',
      'html.bw-inline .bw-me-actions button:first-child,html.bw-inline .bw-rv-acts .rv-off,html.bw-inline button.book,html.bw-inline .book button,html.bw-inline button[type=submit]{background:' + G + '!important;border-color:' + G + '!important;color:#000!important}',
      'html.bw-inline .bw-me-actions button:first-child:hover,html.bw-inline .bw-rv-acts .rv-off:hover,html.bw-inline button[type=submit]:hover{background:' + GH + '!important}',
      'html.bw-inline .bw-me-actions button+button,html.bw-inline .bw-rv-acts .rv-opt{background:transparent!important;border-color:#f3efe7!important;color:#f3efe7!important}',
      'html.bw-inline .bw-me-actions button+button:hover,html.bw-inline .bw-rv-acts .rv-opt:hover{border-color:' + G + '!important;color:' + G + '!important}',
      'html.bw-inline input,html.bw-inline select,html.bw-inline textarea,html.bw-inline .filter,html.bw-inline .bw-sel-top,html.bw-inline .bw-inl-fil select,html.bw-inline .bw-inl-fil input{background:#1c1c1c!important;border-color:#3a3a3a!important;color:#f3efe7!important}',
      'html.bw-inline label,html.bw-inline .bw-inl-fil,html.bw-inline .bw-inl-fil label{color:#d8d2c6!important}',
      'html.bw-inline .bw-inl-fil{background:#101010!important;border-color:#2b2b2b!important}',
      'html.bw-inline .bus-cal,html.bw-inline #busCal,html.bw-inline .bw-mec{background:#161616!important;color:#f3efe7!important;border-color:#2b2b2b!important}',
      'html.bw-inline .cal-day{color:#f3efe7}html.bw-inline .cal-day.selected{background:' + G + '!important;color:#000!important}',
      'html.bw-inline .bw-recent,html.bw-inline .bw-rev,html.bw-inline .bw-prog,html.bw-inline .bw-warn{background:#1a1a1a!important;color:#e9e3d8!important;border-color:#2b2b2b!important}',
      'html.bw-inline .bw-powered{display:none!important}',
      'html.bw-inline #cards>.card .body h2,html.bw-inline #cards>.card .body h3,html.bw-inline #cards>.card h2,html.bw-inline .bw-me-card h2{color:#fff!important}',
      'html.bw-inline .bw-bb-fil button{background:transparent!important;color:#f3efe7!important;border-color:#5a5a5a!important}html.bw-inline .bw-bb-fil button.aan,html.bw-inline .bw-bb-fil button:hover{background:' + G + '!important;border-color:' + G + '!important;color:#000!important}',
      'html.bw-inline .bw-reserveer,html.bw-inline button.bw-reserveer{background:' + G + '!important;border-color:' + G + '!important;color:#000!important}',
      'html.bw-inline .arrangement-description,html.bw-inline .arrangement-description strong,html.bw-inline .arrangement-description p{color:#d8d2c6!important}html.bw-inline .arrangement-description strong.bw-tijd,html.bw-inline .arrangement-description .bw-tijd{color:#c68828!important;font-weight:700!important}html.bw-inline .discount-toggle,html.bw-inline .bw-nix18-note{color:#b9b2a6!important}',
      'html.bw-inline .tm,html.bw-inline .bw-prog .tm,html.bw-inline .bw-prog b{color:' + G + '!important}',
      'html.bw-inline body:not(#bwx):not(#bwy):not(#bwz),html.bw-inline.bus-modal body:not(#bwx):not(#bwy):not(#bwz),html.bw-inline:not(#bwx):not(#bwy):not(#bwz){background:transparent!important}',
      'html.bw-inline #cards>.card p,html.bw-inline #cards>.card .desc{color:#cfc8bc!important}',
      'html.bw-breed body:not(#bwx):not(#bwy):not(#bwz){background:#101010!important}',
      'html.bw-inline .bw-tev-tot b,html.bw-inline .bw-tev-rij b{color:#fff!important}html.bw-inline .bw-me-cancel{color:#b9b2a6!important}',
      'html.bw-inline .bw-mec-trigger,html.bw-inline .bw-mec-trigger:hover{background:#1c1c1c!important;border-color:#3a3a3a!important;color:#f3efe7!important}',
      'html.bw-inline .bw-breed-aside{background:#161616!important;border-color:#2b2b2b!important;color:#f3efe7!important}',
      'html.bw-inline .bw-breed-aside *{border-color:#2b2b2b}html.bw-inline .bw-tev-balk{background:#2b2b2b!important}html.bw-inline .bw-tev-balk i{background:' + G + '!important}',
      'html.bw-inline #cards>.card .bw-me-more,html.bw-inline #cards>.card .bw-me-more:hover,html.bw-inline #cards>.card .bw-rv-meer{color:' + G + '!important}'
    ].join('');
    window.__bwInlineCss = DK;
    // 5 dec 2026 (Dennis): borrelen krijgt een wijnglas in plaats van mes en vork (alleen buswhisky.com; visitbus blijft zonder drankiconen).
    function ICO(d) {
      var W = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 22h8"></path><path d="M7 10h10"></path><path d="M12 15v7"></path><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"></path></svg>', R = /borrel|open bar|drankje/i, tik = 0;
      function zet() { [].forEach.call(d.querySelectorAll('li'), function (li) { if (li.getAttribute('data-bw-wijn')) return; var s = null, v = null; [].forEach.call(li.children, function (k) { if (k.tagName === 'SPAN' && !s) s = k; if (k.tagName.toLowerCase() === 'svg' && !v) v = k; }); if (!s || !v || !R.test(s.textContent || '')) return; li.setAttribute('data-bw-wijn', '1'); v.outerHTML = W; }); }
      zet(); try { new MutationObserver(function () { clearTimeout(tik); tik = setTimeout(zet, 40); }).observe(d.documentElement, { childList: true, subtree: true }); } catch (e) {}
    }
    // 5 dec 2026 (Dennis: "maak de tegels uniform qua opbouw: tijden, lengte tour, beschikbaar"): rondleidingen, proeverij,
    // workshops en events krijgen dezelfde regel met dagen (of datum), starttijd en duur uit de snapshot; tijd en dagen
    // verdwijnen uit de titel en de losse "Beschikbaar vanaf"-label op de foto vervalt.
    var TMAP = {};
    function TM(d, M) {
      var IC = { kal: '<rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18"></path>', klok: '<circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path>', duur: '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"></path>' };
      var css = d.createElement('style'); css.textContent = '.bw-tm-rij{display:flex;flex-wrap:wrap;gap:4px 14px;margin:2px 0 6px;font-size:14px;font-weight:600;color:#C7A225}.bw-tm-rij span{display:inline-flex;align-items:center;gap:5px}.bw-tm-rij svg{width:15px;height:15px;stroke:#C7A225;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#cards>.card[data-bw-tm] .bw-bb-min{display:none!important}#cards>.card[data-bw-tm] .availability-tag{display:none!important}.card .media{position:relative}.bw-dagtijd{position:absolute;left:10px;top:10px;z-index:3;background:rgba(0,0,0,.82);color:#fff;font:600 13px/1.25 Outfit,Arial,sans-serif;padding:6px 10px;letter-spacing:.01em;pointer-events:none;max-width:calc(100% - 20px)}'; (d.head || d.documentElement).appendChild(css);
      var tik = 0;
      function zet() { [].forEach.call(d.querySelectorAll('#cards>.card,.card.bw-breed-hoofd'), function (c) { var code = c.getAttribute('data-code') || c.getAttribute('data-id') || '', m = M[code]; if (!m || c.getAttribute('data-bw-tm')) return;
        if (m.weg && !c.classList.contains('bw-breed-hoofd')) { c.style.setProperty('display', 'none', 'important'); c.setAttribute('data-bw-tm', '1'); return; }
        var bd = c.querySelector(':scope>.body') || c, h = bd.querySelector('h2'); if (!h) return; c.setAttribute('data-bw-tm', '1');
        h.textContent = String(h.textContent || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+\d{1,2}[:.]\d{2}\s*$/, '').trim();
        if (m.titel) h.textContent = m.titel; // 5 dec 2026 (Dennis): rondleidingen met tijd in de titel, zonder Bus, op 1 regel
        try { var md = c.querySelector('.media'), bt = [m.dg ? m.dg.charAt(0).toUpperCase() + m.dg.slice(1) : '', m.tijd].filter(Boolean).join(' · '); if (md && bt && !md.querySelector('.bw-dagtijd')) { var bs = d.createElement('span'); bs.className = 'bw-dagtijd'; bs.textContent = bt; md.insertBefore(bs, md.firstChild); } } catch (x) {}
        var r = d.createElement('div'); r.className = 'bw-tm-rij';
        [['kal', m.dg], ['klok', m.tijd], ['duur', m.duur]].forEach(function (x) { if (!x[1]) return; var s = d.createElement('span'); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[x[0]] + '</svg>'; var e = d.createElement('em'); e.style.fontStyle = 'normal'; e.textContent = x[1]; s.appendChild(e); r.appendChild(s); });
        h.after(r); });
        // 5 dec 2026 (Dennis): vaste volgorde, workshops direct onder de rondleidingen (het overzicht sorteert anders op prijs)
        try { var O = M.__orde, bx = d.getElementById('cards'); if (O && bx) [].forEach.call(bx.children, function (x) { if (!x.classList || !x.classList.contains('card')) return; var i = O.indexOf(x.getAttribute('data-code') || x.getAttribute('data-id') || ''), v = String(i < 0 ? 99 : i); if (x.style.order !== v) x.style.order = v; }); } catch (x) {} }
      zet(); try { new MutationObserver(function () { clearTimeout(tik); tik = setTimeout(zet, 40); }).observe(d.documentElement, { childList: true, subtree: true }); } catch (e) {}
    }
    function meta(snap) {
      var DG = ['', 'ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], MD = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
      (snap && snap.experiences || []).forEach(function (s) { var e = s.engine || {}, code = String(s.service_code || ''); if (!code) return;
        var wd = (s.week_days || []).slice().sort(), dg = '';
        if (s.local_start_date && s.local_start_date === s.local_end_date) { var p = s.local_start_date.split('-'); dg = (+p[2]) + ' ' + MD[+p[1] - 1] + ' ' + p[0]; }
        else if (wd.length === 7) dg = 'dagelijks';
        else if (wd.length >= 3 && wd[wd.length - 1] - wd[0] === wd.length - 1) dg = DG[wd[0]] + ' t/m ' + DG[wd[wd.length - 1]];
        else dg = wd.map(function (x) { return DG[x]; }).join(' & ');
        var t = String(e.start_time || ''), tijd = /^\d{1,2}:\d{2}$/.test(t) ? t.replace(':', '.') + ' uur' : '';
        var m = Number(e.duration_min || s.duration || 0), duur = !m ? '' : m < 120 ? m + ' min' : String(Math.round(m / 30) / 2).replace('.', ',') + ' uur';
        var weg = !!(s.local_end_date && s.local_end_date < new Date(Date.now() + 36e5).toISOString().slice(0, 10)); // datum voorbij: tegel niet tonen
        TMAP[code] = { dg: dg, tijd: tijd, duur: duur, weg: weg };
        var OV = { '42SA1mn': { titel: 'Rondleiding Whiskystokerij 16.00' }, '79BAxWL': { titel: 'Rondleiding Whiskystokerij 14.30' }, 'R9QCpTf': { titel: 'Rondleiding Whiskystokerij 17.30' }, '8qDW2f7': { dg: 'laatste zaterdag v.d. maand' }, 'VQqxkyQ': { dg: '1e donderdag v.d. maand' }, 'PW7hBwF': { dg: '1e maandag v.d. maand' }, 'Fc7ZW1': { dg: 'laatste woensdag v.d. maand' } }[code];
        if (OV) Object.keys(OV).forEach(function (k) { TMAP[code][k] = OV[k]; }); });
      TMAP.__orde = ['42SA1mn', '79BAxWL', 'R9QCpTf', '8qDW2f7', 'VQqxkyQ', 'PW7hBwF', 'Fc7ZW1', 'Uc6FXYq'];
      if (c[0] === 'tours') window.__bwInlineJs = '(' + ICO.toString() + ')(document);(' + TM.toString() + ')(document,' + JSON.stringify(TMAP).replace(/</g, '\\x3c') + ');' + LEESJS;
    }
    // 5 dec 2026 (Dennis: "als ik de pop-up sluit krijg ik een rare pagina"): Lees meer bij rondleidingen en B&B klapte de tegel
    // in het overzicht zelf open tot een witte detailpagina, naast de pop-up. Nu opent Lees meer alleen de pop-up.
    function LEES(d, cb) {
      d.addEventListener('click', function (e) {
        var t = e.target; if (!t || !t.closest) return; var b = t.closest('button,a,[role=button],input,select,textarea,label,form');
        var k = t.closest('#cards>.card'); if (!k || k.classList.contains('bw-breed-hoofd')) return;
        // 5 dec 2026 (Dennis: "na sluiten weer dat witte scherm"): ook een klik op de tegel zelf (foto, titel, tekst) opent alleen de pop-up
        if (b) { if (/^(INPUT|SELECT|TEXTAREA|LABEL|FORM)$/.test(b.tagName)) return; var tx = (b.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); if (!b.classList.contains('bw-me-more') && !/^lees meer/.test(tx)) return; }
        var id = k.getAttribute('data-code') || k.getAttribute('data-id'); if (!id) return;
        e.preventDefault(); e.stopImmediatePropagation();
        var h = k.querySelector('h2'); cb(id, h ? h.textContent.trim() : '');
      }, true);
    }
    var LEESJS = '(' + LEES.toString() + ')(document,function(id,t){try{parent.postMessage({bwInline:1,lees:id,titel:t},"*")}catch(e){}})';
    window.__bwInlineJs = '(' + ICO.toString() + ')(document);' + LEESJS;
    function kleur(f) {
      try { var d = f.contentDocument; if (!d || !d.documentElement || d.getElementById('bw-donker')) return; var s = d.createElement('style'); s.id = 'bw-donker'; s.textContent = DK; (d.body || d.documentElement).appendChild(s); ICO(d); if (c[0] === 'tours' && Object.keys(TMAP).length) TM(d, TMAP);
        // 5 dec 2026 (Dennis: "als ik de pop-up sluit krijg ik een rare pagina"): na een datumkeuze staat de echte widget in het
        // overzicht; Reserveer daar opent ook de pop-up in plaats van een witte detailpagina in het overzicht.
        if (fr && f === fr) LEES(d, function (id, t) { open(id, t, c[0], ''); });
        if (fr && f === fr) d.addEventListener('click', function (e) {
          var t = e.target, b = t && t.closest ? t.closest('.bw-reserveer,button,a') : null; if (!b) return;
          var tx = (b.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); if (!b.classList.contains('bw-reserveer') && !/^reserveer/.test(tx)) return;
          var k = b.closest('#cards>.card'), id = k && (k.getAttribute('data-code') || k.getAttribute('data-id')); if (!id) return;
          e.preventDefault(); e.stopImmediatePropagation();
          var dv = (d.getElementById('date') || {}).value || '', pv = (d.getElementById('pax') || {}).value || '';
          var u = new URL(f.contentWindow.location.href); u.searchParams.set('arrangement', id); if (dv) u.searchParams.set('date', dv); if (pv) u.searchParams.set('pax', pv);
          open(id, '', c[0], '', u.href);
        }, true);
      } catch (x) {}
    }
    function meet(naam, p) { try { if (typeof window.gtag === 'function') window.gtag('event', naam, p); else (window.dataLayer = window.dataLayer || []).push(function () { return arguments; }('event', naam, p)); } catch (x) {} }

    // ---- brede zwarte pop-up (desktop) ----
    var ov = null, pfr = null, vorige = null;
    var st = document.createElement('style'); st.id = 'bw-bw-inline-css';
    st.textContent = '#bw-bw-aanbod{background:#000;color:#fff}#bw-bw-aanbod .bw-bw-in{max-width:1280px;margin:0 auto;padding:56px 16px 48px}' +
      '#bw-bw-aanbod iframe{display:block;width:100%;border:0;height:900px;min-height:400px;background:transparent;overflow:hidden}' +
      '#bw-prog{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:3vh 2vw;opacity:0;transition:opacity .2s ease}#bw-prog.open{opacity:1}' +
      '#bw-prog .bw-prog-doos{position:relative;width:min(1100px,96vw);height:min(920px,94vh);background:#101010;border:1px solid #2b2b2b;box-shadow:0 24px 70px rgba(0,0,0,.6);overflow:hidden;display:flex;flex-direction:column;transform:translateY(12px);transition:transform .2s ease}#bw-prog.open .bw-prog-doos{transform:none}' +
      '#bw-prog .bw-prog-kop{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;background:#000;color:' + G + ';border-bottom:1px solid #2b2b2b}' +
      '#bw-prog .bw-prog-kop span{font-family:Oswald,"Arial Narrow",sans-serif;font-size:18px;letter-spacing:.04em;text-transform:uppercase}' +
      '#bw-prog .bw-prog-dicht{background:none;border:0;color:#fff;font-size:30px;line-height:1;cursor:pointer;padding:0 4px}#bw-prog .bw-prog-dicht:hover{color:' + G + '}' +
      '#bw-prog .bw-prog-body{flex:1;position:relative;overflow:hidden}#bw-prog iframe{display:block;width:100%;height:100%;border:0;background:#101010}' +
      '#bw-prog .bw-prog-laad{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#101010;color:#f3efe7;font-size:16px;transition:opacity .25s ease;z-index:2}#bw-prog .bw-prog-laad.weg{opacity:0;pointer-events:none}' +
      '#bw-prog .bw-prog-laad i{width:38px;height:38px;border:3px solid #333;border-top-color:' + G + ';border-radius:50%;animation:bwbwdraai .8s linear infinite}@keyframes bwbwdraai{to{transform:rotate(360deg)}}html.bw-prog-open{overflow:hidden}' +
      '@media(max-width:1023px){#bw-prog{padding:0}#bw-prog .bw-prog-doos{width:100vw;height:100vh;height:100dvh;border:0}}';
    (document.head || document.documentElement).appendChild(st);
    function sluit() {
      if (!ov) return; ov.classList.remove('open'); document.documentElement.classList.remove('bw-prog-open');
      var o = ov; ov = null; pfr = null; curId = ''; setTimeout(function () { try { o.remove(); } catch (x) {} }, 200);
      try { if (vorige && vorige.focus) vorige.focus(); } catch (x) {}
    }
    // 5 dec 2026 (Dennis: "laden van de pop-up duurt lang"): de pop-up bouwt het arrangement in de browser (zelfde renderer
    // als de reserveerwidget, ~0,1 s, geen n8n-run) en schrijft het in een iframe op ons eigen domein. Daardoor werken offerte,
    // optie en reserveren gewoon in die pop-up; n8n draait pas bij versturen of afrekenen. Lukt lokaal bouwen niet binnen 6 s,
    // dan laadt de echte widget (n8n) zoals voorheen.
    var curId = '', namen = {}, RAW = 'https://raw.githubusercontent.com/dhurkmans716/buswhisky-data/widget-static/widget/r/';
    function knop(k) {
      try { var d = pfr.contentDocument; if (!d) return; var re = new RegExp('^\\s*(vraag\\s+)?' + k + '(\\s+aanvragen)?\\s*$', 'i');
        var l = [].slice.call(d.querySelectorAll('.bw-breed-aside button, .bw-me-actions button, button')).filter(function (x) { return re.test(x.textContent || '') && x.offsetParent !== null; });
        if (l[0]) l[0].click(); } catch (x) {}
    }
    function meJson(cat) {
      var b = RAW; try { var mi = JSON.parse(localStorage.getItem('bw-r-index') || 'null'); if (mi && /^[0-9a-f]{40}$/.test(mi.commit)) b = 'https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@' + mi.commit + '/widget/r/'; } catch (x) {}
      var get = function (u) { return fetch(u + 'me-' + cat + '-nl.json', { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { if (!j || !j.data || !j.data.products || !j.data.products.length || Date.now() - Number(j.ts) > 604800000) throw 0; return j.data; }); };
      return get(b).catch(function () { return b !== RAW ? get(RAW) : Promise.reject(0); });
    }
    function schrijf(f, u, klaarCb) {
      var q = {}; try { new URL(u).searchParams.forEach(function (v, k) { q[k] = v; }); } catch (e) {}
      var klaar = false, echt = function () { if (klaar) return; klaar = true; f.setAttribute('src', window.__bwReden ? window.__bwReden(u, 'popup') : u); };
      if (typeof window.__bwRenderLokaal !== 'function') return echt();
      var to = setTimeout(echt, 6000);
      window.__bwRenderLokaal(q).then(function (h) {
        if (klaar) return; if (!h || h.length < 1000) { clearTimeout(to); return echt(); }
        klaar = true; clearTimeout(to);
        var w = f.contentWindow, d = w && w.document; if (!d) { klaar = false; return echt(); }
        d.open();
        try { w.history.replaceState(null, '', u.replace(ORI, '')); } catch (e) {}
        try {
          var of = w.fetch;
          w.fetch = function (x, o) {
            try {
              var s = String((x && x.url) || x), mth = String((o && o.method) || (x && x.method) || 'GET').toUpperCase(), uu = new URL(s, w.location.href);
              if (mth === 'GET' && uu.origin === location.origin && /\/reserveren\/widget\/?$/.test(uu.pathname) && !uu.searchParams.has('diag')) {
                var qq = {}; uu.searchParams.forEach(function (v, k) { qq[k] = v; }); var self = this, args = arguments;
                return window.__bwRenderLokaal(qq).then(function (hh) { return hh ? new w.Response(hh, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }) : of.apply(self, args); });
              }
              var mm = s.match(/\/webhook\/bus-me-widget\/products\?(.*)$/);
              if (mm && mth === 'GET') { var qp = new URLSearchParams(mm[1]), cat = qp.get('category') || '';
                if (/^(bedrijfsuitjes|vergaderingen)$/.test(cat) && (qp.get('lang') || 'nl') === 'nl') { var self2 = this, args2 = arguments;
                  return meJson(cat).then(function (dt) { return new w.Response(JSON.stringify(dt), { status: 200, headers: { 'Content-Type': 'application/json' } }); }, function () { return of.apply(self2, args2); }); } }
            } catch (e) {}
            return of.apply(this, arguments);
          };
        } catch (e) {}
        d.write(h + '<style id="bw-donker">' + DK + '</style>');
        d.close();
        try { ICO(d); } catch (e) {}
        try { if (q.category === 'tours' && Object.keys(TMAP).length) TM(d, TMAP); } catch (e) {}
        if (klaarCb) setTimeout(klaarCb, 30);
      }, function () { clearTimeout(to); echt(); });
    }
    function open(id, titel, cat, klik, url) {
      id = String(id);
      if (ov && curId === id && klik && !url) { knop(klik); return; } // Offerte/Optie in de al open pop-up
      if (ov) sluit(); vorige = document.activeElement; curId = id;
      ov = document.createElement('div'); ov.id = 'bw-prog'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
      ov.innerHTML = '<div class="bw-prog-doos"><div class="bw-prog-kop"><span></span><button type="button" class="bw-prog-dicht" aria-label="Sluiten">&times;</button></div><div class="bw-prog-body"></div></div>';
      var kopT = ov.querySelector('.bw-prog-kop span');
      kopT.textContent = (titel && titel !== 'Programma') ? titel : (namen[id] || 'Arrangement');
      var body = ov.querySelector('.bw-prog-body');
      var u = url ? String(url) : ORI + '/reserveren/widget?category=' + (cat || c[0]) + '&lang=nl&launcher=0&modal=1&inline=1&site=bw&arrangement=' + encodeURIComponent(id) + '&ids=' + encodeURIComponent(id) + '&detail=1' + (desktop() ? '&breed=1' : '') + (klik ? '&bwklik=' + klik : '');
      pfr = document.createElement('iframe'); pfr.title = kopT.textContent; pfr.setAttribute('allow', 'payment');
      var laad = document.createElement('div'); laad.className = 'bw-prog-laad'; laad.innerHTML = '<i></i><span>Je arrangement wordt geladen</span>';
      body.appendChild(pfr); body.appendChild(laad);
      var weg = function () { laad.classList.add('weg'); setTimeout(function () { try { laad.remove(); } catch (x) {} }, 300); };
      var f = pfr, kop = function () { try { if (kopT.textContent !== 'Arrangement') return; var dd = f.contentDocument, h = dd && (dd.querySelector('.bw-me-card h2') || dd.querySelector('#cards .card h2') || dd.querySelector('.card .body h2')); if (h && h.textContent.trim()) kopT.textContent = h.textContent.trim(); } catch (x) {} };
      // echte pagina (terugval of navigatie in de pop-up, bijv. na versturen): huisstijl en titel opnieuw
      f.addEventListener('load', function () { try { if (f.contentDocument && f.contentDocument.location.href === 'about:blank') return; } catch (x) {} kleur(f); kop(); setTimeout(weg, 100); });
      setTimeout(weg, 12000);
      ov.addEventListener('click', function (e) { if (e.target === ov) sluit(); });
      ov.querySelector('.bw-prog-dicht').addEventListener('click', sluit);
      document.body.appendChild(ov); document.documentElement.classList.add('bw-prog-open');
      requestAnimationFrame(function () { if (ov) ov.classList.add('open'); });
      schrijf(f, u, function () { kop(); weg(); setTimeout(kop, 600); setTimeout(kop, 1500); setTimeout(kop, 3000); });
      meet('bw_programma_open', { content_id: id, content_type: cat || c[0], apparaat: desktop() ? 'desktop' : 'mobiel', site: 'buswhisky' });
    }
    window.__bwVbProgMobiel = true; // ook op mobiel Offerte/Optie in de (schermvullende) pop-up
    window.__bwVbProg = open; // ook de lokale widget (VISITBUS_LOKAAL) opent Offerte/Optie op desktop hiermee
    document.addEventListener('keydown', function (e) { if (ov && e.key === 'Escape') sluit(); });
    function desktop() { return window.matchMedia('(min-width:1024px)').matches; }

    // ---- overzicht direct onder de header ----
    var fr = null;
    function bouw() {
      if (document.getElementById('bw-bw-aanbod')) return true;
      var root = document.querySelector('.content'); if (!root || !root.firstElementChild) return false;
      var hero = root.firstElementChild, w = document.createElement('div'); w.id = 'bw-bw-aanbod';
      w.innerHTML = '<div class="bw-bw-in"></div>';
      fr = document.createElement('iframe'); fr.title = c[0] === V ? 'Vergaderarrangementen' : 'Bedrijfsuitjes'; fr.setAttribute('scrolling', 'no'); fr.setAttribute('allow', 'payment');
      var f = fr; f.addEventListener('load', function () { kleur(f); });
      w.firstChild.appendChild(fr); root.insertBefore(w, hero.nextSibling);
      var zet = function () { window.__bwVbZet(fr, ORI + '/reserveren/widget?category=' + c[0] + '&lang=nl&launcher=0&modal=1&inline=1&site=bw' + c[1]); };
      if (typeof window.__bwRenderLaad === 'function') { var gz = false, go = function () { if (!gz) { gz = true; try { (window.__bwT = window.__bwT || {}).go = Math.round(performance.now()); } catch (x) {} zet(); } }; setTimeout(go, 2500); try { (window.__bwT = window.__bwT || {}).bouw = Math.round(performance.now()); } catch (x) {} window.__bwRenderLaad().then(function (s) { try { window.__bwT.data = Math.round(performance.now()); } catch (x) {} try { meta(s && s.snap); } catch (x) {} go(); }, go); } else zet();
      return true;
    }
    var gemeld = {};
    window.addEventListener('message', function (e) {
      var m = e.data || {};
      var vanOns = (fr && e.source === fr.contentWindow) || (pfr && e.source === pfr.contentWindow);
      if (m.bwConversie && vanOns) {
        var k = m.bwConversie + '|' + m.id + '|' + Math.floor(Date.now() / 10000); if (gemeld[k]) return; gemeld[k] = 1;
        meet('vraag_offerte_aan', { bron: 'bus-widget', soort: m.bwConversie, content_category: m.cat || '', content_id: m.id || '', aantal_personen: m.pax || 0, site: 'buswhisky' });
        try { (window.dataLayer = window.dataLayer || []).push({ event: 'bus_me_' + m.bwConversie, bus_category: m.cat || '', bus_product_id: m.id || '', bus_pax: m.pax || null }); } catch (x) {}
        try { if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_category: m.cat || '' }); } catch (x) {}
        return;
      }
      if (!fr || e.source !== fr.contentWindow || !m.bwInline) return;
      if (m.h > 200) fr.style.height = Math.ceil(m.h) + 'px';
      if (m.lees) { open(String(m.lees), m.titel || '', c[0], ''); return; } // mobiel: schermvullend
      if (typeof m.top === 'number') { var y = fr.getBoundingClientRect().top + window.scrollY + m.top - 110; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
    });
    // "Bekijk compleet programma" in de bestaande blokken: desktop dezelfde brede pop-up; mobiel ongewijzigd (gewone widget).
    window.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !desktop()) return;
      var a = e.target && e.target.closest ? e.target.closest('.content a[href*="arrangement="]') : null; if (!a || a.closest('#bw-bw-aanbod')) return;
      var mm = (a.getAttribute('href') || '').match(/[?&]arrangement=([A-Za-z0-9-]+)/); if (!mm) return;
      e.preventDefault(); e.stopImmediatePropagation();
      open(mm[1], '', c[0], ''); // titel komt uit de widget (de blokken hebben de prijs als eerste kop)
    }, true);

    // ---- prijzen en tevredenheid in de bestaande blokken gelijk aan de live productlijst ----
    function bedrag(n) { return '€ ' + Number(n).toFixed(2).replace('.', ','); }
    function sync(lijst) {
      try {
        var per = {}; (lijst || []).forEach(function (p) { if (p && p.product_id) { per[String(p.product_id)] = p; if (p.title) namen[String(p.product_id)] = String(p.title); } });
        [].forEach.call(document.querySelectorAll('.content > section'), function (sec) {
          var as = sec.querySelectorAll('a[href*="arrangement="]'); if (as.length !== 1) return;
          var mm = (as[0].getAttribute('href') || '').match(/[?&]arrangement=(\d+)/), p = mm && per[mm[1]]; if (!p) return;
          var prijs = Number(p.price), sc = Number(p.review_score), n = Number(p.review_count);
          var tw = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT), t, lijstT = [];
          while ((t = tw.nextNode())) lijstT.push(t);
          lijstT.forEach(function (t) {
            var v = t.nodeValue, nv = v;
            if (prijs > 0) nv = nv.replace(/€\s?\d{1,4}(?:[.,]\d{2})?(?=\s*p\.?\s?p\.?)/g, bedrag(prijs));
            if (sc > 0 && n > 0) nv = nv.replace(/\d{1,2}[.,]\d\s*\/\s*10\s+gasttevredenheid\s*\(\s*\d+\s+metingen\s*\)/i, String(sc.toFixed(1)).replace('.', ',') + '/10 gasttevredenheid (' + n + ' metingen)');
            if (nv !== v) t.nodeValue = nv;
          });
        });
      } catch (x) {}
    }
    function haalLijst() {
      var JSD = 'https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@', RAW = 'https://raw.githubusercontent.com/dhurkmans716/buswhisky-data/widget-static/widget/r/';
      var b = RAW; try { var mi = JSON.parse(localStorage.getItem('bw-r-index') || 'null'); if (mi && /^[0-9a-f]{40}$/.test(mi.commit)) b = JSD + mi.commit + '/widget/r/'; } catch (x) {}
      var get = function (u) { return fetch(u + 'me-' + c[0] + '-nl.json', { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); };
      get(b).catch(function () { return b !== RAW ? get(RAW) : null; }).then(function (j) { if (j && j.data && j.data.products && Date.now() - Number(j.ts) < 604800000) sync(j.data.products); }).catch(function () {});
    }
    function start() { if (c[0] === B || c[0] === V) haalLijst(); if (bouw()) return; var n = 0, iv = setInterval(function () { if (bouw() || ++n > 40) clearInterval(iv); }, 250); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  } catch (e) { try { console.warn('[BUS] buswhisky inline aanbod', e); } catch (x) {} }
})();
// ===== einde BUSWHISKY_INLINE_AANBOD_20261205 =====

// ===== VISITBUS_TEGELKLIK_20261205 (Dennis 5 dec 2026: "op visitbus ga ik ook niet terug naar het overzicht, beide sites gelijk") =====
// Zoals op buswhisky.com: een klik op een tegel (foto, titel, tekst) of op Lees meer in het lokale overzicht opent alleen de
// pop-up (desktop) of de arrangementpagina (mobiel); de tegel klapt niet meer open tot een witte detailpagina in het overzicht.
(function () {
  try {
    if (!/(^|\.)visitbus\.nl$/i.test(location.hostname) || window.top !== window || window.__bwInlineJs) return;
    function LEES(d, cb) {
      d.addEventListener('click', function (e) {
        var t = e.target; if (!t || !t.closest) return; var b = t.closest('button,a,[role=button],input,select,textarea,label,form');
        var k = t.closest('#cards>.card'); if (!k || k.classList.contains('bw-breed-hoofd') || k.classList.contains('detail-open')) return;
        if (b) { if (/^(INPUT|SELECT|TEXTAREA|LABEL|FORM)$/.test(b.tagName)) return; var tx = (b.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); if (!b.classList.contains('bw-me-more') && !/^lees meer/.test(tx)) return; }
        var id = k.getAttribute('data-code') || k.getAttribute('data-id'); if (!id) return;
        e.preventDefault(); e.stopImmediatePropagation();
        var h = k.querySelector('h2'); cb(id, h ? h.textContent.trim() : '');
      }, true);
    }
    window.__bwInlineJs = '(' + LEES.toString() + ')(document,function(id,t){try{parent.postMessage({bwInline:1,lees:id,titel:t},"*")}catch(e){}})';
  } catch (e) {}
})();

// ===== BUSWHISKY_RECAPTCHA_20261205 (5 dec 2026, Dennis: blauwe reCAPTCHA-badge schuift achter de knoppen) =====
// Zoals op visitbus.nl: badge onzichtbaar, met de door Google verplichte regel onder elk formulier dat reCAPTCHA gebruikt.
// Tekst in de taal van de pagina, kleur van het invoerveld; MutationObserver voor formulieren die later verschijnen.
(function () {
  try {
    if (!/(^|\.)buswhisky\.com$/i.test(location.hostname) || window.top !== window || window.__bwRecap) return;
    window.__bwRecap = 1;
    var st = document.createElement('style'); st.id = 'bw-recaptcha-css';
    st.textContent = '.grecaptcha-badge{visibility:hidden!important}.bw-recap-regel{font-size:12px;line-height:1.4;margin:8px 0 0;opacity:.8}.bw-recap-regel a{color:inherit;text-decoration:underline}';
    (document.head || document.documentElement).appendChild(st);
    var T = {
      nl: ['Deze site is beveiligd met reCAPTCHA; het ', 'privacybeleid', ' en de ', 'servicevoorwaarden', ' van Google zijn van toepassing.'],
      en: ['This site is protected by reCAPTCHA and the Google ', 'Privacy Policy', ' and ', 'Terms of Service', ' apply.'],
      de: ['Diese Website ist durch reCAPTCHA geschützt; es gelten die ', 'Datenschutzerklärung', ' und die ', 'Nutzungsbedingungen', ' von Google.']
    };
    function regel(f) {
      if (!f || f.querySelector('.bw-recap-regel')) return;
      var t = T[(document.documentElement.lang || 'nl').slice(0, 2).toLowerCase()] || T.en;
      var p = document.createElement('p'); p.className = 'bw-recap-regel';
      var a1 = document.createElement('a'); a1.href = 'https://policies.google.com/privacy'; a1.target = '_blank'; a1.rel = 'noopener'; a1.textContent = t[1];
      var a2 = document.createElement('a'); a2.href = 'https://policies.google.com/terms'; a2.target = '_blank'; a2.rel = 'noopener'; a2.textContent = t[3];
      p.appendChild(document.createTextNode(t[0])); p.appendChild(a1); p.appendChild(document.createTextNode(t[2])); p.appendChild(a2); p.appendChild(document.createTextNode(t[4]));
      try { var inp = f.querySelector('input[type=email],input[type=text],textarea'); if (inp) p.style.color = getComputedStyle(inp).color; } catch (e) {}
      f.appendChild(p);
    }
    function zoek() { [].forEach.call(document.querySelectorAll('textarea[name="g-recaptcha-response"],.g-recaptcha,[data-sitekey]'), function (x) { regel(x.closest('form')); }); }
    var tik = 0; zoek();
    new MutationObserver(function () { clearTimeout(tik); tik = setTimeout(zoek, 300); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
// ===== einde BUSWHISKY_RECAPTCHA_20261205 =====

// ===== KLIKCODE_EN_CHATMETING_20261223 (Dennis: klikcode bewaren en chataanvragen meten, akkoord 23 dec 2026) =====
// 1) Klikcode van Google Ads (gclid, gbraid, wbraid) hooguit 90 dagen in deze browser bewaren, ALLEEN met marketingtoestemming
//    (Cookiebot). De widget vraagt hem op (postMessage bwKlikVraag) en stuurt hem mee met een offerte of optie; de chat krijgt
//    hem mee in metadata.klik. n8n bewaart hem bij de order in tabel "BUS Klikcodes aanvragen".
// 2) Een chatgesprek dat ECHT een offerte opleverde (antwoordveld "meting" van de chatbot) telt als offerteaanvraag:
//    bwLead (Tag Manager > Google Ads) en vraag_offerte_aan (GA4). Een gewoon gesprek telt niet.
(function () {
  try {
    if (window.top !== window || window.__bwKlikcode) return;
    var KL = ['gclid', 'gbraid', 'wbraid'], SL = 'bw_klikcode', MAX = 90 * 864e5, geldig = /^[A-Za-z0-9_-]{10,250}$/, uitUrl = {};
    try { var q = new URLSearchParams(location.search); KL.forEach(function (k) { var v = q.get(k) || ''; if (geldig.test(v)) uitUrl[k] = v; }); } catch (x) {}
    function mag() { try { return !!(window.Cookiebot && window.Cookiebot.consent && window.Cookiebot.consent.marketing); } catch (x) { return false; } }
    function lees() {
      if (!mag()) return null;
      var nu = Date.now(), r = null;
      try {
        if (Object.keys(uitUrl).length) { r = { t: nu }; KL.forEach(function (k) { if (uitUrl[k]) r[k] = uitUrl[k]; }); uitUrl = {}; localStorage.setItem(SL, JSON.stringify(r)); }
        else r = JSON.parse(localStorage.getItem(SL) || 'null');
        if (r && !(nu - Number(r.t) < MAX)) { localStorage.removeItem(SL); r = null; }
      } catch (x) {}
      if (!r) { try { var c = document.cookie.match(/(?:^|;\s*)_gcl_aw=GCL\.(\d+)\.([A-Za-z0-9_-]{10,250})(?:;|$)/); if (c && nu - Number(c[1]) * 1000 < MAX) r = { gclid: c[2], t: Number(c[1]) * 1000 }; } catch (x) {} }
      return r ? { gclid: r.gclid || '', gbraid: r.gbraid || '', wbraid: r.wbraid || '', t: r.t } : null;
    }
    window.__bwKlikcode = lees;
    lees(); window.addEventListener('CookiebotOnAccept', function () { lees(); });
    window.addEventListener('CookiebotOnDecline', function () { try { localStorage.removeItem(SL); } catch (x) {} });
    window.addEventListener('message', function (e) {
      try {
        if (!e.data || e.data.bwKlikVraag !== 1 || !e.source || e.source === window) return;
        if (!/^(null|https:\/\/(www\.)?(buswhisky\.com|visitbus\.nl))$/.test(String(e.origin))) return;
        var k = lees(); if (k) e.source.postMessage({ bwKlikAntwoord: k }, e.origin === 'null' ? '*' : e.origin);
      } catch (x) {}
    });
    function meld(code) {
      // 23 dec 2026: de chat antwoordt nu voordat de offerte klaar is; code is dan een lead-id waarmee we het ordernummer later ophalen.
      if (/^[a-f0-9]{32}$/.test(code)) { volg(code, Date.now()); return; }
      var m = null; try { m = JSON.parse(decodeURIComponent(escape(atob(code)))); } catch (x) {}
      stuur(m);
    }
    var SP = 'bw_chatlead';
    function volg(id, t) {
      var n = 0; try { if (mag()) localStorage.setItem(SP, JSON.stringify({ id: id, t: t })); } catch (x) {}
      function wis() { try { localStorage.removeItem(SP); } catch (x) {} }
      function opnieuw() { if (n < 5) setTimeout(vraag, 20000); else wis(); }
      function vraag() {
        n++;
        of.call(window, 'https://buswhiskyevents.app.n8n.cloud/webhook/bus-me-widget/lead-meting?id=' + id, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.meting) stuur(j.meting);
          if (j && j.klaar) wis(); else opnieuw();
        }).catch(opnieuw);
      }
      setTimeout(vraag, Math.max(3000, 30000 - (Date.now() - t)));
    }
    function stuur(m) {
      if (!m || !/^20\d{6}$/.test(String(m.o))) return;
      var sl = 'bwChatLead:' + m.o; try { if (sessionStorage.getItem(sl)) return; sessionStorage.setItem(sl, '1'); } catch (x) {}
      var cat = String(m.c || ''), pid = String(m.p || ''), n = Number(m.n) || 0;
      if (Number(m.w) > 0) window.postMessage({ bwLead: 1, soort: 'offerte', categorie: cat, product: pid, titel: String(m.t || ''), pax: n, waarde: Number(m.w), order_id: String(m.o) }, location.origin);
      var p = { bron: 'bus-chat', soort: 'offerte', content_category: cat, content_id: pid, aantal_personen: n };
      try { if (typeof window.gtag === 'function') window.gtag('event', 'vraag_offerte_aan', p); else (window.dataLayer = window.dataLayer || []).push(function () { return arguments; }('event', 'vraag_offerte_aan', p)); } catch (x) {}
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'bus_me_offerte', bus_category: cat, bus_product_id: pid, bus_pax: n || null, bus_bron: 'chat' }); } catch (x) {}
      try { if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_category: cat }); } catch (x) {}
    }
    var of = window.fetch;
    window.fetch = function (u, o) {
      var chat = false;
      try { chat = String((u && u.url) || u).indexOf('/webhook/b88f324f-e6e4-470b-a73c-4b1ecbe50721/chat') >= 0 && !!o && String(o.method || '').toUpperCase() === 'POST'; } catch (x) {}
      if (!chat) return of.apply(this, arguments);
      try { if (typeof o.body === 'string') { var k = lees(); if (k) { var b = JSON.parse(o.body); b.metadata = b.metadata || {}; b.metadata.klik = k; o = Object.assign({}, o, { body: JSON.stringify(b) }); } } } catch (x) {}
      var pr = of.call(this, u, o);
      try { pr.then(function (r) { return r.clone().json(); }).then(function (j) { if (Array.isArray(j)) j = j[0]; if (j && j.meting) meld(String(j.meting)); }).catch(function () {}); } catch (x) {}
      return pr;
    };
    // Bezoeker ging naar een andere pagina terwijl de offerte nog gemaakt werd: hier verder volgen (hooguit 30 minuten).
    try { var op = JSON.parse(localStorage.getItem(SP) || 'null'); if (op && /^[a-f0-9]{32}$/.test(String(op.id))) { if (Date.now() - Number(op.t) < 18e5) volg(op.id, Number(op.t)); else localStorage.removeItem(SP); } } catch (x) {}
  } catch (e) {}
})();
// ===== einde KLIKCODE_EN_CHATMETING_20261223 =====
// ===== BLOG_NIEUWSTE_EERST_20261223 =====
// 23 dec 2026 (Dennis: "nieuws uit 2024"). Het Rosegaar-sjabloon zet blogs in volgorde van import: onder elk bericht stonden daardoor
// bij "Ook leuk om te lezen" altijd dezelfde drie oude blogs, en op /blog stond het nieuwste onderaan. Dit blok sorteert op
// publicatiedatum uit WordPress (openbare REST, geen n8n). Alleen /blog en /blog/<slug> (Nederlands). Bij een fout blijft alles zoals het was.
(function () {
  try {
    if (window.top !== window || !/(^|[.])buswhisky[.]com$/i.test(location.hostname) || window.__busBlogSort) return;
    var m = location.pathname.match(/^\/blog(?:\/([^\/]+))?\/?$/i); if (!m) return;
    window.__busBlogSort = 1;
    var huidig = m[1] || '';
    function slug(a) { var x = String(a.getAttribute('href') || '').match(/\/blog\/([^\/?#]+)/); return x ? x[1] : ''; }
    function kaarten(doc) {
      var uit = {}, grid = null;
      doc.querySelectorAll('div.grid a[href*="/blog/"]').forEach(function (a) {
        var g = a.closest('div.grid'), k = a; if (!g) return;
        while (k.parentElement && k.parentElement !== g) k = k.parentElement;
        var s = slug(a); if (s && !uit[s]) { uit[s] = k; grid = grid || g; }
      });
      return { map: uit, grid: grid };
    }
    function start() {
      var hier = kaarten(document); if (!hier.grid) return;
      var lijst = fetch('https://wordpress.buswhisky.com/wp-json/wp/v2/posts?per_page=100&categories=14&orderby=date&order=desc&_fields=slug,date').then(function (r) { if (!r.ok) throw 0; return r.json(); });
      if (!huidig) {
        lijst.then(function (l) { l.slice().reverse().forEach(function (p) { var k = hier.map[p.slug]; if (k) hier.grid.insertBefore(k, hier.grid.firstChild); }); }).catch(function () {});
        return;
      }
      var bron = fetch('/blog').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) { return kaarten(new DOMParser().parseFromString(h, 'text/html')).map; });
      Promise.all([lijst, bron]).then(function (r) {
        var nieuw = r[0].filter(function (p) { return p.slug !== huidig && r[1][p.slug]; }).slice(0, 3); if (nieuw.length < 3) return;
        var knop = hier.grid.querySelector('a[href*="/blog/"]').className, f = document.createDocumentFragment();
        nieuw.forEach(function (p) { var k = document.importNode(r[1][p.slug], true); k.removeAttribute('data-trigger'); k.querySelector('a[href*="/blog/"]').className = knop; f.appendChild(k); });
        hier.grid.replaceChildren(f);
      }).catch(function () {});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  } catch (e) {}
})();
// ===== einde BLOG_NIEUWSTE_EERST_20261223 =====
