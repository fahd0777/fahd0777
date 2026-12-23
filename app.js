{
const $=i=>document.getElementById(i),root=document.documentElement;
/* a page without some part gets a detached stand-in, so the code below stays simple */
const E=(i,t='div')=>$(i)||document.createElement(t);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=t=>t*t*(3-2*t),span=(x,a,b)=>ease(clamp((x-a)/(b-a)));
let lang='ar';try{lang=localStorage.getItem('site-lang')||'ar'}catch{}

/* ---------- content ---------- */
const bolt=[[[518,42],[220,408],[306,368],'#e0302b','#f4622a'],[[518,42],[306,368],[380,322],'#ffb347','#f47a2a'],[[380,322],[486,322],[398,368],[306,368],'#ffc65c','#f79a32'],[[220,408],[306,368],[398,368],[328,410],'#d3263a','#b01c33'],[[486,322],[188,692],[398,368],'#f4622a','#ff9a3a'],[[398,368],[328,410],[188,692],'#ffb04a','#c9242f']];
const steelF=[[[240,168],[392,168],[328,245],[298,245],[288,298],[188,420]],[[188,426],[258,426],[202,626],[148,556]],[[476,168],[568,168],[550,246],[438,246]],[[514,322],[494,408],[444,408]]];
const keys=['services','projects','training','about','contact'],site=document.body.dataset.page;
/* ---------- language ---------- */
const tr=[...document.querySelectorAll('[data-en]')],ar=new Map(tr.map(e=>[e,e.textContent]));
const chipBox=E('chips'),chipText=[['إعلانات','Ads'],['محتوى','Content'],['ليدز','Leads'],['براند','Brand'],['مبيعات','Sales'],['ميزانية','Budget'],['تحليل','Analysis'],['AI','AI']];
chipBox.innerHTML=chipText.map(()=>'<span class="chip"></span>').join('');
const chips=[...chipBox.children];let size=[];
const wa=m=>'https://wa.me/201013851353?text='+encodeURIComponent(m);
function setLang(l){lang=l;root.lang=l;root.dir=l=='en'?'ltr':'rtl';
 for(const e of tr)e.textContent=l=='en'?e.dataset.en:ar.get(e);
 for(const e of document.querySelectorAll('.lit'))e.innerHTML=e.textContent.trim().split(/\s+/).map(w=>`<i>${w}</i>`).join(' ');
 for(const e of document.querySelectorAll('[data-ph]'))e.placeholder=e.dataset.ph.split('|')[l=='en'?1:0];
 for(const e of document.querySelectorAll('[data-wa]'))e.href=wa(e.dataset.wa.split('|')[l=='en'?1:0]);
 chips.forEach((c,i)=>c.textContent=chipText[i][l=='en'?1:0]);
 $('lang').textContent=l=='en'?'ع':'EN';$('lang').setAttribute('aria-label',l=='en'?'العربية':'English');
 E('prev').textContent=l=='en'?'←':'→';E('next').textContent=l=='en'?'→':'←';forms();calc();
 try{localStorage.setItem('site-lang',l)}catch{}}
$('lang').onclick=()=>{setLang(lang=='en'?'ar':'en');layout();onScroll()};

/* ---------- 3D threads (WebGL points) ---------- */
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,T=6.2832;
const N=innerWidth<760?9000:16000,hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const GOLD=hex('#d3ab52'),PALE=hex('#f7e3ab'),FIRE=hex('#f4622a'),STEEL=hex('#aab4b7'),WHITE=[1,1,1];
/* a shape is a weighted list of samplers, each returning [x,y,z,colour] in a unit circle, y up */
function build(parts){const sum=parts.reduce((s,p)=>s+p[0],0),P=new Float32Array(N*3),C=new Float32Array(N*3);let i=0;
 parts.forEach(([w,f],k)=>{const end=k==parts.length-1?N:Math.min(N,i+Math.round(N*w/sum));for(;i<end;i++){const[x,y,z,c]=f();P.set([x,y,z],i*3);C.set(c,i*3)}});
 for(let j=N-1;j>0;j--){const k=Math.floor(rnd()*(j+1));for(let m=0;m<3;m++){[P[j*3+m],P[k*3+m]]=[P[k*3+m],P[j*3+m]];[C[j*3+m],C[k*3+m]]=[C[k*3+m],C[j*3+m]]}}
 return{P,C}}
const HEAT=['#8f1220','#d3263a','#f4622a','#ff9a3a','#ffd05c','#fff3cf'].map(hex),heat=v=>{const x=clamp(v)*4.999,i=Math.floor(x);return HEAT[i].map((c,k)=>c+(HEAT[i+1][k]-c)*(x-i))};
const mix=(a,b,t)=>a+(b-a)*t,jit=s=>(rnd()-.5)*s;
const seg=(a,b,c,s=.012)=>()=>{const t=rnd();return[mix(a[0],b[0],t)+jit(s),mix(a[1],b[1],t)+jit(s),mix(a[2],b[2],t)+jit(s),c]};
const ball=(x,y,z,r,c)=>()=>{const u=rnd()*2-1,a=rnd()*T,q=Math.sqrt(1-u*u);return[x+q*Math.cos(a)*r,y+u*r,z+q*Math.sin(a)*r,c]};
const slab=(poly,d,c)=>{const n=poly.length,L=poly.map((p,i)=>Math.hypot(p[0]-poly[(i+1)%n][0],p[1]-poly[(i+1)%n][1])),S=L.reduce((a,b)=>a+b);
 return()=>{let q=rnd()*S,i=0;while(q>L[i]&&i<n-1)q-=L[i++];const a=poly[i],b=poly[(i+1)%n],t=q/L[i],e=rnd(),z=e<.42?d:e<.84?-d:mix(-d,d,rnd());return[mix(a[0],b[0],t)+jit(.01),mix(a[1],b[1],t)+jit(.01),z,c]}};
const fill=(t,d,c)=>()=>{let a=rnd(),b=rnd();if(a+b>1)a=1-a,b=1-b;const g=i=>t[0][i]+(t[1][i]-t[0][i])*a+(t[2][i]-t[0][i])*b;return[g(0),g(1),rnd()<.5?d:-d,c]};
const cube=(x,y,z,w,h,d,c)=>{const o=[],v=(i,j,k)=>[x+i*w,y+j*h,z+k*d];for(const[a,b]of[[0,0],[0,1],[1,0],[1,1]])o.push([w,seg(v(0,a,b),v(1,a,b),c)],[h,seg(v(a,0,b),v(a,1,b),c)],[d,seg(v(a,b,0),v(a,b,1),c)]);return o};
const u=p=>[(p[0]-352)/312,(354-p[1])/312];
const shape={
tangle:()=>build([0,1,2,3,4,5].map(k=>{const f=Array.from({length:9},()=>1+Math.floor(rnd()*4)),h=Array.from({length:9},()=>rnd()*T),base=[.3,.55,.42,.62,.36,.5][k];
 return[1,()=>{const t=rnd()*T,g=i=>Math.sin(f[i]*t+h[i])*.62+Math.sin(f[i+1]*t+h[i+1])*.42+Math.sin(f[i+2]*t*1+h[i+2])*.24,s=rnd()<.05?.4:.016;return[g(0)*1.02+jit(s),g(3)*1.02+jit(s),g(6)+jit(s),heat(base+.36*Math.sin(t*2+h[8])+jit(.16))]}]})),
mark:()=>{const o=[];for(const[a,b]of[[-57,108],[119,293]])o.push([3.4,()=>{const t=mix(a,b,rnd())*T/360,e=rnd(),r=e<.4?1:e<.8?.917:mix(.917,1,rnd());return[r*Math.cos(t),-r*Math.sin(t),rnd()<.5?.1:-.1,rnd()<.3?WHITE:STEEL]}]);
 for(const f of steelF)o.push([1,slab(f.map(u),.1,STEEL)]);
 for(const f of bolt){const p=f.filter(Array.isArray).map(u),c=hex(f.at(-2));o.push([1.3,fill(p,.17,c)]);if(p[3])o.push([1,fill([p[0],p[2],p[3]],.17,c)])}
 o.push([2.6,slab([[518,42],[380,322],[486,322],[188,692],[328,410],[220,408]].map(u),.17,PALE)]);return build(o)},
services:()=>{const n=[0,1,2,3,4,5].map(i=>{const a=i*T/6*1.25;return[Math.cos(a)*.66,.95-i*.38,Math.sin(a)*.66]}),o=n.map((p,i)=>[2.2,ball(...p,.17,i==5?FIRE:i%2?PALE:GOLD)]);
 o.push([5,()=>{const t=rnd()*5,a=t*T/6*1.25;return[Math.cos(a)*.66+jit(.02),.95-t*.38+jit(.02),Math.sin(a)*.66+jit(.02),GOLD]}]);n.forEach(p=>o.push([.35,seg([0,p[1],0],p,STEEL)]));o.push([1,seg([0,1.1,0],[0,-1.1,0],STEEL)]);return build(o)},
projects:()=>{const o=[];for(const[x,z,h,c]of[[-.95,-.2,1.05,STEEL],[-.3,-.35,1.95,FIRE],[.4,-.1,1.4,GOLD]]){for(let y=0;y<=h;y+=h/Math.round(h/.17))o.push(...cube(x,-1+y,z,.55,.001,.55,c).filter((_,i)=>i%3!=1));o.push(...cube(x,-1,z,.55,h,.55,c).filter((_,i)=>i%3==1).map(([w,f])=>[w*1.6,f]))}
 for(let i=-6;i<=6;i++)o.push([.8,seg([i*.22,-1,-1.2],[i*.22,-1,1.2],STEEL,.004)],[.8,seg([-1.32,-1,i*.2],[1.32,-1,i*.2],STEEL,.004)]);return build(o)},
training:()=>{const d=[[0,.42,-.95],[1.05,.42,0],[0,.42,.95],[-1.05,.42,0]],o=[];for(let i=0;i<4;i++){const a=d[i],b=d[(i+1)%4],l=p=>[p[0],p[1]-.08,p[2]];o.push([2.4,seg(a,b,WHITE)],[2.4,seg(l(a),l(b),WHITE)])}
 o.push([5,()=>{const a=rnd()*2-1,b=rnd()*2-1;return[(a+b)*.52,.42,(a-b)*.475,PALE]}],[5,()=>{const a=rnd()*T,y=mix(-.32,.3,rnd());return[Math.cos(a)*.58,y,Math.sin(a)*.54,STEEL]}],[1.6,()=>{const a=rnd()*T;return[Math.cos(a)*.58,-.34+jit(.02),Math.sin(a)*.54,WHITE]}],[1.2,seg([0,.44,0],[.86,.44,.18],GOLD)],[1.2,seg([.86,.44,.18],[.86,-.35,.18],GOLD)],[1.5,()=>{const t=rnd();return[.86+jit(.2*t+.04),-.35-t*.32,.18+jit(.2*t+.04),FIRE]}]);return build(o)},
contact:()=>{const p=[],r=.24,q=(x,y,a)=>{for(let i=0;i<=6;i++){const t=a+i*T/24;p.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}};q(.78,.5,0);q(-.78,.5,T/4);q(-.78,-.22,T/2);p.push([-.62,-.46],[-.62,-.92],[-.16,-.46]);q(.78,-.22,T*.75);
 return build([[9,slab(p,.2,GOLD)],...[-.48,0,.48].map((x,i)=>[1.6,ball(x,.14,0,.13,i==1?FIRE:PALE)]),[2,()=>[jit(2),mix(-.44,.72,rnd()),-.2,STEEL]]])}};
shape.about=shape.mark;const made={},get=k=>made[k]??=shape[k]();
const G=$('gl').getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let U={},buf={},shown='';
if(G){const sh=(t,s)=>{const x=G.createShader(t);G.shaderSource(x,s);G.compileShader(x);return x},pr=G.createProgram();
 G.attachShader(pr,sh(G.VERTEX_SHADER,`attribute vec3 a,b,ca,cb;attribute float r;uniform float t,m,d,sz;uniform vec2 v,c,rot,mp;uniform float R;uniform float hot;varying vec3 col;varying float al;
 void main(){float k=smoothstep(r*.45,r*.45+.55,m);vec3 q=a;q+=.07*sin(q.yzx*3.+t*.7);float an=t*.12;q.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz;
 vec3 p=mix(q,b,k);p+=sin(k*3.1416)*.55*vec3(sin(r*40.+t),cos(r*57.),sin(r*31.));
 float s=sin(rot.y),o=cos(rot.y);p.xz=mat2(o,-s,s,o)*p.xz;s=sin(rot.x);o=cos(rot.x);p.yz=mat2(o,s,-s,o)*p.yz;
 float f=2.9/(2.9-p.z);vec2 x=c+vec2(p.x,-p.y)*R*f;vec2 w=x-mp;float g=length(w);float near=exp(-g*g/16000.);x+=w/(g+1.)*20.*near+near*3.5*vec2(sin(t*23.+r*90.),cos(t*27.+r*70.));
 float wave=hot*(1.-k)*pow(.5+.5*sin(q.x*2.6+q.y*3.4-t*2.2),10.);
 gl_Position=vec4(x.x/v.x*2.-1.,1.-x.y/v.y*2.,0,1);float fire=clamp(near*1.25+wave*.75,0.,1.);gl_PointSize=(.9+r*1.5)*sz*d*f*(1.+fire*.75);col=mix(mix(ca,cb,k),mix(vec3(1.,.5,.12),vec3(1.,.84,.36),fire),fire);al=clamp(.34+.42*(p.z+.8)+fire*.6,.18,1.);}`));
 G.attachShader(pr,sh(G.FRAGMENT_SHADER,`precision mediump float;varying vec3 col;varying float al;uniform float o;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.18,d)*al*o;gl_FragColor=vec4(col*a,a*.6);}`));
 G.linkProgram(pr);G.useProgram(pr);for(const n of['t','m','d','sz','v','c','rot','mp','R','o','hot'])U[n]=G.getUniformLocation(pr,n);
 const put=(n,k,data)=>{buf[n]??=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,buf[n]);G.bufferData(G.ARRAY_BUFFER,data,G.STATIC_DRAW);const l=G.getAttribLocation(pr,n);G.enableVertexAttribArray(l);G.vertexAttribPointer(l,k,G.FLOAT,false,0,0)};
 put('r',1,Float32Array.from({length:N},rnd));put('a',3,get('tangle').P);put('ca',3,get('tangle').C);G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE_MINUS_SRC_ALPHA);
 U.load=k=>{if(shown==k)return;shown=k;put('b',3,get(k).P);put('cb',3,get(k).C)}}

/* ---------- hero overlay: tools, links and the solid mark ---------- */
const cv=E('cv','canvas'),g=cv.getContext('2d'),pin=E('pin');let W=1,H=1,cx,cy,R,small,mx=0,my=0,px=0,py=0,mpx=-999,mpy=-999,prog=0,now='',born=0,dpr=1;
const steel=g.createLinearGradient(-1,-1,1,1);['#f2f5f6','#7d878a','#d5dadb','#4d5659'].forEach((c,i)=>steel.addColorStop(i/3,c));
const loose=chipText.map((_,i)=>{const a=i/8*T+.5;return{x:Math.cos(a)*(1+rnd()*.35),y:Math.sin(a)*(.85+rnd()*.4),r:(rnd()-.5)*.8}});
function layout(){dpr=Math.min(devicePixelRatio||1,2);W=root.clientWidth;H=now=='home'||!now?(pin.clientHeight||innerHeight):innerHeight;small=W<=760;
 cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);
 const c=$('gl'),gh=innerHeight;c.width=W*dpr;c.height=gh*dpr;G?.viewport(0,0,c.width,c.height);
 const s=lang=='en'?1:-1;cx=small?W/2:W/2+s*Math.min(W*.24,340);cy=small?H*.29:H*.54;R=small?Math.min(H*.15,W*.27):Math.min(H*.3,W*.17);size=chips.map(c=>[c.offsetWidth,c.offsetHeight])}
/* heat near the pointer: a glow, flying sparks and short lightning arcs */
const sparks=[];let arcs=[],lastT=0,mvx=0,mvy=0,warm=0,nextArc=0;
function ignite(n,x,y,vx=0,vy=0){for(let i=0;i<n&&sparks.length<170;i++){const a=Math.random()*T,v=60+Math.random()*300;sparks.push({x,y,vx:Math.cos(a)*v+vx,vy:Math.sin(a)*v+vy-70,l:1,d:1.1+Math.random()*1.9})}}
function zap(x0,y0,x1,y1){const n=9,L=Math.hypot(x1-x0,y1-y0),p=[];for(let i=0;i<=n;i++){const u=i/n,o=i&&i<n?(Math.random()-.5)*L*.26:0;p.push([mix(x0,x1,u)-(y1-y0)/L*o,mix(y0,y1,u)+(x1-x0)/L*o])}return p}
const trace=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
function fire(t){const dt=Math.min(.05,t-lastT);lastT=t;const d=Math.hypot(mpx-cx,mpy-cy),close=mpx>-900?1-span(d,R*1.05,R*1.6):0;warm+=(close-warm)*Math.min(1,dt*7);
 g.save();g.globalCompositeOperation='lighter';
 if(warm>.02){const q=R*.85*(1+.07*Math.sin(t*17)+.05*Math.sin(t*41)),h=g.createRadialGradient(mpx,mpy,0,mpx,mpy,q);h.addColorStop(0,`rgba(255,214,120,${.42*warm})`);h.addColorStop(.25,`rgba(244,98,42,${.27*warm})`);h.addColorStop(1,'rgba(211,38,58,0)');g.fillStyle=h;g.fillRect(mpx-q,mpy-q,q*2,q*2);
  const sp=Math.hypot(mvx,mvy);if(Math.random()<warm*(.12+Math.min(.85,sp/14)))ignite(1+Math.min(5,Math.floor(sp/7)),mpx,mpy,mvx*7,mvy*7);
  if(t>nextArc&&close>.4){nextArc=t+.1+Math.random()*.34;const a=Math.random()*T,l=R*(.3+Math.random()*.5),x=mpx+Math.cos(a)*l,y=mpy+Math.sin(a)*l,p=zap(mpx,mpy,x,y),b=p[4+Math.floor(Math.random()*3)],c=a+(Math.random()-.5)*1.7;arcs.push({p,l:1},{p:zap(...b,b[0]+Math.cos(c)*l*.45,b[1]+Math.sin(c)*l*.45),l:.8});ignite(5,x,y)}}
 mvx*=.8;mvy*=.8;g.lineCap=g.lineJoin='round';
 arcs=arcs.filter(a=>(a.l-=dt*5.5)>0);for(const a of arcs){g.strokeStyle=`rgba(244,98,42,${.45*a.l})`;g.lineWidth=9;trace(a.p);g.strokeStyle=`rgba(255,190,80,${.8*a.l})`;g.lineWidth=3.4;trace(a.p);g.strokeStyle=`rgba(255,250,230,${a.l})`;g.lineWidth=1.3;trace(a.p)}
 for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];if((s.l-=dt*s.d)<=0){sparks.splice(i,1);continue}s.vy+=430*dt;s.vx*=1-1.4*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const c=heat(s.l*1.1).map(v=>Math.round(v*255));g.strokeStyle=`rgba(${c},${Math.min(1,s.l*1.6)})`;g.lineWidth=.7+s.l*1.9;g.beginPath();g.moveTo(s.x,s.y);g.lineTo(s.x-s.vx*.035,s.y-s.vy*.035);g.stroke()}
 g.restore()}
const poly=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo((q[0]-352)/312,(q[1]-354)/312):g.moveTo((q[0]-352)/312,(q[1]-354)/312));g.closePath()};
function overlay(t){const p=calm?1:prog,fl=calm?0:t;g.clearRect(0,0,W,H);const lit=span(p,.58,.72),tie=span(p,.42,.72);
 if(!calm){const b=(1-lit)*(.17+.04*Math.sin(t*1.7)),r=g.createRadialGradient(cx,cy,0,cx,cy,R*1.75);r.addColorStop(0,`rgba(244,98,42,${b})`);r.addColorStop(.55,`rgba(176,28,51,${b*.5})`);r.addColorStop(1,'rgba(176,28,51,0)');g.fillStyle=r;g.fillRect(cx-R*1.8,cy-R*1.8,R*3.6,R*3.6)}
 if(lit){const r=g.createRadialGradient(cx,cy,0,cx,cy,R*2.1);r.addColorStop(0,`rgba(244,98,42,${.32*lit})`);r.addColorStop(1,'rgba(244,98,42,0)');g.fillStyle=r;g.fillRect(cx-R*2.2,cy-R*2.2,R*4.4,R*4.4)}
 if(!calm)chips.forEach((c,i)=>{const o=loose[i],a=-T/4+i/8*T,f=span(p,.2+i*.02,.62+i*.012),ey=small?1.34:1.3,x0=cx+o.x*R*1.35+Math.sin(fl*.5+i)*8+px*22,y0=cy+o.y*R*1.2+Math.cos(fl*.6+i*2)*8+py*22,x=mix(x0,cx+Math.cos(a)*R*1.42,f),y=mix(y0,cy+Math.sin(a)*R*ey,f),ix=cx+Math.cos(a)*R,iy=cy+Math.sin(a)*R,hw=size[i][0]/2,hh=size[i][1]/2,X=clamp(x,hw+6,W-hw-6);
  if(tie){g.globalAlpha=tie;g.strokeStyle='#d3ab52';g.lineWidth=2;g.beginPath();g.moveTo(X,y);g.lineTo(ix,iy);g.stroke();if(!calm){const q=(fl*.5+i*.29)%1;g.fillStyle='#fff';g.beginPath();g.arc(mix(X,ix,q),mix(y,iy,q),3,0,7);g.fill()}g.globalAlpha=1}
  c.style.transform=`translate(${X-hw}px,${y-hh}px) rotate(${o.r*(1-f)}rad)`});
 pin.classList.toggle('on',tie>.6);
 if(lit||!G){g.save();g.globalAlpha=G?lit:1;g.translate(cx,cy);g.scale(R,R);g.fillStyle=steel;g.strokeStyle=steel;g.lineWidth=.083;for(const[a,b]of[[-57,108],[119,293]]){g.beginPath();g.arc(0,0,.958,a*T/360,b*T/360);g.stroke()}for(const f of steelF){poly(f);g.fill()}
  for(const f of bolt){poly(f.filter(Array.isArray));g.fillStyle=g.strokeStyle=f.at(-2);g.lineWidth=.006;g.fill();g.stroke()}g.restore()}
 if(!calm)fire(t)}
function draw(ms){const t=ms/1000;px+=(mx-px)*.06;py+=(my-py)*.06;const home=now=='home';if(home)overlay(t);if(!G)return;
 const lit=home?span(calm?1:prog,.58,.72):0,m=calm?1:home?span(prog,.12,.64):clamp((ms-born)/2200),free=1-lit;U.load(home?'mark':now);
 G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);G.uniform1f(U.t,calm?0:t);G.uniform1f(U.m,m);G.uniform1f(U.d,dpr);G.uniform1f(U.sz,small?1:1.25);G.uniform1f(U.o,1-.6*lit);G.uniform1f(U.hot,home&&!calm?1:0);G.uniform1f(U.R,R*(home?1:small?.95:1.15));
 G.uniform2f(U.v,W,innerHeight);G.uniform2f(U.c,cx,home?cy+Math.min(0,$('hero').getBoundingClientRect().bottom-innerHeight):cy-Math.min(scrollY,innerHeight));G.uniform2f(U.rot,(home?0:.24)*1+py*.5*free,(home?Math.sin(t*.4)*.35*(calm?0:1):.45+Math.sin((calm?0:t)*.45)*.5)*free+px*.9*free);G.uniform2f(U.mp,mpx,mpy);G.drawArrays(G.POINTS,0,N)}

const says=[...document.querySelectorAll('.say>div')];
function onScroll(){$('top').classList.toggle('solid',scrollY>innerHeight*(now=='home'&&!calm?2.4:.1));$('bar').style.setProperty('--s',clamp(scrollY/(root.scrollHeight-innerHeight||1)));
 if(!calm)for(const p of document.querySelectorAll('.lit')){const b=p.getBoundingClientRect();if(!b.height)continue;const n=p.children,z=clamp((innerHeight*.82-b.top)/(b.height+innerHeight*.22))*n.length;[...n].forEach((e,i)=>e.classList.toggle('dim',i>=z))}
 if(now!='home')return;const h=$('hero').getBoundingClientRect();prog=calm?1:clamp(-h.top/(h.height-innerHeight||1));
 const v=calm?[1,0,0]:[1-span(prog,.12,.21),span(prog,.25,.34)*(1-span(prog,.48,.56)),span(prog,.62,.72)];
 says.forEach((e,i)=>{e.style.opacity=v[i];e.style.visibility=v[i]<.02?'hidden':'';e.style.transform=calm?'':`translateY(${(1-v[i])*(i==0||i==1&&prog>.45?-60:60)}px)`});
 document.querySelector('.hint').style.opacity=1-span(prog,.02,.08);}

const loop=t=>{if(!document.hidden&&(now=='home'?scrollY<$('hero').offsetHeight:scrollY<innerHeight))draw(t);requestAnimationFrame(loop)};
addEventListener('scroll',()=>{onScroll();if(calm)draw(0)},{passive:true});addEventListener('resize',()=>{layout();onScroll();if(calm)draw(0)});
addEventListener('pointermove',e=>{if(e.pointerType!='mouse'){if(now=='home')mpx=e.clientX,mpy=e.clientY;return}if(mpx>-900){mvx+=(e.clientX-mpx)*.5;mvy+=(e.clientY-mpy)*.5}mpx=e.clientX;mpy=e.clientY;mx=mpx/W-.5;my=mpy/innerHeight-.5;const c=e.target.closest?.('.card,.svc');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',mpx-r.left+'px');c.style.setProperty('--y',mpy-r.top+'px')}});
/* a tap on a phone strikes once, then cools down */
let cool=0;const leave=()=>{mpx=mpy=-999};
if(!calm)addEventListener('pointerdown',e=>{if(now!='home'||!pin.contains(e.target))return;mpx=e.clientX;mpy=e.clientY;if(Math.hypot(mpx-cx,mpy-cy)<R*1.5){warm=1;nextArc=0;ignite(34,mpx,mpy)}if(e.pointerType!='mouse'){clearTimeout(cool);cool=setTimeout(leave,900)}},{passive:true});
root.addEventListener('pointerleave',leave);
if(!calm&&matchMedia('(hover:hover)').matches)for(const b of document.querySelectorAll('.mag')){b.style.transition='background .25s,box-shadow .3s,translate .35s cubic-bezier(.2,.8,.2,1)';b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.22+'px');b.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.3+'px')};b.onpointerleave=()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')}}
/* ---------- counter, rail, menu ---------- */
const cntIO=new IntersectionObserver(es=>{for(const x of es){if(!x.isIntersecting)continue;cntIO.unobserve(x.target);const s=performance.now(),full=x.target.textContent,n=+full.replace('+',''),f=t=>{const u=clamp((t-s)/1500);x.target.textContent=(full[0]=='+'?'+':'')+Math.round(n*(1-(1-u)**4));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}},{threshold:.4});
if(!calm)document.querySelectorAll('.count').forEach(e=>cntIO.observe(e));
const rail=E('rail'),slide=d=>rail.scrollBy({left:d*(lang=='en'?1:-1)*(rail.firstElementChild.offsetWidth+16),behavior:calm?'auto':'smooth'});
E('next').onclick=()=>slide(1);E('prev').onclick=()=>slide(-1);
for(const b of document.querySelectorAll('[data-to]'))b.onclick=()=>$(b.dataset.to).scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});

/* ---------- questions that turn into a WhatsApp message ---------- */
let kept={};try{kept=JSON.parse(sessionStorage.getItem('fahd-form')||'{}')}catch{}
const keep=(k,v)=>{kept[k]=v;try{sessionStorage.setItem('fahd-form',JSON.stringify(kept))}catch{}};
function forms(){for(const f of document.querySelectorAll('.ask')){const en=lang=='en',v=k=>f.querySelector(`[data-q=${k}] [aria-pressed=true]`)?.textContent.trim(),name=f.querySelector('.name')?.value.trim();let m;
  if(f.dataset.ask=='project'){m=en?[name?`Hi Fahd, I'm ${name}.`:'Hi Fahd.',v('biz')&&`My business: ${v('biz')}.`,v('goal')&&`My goal: ${v('goal')}.`,v('budget')&&`Budget: ${v('budget')}.`,'I would like to start a project.']:[name?`أهلًا فهد، أنا ${name}.`:'أهلًا فهد.',v('biz')&&`نشاطي: ${v('biz')}.`,v('goal')&&`هدفي: ${v('goal')}.`,v('budget')&&`الميزانية: ${v('budget')}.`,'عايز أبدأ مشروع.']}
  else m=en?['Hi Fahd.',`I'm interested in ${v('kind')||'training'}${v('topic')?` on ${v('topic')}`:''}.`,'Could you send me the details and dates?']:['أهلًا فهد.',`مهتم ${v('kind')?'بـ'+v('kind'):'بالتدريب'}${v('topic')?` في ${v('topic')}`:''}.`,'ممكن التفاصيل والمواعيد؟'];
  m=m.filter(Boolean).join(' ');f.querySelector('.msg').textContent=m;f.querySelector('.send').href=wa(m)}}
for(const f of document.querySelectorAll('.ask')){for(const q of f.querySelectorAll('[data-q]')){const id=f.dataset.ask+'-'+q.dataset.q,bs=[...q.querySelectorAll('button')],set=i=>bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));set(kept[id]??-1);bs.forEach((b,i)=>b.onclick=()=>{const n=b.getAttribute('aria-pressed')=='true'?-1:i;set(n);keep(id,n);forms()})}
 const n=f.querySelector('.name');if(n){n.value=kept.name||'';n.oninput=()=>{keep('name',n.value);forms()}}}
/* ---------- budget calculator ---------- */
const cIn=['c-sales','c-close','c-qual','c-cpl','c-cur'].map($);
function calc(){if(!cIn[0])return;const[sales,close,qual,cpl]=cIn.slice(0,4).map(e=>Math.max(0,+e.value||0)),en=lang=='en',cur=cIn[4].selectedOptions[0].textContent,ok=sales>0&&close>0&&qual>0&&close<=100&&qual<=100&&cpl>0,F=n=>Math.round(n).toLocaleString('en');
 const good=Math.ceil(sales/(close/100)-1e-9),leads=Math.ceil(sales/(close*qual/1e4)-1e-9),sum=leads*cpl;
 $('c-budget').textContent=ok?`${F(sum)} ${cur}`:'—';$('c-one').textContent=ok?`${F(sum/sales)} ${cur}`:'—';
 [[leads,100],[good,good/leads*100],[sales,sales/leads*100]].forEach(([n,w],i)=>{$('b'+i).textContent=ok?F(n):'—';$('w'+i).style.width=(ok?Math.max(2,w):0)+'%'});
 $('c-err').hidden=ok;$('c-send').href=wa(en?`Hi Fahd. I need ${F(sales)} sales. The calculator says about ${ok?F(leads):'?'} leads and an ad budget of ${ok?F(sum):'?'} ${cur}. I would like to discuss it.`:`أهلًا فهد. محتاج ${F(sales)} عملية بيع. الحاسبة طلّعت حوالي ${ok?F(leads):'؟'} ليد وميزانية إعلانات ${ok?F(sum):'؟'} ${cur}. عايز نناقشها.`)}
if(cIn[0]){for(const e of cIn){if(kept[e.id]!=null)e.value=kept[e.id];e.oninput=()=>{keep(e.id,e.value);calc()}}}
const top_=$('top'),menu=o=>{top_.classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o);$('menu').textContent=o?'✕':'☰'};
$('menu').onclick=()=>menu(!top_.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});

/* ---------- moving between pages, with the gold line ---------- */
const w=$('wipe'),wipe=(k,ms)=>w.animate(k,{duration:ms,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'}).finished;
const shut=async()=>{w.style.visibility='visible';await wipe([{transform:'scale(.004,0)'},{transform:'scale(.004,1)'}],300);await wipe([{transform:'scale(.004,1)'},{transform:'scale(1,1)'}],360)};
const reveal=async()=>{w.style.visibility='visible';await wipe([{transform:'scale(1,1)',transformOrigin:'50% 0'},{transform:'scale(1,0)',transformOrigin:'50% 0'}],480);w.style.visibility='hidden'};
let busy=false,homeY=0;
function show(v){if(now=='home')homeY=scrollY;now=v;born=performance.now()+(calm?0:250);
 if(!site){for(const k of['home',...keys])$('v-'+k).hidden=k!=v;for(const a of $('nav').children)a.hash=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');scrollTo({top:v=='home'?homeY:0,behavior:'instant'})}
 layout();onScroll();if(calm)draw(0)}
if(site){/* separate files: close the curtain here, open it on the next page */
 const here=new URL('.',location.href).href;
 addEventListener('click',async e=>{const a=e.target.closest?.('a[href]');if(!a||calm||busy||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!a.href.startsWith(here)||a.target)return;e.preventDefault();if(a.href==location.href)return menu(false);busy=true;try{sessionStorage.setItem('wipe','1')}catch{}await shut();location.href=a.href});
 addEventListener('pageshow',e=>{if(e.persisted){busy=false;menu(false);reveal()}});
 let came=0;try{came=sessionStorage.getItem('wipe');sessionStorage.removeItem('wipe')}catch{}if(came&&!calm)reveal();
}else{const want=()=>{const h=location.hash.slice(1);return keys.includes(h)?h:'home'};
 const go=async()=>{menu(false);if(busy||want()==now)return;if(calm)return show(want());busy=true;try{await shut();show(want());await reveal()}finally{busy=false}if(want()!=now)go()};
 addEventListener('hashchange',go);show(want())}

setLang(lang);if(site)show(site);else{layout();onScroll()}if(!calm)requestAnimationFrame(loop);
document.fonts?.ready.then(()=>{layout();if(calm)draw(0)});
}
