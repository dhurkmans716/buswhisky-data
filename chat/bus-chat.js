// BUS Whisky lader voor buswhisky.com. Bron: github.com/dhurkmans716/buswhisky-data/chat/
// ALLEEN LADEN, GEEN LOGICA: jsDelivr laat browsers dit bestand 7 dagen bewaren. Logica hier bereikt terugkerende
// bezoekers dus pas na een week en mengt dan oude en nieuwe versies (hoofdoorzaak agecheckbug, 4 nov 2026).
// Wijzigingen horen in bus-agegate.js (leeftijd + cookies) of bus-chat-core.js (chat, reserveren, webshop).
// Beide modules laden los van elkaar: een fout in de chat blokkeert de agecheck niet en omgekeerd.
// Standaard Cookiebot-banner meteen verbergen, zodat die niet zichtbaar is voordat ons scherm er is (Dennis 4 nov 2026).
// Vangnet: is de agecheck na 6 s niet geladen, dan komt de standaardbanner terug zodat niemand vastloopt.
(function () { try { if (window.top !== window || document.getElementById('bus-early-hide-native')) return; var s = document.createElement('style'); s.id = 'bus-early-hide-native'; s.textContent = '#CybotCookiebotDialog,#CybotCookiebotDialogBodyUnderlay{display:none!important}'; (document.head || document.documentElement).appendChild(s); setTimeout(function () { if (!window.__busAgeConsentV5) { var x = document.getElementById('bus-early-hide-native'); if (x) x.remove(); } }, 6000); } catch (e) {} })();
var __busV = Math.floor(Date.now() / 600000), __busBase = 'https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@main/chat/';
import('https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@61a3b3f1/chat/bus-agegate.js').catch(function (e) { console.error('[BUS] agecheck vaste versie mislukt, @main laden', e); return import('https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@main/chat/bus-agegate.js?v=' + Math.floor(Date.now() / 600000)); }).catch(function (e) { console.error('[BUS] agecheck laden mislukt', e); });
// 22 nov 2026: geminificeerde kern (jsDelivr, 24 KB i.p.v. 52 KB over de lijn); lukt die niet, dan de volledige kern.
// 1 dec 2026: jsDelivr @main liep uren achter. De kern laadt uit een vaste commit; de publicatieflow (zkFUopn4EMQN08am) zet
// __busCoreSha automatisch na elke nieuwe kern. Lukt de vaste commit niet, dan @main als vangnet.
var __busCoreSha = '81d2f371', __busPin = 'https://cdn.jsdelivr.net/gh/dhurkmans716/buswhisky-data@' + __busCoreSha + '/chat/';
import(__busPin + 'bus-chat-core.min.js').catch(function (e) { console.warn('[BUS] vaste kern (min) mislukt', e); return import(__busPin + 'bus-chat-core.js'); }).catch(function (e) { console.warn('[BUS] vaste kern mislukt, @main laden', e); return import(__busBase + 'bus-chat-core.min.js?v=' + Math.floor(Date.now() / 3600000)); }).catch(function (e) { console.warn('[BUS] geminificeerde kern mislukt, volledige kern laden', e); return import(__busBase + 'bus-chat-core.js?v=' + Math.floor(Date.now() / 3600000)); }).catch(function (e) { console.error('[BUS] widget laden mislukt', e); });
