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
// 1. after "Acknowledge" the status card keeps showing the signal (RID_HELD), and a tap opens the notice again (G.rev)
once('function RE(){for(let B of G.alarms)B.ack=!0;', 'function RE(){G.rev=null;for(let B of G.alarms)B.ack=!0;', 'acknowledge');
once('function oA(){let B=JB(),A=h("banner");if(!A)return;', `function RID_SOLVED(a){if(a.note&&a.note.startsWith("Subsequently attributed"))return!0;let e=a.key.startsWith("ev:")?G.events.find(x=>a.key.startsWith("ev:"+x.key+":")):a.note&&a.sigT?G.events.find(x=>x.check&&x.check.wave&&!x.check.wave.none&&Math.abs(x.check.wave.tOn-a.sigT)<4e5):null;return!!e&&!!e.check&&e.check.level==="usual"}
function RID_HELD(){if(!kE())return null;let n=NA(),L=G.alarms.filter(a=>a.ack&&!a.test&&a.level!=="info"&&!!a.replay===(G.mode==="sim")&&n-a.t<216e5&&!RID_SOLVED(a));if(!L.length)return null;let on=L.some(a=>{let S=a.sigT!=null&&bB().find(x=>Z(x)===a.sigK),t=S&&HC(S).find(x=>Math.abs(x.tOn-a.sigT)<9e4);return!!t&&!!t.open&&t.tOn+t.dur*1e3>n-72e4});return{a:L.find(x=>x.level==="red")||L[0],on}}
var RID_HK="";function RID_TICK(){let x=RID_HELD(),k=x?x.a.id+"|"+x.on:"";k!==RID_HK&&(RID_HK=k,oA())}
function oA(){let B=JB(),A=h("banner");if(!A)return;let RH=RID_HELD();RH&&B&&B.level==="info"&&(B=null);`, 'held signal');
once('let M="banner "+(B?B.level:I[0])', 'RH&&!B&&(I=["hold hold-"+RH.a.level,(RH.a.replay?"REPLAY: ":"")+(RH.on?"Possible collapse, signal continuing":"Possible collapse signal earlier"),[(RH.on?"Started around ":"Detected around ")+gA(RH.a.sigT||RH.a.t).slice(11)+" UTC.","Tap to read the notice again."].concat(C.length?["No connection to: "+C.map(H=>E[H]).join(", ")+"."]:[])]);let M="banner "+(B?B.level:I[0])', 'held card');
once('`<div class="b-title">${r(I[1])}</div><div class="b-body">${r(I[2])}</div>`,Y=', '`<div class="b-title">${r(I[1])}</div><div class="b-body">${[].concat(I[2]).map(H=>"<span>"+r(H)+"</span>").join(" ")}</div>${RH?`<button type="button" class="b-again">Details</button>`:""}`,Y=', 'card text');
once('let H=Y&&!B.popHidden,k=H?sE(B):"",s=H?[B.id,B.level,B.title,B.body,B.net||"",k].join("|"):"";if(H&&R.dataset.key!==s&&(R.dataset.key=s,R.className="pop-box "+B.level,R.innerHTML=lG(B,k,D)),', 'let P=Y&&!B.popHidden?B:!Y&&G.rev?G.rev:null,H=!!P,k=H?sE(P):"",s=H?[P.id,P.level,P.title,P.body,P.net||"",k].join("|"):"";if(H&&R.dataset.key!==s&&(R.dataset.key=s,R.className="pop-box "+P.level,R.innerHTML=lG(P,k,gA(P.t)+" UTC"+(P.replay?" (replay time)":""))),', 'notice again');
once('h("banner").addEventListener("click",I=>{', 'h("banner").addEventListener("click",I=>{if(h("banner").classList.contains("hold")){let x=RID_HELD();x&&(G.rev=x.a,oA());return}', 'tap on the card');
once('let Q=()=>{let I=JB();I&&!h("alarmPop").hidden', 'let Q=()=>{if(G.rev&&!h("alarmPop").hidden){G.rev=null,oA();return}let I=JB();I&&!h("alarmPop").hidden', 'close the notice');
once('let M=JB();Q(),fM(),', 'let M=G.rev||JB(),RV=G.rev;Q(),fM(),RV&&RV.lat!=null&&RV.lon!=null&&iI(RV.lon,RV.lat,3.2),', 'view map');
once('bG(B),ZC(),', 'bG(B),RID_TICK(),ZC(),', 'refresh the card');
// 2. the map opens on Nepal, not on the newest earthquake
once('j.lon=B.lon,j.lat=B.lat,j.k=mG,m())}', 'm())}', 'first view');
once('let w=Math.max(1e-6,E*j.k),I=A/2/(yA*w)', '!j.touched&&!j.set&&A>0&&Q>0&&document.body.classList.contains("appui")&&(j.set=1,j.lon=YA.mode==="phone"?85.6:84.8,j.lat=28.2,j.k=(j.kMin||1)*1.35);let w=Math.max(1e-6,E*j.k),I=A/2/(yA*w)', 'phone view');
// map labels: country names in the chosen language, and no label under the legend, the cards, the buttons or the scale
once('function UU(B,A,Q){let E=window.devicePixelRatio||1,g=[', `function RID_OBS(){let R=h("map").getBoundingClientRect(),L=[];for(let q of["#legend","#banner",".ctl.scale",".ctl.mapbtn",".ctl.zoom","#layers"]){let e=document.querySelector(q);if(!e)continue;let c=e.getBoundingClientRect();c.width>1&&c.height>1&&c.right>R.left&&c.left<R.right&&c.bottom>R.top&&c.top<R.bottom&&L.push([c.left-R.left-5,c.top-R.top-5,c.right-R.left+5,c.bottom-R.top+5].map(Math.round))}return L}
function RID_CNAMES(C,B,A,w,I,O,p){let lg=document.documentElement.lang,loc=lg==="ko"||lg==="ne",z=Math.min(15,10+j.k),done={},V=[];C.font=loc?"600 "+Math.max(14,z)+"px Arial":z+"px Arial";for(let[i,t,a]of xg.names.concat([["NEPAL",86.1,27.35]])){let x=w(t),y=I(a);if(x<0||x>B||y<16||y>A||i==="NEPAL"&&done[i])continue;let q=loc?I18N.tr(i[0]+i.slice(1).toLowerCase()):i.split("").join(" "),W=C.measureText(q).width/2;x=Math.max(W+8,Math.min(B-W-8,x));for(let[dx,dy]of[[0,0],[0,-22],[0,22],[0,-44],[-44,0],[44,0],[0,44],[0,-66],[-44,-44]]){let r=[x+dx-W-4,y+dy-13,x+dx+W+4,y+dy+5];if(r[0]<2||r[2]>B-2||r[1]<26||r[3]>A-4||O.concat(V).some(o=>r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1]))continue;p(q,x+dx,y+dy),V.push(r),done[i]=1;break}}return V}
function UU(B,A,Q){let RO=RID_OBS(),E=window.devicePixelRatio||1,g=[document.documentElement.lang,RO.join(";"),`, 'label layer');
once('for(let[i,t,QA]of xg.names){let q=i.split(" ").map(nA=>nA.split("").join(" ")).join("   "),sA=C.measureText(q).width;p(q,w(t),I(QA)),vB.push([w(t)-sA/2-4,I(QA)-13,w(t)+sA/2+4,I(QA)+5])}', 'vB.push(...RID_CNAMES(C,B,A,w,I,RO.concat(HA.map(S=>{let K=kQ(S,Q);return[K.x-10,K.y-12,K.x+(K.off?185:62),K.y+12]})),p),...RO);', 'country names');
once('F=M?(D?D.offsetTop+D.offsetHeight:112)+24:76,', 'LG=h("legend"),F=Math.min(Q.h-130,Math.max((D?D.offsetTop+D.offsetHeight:112)+24,M&&LG&&LG.offsetParent?LG.offsetTop+LG.offsetHeight+24:0)),', 'stations at the edge');
once('h("lgToggle").setAttribute("aria-expanded",String(!B))}', 'h("lgToggle").setAttribute("aria-expanded",String(!B)),requestAnimationFrame(()=>m())}', 'redraw after the legend');
// the browser tab shows the title in the chosen language
once('KI=document.title;', 'KI=document.title;addEventListener("rid-title",()=>{KI=window.RID_TITLE,FQ||(document.title=KI)});', 'tab title');
// one layout for phones and small tablets, one for wide windows; the selected event opens inside the list in both
once('phone:matchMedia("(max-width:600px), (max-width:900px) and (max-height:500px)")', 'phone:matchMedia("(max-width:900px)")', 'layout switch');
once('let Q=YA.mode==="phone"&&G.selected?[', 'let Q=G.selected?[', 'event detail in the list');
once('function cU(B){G.selected=B,m(),', 'function cU(B){G.selected=B,m(),dispatchEvent(new Event("rid-pick")),', 'event picked on the map');
// 3. the legend stays folded on a phone
once('D&&F.hidden&&YA.mode==="phone"&&VC(!1),F.hidden=!D', 'F.hidden=!D', 'legend');
// 4. place and advice first, then the details (order set in app.css)
once('<div class="pop-title" id="popTitle">${r(B.title)}</div>', '<div class="pop-title" id="popTitle">${r(B.title)}</div><div id="popWhere">${E("Location",zG(B)).replace("<br>","")}</div>', 'place line');
once('${E("Level",ug(B))}${E("Location",zG(B))}', '${E("Level",ug(B))}', 'place moved');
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
