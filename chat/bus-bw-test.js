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
function zetSrc(fr,u){try{fr.removeAttribute('sandbox');fr.removeAttribute('srcdoc')}catch(e){}fr.__bwLokaal=false;if(D&&D.set)D.set.call(fr,u);else fr.setAttribute('src',u)}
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
function laad(fr,url){
 var q={};try{new URL(url).searchParams.forEach(function(v,k){q[k]=v})}catch(e){return zetSrc(fr,url)}
 if(typeof window.__bwRenderLokaal!=='function')return zetSrc(fr,url);
 var klaar=false,to=setTimeout(function(){if(!klaar){klaar=true;zetSrc(fr,url)}},6000);
 var vc=String(q.category||'').toLowerCase(),vp=/^(bedrijfsuitjes|vergaderingen)$/.test(vc)&&(q.lang||'nl')==='nl'?voorhaal(vc):null;
 window.__bwRenderLokaal(q).then(function(h){return vp?Promise.race([vp,new Promise(function(r){setTimeout(r,1500)})]).then(function(){return h}):h}).then(function(h){if(klaar)return;klaar=true;clearTimeout(to);
  if(!h||h.length<1000)return zetSrc(fr,url);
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
  try{if(m.waarom==='reserveer'&&window.__bwVbProgMobiel&&window.__bwVbProg){var qr=new URL(u).searchParams,ar0=qr.get('arrangement');if(ar0){window.__bwVbProg(ar0,'',qr.get('category')||'','',u);return}}}catch(x){}
  try{if(m.waarom==='offerte'&&window.__bwVbProg&&(window.__bwVbProgMobiel||window.matchMedia('(min-width:1024px)').matches)){var q=new URL(u).searchParams,ar=q.get('arrangement');if(ar){window.__bwVbProg(ar,'Programma',q.get('category')||'',q.get('bwklik')||'');return}}}catch(x){}
  zetSrc(f,u);try{var r=f.getBoundingClientRect();if(r.top<0||r.top>window.innerHeight*0.6)window.scrollTo({top:Math.max(0,r.top+window.scrollY-110),behavior:'smooth'})}catch(x){}return}});
})();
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
    var P = { '/bedrijfsuitjes-events': [B, '&filter=1&sort=prijs&typen=' + encodeURIComponent(TYP)], '/vergaderen': [V, ''], '/bed-breakfast-brabant-whiskystokerij': ['bb', '&ids=' + BB], '/tours-tastings-workshops': ['tours', '&ids=42SA1mn,79BAxWL,R9QCpTf,Uc6FXYq,Fc7ZW1,VQqxkyQ,PW7hBwF,8qDW2f7'] };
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
      'html.bw-inline .arrangement-description,html.bw-inline .arrangement-description strong,html.bw-inline .arrangement-description p{color:#d8d2c6!important}html.bw-inline .discount-toggle,html.bw-inline .bw-nix18-note{color:#b9b2a6!important}',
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
      var css = d.createElement('style'); css.textContent = '.bw-tm-rij{display:flex;flex-wrap:wrap;gap:4px 14px;margin:2px 0 6px;font-size:14px;font-weight:600;color:#C7A225}.bw-tm-rij span{display:inline-flex;align-items:center;gap:5px}.bw-tm-rij svg{width:15px;height:15px;stroke:#C7A225;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#cards>.card[data-bw-tm] .bw-bb-min{display:none!important}#cards>.card[data-bw-tm] .availability-tag{display:none!important}'; (d.head || d.documentElement).appendChild(css);
      var tik = 0;
      function zet() { [].forEach.call(d.querySelectorAll('#cards>.card,.card.bw-breed-hoofd'), function (c) { var code = c.getAttribute('data-code') || c.getAttribute('data-id') || '', m = M[code]; if (!m || c.getAttribute('data-bw-tm')) return;
        var bd = c.querySelector(':scope>.body') || c, h = bd.querySelector('h2'); if (!h) return; c.setAttribute('data-bw-tm', '1');
        h.textContent = String(h.textContent || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+\d{1,2}[:.]\d{2}\s*$/, '').trim();
        var r = d.createElement('div'); r.className = 'bw-tm-rij';
        [['kal', m.dg], ['klok', m.tijd], ['duur', m.duur]].forEach(function (x) { if (!x[1]) return; var s = d.createElement('span'); s.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[x[0]] + '</svg>'; var e = d.createElement('em'); e.style.fontStyle = 'normal'; e.textContent = x[1]; s.appendChild(e); r.appendChild(s); });
        h.after(r); }); }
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
        TMAP[code] = { dg: dg, tijd: tijd, duur: duur }; });
      if (c[0] === 'tours') window.__bwInlineJs = '(' + ICO.toString() + ')(document);(' + TM.toString() + ')(document,' + JSON.stringify(TMAP).replace(/</g, '\\x3c') + ')';
    }
    window.__bwInlineJs = '(' + ICO.toString() + ')(document)';
    function kleur(fr) {
      try { var d = fr.contentDocument; if (!d || !d.documentElement || d.getElementById('bw-donker')) return; var s = d.createElement('style'); s.id = 'bw-donker'; s.textContent = DK; (d.body || d.documentElement).appendChild(s); ICO(d); if (c[0] === 'tours' && Object.keys(TMAP).length) TM(d, TMAP); } catch (x) {}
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
      var klaar = false, echt = function () { if (klaar) return; klaar = true; f.setAttribute('src', u); };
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
      if (typeof window.__bwRenderLaad === 'function') { var gz = false, go = function () { if (!gz) { gz = true; zet(); } }; setTimeout(go, 2500); window.__bwRenderLaad().then(function (s) { try { meta(s && s.snap); } catch (x) {} go(); }, go); } else zet();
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
