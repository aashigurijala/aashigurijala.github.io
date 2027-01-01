// Stardust that follows the mouse: lightning blue on the left of the screen, fire on the right.
(()=>{
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=document.createElement('canvas'),x=c.getContext('2d');c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60';document.body.append(c);
const B=['#1e90ff','#4fb9ff','#8fd8ff'],F=['#ff5a2a','#ff8a2a','#ffc23d'];let P=[],lx=null,ly,on=false,last=0;
const size=()=>{const d=Math.min(devicePixelRatio||1,2);c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
const star=(r)=>{x.beginPath();x.moveTo(0,-r);x.quadraticCurveTo(r*.14,-r*.14,r,0);x.quadraticCurveTo(r*.14,r*.14,0,r);x.quadraticCurveTo(-r*.14,r*.14,-r,0);x.quadraticCurveTo(-r*.14,-r*.14,0,-r);x.fill()};
const draw=t=>{const s=Math.min((t-last)/1000,.05);last=t;x.clearRect(0,0,innerWidth,innerHeight);P=P.filter(p=>(p.a+=s)<p.l);
  for(const p of P){p.x+=p.u*s;p.y+=p.v*s;p.v+=26*s;const k=p.a/p.l;x.save();x.translate(p.x,p.y);x.rotate(p.r+p.a*p.w);x.globalAlpha=Math.min(1,(1-k)*1.5);x.fillStyle=p.c;star(p.s*(1-k*.6));x.restore()}
  if(P.length)requestAnimationFrame(draw);else{on=false;x.clearRect(0,0,innerWidth,innerHeight)}};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;
  if(lx===null||document.querySelector('.intro')){lx=e.clientX;ly=e.clientY;return}
  const dx=e.clientX-lx,dy=e.clientY-ly,d=Math.hypot(dx,dy);if(d<9)return;
  const n=Math.min(6,Math.ceil(d/14));
  for(let i=0;i<n&&P.length<110;i++){const f=(i+Math.random())/n,C=Math.random()<e.clientX/innerWidth?F:B;
    P.push({x:lx+dx*f+(Math.random()-.5)*12,y:ly+dy*f+(Math.random()-.5)*12+6,u:(Math.random()-.5)*34,v:(Math.random()-.5)*26,a:0,l:.45+Math.random()*.55,s:3+Math.random()*6.5,r:Math.random()*1.5,w:(Math.random()-.5)*4,c:C[Math.random()*3|0]})}
  lx=e.clientX;ly=e.clientY;if(!on){on=true;last=performance.now();requestAnimationFrame(draw)}},{passive:true});
})();
