/* App shell: tabs, language, first start. Uses the page's own buttons; the detection code is not touched. */
(() => {
const $ = id => document.getElementById(id), B = document.body, mk = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const NATIVE = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const TABS = [['map', 'Map', '<path d="M2.5 19 9 7l4 7 2.5-4L21.5 19"/><circle cx="17.5" cy="5.5" r="1.8"/>'], ['signal', 'Signal', '<path d="M2 12h4l2-5 3 12 3-16 3 12 1.5-3H22"/>'], ['events', 'Events', '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1.4"/><circle cx="4" cy="12" r="1.4"/><circle cx="4" cy="18" r="1.4"/>'], ['alerts', 'Notices', '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.4v.1"/>'], ['more', 'More', '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>']];
const tabs = mk(`<nav id="tabs" role="tablist">${TABS.map(([k, n, p]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="false">${ic(p)}<span>${n}</span>${k === 'alerts' ? '<i class="badge" id="alBadge" data-notr hidden></i>' : ''}</button>`).join('')}<button type="button" class="rail-set" data-do="settings">${ic('<path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.6"/><circle cx="9" cy="17" r="2.6"/>')}<span>Settings</span></button></nav>`);
B.append(tabs);
document.querySelector('.top h1').after(mk('<div id="barTitle"></div>'));
const seg = () => `<div class="seg3" role="group" aria-label="Language" data-notr>${[['ko', '한국어'], ['ne', 'नेपाली'], ['en', 'English']].map(([k, n]) => `<button type="button" data-lang="${k}" lang="${k}">${n}</button>`).join('')}</div>`;

// Alerts page: test and replay
document.querySelector('.main').after(mk(`<div class="tabpage" id="pgAlerts" style="margin-top:16px">
  <div class="panel"><p style="padding-top:14px"><b>Notices arrive only while this app is open on the screen.</b></p><p>Keep the screen on and the device charging to go on watching. When the app is closed or the phone or computer is locked, nothing is detected.</p></div>
  <div class="panel"><h2>Try it</h2><button type="button" class="rowbtn" data-do="test"><span>Preview a notice</span></button>
  <button type="button" class="rowbtn" data-do="rasuwa"><span>Replay 26 August 2026, Rasuwa</span><small>60× speed</small></button>
  <button type="button" class="rowbtn" data-do="lhonak"><span>Replay 3 October 2023, South Lhonak</span><small>60× speed</small></button>
  <button type="button" class="rowbtn" data-do="live"><span>Back to live</span></button></div></div>`));

// More page
const SOS = { Nepal:[[100, 'Police'], [101, 'Fire'], [102, 'Ambulance'], [1144, 'Tourist police']], India:[[112, 'All emergencies']], Bhutan:[[113, 'Police'], [112, 'Ambulance'], [110, 'Fire']], Tibet:[[110, 'Police'], [120, 'Ambulance'], [119, 'Fire']] };
const SOS_NOTE = '<p class="sos-note">Each number works only inside the country listed. Elsewhere, call the local emergency number.</p>';
// contact lines inside a notice: every number is a call link
window.RID_TEL = () => SOS_NOTE + Object.entries(SOS).map(([c, v]) => `<div class="sos"><span class="sos-c">${c}</span><div>${v.map(([n, l]) => `<a href="tel:${n}"><span>${l}</span> <b>${n}</b></a>`).join('')}</div></div>`).join('');
const tel = (n, l) => `<a class="rowbtn" href="tel:${n}"><span>${l}</span><b>${n}</b></a>`;
document.querySelector('.main').after(mk(`<div class="tabpage" id="pgMore">
  <div class="panel"><button type="button" class="rowbtn" data-do="settings"><span>Settings</span><small data-notr>한국어 · नेपाली · English</small></button><button type="button" class="rowbtn" data-do="about"><span>About this project</span></button><button type="button" class="rowbtn" data-do="sources"><span>Sources and licences</span></button><a class="rowbtn" href="privacy.html" id="lnkPrivacy"><span>Privacy</span></a></div>
  <div class="panel"><h2>Emergency numbers</h2>
    ${SOS_NOTE}${Object.entries(SOS).map(([c, v]) => `<h2>${c}</h2>${v.map(([n, l]) => tel(n, l)).join('')}`).join('')}</div>
  <div class="panel"><p style="padding-top:14px"><b>For data research and tracking. Not an official government warning.</b></p><p>Boundaries on the map do not imply legal borders or any position on a territory.</p></div></div>`));

// event detail: go to the map
const vm = mk('<button type="button" class="app-only" data-do="map" style="margin-top:10px;font-weight:650;border:0;background:#e2e8eb">View on map</button>'); $('secDetail').append(vm);
$('layers').append(mk('<button type="button" id="sheetX">Done</button>'));
$('sheetX').addEventListener('click', () => $('btnLayers').click());

// Settings: the language comes first
$('more').querySelector('.head').after(mk(`<div id="setLang"><h3>Language</h3>${seg()}<p class="tr-note cap">The translation is by the project, not yet checked by a native speaker. The English text applies.</p></div>`));
// wide windows: name and close button of the open panel
const sideHead = mk('<div id="sideHead"><b id="sideT"></b><button type="button" id="sideX" aria-label="Close">✕</button></div>');
sideHead.querySelector('#sideX').addEventListener('click', () => show('map'));

// About: short Korean and Nepali version, the English text one tap away
const ab = $('about'), en = mk('<div id="aboutEn"></div>'); while (ab.children.length > 1) en.append(ab.children[1]);
const sw = mk('<p><button type="button" id="aboutSw">Show the full English text</button></p>'); ab.append(sw);
for (const k of ['ko', 'ne']) { const d = mk(`<div class="tr-about" lang="${k}" data-k="${k}" hidden></div>`); d.innerHTML = window.ABOUT_TR[k]; ab.append(d); }
ab.append(en); let full = false;
const aboutLang = () => { const t = I18N.lang !== 'en' && !full; en.hidden = t; sw.hidden = I18N.lang === 'en'; $('aboutSw').textContent = full ? 'Show the summary' : 'Show the full English text'; ab.querySelectorAll('.tr-about').forEach(d => { d.hidden = !(t && d.dataset.k === I18N.lang); }); };
$('aboutSw').addEventListener('click', () => { full = !full; aboutLang(); ab.scrollTop = 0; });

// standing notice on every screen, and the sources page
const NOTE = '<span>For data research</span><b>Not an official government warning</b><span>Borders are not legal boundaries</span>';
$('banner').before(mk(`<button type="button" id="notice" data-do="sources">${NOTE}</button>`));
const so = mk('<div class="drawer about" id="sources"><div class="head"><b>Sources and licences</b><button id="btnCloseSources" type="button">Close</button></div></div>');
so.append($('srcTpl').content); B.append(so); $('btnCloseSources').addEventListener('click', () => so.classList.remove('open'));
addEventListener('keydown', e => { if (e.key === 'Escape') so.classList.remove('open'); });

// first start
const wel = mk(`<div id="welcome" role="dialog" aria-modal="true" aria-labelledby="welT" hidden>${seg()}<img src="icon-192.png" alt=""><h2 id="welT">Listening for collapsing ice and rock</h2>
  <p>This app listens to four open seismic stations across the central Himalaya. It looks for the signal of a rock and ice collapse, which can turn into a flood downstream.</p>
  <div class="warn"><p><b>For data research and tracking. Not an official government warning.</b></p><p>Student prototype. It is not a warning system and must not be used as one.</p><p>Its notices can be wrong or missing. Always follow official warnings.</p><p>Boundaries on the map do not imply legal borders or any position on a territory.</p><p style="margin:0">Notices arrive only while this app is open on the screen.</p></div>
  <p style="margin-top:16px"><small>Starting turns on sound and asks to send notifications.</small></p><button type="button" class="go">Start watching</button></div>`);
B.append(wel); wel.hidden = store.get('rid_seen') === '1';
wel.querySelector('.go').addEventListener('click', () => { store.set('rid_seen', '1'); wel.hidden = true; window.RID_NATIVE && RID_NATIVE.askNotifications(); });

let tab = 'map', cur = '';
const desk = () => cur === 'desk', side = document.querySelector('.side'), mainEl = document.querySelector('.main');
const toMap = () => { if (!desk()) show('map'); };  // in a wide window the map is always in view
function show(k) {
  tab = k; TABS.forEach(([t]) => B.classList.toggle('t-' + t, t === k));
  tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === k)));
  $('barTitle').textContent = sideHead.firstChild.textContent = TABS.find(t => t[0] === k)[1];
  if (!$('layers').hidden && k !== 'map' && !desk()) $('btnLayers').click();
  document.querySelector('.app').scrollTop = side.scrollTop = 0; dispatchEvent(new Event('resize'));
}
tabs.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { const open = document.querySelector('.drawer.open'); closeDrawers(); show(desk() && !open && b.dataset.tab === tab ? 'map' : b.dataset.tab); } });
addEventListener('rid-pick', () => { if (desk()) { closeDrawers(); if (tab !== 'events') show('events'); } });
const closeDrawers = () => { $('about').classList.remove('open'); $('more').classList.remove('open'); so.classList.remove('open'); };
const press = id => $(id).click();
document.addEventListener('click', e => {
  const l = e.target.closest('[data-lang]'); if (l) return I18N.set(l.dataset.lang, true);
  if (e.target.closest('#popMap')) { if (!desk() && !$('legend').classList.contains('folded')) press('lgToggle'); return toMap(); }
  const d = e.target.closest('[data-do]'); if (!d) return;
  const a = d.dataset.do;
  if (a === 'sources') { closeDrawers(); so.classList.add('open'); so.scrollTop = 0; } else if (a === 'map') show('map'); else if (a === 'about') press('btnAbout'); else if (a === 'settings') press('btnSettings'); else if (a === 'test') press('btnTestAlarm'); else if (a === 'live') { press('btnLive'); toMap(); }
  else { $('rSpeed').value = '60'; document.querySelector(`[data-preset="${a}"]`).click(); toMap(); }
});
// a replay or live start from Settings closes the page so the map is seen
$('more').addEventListener('click', e => { if (B.classList.contains('appui') && e.target.closest('[data-preset],#btnReplay,#btnLive')) { closeDrawers(); toMap(); } });

$('lgMore').addEventListener('toggle', () => dispatchEvent(new Event('resize')));
// unacknowledged alerts on the tab
new MutationObserver(() => { const s = window.__xcheck && __xcheck.state; if (!s) return; const n = s.alarms.filter(a => a.level !== 'info' && !a.ack), b = $('alBadge'); b.hidden = !n.length; b.textContent = n.length; b.className = 'badge' + (n.some(a => a.level === 'red') ? '' : ' orange'); }).observe($('alarmBody'), { childList:true });
new MutationObserver(() => B.classList.toggle('live-ok', ['chipEmsc', 'chipUsgs', 'chipWave'].every(i => $(i).classList.contains('ok')))).observe($('statusBlock'), { attributes:true, subtree:true, attributeFilter:['class'] });
$('btnAbout').addEventListener('click', () => so.classList.remove('open')); $('btnSettings').addEventListener('click', () => so.classList.remove('open'));
new ResizeObserver(() => B.style.setProperty('--sth', $('banner').offsetHeight + 'px')).observe($('banner'));

addEventListener('langchange2', () => { window.RID_TITLE = document.querySelector('.top h1').textContent; dispatchEvent(new Event('rid-title')); document.querySelector('meta[name="apple-mobile-web-app-title"]').content = I18N.lang === 'ko' ? '산사태 탐지기' : 'Rock-Ice Detector'; document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === I18N.lang))); document.querySelectorAll('.tr-note').forEach(n => { n.style.display = I18N.lang === 'en' ? 'none' : ''; }); $('lnkPrivacy').href = 'privacy.html#' + I18N.lang; aboutLang(); dispatchEvent(new Event('resize')); });  // resize: the map and waveform labels are drawn again

// one look in two layouts: 'phone' (tabs at the foot) and 'desk' (menu on the left, panel beside the map)
const mode = () => {
  const k = B.classList.contains('m-phone') ? 'phone' : B.classList.contains('m-wide') ? 'desk' : ''; if (!k || k === cur) return;
  cur = k; const d = k === 'desk'; B.classList.add('appui'); B.classList.toggle('desk', d);
  (d ? document.querySelector('.mapwrap') : B).append($('layers'));
  if (d) { side.prepend(sideHead); side.append($('pgAlerts'), $('pgMore')); if (innerWidth < 1200) { $('legend').classList.add('folded'); $('lgToggle').setAttribute('aria-expanded', 'false'); } } else { sideHead.remove(); mainEl.after($('pgAlerts'), $('pgMore')); }
  show(tab);
};
new MutationObserver(mode).observe(B, { attributes:true, attributeFilter:['class'] });
// back button on Android
window.RID_BACK = () => { if (!$('alarmPop').hidden) return true; if (so.classList.contains('open') || $('about').classList.contains('open') || $('more').classList.contains('open')) { closeDrawers(); return true; } if (!$('layers').hidden) { press('btnLayers'); return true; } if (B.classList.contains('appui') && tab !== 'map') { show('map'); return true; } return false; };
I18N.start(); mode();
if (!NATIVE && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
