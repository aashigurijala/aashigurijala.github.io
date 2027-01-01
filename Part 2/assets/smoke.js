// Kali's smoke: a shroud that churns behind his mask, and thin smoke that pours from the bottom of his eyes.
{
const box=document.querySelector('.shroud');
if(box){
const svg=box.querySelector('svg'),[back,front]=box.querySelectorAll('canvas'),B=back.getContext('2d'),F=front.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a);
const puff=(rgb,n,lo=9,hi=27)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  for(let i=0;i<n;i++){const a=rnd(0,6.283),d=Math.sqrt(Math.random())*36,r=rnd(lo,hi),px=64+Math.cos(a)*d,py=64+Math.sin(a)*d,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${rgb},${rnd(.07,.2)})`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.fillRect(0,0,128,128)}return c};
const cloud=[...Array(4)].flatMap(()=>[puff('150,128,214',34),puff('96,80,156',34)]),wisp=[...Array(3)].map(()=>puff('214,200,255',16,20,34));
let W=0,H=0,k=1,ox=0,oy=0,ps=[],es=[],last=0,seen=true,raf=0;
const fit=()=>{const r=front.getBoundingClientRect(),s=svg.getBoundingClientRect(),q=1;W=r.width;H=r.height;k=s.width/360;ox=s.left-r.left;oy=s.top-r.top+70*k;
  for(const c of[back,front]){c.width=W*q;c.height=H*q;c.getContext('2d').setTransform(q,0,0,q,0,0)}};
const newP=()=>{const a=rnd(0,6.283);return{x:180+Math.cos(a)*rnd(90,196),y:78+Math.sin(a)*rnd(30,112),vx:rnd(-9,9),vy:rnd(-17,-5),s:rnd(110,190),r:rnd(0,6.283),w:rnd(-.22,.22),t:0,l:rnd(6,11),i:cloud[Math.random()*cloud.length|0]}};
const newE=side=>{const u=rnd(-24,24);return{x:180+side*(70+u),y:113-Math.abs(u)*.3,vx:side*rnd(1,8),vy:rnd(20,36),s:rnd(15,24),g:rnd(13,22),r:rnd(0,6.283),w:rnd(-.7,.7),p:rnd(0,6.283),t:0,l:rnd(2.2,3.6),i:wisp[Math.random()*3|0]}};
const draw=(c,p,a,s)=>{c.save();c.globalAlpha=a;c.translate(ox+p.x*k,oy+p.y*k);c.rotate(p.r);c.drawImage(p.i,-s*k/2,-s*k/2,s*k,s*k);c.restore()};
const step=dt=>{
  while(ps.length<44)ps.push(newP());if(es.length<90)for(const s of[-1,1])if(Math.random()<dt*15)es.push(newE(s));
  for(const p of ps){p.t+=dt;p.x+=(p.vx+Math.sin(p.t*.8+p.w*9)*7)*dt;p.y+=p.vy*dt;p.r+=p.w*dt;p.s+=7*dt}
  for(const p of es){p.t+=dt;p.x+=(p.vx+Math.sin(p.t*2.4+p.p)*9)*dt;p.y+=p.vy*dt;p.r+=p.w*dt;p.s+=p.g*dt}
  ps=ps.filter(p=>p.t<p.l);es=es.filter(p=>p.t<p.l)};
const paint=()=>{B.clearRect(0,0,W,H);F.clearRect(0,0,W,H);for(const p of ps)draw(B,p,Math.sin(Math.PI*p.t/p.l)*.8,p.s);for(const p of es)draw(F,p,Math.min(1,p.t*4)*(1-p.t/p.l)*.62,p.s)};
const loop=now=>{raf=0;const dt=Math.min((now-last)/1000,.05);last=now;step(dt);paint();if(seen)raf=requestAnimationFrame(loop)};
const go=()=>{if(!raf&&seen&&!still){last=performance.now();raf=requestAnimationFrame(loop)}};
fit();for(let i=0;i<150;i++)step(.05);paint();
new ResizeObserver(()=>{fit();paint()}).observe(box);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(box);
}}
