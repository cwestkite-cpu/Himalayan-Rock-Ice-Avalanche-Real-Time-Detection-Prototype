// node build.mjs         -> index.html, sw.js   (website, upload to GitHub Pages)
// node build.mjs app     -> also www/           (files packed into the Android and iOS apps)
// src/base.html is the detector page. Replace it with a newer version of the page and build again.
import fs from 'node:fs'; import crypto from 'node:crypto';
const r = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
let h = r('src/base.html');
const once = (a, b, what) => { const n = h.split(a).length - 1; if (n !== 1) throw new Error(`${what}: expected once in src/base.html, found ${n}`); h = h.replace(a, () => b); };
once('</style>\n</head>', `</style>\n<style>\n${r('src/app.css')}</style>\n</head>`, 'styles');
once('YA.mode==="phone"&&U.pointerType==="touch"', 'YA.mode==="phone"&&!document.body.classList.contains("appui")&&U.pointerType==="touch"', 'one-finger map');
// borders: Natural Earth, disputed sections dashed (src/borders.json, made by tools/borders.py)
once('NC=()=>UA.borders||(UA.borders=iB(XA.borders))', 'NC=()=>UA.borders||(UA.borders=RID_BORDERS.solid)', 'solid borders');
h = h.replace(/borders:"[A-Za-z0-9+\/=]{5000,}"/, 'borders:""');
once('}C.stroke(),C.restore(),C.strokeStyle="#000"', '}C.stroke(),RID_BORDERS.draw(C,w,I,R),C.restore(),C.strokeStyle="#000"', 'dashed borders');
once('Nepal: COD-AB; other countries: Natural Earth 10m admin 0; disputed sections are not marked', 'Natural Earth 10m; disputed sections dashed; not legal boundaries', 'border note');
once('Borders: COD-AB (Nepal) and Natural Earth 10m (other countries), as drawn in the sources; disputed sections are not marked.', 'Borders: Natural Earth 10m (public domain); disputed sections and claim lines are dashed; no line implies a legal boundary.', 'border credit');
once('<span><i class="ln bd"></i>Borders</span>', '<span><i class="ln bd"></i>Borders</span><span><i class="ln bd dsp"></i>Disputed borders</span>', 'legend');
once('Country borders as in the sources.', 'Borders from Natural Earth, disputed sections dashed. They do not imply legal boundaries.', 'legend text');
once('</b><br>${tG.map(r).join("<br>")}</div>', '</b>${window.RID_TEL()}</div>', 'call links in a notice');
once('Generated automatically by a student prototype from open seismic data. Not an official warning; it may be wrong.', 'NOT AN OFFICIAL GOVERNMENT WARNING. Generated automatically from open seismic data, for research and data tracking. It may be wrong.', 'alarm notice');
once('class="pop-net">NOT AN', 'class="pop-net pop-legal">NOT AN', 'alarm notice class');
// level names in English: Record / Watch / Danger signal (the words official alert, flood alert etc. stay)
const EN = JSON.parse(r('src/en_levels.json')), cut = h.lastIndexOf('<script>');
let st = h.slice(0, cut), js = h.slice(cut);
const lv = s => { const P = EN.keep; P.forEach((p, n) => { s = s.replaceAll(p, `\u0001${n}\u0002`); }); for (const [a, c] of EN.rules) s = s.replaceAll(a, c); P.forEach((p, n) => { s = s.replaceAll(`\u0001${n}\u0002`, p); }); return s; };
const hd = st.indexOf('</head>');
st = st.slice(0, hd) + st.slice(hd).replace(/>([^<]+)</g, (m, t) => '>' + lv(t) + '<').replace('<h2>Alarms</h2>', '<h2>Notices so far</h2>');
for (const [a, c, n] of EN.js) { const k = js.split(a).length - 1; if (k !== n) throw new Error(`level name ${a}: expected ${n}, found ${k}`); js = js.replaceAll(a, c); }
h = st + js;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const SRC = r('src/sources.html').replace('__KO__', () => r('src/sources.ko.html')).replace('__NE__', () => r('src/sources.ne.html')).replace('__LICENSES__', () => esc(r('src/licenses.txt')));
const BORD = `window.RID_BORDERS=(()=>{const f=a=>a.map(p=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1]);}return{x0,y0,x1,y1,p};}),d=${r('src/borders.json')},s=f(d.solid),k=f(d.dashed);return{solid:s,dashed:k,draw(C,X,Y,vis){C.setLineDash([5,4]);C.beginPath();for(const l of k){if(!vis(l))continue;const p=l.p;C.moveTo(X(p[0]),Y(p[1]));for(let i=2;i<p.length;i+=2)C.lineTo(X(p[i]),Y(p[i+1]));}C.stroke();C.setLineDash([]);}}})();\n`;
const i = h.lastIndexOf('<script>');
h = h.slice(0, i) + `<!--native-->\n<script>\n${BORD}${r('src/i18n.js')}</script>\n<template id="srcTpl">${SRC}</template>\n` + h.slice(i);
const j = h.lastIndexOf('</body>');
h = h.slice(0, j) + `<script>\n${r('src/about_tr.js')}${r('src/app.js')}</script>\n` + h.slice(j);
fs.writeFileSync('index.html', h);
const ver = crypto.createHash('sha256').update(h).digest('hex').slice(0, 10);
fs.writeFileSync('sw.js', r('src/sw.js').replace('__VER__', ver));
if (process.argv[2] === 'app') {
  const { build } = await import('esbuild');
  fs.mkdirSync('www', { recursive:true });
  await build({ entryPoints:['src/native.js'], bundle:true, minify:true, format:'iife', outfile:'www/native.js', logLevel:'warning' });
  fs.writeFileSync('www/index.html', h.replace('<!--native-->', '<script src="native.js"></script>').replace(/<link rel="manifest"[^>]*>\n?/, ''));
  for (const f of ['privacy.html', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) fs.copyFileSync(f, 'www/' + f);
}
console.log('built', ver);
