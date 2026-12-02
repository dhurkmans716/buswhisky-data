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
