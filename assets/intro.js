// The opening animatic. It ends by painting itself into Aashi's own back to back drawing.
// It plays when the home page opens. Click, tap or press Escape to skip it.
// Visitors who ask their device for less motion go straight to the page.
{
const TAU=Math.PI*2;
const HERE=window.introBase??(document.currentScript?.src||'').replace(/[^/]*$/,'')+'intro/';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,u)=>a+(b-a)*u,ss=u=>{u=cl(u);return u*u*(3-2*u)};
const rnd=(a,b)=>a+Math.random()*(b-a);
// Poses. Angles in radians: 0 hangs straight down, plus is toward the way they face.
// [torso, head, front arm, elbow, back arm, elbow, front thigh, knee, back thigh, knee]
const P={
hang:[-.12,-.1,3.1,.06,2.8,.25,.55,.9,-.15,.8],
hang2:[.25,.1,3.1,.06,2.8,.25,1.35,.5,.95,.7],
tuck:[.75,.7,1.35,1.2,1.2,1.25,2.2,2.3,2.05,2.3],
open:[.15,0,1.7,.1,-1.5,-.1,1,1.05,.15,.75],
crouch:[.92,-.72,.1,.03,-2.1,-.15,1.72,1.9,-.78,.77],
rise:[.35,-.25,.7,.5,-1.2,.4,.95,1.35,-.25,.75],
vpose:[-.07,-.1,3.5,-.16,.86,-1.95,.3,.1,-.24,.04],
vwatch:[-.05,.02,-.2,.32,.86,-1.95,.05,.03,.24,.34],
run:[.45,-.2,1.9,.3,-1,.9,1.35,1,-.75,.9],
dive:[.25,-.1,2.85,.1,2.6,.2,.5,.6,-.65,.5],
plant:[-.05,-.2,3.05,.02,2.4,.3,1.05,.12,-.85,.15],
split:[-.05,0,1.55,.05,-1.55,-.05,1.25,.08,-1.05,.15],
tcrouch:[.5,-.35,-1.25,-.1,.9,.5,1.35,1.9,-.35,1.15],
tstand:[-.04,0,-.16,.42,.3,.4,.2,.08,-.22,.04],
tnod:[.05,.42,-.16,.42,.3,.4,.2,.08,-.22,.04],
tdip:[.12,.5,-.1,.5,.36,.45,.22,.16,-.22,.1],
ttoss:[-.14,-.4,-.36,.4,.1,.4,.24,.08,-.24,.04],
step:[.02,.05,.5,.7,-.3,.6,.45,.5,-.25,.35],
vback:[-.1,.05,1.05,1.55,.7,-1.6,.36,.3,-.12,.02],
tback:[-.1,.05,.55,1.75,1.35,1.05,.36,.3,-.12,.02]};

Object.assign(P,{soar:[.5,-.18,-1.25,-.22,1.95,.95,.92,1.85,-.72,.06],soar2:[.3,-.05,-1.5,-.3,1.7,.85,1.2,1.75,-.42,.12],reach:[.1,.08,-1.75,-.35,1.35,.5,1.05,1.15,-.1,.35],sw0:[-.42,.3,3.12,.05,2.75,.35,.02,1.0,-.62,.95],sw1:[-.2,-.05,3.12,.06,2.45,.55,.85,1.45,.15,1.3],sw2:[.12,-.3,3.14,.06,2.1,.75,1.42,.45,.7,1.05],kick:[.42,-.05,2.9,.2,2.2,.7,1.7,.35,1.25,.8],tuck2:[.62,-.05,.95,.75,.7,.95,2.25,2.4,2.0,2.35],spread:[-.12,.12,1.95,.2,-1.85,-.25,1.25,1.0,-.2,1.0],deep:[1.12,-.62,.02,.12,-2.45,-.35,1.98,2.32,-.72,.98],up1:[.86,-.86,.32,.42,-2.2,-.5,1.72,1.9,-.78,.8],up2:[.62,-.72,1.25,.85,-1.75,-.75,1.6,1.72,-.72,.86]});
// Keyframes: [time, pose, spin, facing, look]
const VK=[[0,'sw0',-1.02,1,0],[.5,'sw0',-.62,1,.1],[.95,'sw1',-.08,1,.15],[1.3,'sw2',.38,1,.1],[1.55,'kick',.5,1,0],[1.74,'soar',.12,1,0],[2.05,'soar',-.02,1,0],[2.32,'soar2',-.1,1,0],[2.62,'reach',0,1,0],[2.76,'deep',0,1,.1],[3.02,'crouch',0,1,.15],[3.28,'up1',0,1,.2],[3.56,'up2',0,1,.25],[3.65,'rise',0,1,0],[3.95,'vpose',0,1,0],[4.65,'vpose',0,1,.1],[5,'vwatch',0,1,.2],[8.35,'vwatch',0,1,.2],[8.75,'step',0,-1,0],[9.15,'vback',0,-1,.1],[12,'vback',0,-1,.1]];
const TK=[[4.4,'run',0,-1,0],[4.95,'dive',1.5,-1,0],[5.2,'plant',2.65,-1,0],[5.5,'plant',3.7,-1,0],[5.85,'split',6.3,-1,0],[6.2,'split',10.6,-1,0],[6.42,'open',TAU*2,-1,0],[6.54,'tcrouch',TAU*2,-1,0],[6.75,'tcrouch',TAU*2,-1,0],[7.05,'tstand',TAU*2,-1,0],[7.2,'tstand',TAU*2,-1,0],[7.36,'tnod',TAU*2,-1,0],[7.54,'tstand',TAU*2,-1,0],[7.72,'tdip',TAU*2,-1,-.5],[7.98,'ttoss',TAU*2,-1,.5],[8.25,'ttoss',TAU*2,-1,.3],[8.45,'tstand',TAU*2,-1,0],[8.8,'step',TAU*2,1,0],[9.15,'tback',TAU*2,1,.1],[12,'tback',TAU*2,1,.1]];
// A curve through the keys that never overshoots by accident and never stalls halfway.
const thru=(K,t,f)=>{const n=K.length;let i=0;while(i<n-2&&t>=K[i+1][0])i++;const d=k=>(f(K[k+1])-f(K[k]))/(K[k+1][0]-K[k][0]),tan=k=>{if(k<=0||k>=n-1)return 0;const a=d(k-1),b=d(k);return a*b<=0?0:2*a*b/(a+b)},h=K[i+1][0]-K[i][0],u=cl((t-K[i][0])/h),v=u*u,w=v*u;return(2*w-3*v+1)*f(K[i])+(w-2*v+u)*h*tan(i)+(-2*w+3*v)*f(K[i+1])+(w-v)*h*tan(i+1)};
const at=(K,t)=>({p:P[K[0][1]].map((_,j)=>thru(K,t,k=>P[k[1]][j])),r:thru(K,t,k=>k[2]),f:thru(K,t,k=>k[3]),y:thru(K,t,k=>k[4])});

// Bones, measured against the figure's height.
const TOR=.285,THI=.252,SHI=.248,UA=.155,FA=.135,HR=.064,FT=.036;
const BOD={v:{S:.98,so:.036,ho:.018},t:{S:1.17,so:.062,ho:.021}};
const build=(k,who)=>{const B=BOD[who],S=B.S,s=S*(k.f<0?-1:1)*Math.max(.62,Math.abs(k.f)),c=Math.cos(k.r),n=Math.sin(k.r),p=k.p;
const add=(a,ang,l)=>[a[0]+Math.sin(ang)*l,a[1]+Math.cos(ang)*l];
const hip=[0,TOR/2],ax=[Math.sin(p[0]),-Math.cos(p[0])],fx=[Math.cos(p[0]),Math.sin(p[0])],on=(u,f)=>[hip[0]+ax[0]*u*TOR+fx[0]*f,hip[1]+ax[1]*u*TOR+fx[1]*f];
const neck=on(1,0),sh=on(.9,-B.so),sf=on(.9,B.so*.9),hn=on(.02,-B.ho),hf=on(.02,B.ho);
const ha=p[0]*.5+p[1],head=[neck[0]+Math.sin(ha)*(HR+.036)+.008,neck[1]-Math.cos(ha)*(HR+.036)];
const e1=add(sh,p[2],UA),h1=add(e1,p[2]+p[3],FA),e2=add(sf,p[4],UA),h2=add(e2,p[4]+p[5],FA);
const k1=add(hn,p[6],THI),f1=add(k1,p[6]-p[7],SHI),k2=add(hf,p[8],THI),f2=add(k2,p[8]-p[9],SHI);
const l={hip,neck,sh,sf,hn,hf,head,e1,h1,e2,h2,k1,f1,k2,f2},j={l,on,ha,p,S,s,cs:c,sn:n,r:k.r,y:k.y,f:k.f};
const w=(x,y)=>[(x*c-y*n)*s,(x*n+y*c)*S];for(const q in l)j[q]=w(...l[q]);
const s2=(k.f<0?-1:1)*Math.max(.72,Math.abs(k.f)),a=Math.cos(ha),b=Math.sin(ha);j.up=[(b*c+a*n)*s2,b*n-a*c];j.fw=[(a*c-b*n)*s2,a*n+b*c];return j};
const move=(j,x,y)=>{for(const q in j.l)j[q]=[j[q][0]+x,j[q][1]+y];j.c=[x,y];return j};
const feet=(j,x)=>move(j,x-(j.f1[0]+j.f2[0])/2,-FT-Math.max(j.f1[1],j.f2[1],j.k1[1],j.k2[1]));
const hand=(j,x,y)=>move(j,x-j.h1[0],y-j.h1[1]);
const fly=(j,a,b,h,u)=>move(j,mix(a[0],b[0],u),mix(a[1],b[1],u)-4*h*u*(1-u));

const VX=-.42,TX=.44,DAG=.21;
const ropeEnd=t=>{const u=cl(t/1.55),th=mix(-1.2,.55,.5-.5*Math.cos(Math.PI*u*.92)/1);return[-1.35+1.75*Math.sin(th),-2.8+1.75*Math.cos(th)]};
const vx=t=>mix(VX,-.1,ss((t-8.35)/.8)),tx=t=>mix(TX,.11,ss((t-8.4)/.75));
const V=t=>{const K=at(VK,t),z=t-2.62;if(t<2.62){const w=Math.sin(t*5.2);K.p[7]+=.12*w;K.p[9]-=.16*w;K.p[1]+=.05*w}else{const d=.6*Math.exp(-z*4.6),b=Math.cos(z*13),l=Math.cos(z*13-1);K.p[0]+=.17*d*b;K.p[1]-=.24*d*l;K.p[4]-=.42*d*l-.04*Math.sin(z*3);K.p[5]-=.3*d*Math.cos(z*13-1.8);K.p[1]+=.03*Math.sin(z*2.6)}const j=build(K,'v');
if(t<1.55)return hand(j,...ropeEnd(t));
if(t<2.68)return fly(j,hand(build(at(VK,1.549),'v'),...ropeEnd(1.55)).c,feet(build(at(VK,2.68),'v'),VX).c,.3,(t-1.55)/1.13);
return feet(j,vx(t))};
const PX=.98,T=(t,W)=>{const j=build(at(TK,t),'t'),pl=[PX,-DAG*.8];
if(t<5.2)return fly(j,[Math.max(W/2+.4,1.9),-.55],hand(build(at(TK,5.2),'t'),...pl).c,.12,(t-4.4)/.8);
if(t<5.42)return hand(j,...pl);
if(t<6.48)return fly(j,hand(build(at(TK,5.419),'t'),...pl).c,feet(build(at(TK,6.48),'t'),TX).c,.62,(t-5.42)/1.06);
return feet(j,tx(t))};

const bolt=(x0,y0,x1,y1,j,n=5)=>{let p=[[x0,y0],[x1,y1]];for(let k=0;k<n;k++){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],d=Math.hypot(b[0]-a[0],b[1]-a[1])*j,m=rnd(-d,d);const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
q.push([(a[0]+b[0])/2-(b[1]-a[1])/l*m,(a[1]+b[1])/2+(b[0]-a[0])/l*m],b)}p=q}return p};


// The art page's pen, eyes, hair and face, so both animatics are drawn by the same hand.
const NX=(()=>{
// ---- drawing tools ----
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,k)=>a+(b-a)*k,ss=v=>{v=cl(v);return v*v*(3-2*v)},rnd=(a=0,b=1)=>a+Math.random()*(b-a),out=v=>1-Math.pow(1-cl(v),3);
const back2=v=>{v=cl(v);const c=1.9;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)};
const hash=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v)};
let g,WK=1,BL=null,LOD=0;
// A smooth curve through points; a third value of 1 is a corner.
const curve=(p,closed=1,q=new Path2D())=>{const n=p.length,at=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)];q.moveTo(p[0][0],p[0][1]);for(let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),k=.17;const t1=b[2]?[0,0]:[(c[0]-a[0])*k,(c[1]-a[1])*k],t2=c[2]?[0,0]:[(d[0]-b[0])*k,(d[1]-b[1])*k];q.bezierCurveTo(b[0]+t1[0],b[1]+t1[1],c[0]-t2[0],c[1]-t2[1],c[0],c[1])}if(closed)q.closePath();return q};
const flip=p=>[...p,...p.slice().reverse().filter(a=>Math.abs(a[0])>.01).map(a=>[-a[0],a[1],a[2]])];
const lin=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>Array.isArray(k)?q.addColorStop(k[0],k[1]):q.addColorStop(i/(c.length-1),k));return q};
const rad=(x,y,r,...c)=>{const q=g.createRadialGradient(x,y,0,x,y,r);c.forEach((k,i)=>Array.isArray(k)?q.addColorStop(k[0],k[1]):q.addColorStop(i/(c.length-1),k));return q};
const fill=(p,c)=>{g.fillStyle=c;g.fill(p)};
const line=(p,c,w,a=1)=>{const o=g.globalAlpha;g.globalAlpha=o*a;g.strokeStyle=c;g.lineWidth=w*WK;g.lineCap=g.lineJoin='round';g.stroke(p);g.globalAlpha=o};
const inside=(p,f)=>{g.save();g.clip(p);f();g.restore()};
const spot=(x,y,rx,ry,c,a=1)=>{g.save();g.translate(x,y);g.scale(rx,ry);g.globalAlpha*=a;g.fillStyle=rad(0,0,1,c,c.slice(0,7)+'00');g.fillRect(-1,-1,2,2);g.restore()};
const oval=(x,y,rx,ry,r=0)=>{const q=new Path2D();q.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),r,0,Math.PI*2);return q};
// A limb or finger: a tapering round-ended tube along a curve.
const tube=(p,w,cap=.9)=>{const c=[],n=p.length;for(let i=0;i<n-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(n-1,i+2)];for(let k=0;k<7;k++){const t=k/7,h=(a,b,c,d)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);c.push([h(a[0],b[0],d[0],e[0]),h(a[1],b[1],d[1],e[1])])}}c.push(p[n-1]);
const m=c.length-1,L=[],R=[];const W=u=>{const x=u*(w.length-1),i=Math.min(w.length-2,x|0);return mix(w[i],w[i+1],ss(x-i))};let q;c.forEach((a,i)=>{const b=c[Math.max(0,i-1)],d=c[Math.min(m,i+1)],l=Math.hypot(d[0]-b[0],d[1]-b[1])||1,k=W(i/m),X=(d[0]-b[0])/l,Y=(d[1]-b[1])/l;q=[X,Y,k];if(i%2===0||i===m){L.push([a[0]-Y*k,a[1]+X*k]);R.unshift([a[0]+Y*k,a[1]-X*k])}});const z=c[m],s0=c[0],s1=c[1],sl=Math.hypot(s1[0]-s0[0],s1[1]-s0[1])||1;return curve([[s0[0]-(s1[0]-s0[0])/sl*w[0]*.8,s0[1]-(s1[1]-s0[1])/sl*w[0]*.8],...L,[z[0]+q[0]*q[2]*cap,z[1]+q[1]*q[2]*cap],...R])};
const star5=(x,y,r,rot=0,k=.45)=>{const q=new Path2D();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,R=i%2?r*k:r;q[i?'lineTo':'moveTo'](x+Math.cos(a)*R,y+Math.sin(a)*R)}q.closePath();return q};
const glint=(x,y,r,a=1,c='#ffffff',rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=a;g.globalCompositeOperation='lighter';spot(0,0,r*.9,r*.9,c,.55);const q=new Path2D();for(let i=0;i<8;i++){const A=i*Math.PI/4,R=i%2?r*.09:r;q[i?'lineTo':'moveTo'](Math.cos(A)*R,Math.sin(A)*R)}q.closePath();fill(q,c);g.restore()};
const zig=(x0,y0,x1,y1,k,seed,n=9)=>{const q=new Path2D(),dx=x1-x0,dy=y1-y0;q.moveTo(x0,y0);for(let i=1;i<n;i++){const u=i/n,o=(hash(seed+i*3.7)-.5)*k;q.lineTo(x0+dx*u-dy*o,y0+dy*u+dx*o)}q.lineTo(x1,y1);return q};
const bolt=(p,w=5,a=1)=>{g.save();g.globalCompositeOperation='lighter';line(p,'#2aa8ff',w*3.4,.22*a);line(p,'#6fd8ff',w*1.7,.5*a);line(p,'#f2fdff',w*.7,a);g.restore()};



// ---- a thin, quick pen: light pressure at the ends, small gaps, an echo here and there ----
const INK='#0a0a18';let BOIL=0;
const vn=x=>{const i=Math.floor(x);return mix(hash(i),hash(i+1),ss(x-i))};
const dense=(p,closed=1,m=8)=>{if(LOD&&m>4)m=4;const n=p.length,o=[],at=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)];for(let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),k=.17,t1=b[2]?[0,0]:[(c[0]-a[0])*k,(c[1]-a[1])*k],t2=c[2]?[0,0]:[(d[0]-b[0])*k,(d[1]-b[1])*k],q=[[b[0],b[1]],[b[0]+t1[0],b[1]+t1[1]],[c[0]-t2[0],c[1]-t2[1]],[c[0],c[1]]];for(let j=0;j<m;j++){const u=j/m,v=1-u,w=[v*v*v,3*v*v*u,3*v*u*u,u*u*u];o.push([0,1].map(z=>q.reduce((s,r,i)=>s+r[z]*w[i],0)))}}if(!closed)o.push(p[n-1].slice(0,2));return o};
const poly=d=>{const q=new Path2D();d.forEach((a,i)=>q[i?'lineTo':'moveTo'](a[0],a[1]));q.closePath();return q};
const brush=(d,w,seed=1,c=INK,tp=.55)=>{const n=d.length-1;if(n<1)return;const L=[],R=[];for(let i=0;i<=n;i++){const a=d[Math.max(0,i-1)],b=d[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/n,k=w*WK*.5*Math.pow(Math.sin(Math.PI*cl(u*.94+.03)),tp)*(.8+.4*vn(u*4+seed*7.3)),x=-(b[1]-a[1])/l*k,y=(b[0]-a[0])/l*k;L.push([d[i][0]+x,d[i][1]+y]);R.unshift([d[i][0]-x,d[i][1]-y])}g.fillStyle=c;g.fill(poly([...L,...R]))};
const pen=(p,w=3,seed=1,c)=>brush(dense(p,0),w,seed,c);
const jog=(seed,k,f)=>{g.save();g.translate((hash(BOIL*3.1+seed)-.5)*k,(hash(BOIL*5.7+seed+9)-.5)*k);f();g.restore()};
const outline=(d,w,seed=1,open)=>{const n=d.length,cut=(a,l)=>{const o=[];for(let i=0;i<=l*n;i++){const j=Math.floor(a*n)+i;if(open&&j>=n)break;o.push(d[j%n])}return o};
if(open)jog(seed,1,()=>brush(d,w,seed));else{const s=hash(seed);for(let i=0;i<3;i++)jog(seed+i,1,()=>brush(cut(i/3+s*.3,.35),w,seed+i))}for(let i=0;i<2;i++)jog(seed+i*2+20,w*2.2,()=>brush(cut(hash(seed*3+i),.1+.12*hash(seed+i*5)),w*.5,seed+i+4))};
const blob=(p,c,w=3,seed=1,air)=>{const d=dense(p),q=poly(d);fill(q,c);if(air)inside(q,air);if(w)outline(d,w,seed);return q};
// One flat shadow shape, the colour of the night.
const SH='#150f3a';const cel=(p,a=.3,c=SH)=>{const o=g.globalAlpha;g.globalAlpha=o*a;fill(poly(dense(p)),c);g.globalAlpha=o};
const limbShape=(p,w)=>{const e=dense(p,0,7),m=e.length-1,L=[],R=[],W=(a,u)=>{const x=u*(a.length-1),i=Math.min(a.length-2,x|0),v=k=>Array.isArray(a[k])?a[k]:[a[k],a[k]];return[mix(v(i)[0],v(i+1)[0],ss(x-i)),mix(v(i)[1],v(i+1)[1],ss(x-i))]};let z;e.forEach((a,i)=>{const b=e[Math.max(0,i-1)],d=e[Math.min(m,i+1)],l=Math.hypot(d[0]-b[0],d[1]-b[1])||1,k=W(w,i/m),X=(d[0]-b[0])/l,Y=(d[1]-b[1])/l;z=[X,Y,k];L.push([a[0]-Y*k[0],a[1]+X*k[0]]);R.push([a[0]+Y*k[1],a[1]-X*k[1]])});const f=e[m],tip=[];for(let i=1;i<6;i++){const a=Math.PI*i/6,k=(z[2][0]+z[2][1])/2;tip.push([f[0]-z[1]*k*Math.cos(a)+z[0]*k*Math.sin(a)*.95,f[1]+z[0]*k*Math.cos(a)+z[1]*k*Math.sin(a)*.95])}return{L,R,tip,e}};
// sh: which side is in shadow (1 or -1), as a flat strip.
const limb=(p,w,c,lw=3,seed=1,o={})=>{const{L,R,tip,e}=limbShape(p,w),q=poly([...L,...(o.round===0?[]:tip),...R.slice().reverse()]);fill(q,c);if(o.sh){const S=o.sh>0?R:L,T=S.map((a,i)=>[mix(a[0],e[i][0],.62),mix(a[1],e[i][1],.62)]);inside(q,()=>{g.save();g.globalAlpha*=.3;fill(poly([...S,...T.reverse()]),SH);g.restore()})}
if(o.round===0){outline(L,lw,seed,1);outline(R,lw,seed+3,1)}else outline([...L,...tip,...R.slice().reverse()],lw,seed,1);return q};
const SK='#a56d48',LIT='#c98f66';

// ---- hair: one flowing shape, S-curves, ends that flick ----
const lockShape=(P,w,o={})=>{const e=dense(P,0,8),m=e.length-1,L=[],R=[];e.forEach((q,i)=>{const a=e[Math.max(0,i-1)],b=e[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/m,k=w*(u<.25?mix(o.root??.6,1,ss(u/.25)):u<.55?1:Math.pow(1-(u-.55)/.45,.8)),x=-(b[1]-a[1])/l*k,y=(b[0]-a[0])/l*k;L.push([q[0]+x,q[1]+y]);R.unshift([q[0]-x,q[1]-y])});return{d:[...L,...R],q:poly([...L,...R]),e,L,R}};
const gk=d=>BL&&!BL.only?ss((-BL.a*d-.55)/.5):0;
const gust=(P,front,ph,len=1)=>{if(!BL)return P;const w=BL.w,A=BL.as,N=A.length-1,right=P[3][0]>0,L=BL.only?.9:.5,soft=v=>L*Math.tanh(v/L),lim=a=>front?(right?(a<0?soft(a):cl(a,0,1.8)):(a>0?soft(a):cl(a,-1.8,0))):a,o=P.slice(0,4),n=P.length;for(let i=4;i<n;i++){const u=(i-3)/(n-4),z=u*N,q=Math.min(N-1,z|0),a=mix(A[q],A[q+1],z-q),f=Math.abs(a)>.5&&i>n-3?n-3:i,x=P[f][0]-P[f-1][0],y=P[f][1]-P[f-1][1],k=lim(a)*ss(u*2.4+.25)+Math.sin(BL.b*7-u*5+ph)*.34*w*(front?.8:1)*u+(BL.only?0:(Math.sin(BL.b*1.9+ph*.8)*.075+Math.sin(BL.b*3.1+ph*1.7)*.035)*u),c=Math.cos(k),s=Math.sin(k),l=o[i-1];o.push([l[0]+(x*c+y*s)*len,l[1]+(y*c-x*s)*len])}BL.log?.(o);return o};
// The air moves down each lock like a slow wave.
const sway=(P,t,a,ph)=>P.map((q,i)=>{const u=i/(P.length-1);return[q[0]+(Math.sin(t*2.1-u*4.2+ph)*13+Math.sin(t*1.2-u*2.4+ph*2)*9)*a*u*u*1.5,q[1]+Math.cos(t*2.1-u*4+ph)*5*a*u*u]});
const mass=(shapes,c,w)=>{g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=w*2*WK;for(const s of shapes)g.stroke(s.q||s);for(const s of shapes)fill(s.q||s,c)};
const strands=(s,w,seed,c)=>{if(LOD&&c&&seed%2)return;const m=s.e.length-1,n=s.R.length-1,off=(f,a,b)=>{const o=[];for(let i=Math.floor(a*m);i<=b*m;i++){const A=s.L[i],B=s.R[n-i];o.push([mix(A[0],B[0],f),mix(A[1],B[1],f)])}return o};const r=hash(seed);jog(seed,1,()=>brush(off(.3+.2*r,.05+.12*r,.6+.3*hash(seed+1)),w,seed,c));if(hash(seed+3)>.35)jog(seed+5,1,()=>brush(off(.66,.3+.2*r,.95),w*.8,seed+2,c))};

// ---- lips ----
const lipShape=(o)=>{const G=o.gap||0,p=o.press||0,sm=o.smile||0,W=(35-8*(o.round||0))*(1+.12*sm),c=1-sm*7,U=1-.45*p,lp=o.lop||0;const side=(q,s)=>q.map(([x,y,z])=>[x*s*W/35*(s>0?.9:1.05),y-(s>0?lp*7*x/35:0),z]);
const top=[[0,-9.5*U-G*.25],[7.5,-13*U-G*.3],[20,-8*U-G*.2+c*.2],[35,c,1]],mu=[[18,1-G*.2+c*.4],[7,2.4-G*.3],[0,1-G*.3]],ml=[[18,1.6+G*.62+c*.4],[7,2.6+G*.95],[0,2.2+G]],low=[[35,c,1],[27,11.5*U+G*.75+c*.4],[13,19.5*U+G],[0,20.5*U+G]];const J=(a,b)=>[...side(a,-1).reverse(),...side(a,1).slice(1),...side(b,1),...side(b,-1).reverse().slice(1)];
const lo=[...side(low,-1),...side(low.slice(0,-1),1).reverse(),...side(ml,1),...side(ml,-1).reverse().slice(1)];return{up:poly(dense(J(top,mu))),lo:poly(dense(lo)),hole:poly(dense([...side([[35,c],[18,1-G*.2+c*.4],[7,2.4-G*.3],[0,1-G*.3]],-1),...side([[7,2.4-G*.3],[18,1-G*.2+c*.4],[35,c],[18,1.6+G*.62+c*.4],[7,2.6+G*.95],[0,2.2+G]],1),...side([[7,2.6+G*.95],[18,1.6+G*.62+c*.4]],-1)])),topL:dense([...side(top,-1).reverse(),...side(top,1).slice(1)],0),lowL:dense([...side(low,-1),...side(low.slice(0,-1),1).reverse()],0),G,c,W,lp}};
const BARE=['#a8705a','#84503e','#6a3b2e'],CRIM=['#e0505a','#b01c30','#84101f'],VLIP=['#9a5a4c','#7a4038','#5d2c28'];
const lips=(x,y,o={})=>{g.save();g.translate(x,y);const S=lipShape(o),pal=o.pal||BARE,G=S.G,cover=c=>{fill(S.up,c[2]);fill(S.lo,c[1]);inside(S.lo,()=>{g.save();g.globalAlpha*=.75;fill(poly(dense([[-18,10+G],[-6,8+G],[8,8.5+G],[1,14+G],[-13,14+G]])),c[0]);g.restore()});inside(S.up,()=>{g.save();g.globalAlpha*=.6;fill(poly(dense([[-13,-9],[-6,-11],[-7,-6],[-14,-5]])),c[0]);g.restore()})};
cel([[-13,26+G],[0,28+G],[13,26+G],[8,30+G],[-8,30+G]],.15);fill(S.hole,'#220a14');if(G>1.6)inside(S.hole,()=>fill(poly(dense([[-22,-9],[22,-9],[18,G*.12+1],[0,G*.2+2],[-18,G*.12+1]])),'#e9e2ea'));cover(pal);
if(o.paint)for(const[k,p]of[['u',S.up],['l',S.lo]]){const r=o.paint[k];if(!r||r[1]<=r[0])continue;inside(p,()=>{const q=new Path2D(),b=r[1];q.moveTo(r[0],-30);for(let i=0;i<=12;i++)q.lineTo(b+(hash(i*2.3)-.5)*5,-30+i*6);q.lineTo(r[0],44+G);q.closePath();g.clip(q);cover(CRIM)})}
if(o.smear){const k=o.smear;for(const[a,b,w,al]of[[[30,1],[mix(36,58,k),mix(0,-17,k)],9,.9],[[31,6],[mix(36,53,k),mix(3,-7,k)],5,.75],[[31,-3],[mix(36,49,k),mix(-3,-17,k)],3,.6]]){g.globalAlpha=al;brush(dense([a,[mix(a[0],b[0],.5)+2,mix(a[1],b[1],.5)+2.6],b],0),w,w,CRIM[1],.35)}g.globalAlpha=1}
const lw=o.lw||2.2,e=S.W/35,l=S.lp,mid=k=>dense([[-37*e,S.c-.6],[-19,1.3+k*.6+S.c*.4],[-7,2.5+k],[0,1.3+k],[7,2.5+k],[17,1.3+k*.6+S.c*.4-l*3],[32.500*e,S.c-.6-l*6.5]],0);
jog(3,.4,()=>brush(S.topL.slice(3,-3),lw*.7,2));jog(5,.4,()=>brush(S.lowL.slice(9,-9),lw*.85,5));if(G>1.6){brush(mid(-G*.3),lw,4);brush(mid(G*.95).slice(6,-6),lw*.8,6)}else brush(mid(G*.3),lw*1.25,4);g.restore()};

// ---- eyes: long, lidded, drawn with very few lines ----
const eye=(x,y,w,d,o)=>{g.save();g.translate(x,y);g.scale(d,1);const op=cl(o.open??1,0,1.3),h=w*.62,lash=(ax,ay,bx,by,cx,cy,k)=>fill(poly([...dense([[ax-k,ay],[bx-k*.5,by],[cx,cy]],0),...dense([[cx,cy],[bx+k*.6,by+k*.5],[ax+k,ay+k*.6]],0)]),INK);
spot(w*.3,-h*.55,w*1.05,h*.72,o.shade||'#6a2f3a',.5);
if(op<.16){brush(dense([[-w,h*.12],[-w*.45,h*.5],[w*.2,h*.54],[w*.75,h*.22],[w*1.26,-h*.4]],0),5.4,2,INK,.35);if(!o.man)for(const[a,b,c,e]of[[.0,.54,.06,.92],[.3,.5,.44,.92],[.58,.36,.8,.78],[.84,.12,1.14,.5]])lash(a*w,b*h,(a*.5+c*.5)*w,(b*.35+e*.65)*h,c*w,e*h,1.5);if(o.liner)brush(dense([[-w*.4,h*.28],[w*.2,h*.32],[w*.75,0],[w*1.2,-h*.58]],0),2.8,2,o.liner);pen([[-w*.6,-h*.2],[w*.05,-h*.14],[w*.7,-h*.5]],1.5,4);g.restore();return}
const T=v=>-h*v*op*.94,up=[[-w,h*.36,1],[-w*.55,T(.42)],[w*.02,T(.86)],[w*.56,T(.82)],[w*1.02,-h*.24,1]],dn=[[w*.68,h*.4],[w*.1,h*.62],[-w*.5,h*.58]],q=poly(dense([...up,...dn]));fill(q,o.white||'#f1eaf0');
inside(q,()=>{const ix=d*(o.lx||0)*w*.34+w*.04,iy=-h*.1+(o.ly||0)*h*.28,r=w*.49*(o.ir||1),I=o.iris;fill(oval(ix,iy,r*1.05,r*1.12),I[0]);fill(oval(ix,iy+r*.08,r*.88,r*.92),lin(0,iy-r,0,iy+r,I[0],I[1],I[1]));g.save();g.beginPath();g.ellipse(ix,iy+r*.52,r*.66,r*.4,0,0,7);g.fillStyle=I[2];g.globalAlpha*=.85;g.fill();g.restore();for(let i=0;i<7;i++){const a=.35+i*.41;pen([[ix+Math.cos(a)*r*.44,iy+Math.sin(a)*r*.48],[ix+Math.cos(a)*r*.82,iy+Math.sin(a)*r*.88]],1,i,I[0])}if(o.slit){const T=o.t||0,Q=oval(ix,iy,r,r);inside(Q,()=>{fill(Q,rad(ix,iy+r*.5,r*1.6,'#c2321a','#6a0f14','#2a0510'));for(const[k,c]of[[1.04,'#f0521a'],[.8,'#ffa42a'],[.54,'#fff0a0']]){const w=r*.86*k,B=iy+r*1.02,h=r*2*k*(.93+.07*Math.sin(T*9)),s1=Math.sin(T*7.3)*r*.12,s2=Math.sin(T*8.9+1)*r*.1,H1=.62+.13*Math.sin(T*11),H2=.55+.14*Math.sin(T*9.7+2);fill(poly(dense([[ix-w,B-h*.1],[ix-w*.95,B-h*.32],[ix-w*.72+s2,B-h*H1,1],[ix-w*.42,B-h*.42],[ix-w*.2,B-h*.62],[ix+s1,B-h,1],[ix+w*.3,B-h*.6],[ix+w*.46,B-h*.4],[ix+w*.78-s2,B-h*H2,1],[ix+w*.95,B-h*.28],[ix+w,B-h*.08],[ix,B+r*.1]])),c)}});line(Q,INK,Math.max(1.4,r*.11));fill(poly(dense([[ix,iy-r*.56,1],[ix+r*.1,iy],[ix,iy+r*.5,1],[ix-r*.1,iy]])),INK)}else if(o.star)fill(star5(ix,iy,r*.62,.1,.42),INK);else fill(oval(ix,iy,r*.42*(o.dil||1),r*.47*(o.dil||1)),INK);fill(oval(ix-d*r*.36,iy-r*.4,r*.29,r*.26),'#fff');fill(oval(ix+d*r*.4,iy+r*.42,r*.14,r*.12),'#ffffffdd');cel([[-w,-h*1.8],[w*1.1,-h*1.8],[w*1.1,T(.5)],[0,T(.62)],[-w,h*.02]],.3)});
const U=dense(up,0);jog(x,.5,()=>brush(o.man?[...U,[w*1.16,-h*.3]]:[...U,[w*1.22,-h*.56],[w*1.44,-h*.9]],o.lid||5.6,1,INK,.38));
if(!o.man)for(const[a,b,c,e]of[[.2,.92,.3,1.24],[.44,.88,.62,1.28],[.66,.74,.92,1.2],[.85,.5,1.2,1.02]])lash(a*w,T(b),(a*.45+c*.55)*w,T(b*.45+e*.55)+1,c*w,T(e)-2,1.9);
if(o.liner){const LP=dense([[-w*.5,T(.56)-2.4],[0,T(.94)-3.4],[w*.6,T(.9)-3.8],[w*1.04,-h*.62],[w*1.44,-h*1.04]],0);g.save();g.globalAlpha*=.95;brush(LP,o.glitter?4.6:3.6,2,o.liner);g.restore();
// Jade's liner is all glitter: grains that catch the light one after another
if(o.glitter){const T0=o.t||0,n=LP.length-1;for(let i=0;i<34;i++){const p=LP[Math.round(hash(i*3.7)*n)],k=Math.pow(Math.abs(Math.sin(T0*(1.6+hash(i))+i*2.4)),3),X=p[0]+(hash(i*5)-.5)*3,Y=p[1]+(hash(i*7)-.62)*5;g.save();g.globalAlpha*=.35+.65*k;fill(oval(X,Y,.65+hash(i*9)*.7,.65+hash(i*9)*.7),i%4?'#eaf6ff':'#9fd2ff');g.restore()}for(let i=0;i<7;i++){const p=LP[Math.round((i+.5)/7*n)],k=Math.pow(Math.max(0,Math.sin(T0*2.6+i*2.1)),4);if(k>.03)glint(p[0],p[1]-1,8.5*k,.95,'#e2f4ff',i*.3)}}}
pen([[w*.98,-h*.12],[w*.62,h*.42],[w*.02,h*.64],[-w*.3,h*.64]],1.8,6);if(!o.man)for(const a of[.4,.62,.82])lash(a*w,h*(.56-a*.22),(a+.05)*w,h*(.68-a*.2),(a+.12)*w,h*(.82-a*.24),1);pen([[-w*.6,T(1)-3],[0,T(1.42)-3],[w*.72,T(1.32)-3]],1.5,8);g.restore()};
const BROWN=['#2c160c','#6b3a1a','#b9783a'],ICEI=['#143f7a','#3f9fd6','#b8f0fb'];
// ---- faces ----
const JH={g:['#21130f','#33201a','#4a2f25'],s:'#0d0710',ln:'#6b4637',curl:.4},VH={g:['#173a72','#3079b4','#a3e4f3'],s:'#0e2552',ln:'#c9f3fb',curl:1.08};
const tint=(H,y1=560)=>BL&&BL.only?rad(0,-70,820,H.g[0],H.g[1],H.g[2],H.g[2]):BL&&Math.abs(BL.a)>.02?(()=>{const m=(BL.as[1]+BL.as[2])/2,c=Math.cos(m),z=Math.sin(m);return lin(-190*z*.9,-190*c,y1*z,y1*c,...H.g)})():lin(0,-190,0,y1,...H.g);
// Every lock is a loose wave of its own: where it falls, how long, how deep the wave, where the end flicks.
// Her crown sits lower, so her forehead stays small.
const low=P=>P.map(([x,y,...c])=>[x,y<-20?-20+(y+20)*.86:y,...c]);
const wavy=(d,x,len,amp,ph,spread,cu=1)=>{amp*=cu;const fq=cu>1?1.5:1.35;const P=[[d*2,-162],[d*(x*.62+4),-146],[d*(x*.96),-92],[d*(x+3),-20]],n=Math.max(2,Math.round((len+20)/74));for(let i=1;i<=n;i++){const y=-20+(len+20)*i/n;P.push([d*(x+spread*(y+20)+amp*Math.sin(i*fq+ph)*(.55+.45*i/n)),y])}const e=P[P.length-1];const fk=len<240&&BL?.12:1;P.push([e[0]+d*(9+amp*.4)*fk,e[1]+26],[e[0]+d*(34*Math.min(1.15,cu+.1)+amp)*fk,e[1]+34+(cu<1?14:-6)+(1-fk)*22]);return low(P)};
const FL=[[-1,115,470,27,0,.09,23],[-1,125,400,27,1.5,.13,19],[-1,109,335,24,2.7,.09,15],[-1,101,225,19,.6,.09,11],[-1,96,120,11,1.8,.06,7.5]],FR=[[1,114,455,27,.7,.09,22],[1,123,390,27,2.1,.13,18],[1,110,322,23,3.2,.09,15],[1,104,206,18,1.1,.09,10.5],[1,102,104,10,2.3,.08,7]];
const BK=[[-1,116,440,30,.9,.17,25],[1,98,430,26,1.7,.13,23],[-1,104,525,28,2.4,.12,29],[1,92,515,26,.2,.1,26],[-1,84,575,24,3.6,.07,31],[1,84,565,24,2.9,.07,31],[-1,50,610,20,.4,.1,32],[1,50,600,20,1.9,.1,32],[-1,12,640,16,2.8,.05,34]];
const CROWN=low([[-121,-4],[-129,-84],[-108,-146],[-66,-184],[-30,-194],[14,-194],[64,-182],[108,-146],[129,-84],[121,-4],[103,-4],[95,-34],[76,-64],[44,-86],[6,-102],[-20,-111],[-34,-116,1],[-54,-106],[-77,-82],[-93,-50],[-103,-12]]);
const make=(A,t,a,k=1,rt,cu)=>{const fr=(rt??.75)<.9;return A.map(([d,x,len,amp,ph,sp,w],i)=>{const G=gk(d),side=A===FR||A===FL,f=fr?1-.97*G:side?G:1;return lockShape(gust(sway(wavy(d,x,len*k,amp,ph,sp,cu),t,a,i*1.3+d),fr,i*1.3,f),w*(fr?1-.6*G:1),{root:rt??.75})})};
const fly=(t,a,c,n,s0)=>{if(BL)return;for(let i=0;i<n;i++){const d=i%2?1:-1,x=118+hash(i+s0)*22,l=60+hash(i*3+s0)*260,P=sway(wavy(d,x,l,20+hash(i*5)*14,hash(i*7)*6,.1+hash(i*9)*.14),t,a*1.5,i*2.1).slice(3);brush(dense(P.slice(0,-1),0),1.5,i,c,.6)}};
const gone=d=>gk(d)>.98;
const hairBack=(H,t,a=1,k=1)=>{const S=make(BK,t,a,k,.95,H.curl),c=tint(H);if(gk(1)>.03)S.push(...make(FR,t,a,k,.95,H.curl));if(gk(-1)>.03)S.push(...make(FL,t,a,k,.95,H.curl));fly(t,a,INK,6,2);mass(S,c,2.4);const q=new Path2D();S.forEach(s=>q.addPath(s.q));inside(q,()=>cel([[-96,40],[96,40],[124,230],[80,340],[0,370],[-80,340],[-124,230]],.62,H.s));S.forEach((s,i)=>strands(s,1.9,i*3+1));S.slice(0,4).forEach((s,i)=>{g.save();g.globalAlpha*=.5;strands(s,1.5,i*3+50,H.ln);g.restore()})};
const hairFront=(H,t,a=1)=>{const S=[...(gone(-1)?[]:make(FL,t,a,1,.75,H.curl)),...(gone(1)?[]:make(FR,t,a,1,.75,H.curl))],cap=poly(dense(CROWN)),c=tint(H);mass([cap,...S],c,2.3);
S.forEach((s,i)=>{const e=s.L,m=e.length-1;if(i%5<3){g.save();g.globalAlpha*=.3;const w=s.e.map((q,k)=>[mix(q[0],(i<5?s.R[s.R.length-1-k]:s.L[k])[0],.15),q[1]]);fill(poly([...w,...(i<5?s.R.slice().reverse():s.L).slice().reverse()]),H.s);g.restore()}});
S.forEach((s,i)=>{strands(s,1.8,i*5+3);if(i%5<4){g.save();g.globalAlpha*=.34;strands(s,1.5,i*5+61,H.ln);g.restore()}});
// strands sweep out from the parting
for(const[A,w]of[[[[-32,-192],[-33,-154],[-34,-118]],2.4],[[[-34,-188],[-66,-168],[-98,-118],[-115,-50]],1.8],[[[-34,-176],[-60,-152],[-88,-108],[-106,-54]],1.6],[[[-34,-150],[-58,-126],[-84,-86]],1.3],[[[-28,-188],[30,-178],[84,-134],[114,-60]],1.8],[[[-29,-180],[24,-160],[74,-120],[106,-54]],1.6],[[[-30,-170],[14,-146],[60,-114],[98,-62]],1.5],[[[-31,-140],[2,-118],[42,-100],[80,-70]],1.3]])pen(low(A),w,A[1][0]);g.save();g.globalAlpha*=.42;for(const A of[[[-36,-182],[-64,-160],[-94,-112]],[[-26,-184],[34,-168],[90,-116]],[[-28,-174],[20,-152],[68,-114],[100,-66]],[[-30,-160],[8,-130],[50,-104]]])pen(low(A),2,A[1][0],H.ln);g.restore();
// a soft lock slips loose and curves along her cheek
{const s=lockShape(sway(low([[-24,-134],[22,-108],[64,-80],[90,-38],[91,8],[92+10*H.curl,58],[94-4*H.curl,96],[98+8*H.curl,122]]),t,a*.6,1),6.5,{root:.04});mass([s],c,1.7);strands(s,1.2,7)}
};
const FACE=[[-92,-70],[-97,-6],[-93,44],[-78,84],[-47,116],[-17,138],[5,143],[26,137],[53,114],[78,80],[93,40],[98,-8],[96,-60],[80,-110],[0,-150],[-76,-108]];
const soft=(x,y,rx,ry,c,a,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);spot(0,0,rx,ry,c,a);g.restore()};
const face=o=>{const E=o.eye||{},y=(o.yaw||0)*15,p=(o.pitch||0)*17,cool=o.marks;blob(FACE,SK,0,1,()=>{
cel([[108,-120],[74,-70],[80,-10],[78,30],[70,66],[48,100],[22,124],[34,150],[130,110]],.2);cel([[-100,-160],[110,-160],[104,8],[90,-18],[70,-44],[38,-64],[2,-80],[-34,-91],[-54,-82],[-76,-60],[-92,-26],[-110,-10]],.24);
// warmth in the cheeks, light along the cheekbones
soft(-60,48,40,22,'#d0604e',.34,-.35);soft(76,48,30,20,'#d0604e',.3,.35);soft(-64,36,26,9,'#ffd2a4',.4,-.5);soft(78,36,18,7,'#ffd2a4',.34,.5);soft(6,122,18,7,'#e8b088',.3);soft(-34,-10,96,120,'#e0a878',.3);soft(-43,-18,34,13,E.liner||'#4a86c8',.34);soft(60,-17,30,12,E.liner||'#4a86c8',.3)});
outline(dense([[-95,-30],[-97,-6],[-93,44],[-78,84],[-47,116],[-17,138],[5,143],[26,137],[53,114],[78,80],[93,40],[98,-8],[97,-24]],0),2.8,2,1);
g.save();g.translate(y,p);
// a small, soft nose
cel([[20,6],[25,26],[33,46],[29,56],[22,44]],.17);soft(16,45,4.500,5,'#ffdcb4',.36);soft(13,16,3,20,'#ffdcb4',.22);pen([[22,-6],[21,10],[25,26]],1.5,3);pen([[30,42],[33,50],[28,56],[21,55]],2,5);pen([[3,54],[7,59],[14,60]],2,6);
const V={lx:o.lx,ly:o.ly,t:o.t,...E};eye(-43,2,34,-1,{...V,open:o.openL??o.open??1});eye(60,3,30.500,1,{...V,open:o.openR??o.open??1});
for(const[s,c,k]of[[-1,-44,1],[1,62,.9]]){const b=(s<0?o.browL??o.brow??0:o.browR??o.brow??0)*12,f=(o.frown||0)*8,X=u=>c+s*u*k,B=[[X(-28),-36-b*.7+f],[X(-6),-41-b+f*.4],[X(20),-44-b*1.1],[X(46),-32-b*.85]];jog(s+3,.5,()=>brush(dense(B,0),5.8,s+4,'#1c0f12',.42));}
if(o.marks)for(const s of[-1,1]){const c=s<0?-72:88,q=new Path2D();[[0,30],[s*6,40],[s*0,48],[s*8,60],[s*4,72]].forEach((a,i)=>q[i?'lineTo':'moveTo'](c+a[0],a[1]));g.save();g.shadowColor='#62e2ea';g.shadowBlur=16;line(q,'#8cf2f5',4);g.restore()}
lips(9,95,{...o.lips,smile:Math.max(.16*(1-(o.frown||0)),o.lips?.smile||0)});g.restore();if(!((o.lips?.gap||0)>3))pen([[8,125],[9,130]],1.7,4)};

// ---- bodies ----
const NECK=[[-30,110],[-27,176],[-34,214],[-84,232],[-134,250],[-148,298],[-112,352],[-98,430],[-76,520],[-80,590],[-112,690],[112,690],[80,590],[76,520],[98,430],[112,352],[148,298],[134,250],[84,232],[36,214],[30,176],[34,110]];
const torso=(M=p=>p)=>{blob(NECK.map(M),SK,0,1,()=>{cel([[-34,120],[40,120],[34,180],[20,214],[-2,196],[-26,184]].map(M),.42);cel([[150,240],[110,300],[92,420],[70,520],[84,700],[160,700],[170,400]].map(M),.26)});for(const s of[-1,1]){outline(dense([[s*29,146],[s*27,180],[s*35,214],[s*84,232],[s*134,250]].map(M),0),2.8,s+4,1);pen([[s*8,240],[s*44,236],[s*90,246]].map(M),2.3,s+8);outline(dense([[s*98,440],[s*76,520],[s*80,590],[s*110,680]].map(M),0),2.8,s+14,1)}pen([[14,178],[10,212],[3,236]].map(M),2,3);pen([[-16,186],[-10,216],[-4,236]].map(M),1.8,5)};
const TOP=[[-90,234,1],[-98,304],[-110,360],[-99,470,1],[0,484],[99,470,1],[110,360],[98,304],[90,234,1],[68,230,1],[58,288],[32,310],[0,322],[-32,310],[-58,288],[-68,230,1]];
const jadeTop=()=>{blob(TOP,'#6d4690',2.8,3,()=>{cel([[120,230],[70,300],[58,380],[66,490],[130,490]],.32);cel([[-100,452],[0,466],[100,452],[100,490],[-100,490]],.2);});pen([[-97,456],[0,470],[97,456]],1.8,6);pen([[-92,340],[-80,362],[-78,392]],1.7,8);pen([[93,340],[82,364],[80,396]],1.7,9);pen([[-60,452],[-48,436]],1.4,3);pen([[62,450],[50,432]],1.4,5)};
// ---- lipstick, hands ----
const lipstick=(o={})=>{const n=o.rub||0;blob([[-9.500,-58,1],[-9.5,-80+n*4],[-5,-90+n*6],[5,-98+n*9],[9.5,-90+n*8],[9.5,-58,1]],'#b01c30',2,2,()=>{fill(poly([[-7,-60],[-7,-84],[-3,-88],[-3,-60]]),'#ee7a82')});blob([[-12,-62,1],[12,-62,1],[12,-31,1],[-12,-31,1]],'#b98d42',2,5,()=>{fill(poly([[-9,-62],[-4,-62],[-4,-31],[-9,-31]]),'#f0d998');cel([[4,-64],[14,-64],[14,-28],[4,-28]],.3)});pen([[-12,-55],[0,-54],[12,-55]],1.2,2);pen([[-12,-38],[0,-37],[12,-38]],1.2,3);blob([[-15,-33,1],[15,-33,1],[15,72,1],[-15,72,1]],'#2e2258',2.4,8,()=>{fill(poly([[-11,-33],[-6,-33],[-6,72],[-11,72]]),'#6a58a8');cel([[5,-36],[17,-36],[17,76],[5,76]],.4)});fill(star5(1,28,6.5),'#e2c878')};
const pinch=()=>{const f=(p,w,s,nail)=>{limb(p,w,SK,2.2,s,{sh:1});if(nail!=null){const e=p[p.length-1];g.save();g.translate(...e);g.rotate(nail);blob([[-8,-4.500],[2,-5.500],[9,0],[2,5.500],[-8,4.500]],'#5d4a9a',1.4,s,()=>fill(oval(-1,-2,4,1.4),'#b6a8e0'));g.restore()}};
f([[106,-4],[66,-28],[24,-30],[-13,-15]],[15,13,11.500,8],3);f([[110,36],[70,14],[24,8],[-14,18]],[15,13,11.500,8],5);lipstick(pinch.o);blob([[54,-10],[92,-26],[128,2],[148,60],[146,130],[108,146],[70,118],[50,68]],SK,0,7,()=>cel([[150,-10],[118,40],[112,90],[96,150],[160,150]],.3));pen([[60,-14],[94,-26],[128,2],[149,62],[146,128]],2.6,4);f([[116,88],[82,62],[46,54],[20,64]],[15,13,11,8],9);f([[116,116],[88,98],[58,92],[34,100]],[14,12,10,7.500],11);f([[112,72],[78,42],[42,14],[9,-2]],[18,17,13.500,10],13,-.55);pen([[94,58],[106,82],[102,104]],1.8,4);pen([[62,28],[68,34]],1.6,3);pen([[66,24],[72,30]],1.4,5)};
const forearm=(a,b,w)=>limb([a,[mix(a[0],b[0],.5)+6,mix(a[1],b[1],.5)],b],w,SK,2.8,4,{round:0,sh:1});

// Voltrix, facing us. k: 0 arms loose, 1 hand perched on her cocked hip.
const VB='#2a5592',VN='#1b3a70',VI='#17386e',TRIM='#c3dcec';
const hand=t=>{const f=(p,w,s)=>limb(p,w,SK,2,s,{sh:1}),w=Math.sin(t*3)*3;f([[366,186],[392,168],[408,144],[414,122+w]],[8,7,4.5],2);f([[356,164],[374,138],[382,112],[380,88-w]],[8.5,7.5,5],3);f([[344,158],[352,128],[352,98],[344,74+w]],[8.5,7.5,5],4);f([[330,162],[328,134],[320,108],[308,86-w]],[8.5,7.5,5],5);
blob([[322,226],[318,192],[322,164],[340,152],[360,156],[374,180],[366,208],[348,230]],SK,0,6);pen([[322,226],[317,192],[321,166]],2.3,3);pen([[347,230],[365,209],[374,186]],2.3,4);f([[322,204],[304,184],[290,164],[282,144+w]],[9,7.5,5],8);fill(oval(328,198,9,12),SK);pen([[334,176],[346,184],[362,182]],1.5,4);pen([[330,186],[340,200],[340,216]],1.5,5);};
// Her arm raised, elbow low, palm open to the lightning.
const raised=(o,l,t)=>{g.save();g.translate(122,284);g.rotate((1-l)*1.2);g.translate(-122,-284);const A=[[104,246],[146,262],[178,316],[214,384],[236,424],[258,372],[290,286],[318,212],[352,222],[340,304],[312,402],[284,470],[258,506],[222,502],[180,446],[134,368],[96,330]];
const f=(p,w,s)=>limb(p,w,SK,2,s,{sh:1}),w=Math.sin(t*3)*3;blob(A,SK,2.8,4,()=>{cel([[90,340],[140,352],[190,430],[232,474],[264,470],[292,520],[160,540]],.3);cel([[330,200],[360,200],[356,320],[300,470],[290,400],[326,300]],.3)});fill(poly([[94,250],[120,252],[124,286],[108,306],[92,300]]),SK);pen([[236,424],[230,446],[236,462]],2.2,3);
blob([[288,292,1],[306,238,1],[330,232],[354,248,1],[340,308,1],[314,298]],VI,2.6,9,()=>cel([[334,220],[364,220],[352,330],[322,330]],.3));brush(dense([[291,284],[316,290],[342,300]],0),2.2,2,TRIM,.2);brush(dense([[305,247],[330,241],[352,256]],0),2.2,3,TRIM,.2);
hand(t);g.restore()};
const bustHead=(o,part)=>{const t=o.t;if(part===1)return hairBack(VH,t,.6,.9);g.save();g.rotate(o.tilt||0);face({...o,marks:1,lips:{pal:VLIP,...o.lips},eye:{iris:ICEI,star:1,liner:'#62e2ea',white:'#d8e8f4'}});hairFront(VH,t,1);g.restore()};
const volt=o=>{const k=o.k||0,t=o.t,sw=o.sway||0,K2=k+sw,H=38*K2,M=([x,y,c])=>{const h=ss((y-420)/230),u=1-ss((y-250)/260),X=x+H*h-H*.35*u,Y=y-x*.11*K2*h+x*.09*K2*u-(o.shrug||0)*u*Math.min(1,Math.abs(x)/90);return c?[X,Y,c]:[X,Y]},m=p=>p.map(M);
if(!o.bust){g.save();g.globalCompositeOperation='lighter';spot(0,260,430,640,'#1e78ff',.26);g.restore()}g.save();g.translate(0,32);hairBack(VH,t,1.5,1.03);g.restore();
o.mid?.();if(!o.bust)for(const s of[-1,1])limb(m([[s*50,820],[s*54,1020],[s*48,1230]]),[[62,62],[54,54],[42,42]],SK,3,s+2,{round:0,sh:1});torso(M);
for(const[d,c,sd]of[[42,VI,3],[0,VB,7]]){const hem=[];for(let i=0;i<=10;i++){const u=i/10*2-1;hem.push([u*(192+d*.3)+Math.sin(t*2+u*2)*6,868+d+(i%2?28:-10)-Math.abs(u)*26+Math.sin(t*2+u*3)*6])}blob(m([[-78,592,1],[78,592,1],[132,690],[176,800],...hem.slice().reverse(),[-176,800],[-132,690]]),c,3,sd,()=>{for(let i=1;i<10;i+=2){const u=i/10*2-1,v=(i+1)/10*2-1;cel(m([[u*78,600],[v*78,600],[hem[i+1][0],hem[i+1][1]+10],[hem[i][0],hem[i][1]+10]]),i>5?.42:.26)}});if(!d){for(let i=1;i<10;i++){const u=i/10*2-1;jog(i,1,()=>pen(m([[u*76,600],[u*134,720],[u*186,i%2?884:812]]),i%2?2.8:1.8,i))}brush(dense(hem.map(a=>M([a[0]*.985,a[1]-13])),0),2.6,4,TRIM,.2);for(const[x,y,r]of[[-98,752,12],[-28,800,8],[58,752,13],[106,816,8],[14,700,6]]){const z=M([x,y]);fill(star5(z[0],z[1],r,0,.26),'#e3f4fb')}}}
const bd=[[-104,328,1],[-72,306],[-36,312],[-14,340],[0,376,1],[14,340],[36,312],[72,306],[104,328,1],[101,430],[77,522],[82,604],[0,616],[-82,604],[-77,522],[-101,430]];
blob(m([[-20,300],[20,300],[14,380],[-14,380]]),SK,0);blob(m(bd),VB,3,9,()=>{for(const s of[-1,1])fill(poly(dense(m([[s*60,296],[s*120,310],[s*110,440],[s*84,524],[s*92,620],[s*46,620],[s*40,520],[s*62,420]]))),VN);cel(m([[120,300],[60,340],[44,460],[34,560],[44,640],[120,640]]),.3)});for(const s of[-1,1])pen(m([[s*58,314],[s*62,420],[s*40,520],[s*46,606]]),2.2,s+5);
for(const s of[-1,1])brush(dense(m([[s*100,334],[s*72,314],[s*38,320],[s*18,346],[s*3,376]]),0),3.4,3,TRIM,.3);for(const q of[0,1,2])pen(m([[-20+q*5,318+q*17],[0,322+q*17],[20-q*5,318+q*17]]),2,q);
const z=new Path2D();m([[8,408],[-14,456],[12,462],[-12,512],[12,518],[-6,564]]).forEach((a,i)=>z[i?'lineTo':'moveTo'](a[0],a[1]));line(z,INK,11);g.save();g.shadowColor='#62e2ea';g.shadowBlur=14;line(z,'#9ff0f7',6);g.restore();
for(const L of[[[-86,372],[-72,420],[-80,466],[-62,512]],[[88,372],[82,424],[64,462],[60,514]]]){const q=m(L);g.save();g.globalAlpha*=.5;pen(q,1.4,3,TRIM);g.restore();q.forEach((a,i)=>fill(star5(a[0],a[1],i%2?6:9,0,.26),'#e3f4fb'))}
blob(m([[-84,582,1],[0,600],[84,582,1],[90,622,1],[0,642],[-90,622,1]]),VI,2.8,14);for(const y of[590,630])brush(dense(m([[-86,y-4+(y>600?-2:0)],[0,y+14-(y>600?2:0)],[86,y-4+(y>600?-2:0)]]),0),2,4,TRIM,.2);{const b=M([0,621]),q=star5(b[0],b[1],28,.05,.44);line(q,INK,5);fill(q,'#dff2fb')}
const arm=(s,e,w,hip,sd)=>{const a=M([s*122,280]),P=[a,[mix(a[0],e[0],.5)+s*(hip?-2:7),mix(a[1],e[1],.5)-(hip?6:0)],e,[mix(e[0],w[0],.45)-s*(hip?-4:-2),mix(e[1],w[1],.45)+(hip?6:0)],w];limb(P,[[31,31],[34,33],[24,25],[27,27],[15,15]],SK,2.9,sd,{round:0,sh:1});const cf=(p,q,u0,u1,r0,r1,c)=>{const f=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...f),X=f[0]/l,Y=f[1]/l,at=(u,v)=>[mix(p[0],q[0],u)-Y*v,mix(p[1],q[1],u)+X*v];blob([[...at(u0,-r0),1],at(u0+.03,0),[...at(u0,r0),1],[...at(u1,r1),1],at(u1+.03,0),[...at(u1,-r1),1]],c,2.6,sd+4,()=>cel([at(u0-.1,-4),at(u0-.1,-r0-8),at(u1+.1,-r1-8),at(u1+.1,-4)],.3));for(const u of[u0+.05,u1-.04])brush(dense([at(u,-r0*.92),at(u+.03,0),at(u,r0*.92)],0),2.2,2,TRIM,.2)};cf(e,w,.52,.92,26,20,VI);if(s>0)cf(a,e,.42,.6,36,34,VI)};
const hx=M([-108,656]),sg=o.swing||0,el=[mix(-170,-282,k)+sg*20,mix(496,462,k)-8*Math.sin(k*3.14)],wr=[mix(-180,hx[0]-24,k)+sg*62,mix(700,604,k)-Math.abs(sg)*18],fg=(p,w,s)=>limb(p,w,SK,2,s,{sh:1});
const hang=(w,s)=>{for(const[i,L]of[[3,48],[2,58],[1,62],[0,54]])fg([[w[0]-s*(i*7-10),w[1]+28],[w[0]-s*(i*8-12)+s*4,w[1]+28+L*.55],[w[0]-s*(i*8-9),w[1]+28+L]],[7.500,7,4.500],i+3);limb([[w[0],w[1]-8],[w[0],w[1]+16],[w[0],w[1]+42]],[[14,14],[19,19],[15,15]],SK,2.3,5,{round:0,sh:1});fg([[w[0]-s*12,w[1]+10],[w[0]-s*23,w[1]+32],[w[0]-s*21,w[1]+54]],[8,7,4.500],8)};
if(k<.45){arm(-1,el,wr,0,20);hang(wr,-1)}else{const kk=ss((k-.45)/.5);arm(-1,el,wr,1,20);const b=[wr[0]+8,wr[1]+8];for(let i=0;i<4;i++)fg([[b[0]+10-i*3,b[1]-4+i*12],[b[0]+34-i*2,b[1]+2+i*13],[b[0]+58-i*5+kk*8,b[1]+14+i*14]],[8.500,8,5],i+2);blob([[wr[0]-14,wr[1]-12],[b[0]+8,b[1]-16],[b[0]+32,b[1]-2],[b[0]+28,b[1]+38],[b[0]+4,b[1]+36],[wr[0]-10,wr[1]+14]],SK,0,6);pen([[wr[0]-10,wr[1]-13],[b[0]+8,b[1]-16],[b[0]+26,b[1]-8]],2.3,3);pen([[wr[0]-8,wr[1]+15],[b[0]+4,b[1]+37],[b[0]+20,b[1]+44]],2.3,4);fg([[b[0]-2,b[1]-6],[b[0]+14,b[1]-20],[b[0]+38,b[1]-24]],[8,7,4.500],9);const q=star5(b[0]+10,b[1]+12,11,.3,.42);g.save();g.shadowColor='#62e2ea';g.shadowBlur=12;fill(q,'#dffaff');g.restore()}
if(o.right===2)raised(o,cl(o.lift??1),t);else if(o.right!==0){const w=[mix(180,192,k),mix(700,690,k)+Math.sin(t*2)*4];arm(1,[mix(170,178,k),496],w,0,26);hang(w,1);if(o.spark)for(let i=0;i<2;i++)bolt(zig(w[0]-4,w[1]+80,w[0]-50+hash(i+Math.floor(t*12))*90,w[1]+130+hash(i*3+Math.floor(t*12))*70,.4,i+Math.floor(t*12)*7,7),2.6,o.spark)}
const ch=m([[-29,180],[0,192],[31,180],[31,198],[0,210],[-29,198]]);g.save();g.shadowColor='#62e2ea';g.shadowBlur=14;fill(poly(dense(ch)),'#62e2ea');g.restore();pen(ch.slice(0,3),2,3);pen(ch.slice(3).reverse(),2,4);{const b=M([2,244]);pen([[M([-24,206])[0],b[1]-32],[b[0],b[1]-10]],1.4,2);pen([[M([26,206])[0],b[1]-32],[b[0],b[1]-10]],1.4,3);const q=star5(b[0],b[1],14);line(q,INK,3.6);fill(q,'#dffaff')}
g.save();const n=M([0,190]);g.translate(n[0],150);g.rotate(o.tilt||0);g.translate(0,-118);face({...o,marks:1,lips:{pal:VLIP,...o.lips},eye:{iris:ICEI,star:1,liner:'#62e2ea',white:'#d8e8f4',...o.eye}});g.translate(-(o.yaw||0)*7,(o.pitch||0)*-7);hairFront(VH,t,1.4);g.restore()};

return{lod:x=>{LOD=x},set:x=>{g=x},boil:b=>{BOIL=b},wk:k=>{WK=k},blow:b=>{BL=b},brush,dense,poly,fill,lin,spot,oval,star5,inside,cel,outline,blob,pen,eye,hash,volt,bustHead,hand,face,soft,lockShape}})();
let stop=null;
// The sound: one recorded theme, with thunder, wind and fire made in the browser.
let LIM=null,AC=null,OUT=null,NOISE=null,HALL=null;
const audio=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;if(!AC){try{AC=new A()}catch{return null}
const n=AC.sampleRate*6;NOISE={w:AC.createBuffer(1,n,AC.sampleRate),b:AC.createBuffer(1,n,AC.sampleRate)};const w=NOISE.w.getChannelData(0),b=NOISE.b.getChannelData(0);let v=0;for(let i=0;i<n;i++){w[i]=Math.random()*2-1;v=(v+.02*w[i])/1.02;b[i]=v*3.5}
const L=AC.sampleRate*3.6|0;HALL=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const h=HALL.getChannelData(c);let z=0;for(let i=0;i<L;i++){z+=((Math.random()*2-1)-z)*(.75-.6*i/L);h[i]=z*Math.pow(1-i/L,2.6)}}}return AC};
const hush=(t=.6)=>{if(OUT&&AC){const o=OUT;OUT=null;o.gain.cancelScheduledValues(AC.currentTime);o.gain.setValueAtTime(o.gain.value,AC.currentTime);o.gain.linearRampToValueAtTime(0,AC.currentTime+t);setTimeout(()=>o.disconnect(),t*1000+80)}};
const quietly=()=>{},sfx=new Proxy({},{get:()=>quietly});
// The track is in theme.mp3. The pictures follow its clock.
const BEAT=[[0,.06],[.92,1.5],[1.72,2.4],[4.43,5.32],[5.16,6.56],[5.1601,6.6],[6.24,6.97],[6.47,7.09],[6.87,7.45],[7.74,7.85],[9.42,9.55],[10.32,10.27],[13.76,13.62],[17.2,16.77],[18.92,18.13],[20.64,20.1],[24.08,22.4],[25.63,23.16]];
const warp=t=>{let i=0;while(i<BEAT.length-2&&t>=BEAT[i+1][0])i++;const[a,x]=BEAT[i],[b,y]=BEAT[i+1];return x+(y-x)*(t-a)/(b-a)};
let THEME=null,SCORE=null,MUS=null;
const getTheme=()=>{THEME??=(window.introTheme?Promise.resolve(Uint8Array.from(atob(window.introTheme),c=>c.charCodeAt(0)).buffer):fetch(HERE+'theme.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject())).then(b=>AC.decodeAudioData(b)).then(b=>{SCORE=b}).catch(()=>{SCORE=0})};
const music=at=>{const n=AC.createBufferSource(),v=AC.createGain(),t=AC.currentTime+.02;n.buffer=SCORE;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.98,t+(at>.3?.4:.02));n.connect(v);v.connect(AC.destination);n.start(t,at);MUS={n,v,t:t-at}};
const quiet=d=>{if(!MUS)return;const{n,v}=MUS,t=AC.currentTime;MUS=null;v.gain.cancelScheduledValues(t);v.gain.setValueAtTime(v.gain.value,t);v.gain.linearRampToValueAtTime(0,t+d);try{n.stop(t+d+.05)}catch{}};
const load=n=>{const i=new Image();i.src=HERE+n+'.webp';i.decode?.().then(()=>createImageBitmap(i)).then(b=>{for(const k in ART)if(ART[k]===i){b.complete=true;b.naturalWidth=b.width;ART[k]=b}}).catch(()=>{});return i};
const ART={full:null,glow:null,hair:null},AW=1500,AH=1370;

window.stopIntro=()=>stop?.();
// Three cuts of the same film, for wide windows, tall windows and phones.
window.playIntro=loud=>{
stop?.();if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(window.introLive)return playLive();
const w=innerWidth,h=innerHeight,k=w/h,cut=k>1.02?'wide':k>.62?'tall':'phone',box=document.createElement('div');box.className='intro film '+cut;box.innerHTML='<video playsinline preload="auto" aria-label="An animatic. Voltrix swings in on a bolt of lightning, drops to the ground in a low crouch and rises with lightning in her hand. Her eye sparkles and she sweeps out of view, her hair glittering behind her. Titan hurls a dagger, and his fiery red eyes open in its blade. He falls out of the sky and lands with a burning fist driven into the rooftop, flips his hair into flame and winks. They steal a sideways glance and smile, reach out, and pause as their hands meet in purple light before they swing each other around. They stand back to back."></video><div class="ctl"><button type="button" class="snd" hidden>Play with sound</button><button type="button" class="end">Skip</button></div>';
const v=box.firstChild,snd=box.querySelector('.snd');let alive=true,begun=false;v.src=HERE+'film-'+cut+'.mp4';
(document.body||document.documentElement).append(box);document.documentElement.classList.add('introing');
const done=now=>{if(!alive)return;alive=false;stop=null;clearTimeout(late);removeEventListener('keydown',key);document.documentElement.classList.remove('introing');box.classList.add('gone');const a=v.volume,t0=performance.now(),d=v.ended?1:350,f=()=>{const u=(performance.now()-t0)/d;v.volume=Math.max(0,a*(1-u));u<1&&!v.paused?requestAnimationFrame(f):v.pause()};f();setTimeout(()=>{v.removeAttribute('src');v.load();box.remove()},now===1?0:750)},key=e=>{if(e.key==='Escape')done()};
stop=()=>done(1);box.addEventListener('click',()=>done());addEventListener('keydown',key);
const understudy=()=>{if(begun||!alive)return;done(1);playLive()},late=setTimeout(understudy,9000);
v.addEventListener('playing',()=>{begun=true;clearTimeout(late)});v.addEventListener('error',understudy);v.addEventListener('ended',()=>done());
// Browsers only allow sound after a click, so try with it and fall back to silence.
const go=()=>v.play().catch(e=>{if(e.name==='NotAllowedError'&&!v.muted){v.muted=true;snd.hidden=false;return go()}});go();
snd.addEventListener('click',e=>{e.stopPropagation();snd.hidden=true;v.muted=false;v.volume=1;v.currentTime=0;v.play().catch(()=>{})})};
const playLive=()=>{
ART.full??=load('duo');ART.glow??=load('duo-glow');ART.hair??=load('duo-hair');
const box=document.createElement('div');box.className='intro';box.innerHTML='<canvas role="img" aria-label="An animatic. Voltrix swings in on a bolt of lightning, drops to the ground in a low crouch and rises with lightning in her hand. Her eye sparkles and she sweeps out of view, her hair glittering behind her. Titan hurls a dagger, and his fiery red eyes open in its blade. He falls out of the sky and lands with a burning fist driven into the rooftop, flips his hair into flame and winks. They steal a sideways glance and smile, reach out, and pause as their hands meet in purple light before they swing each other around. They stand back to back."></canvas><div class="ctl"><button type="button" class="snd" hidden>Play with sound</button><button type="button" class="end">Skip</button></div>';
(document.body||document.documentElement).append(box);document.documentElement.classList.add('introing');
const cv=box.firstChild,screen=cv.getContext('2d'),fig=document.createElement('canvas'),fg=fig.getContext('2d'),rim=document.createElement('canvas'),rg=rim.getContext('2d');
let g=screen,W,H,D,U,raf,last=0,tt=0,s=0,t=0,alive=true,night,dawn,ember,dusk,nightC,emberC,cam={x:0,y:0,z:1,r:0},shake=0,flash=0;const parts=[],strikes=[];
// Her exit was added between two shots, so later shots run GAP seconds after their own clock.
const END=13.6,GAP=1.9,ACT=12.3,LATE=4.7+GAP+ACT-9.35;
const ac=audio();if(ac)getTheme();const snd=box.querySelector('.snd'),heard=()=>{if(ac)snd.hidden=ac.state==='running'};heard();if(ac){ac.addEventListener('statechange',heard);if(ac.state!=='running')ac.resume?.().catch(()=>{})}
snd.addEventListener('click',e=>{e.stopPropagation();ac.resume().then(()=>{stop?.();playLive()})});

// Painted backdrops, laid down in bristly strokes.
const brush=(q,x,y,L,w,a,c,o)=>{q.save();q.translate(x,y);q.rotate(a);q.strokeStyle=c;q.lineCap='round';const n=Math.max(5,w/2.2|0);for(let i=0;i<n;i++){const v=(i/n-.5)*w,k=rnd(0,.22)*L;q.globalAlpha=o*rnd(.25,1);q.lineWidth=rnd(.6,3);q.beginPath();q.moveTo(-L/2+k,v);q.quadraticCurveTo(0,v+w*.35,L/2-rnd(0,.3)*L,v+rnd(-3,3));q.stroke()}q.restore();q.globalAlpha=1};
const paint=(cols,n,dark)=>{const c=document.createElement('canvas'),q=c.getContext('2d'),w=c.width=Math.ceil(W*.75),h=c.height=Math.ceil(H*.75),M=Math.max(w,h);const b=q.createLinearGradient(0,0,w,h*.2);cols.forEach((k,i)=>b.addColorStop(i/(cols.length-1),k));q.fillStyle=b;q.fillRect(0,0,w,h);
for(let i=0;i<n;i++){const x=rnd(-.1,1.1),y=rnd(-.05,1.05),k=cols[Math.floor(cl(x+rnd(-.22,.22),0,.999)*cols.length)];brush(q,x*w,y*h,rnd(.12,.42)*M,rnd(.02,.075)*M,-.32+Math.sin(x*5+y*3)*.35+rnd(-.12,.12),k,.5)}
for(let i=0;i<n*.35;i++)brush(q,rnd(0,1)*w,rnd(0,.55)*h,rnd(.15,.45)*M,rnd(.015,.05)*M,-.3+rnd(-.3,.3),dark,.45);return c};
const size=()=>{D=window.introD||Math.min(devicePixelRatio||1,1.5);W=box.clientWidth;H=box.clientHeight;for(const c of[cv,fig,rim]){c.width=W*D;c.height=H*D}U=Math.min(H*.5,W*.62);
night=skyPic(NIGHT);ember=skyPic(EMB);nightC=skyPic(NIGHT,1);emberC=skyPic(EMB,1);TOWN.a=TOWN.b=TOWN.c=null;dusk=document.createElement('canvas');dusk.width=nightC.width;dusk.height=nightC.height;{const q=dusk.getContext('2d'),k=q.createLinearGradient(dusk.width*.25,0,dusk.width*.75,0);k.addColorStop(0,'#0000');k.addColorStop(1,'#000');q.fillStyle=k;q.fillRect(0,0,dusk.width,dusk.height);q.globalCompositeOperation='source-in';q.drawImage(skyPic(EMB,1,1),0,0);q.globalCompositeOperation='destination-over';q.drawImage(skyPic(NIGHT,1,1),0,0)}dawn=paint(['#d9791f','#d2542b','#a83a5a','#5a3a9a','#2a55b8','#163a86'],230,'#2a1450');
};
addEventListener('resize',size);
const done=()=>{if(!alive)return;alive=false;quiet(s>=END+LATE?3:.35);TOWN.a=TOWN.b=TOWN.c=null;hush(s>=END+LATE?2.2:.35);ac?.removeEventListener('statechange',heard);stop=null;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('keydown',key);document.documentElement.classList.remove('introing');box.classList.add('gone');setTimeout(()=>box.remove(),750)};
const key=e=>{if(e.key==='Escape')done()};stop=()=>{done();box.remove()};box.addEventListener('click',done);addEventListener('keydown',key);

const base=()=>{g.setTransform(D,0,0,D,0,0);g.translate(W/2+cam.sx,H/2+cam.sy);g.rotate(cam.r);g.scale(cam.z,cam.z);g.translate(-cam.x*U,-cam.y*U)};
const X=x=>x*U,Y=y=>y*U;
const limb=(a,b,w0,w1,c)=>{const x0=X(a[0]),y0=Y(a[1]),x1=X(b[0]),y1=Y(b[1]),an=Math.atan2(y1-y0,x1-x0);w0*=U/2;w1*=U/2;g.fillStyle=c;g.beginPath();g.arc(x0,y0,w0,an+Math.PI/2,an-Math.PI/2);g.arc(x1,y1,w1,an-Math.PI/2,an+Math.PI/2);g.closePath();g.fill()};
const nrm=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[x/l,y/l]};
const INKC={c:'#04050f',k:1},INK='#04050f',LW=.0025;
const inBody=j=>{base();g.transform(U*j.s*j.cs,U*j.S*j.sn,-U*j.s*j.sn,U*j.S*j.cs,j.c[0]*U,j.c[1]*U)};
const inWorld=()=>{base();g.scale(U,U)},inPage=()=>base();
// A smooth closed shape through the points. A third value of 1 makes a sharp corner.
const shape=(p,open)=>{const q=new Path2D(),n=p.length,P=i=>open?p[cl(i,0,n-1)]:p[(i+n)%n];q.moveTo(p[0][0],p[0][1]);for(let i=0;i<(open?n-1:n);i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2),k=1/6;
q.bezierCurveTo(b[0]+(b[2]?0:(c[0]-a[0])*k),b[1]+(b[2]?0:(c[1]-a[1])*k),c[0]-(c[2]?0:(d[0]-b[0])*k),c[1]-(c[2]?0:(d[1]-b[1])*k),c[0],c[1])}if(!open){q.closePath();q.pts=p}return q};
// Pen stroke, thick in the middle and thin at the ends.
const pen=(p,w=.008)=>{const n=12,L=[],R=[];const at=u=>{const m=p.length-1,x=u*m,i=Math.min(m-1,Math.floor(x)),f=x-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(m,i+2)],h=z=>.5*(2*b[z]+(c[z]-a[z])*f+(2*a[z]-5*b[z]+4*c[z]-d[z])*f*f+(3*b[z]-a[z]-3*c[z]+d[z])*f*f*f);return[h(0),h(1)]};
for(let i=0;i<=n;i++){const u=i/n,a=at(Math.max(0,u-.02)),b=at(Math.min(1,u+.02)),c=at(u),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=w/2*INKC.k*(.18+.82*Math.sin(Math.PI*Math.pow(u,.75))),x=-(b[1]-a[1])/l*k,y=(b[0]-a[0])/l*k;L.push([c[0]+x,c[1]+y]);R.unshift([c[0]-x,c[1]-y])}
g.fillStyle=INKC.c;g.beginPath();[...L,...R].forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.fill()};
const shade=(a,b,c0,c1,c2)=>{return c1;const q=g.createLinearGradient(a[0],a[1],b[0],b[1]);q.addColorStop(0,c0);q.addColorStop(.42,c1);q.addColorStop(1,c2||c1);return q};

// Arms and legs: one contour that runs along both bones. Widths are [place, front, back].
let BEND=.18;const mid=(a,b,c,u)=>{const L=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)];if(u<=1-BEND)return L(a,b,u);if(u>=1+BEND)return L(b,c,u-1);const k=(u-1+BEND)/(2*BEND),p=L(a,b,1-BEND),q=L(b,c,BEND);return L(L(p,b,k),L(b,q,k),k)};
const cont=(a,b,c,W,t0=0,t1=2,gr=0,top=0)=>{const F=[],B=[],w=u=>{let i=0;while(i<W.length-2&&u>W[i+1][0])i++;const p=W[i],q=W[i+1],k=cl((u-p[0])/(q[0]-p[0]));return[mix(p[1],q[1],k)+gr,mix(p[2],q[2],k)+gr]};
const us=[...new Set([t0,...W.map(x=>x[0]).filter(x=>x>t0+.05&&x<t1-.05),t1])];us.forEach(u=>{const p=mid(a,b,c,u),q=mid(a,b,c,Math.min(2,u+.04)),r=mid(a,b,c,Math.max(0,u-.04)),l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,dx=(q[0]-r[0])/l,dy=(q[1]-r[1])/l,[f,k]=w(u);const sh=top&&u===t0;F.push([p[0]+dy*f,p[1]-dx*f,sh]);B.unshift([p[0]-dy*k,p[1]+dx*k,sh])});
if(top){const p=mid(a,b,c,Math.max(0,t0-top));F.unshift([p[0],p[1],1])}else if(!t0){const d=nrm(a,b),z=W[0][1]*.92;F.unshift([a[0]-d[0]*z,a[1]-d[1]*z])}return shape([...F,...B])};
const cross=(a,b,c,W,u,peak)=>{const p=mid(a,b,c,u),q=mid(a,b,c,u+.05),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,dx=(q[0]-p[0])/l,dy=(q[1]-p[1])/l;let i=0;while(i<W.length-2&&u>W[i+1][0])i++;const k=cl((u-W[i][0])/(W[i+1][0]-W[i][0])),f=mix(W[i][1],W[i+1][1],k),bk=mix(W[i][2],W[i+1][2],k);return[[p[0]+dy*f,p[1]-dx*f],[p[0]-dx*peak,p[1]-dy*peak],[p[0]-dy*bk,p[1]+dx*bk]]};
const across=(a,b,w)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=(b[1]-a[1])/l*w,y=-(b[0]-a[0])/l*w,m=[(a[0]+b[0])/2,(a[1]+b[1])/2];return[[m[0]-x,m[1]-y],[m[0]+x,m[1]+y]]};
const VL=[[0,.044,.05],[.16,.047,.052],[.5,.04,.037],[.84,.028,.026],[1,.029,.024],[1.2,.024,.032],[1.42,.021,.034],[1.72,.016,.021],[2,.015,.016]];
const VA=[[0,.021,.022],[.3,.021,.021],[.82,.015,.015],[1,.016,.017],[1.25,.018,.016],[1.65,.012,.012],[2,.0098,.0098]];
const TL=[[0,.043,.05],[.18,.054,.054],[.5,.05,.044],[.84,.034,.032],[1,.035,.028],[1.2,.029,.039],[1.42,.026,.041],[1.72,.02,.026],[2,.018,.019]];
const TA=[[0,.032,.034],[.28,.034,.034],[.55,.029,.03],[.84,.022,.022],[1,.023,.024],[1.22,.027,.024],[1.6,.018,.018],[2,.0145,.0145]];

const fist=(e,h,z,c)=>{const d=nrm(e,h),q=(a,b)=>[h[0]+d[0]*a*z+d[1]*b*z,h[1]+d[1]*a*z-d[0]*b*z];ink(shape([q(-.1,.42),q(.35,.62),q(.95,.6),q(1.3,.3),q(1.32,-.2),q(1.02,-.56),q(.4,-.58),q(-.1,-.42)]),c,LW*.85);
for(const b of[.28,-.02,-.3])pen([q(.72,b),q(1.24,b*.95)],.0045);pen([q(.25,.5),q(.62,.2),q(.85,.42)],.005)};
const shoe=(j,k,f,z,c,heel)=>{const d=nrm(k,f),wy=j.c[1]+(f[0]*j.sn+f[1]*j.cs)*j.S,flat=wy>-.075&&d[1]>.3&&Math.abs(Math.sin(j.r))<.1;let v=flat?[1,0]:[d[0]*.72+d[1]*.7,d[1]*.72-d[0]*.7];const u=[-v[1],v[0]];const q=(a,b,s)=>[f[0]+v[0]*a*z+u[0]*b*z,f[1]+v[1]*a*z+u[1]*b*z,s];
ink(shape([q(-.42,-.5),q(.4,-.55),q(.62,-.05),q(1.25,.3),q(1.72,.58),q(1.7,.92,1),q(.35,.92),q(heel?.02:-.2,heel?.62:.92),q(heel?-.3:-.4,.94,1),q(-.56,.9,1),q(-.6,.3)]),c)};

const lashes=(c,w,h,iris,lid,F)=>{const[x,y]=c;g.fillStyle='#fff';const e=shape([[x-w,y+h*.15,1],[x-w*.35,y-h*lid],[x+w*.45,y-h*lid],[x+w,y-h*.05,1],[x+w*.35,y+h*.75],[x-w*.45,y+h*.75]]);g.fill(e);g.save();g.clip(e);g.fillStyle=iris;g.beginPath();g.arc(x+w*.12+F*w*.2,y+h*.02,h*.86,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x+w*.12+F*w*.2,y+h*.02,h*.42,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+w*.3+F*w*.2,y-h*.28,h*.2,0,TAU);g.fill();g.restore();
pen([[x-w*1.15,y+h*.2],[x-w*.35,y-h*lid*1.02],[x+w*.45,y-h*lid*1.02],[x+w*1.08,y]],.095);pen([[x-w*.5,y+h*.8],[x+w*.45,y+h*.8]],.05)};
const eye=(x,y,w,c)=>{g.fillStyle=c;g.fill(shape([[x-w,y+.01,1],[x,y-.045],[x+w,y-.02,1],[x,y+.035]]))};
const inHead=j=>{inBody(j);g.translate(...j.l.head);g.rotate(j.ha);g.scale(HR*(vHS||1),HR*(vHS||1));if(Math.abs(j.f)<.85)g.scale(.85/Math.max(.62,Math.abs(j.f)),1)};
const star=(x,y,r,c,a=0)=>{const p=[];for(let i=0;i<10;i++){const q=i*Math.PI/5+a-Math.PI/2,z=i%2?r*.42:r;p.push([x+Math.cos(q)*z,y+Math.sin(q)*z,1])}ink(shape(p),c,r<.03?r*.075:Math.min(.0032,r)*(INKC.k===1&&r>5?700:1))};

// Voltrix's hair: long locks that swing with her.
const strands=Array.from({length:11},(_,i)=>({a:[-.5,-.8,-1.1,-1.35,-1.6,-1.85,-2.1,-2.3,-1.5,-1.75,-2][i],near:i>7,n:null,l:[.05,.054,.056,.057,.057,.056,.052,.047,.05,.052,.048][i],k:i}));
const hairStep=(j,dt)=>{for(const s of strands){const ca=Math.cos(s.a),sa=Math.sin(s.a),r=HR*(s.near?.42:.5);const x=j.head[0]+(j.fw[0]*sa*.92+j.up[0]*ca)*r,y=j.head[1]+(j.fw[1]*sa*.92+j.up[1]*ca)*r;
if(!s.n)s.n=Array.from({length:8},(_,i)=>[x-i*.03,y+i*.04,x-i*.03,y+i*.04]);
const n=s.n;n[0][0]=x;n[0][1]=y;for(let i=1;i<8;i++){const p=n[i],vx=(p[0]-p[2])*(t>2.62?.925:.966),vy=(p[1]-p[3])*(t>2.62?.94:.966);p[2]=p[0];p[3]=p[1];p[0]+=vx+(Math.sin(t*2.2+i*.6+s.a)*.12-.16*Math.sign(j.s))*dt*dt*3;p[1]+=vy+(t>2.62?9.5:5)*dt*dt}
for(let k=0;k<5;k++)for(let i=1;i<8;i++){const a=n[i-1],b=n[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1e-6,m=(d-s.l)/d*(i===1?1:.5);b[0]-=dx*m;b[1]-=dy*m;if(i>1){a[0]+=dx*m;a[1]+=dy*m}if(b[1]>-.01)b[1]=-.01}}};
const locks=near=>{inWorld();const ps=[],cs=[];let h=[0,0],c=0;for(const s of strands){if(s.n){h[0]+=s.n[0][0];h[1]+=s.n[0][1];c++}if(s.near!==near||!s.n)continue;const n=s.n,P=n.map((q,i)=>{const a=n[Math.max(0,i-1)],b=n[Math.min(7,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=(Math.sin(i*.8-t*8+s.k*.3)*.0062+Math.sin(i*.45-t*4.6+s.k*.5)*.004)*Math.max(0,i-1);return[q[0]-(b[1]-a[1])/l*w,q[1]+(b[0]-a[0])/l*w]}),r=lockOf(P,near?.024:.035,.7,3,1.05);ps.push(r.p);cs.push(r.c)}
const q=g.createRadialGradient(h[0]/c,h[1]/c,.02,h[0]/c,h[1]/c,.43);[[0,'#10264f'],[.25,'#1b4479'],[.55,'#3279b0'],[.8,'#6cc0e6'],[1,'#b5edfb']].forEach(a=>q.addColorStop(...a));union(ps,q,LW);cs.forEach((c,i)=>{pen([c[3],c[8],c[13],c[18]],.0042);if(i%2)pen([c[7],c[11],c[15]].map(q=>[q[0]+.008,q[1]+.003]),.003)})};
const small=(k,fn)=>{INKC.k=k;g.save();fn();g.restore();INKC.k=1};
const vHead=(j,part=2)=>{inWorld();const B=g.getTransform();inHead(j);const M=g.getTransform().inverse().multiply(B),as=[];let last=null;for(let m=1;m<7;m++){let x=0,y=0;for(const q of strands)if(q.n){x+=q.n[m+1][0]-q.n[m-1][0];y+=q.n[m+1][1]-q.n[m-1][1]}let a=Math.atan2(M.a*x+M.c*y,M.b*x+M.d*y);if(last!==null){while(a-last>Math.PI)a-=TAU;while(a-last<-Math.PI)a+=TAU}as.push(last=a)}
small(1.9,()=>{const k=.0051;g.transform(k,0,0,k,.12-921*k,-1.2-290*k);herBust({only:1,part,yaw:cl(j.y,-.6,.6),open:.62,smirk:.55,brow:.3,as,wind:.14})})};
const zap=(h,d,l)=>{const q=(a,b)=>[h[0]+d[0]*a*l-d[1]*b*l,h[1]+d[1]*a*l+d[0]*b*l,1];ink(shape([q(-.95,-.1),q(-.1,.24),q(-.18,.06),q(.5,.27),q(.4,.08),q(1.25,.1),q(.32,-.24),q(.4,-.05),q(-.26,-.22),q(-.14,-.05)]),'#dff8ff',.0055)};
const inkDot=p=>{g.fillStyle=INK;g.beginPath();g.arc(p[0],p[1],.009,0,TAU);g.fill()};

const neckOf=(j,w0,w1,off)=>{const o=j.on(.93,off),h=j.l.head,t=[h[0]-Math.sin(j.ha)*HR*.45-Math.cos(j.ha)*HR*.1,h[1]+Math.cos(j.ha)*HR*.45-Math.sin(j.ha)*HR*.1],m=[mix(o[0],t[0],.5)+(j.on(1.04,off)[0]-mix(o[0],t[0],.5))*.4,mix(o[1],t[1],.5)+(j.on(1.04,off)[1]-mix(o[1],t[1],.5))*.4];return(u,s)=>{const q=(a,b,c,z)=>(1-z)*(1-z)*a+2*z*(1-z)*b+z*z*c,x=q(o[0],m[0],t[0],u),y=q(o[1],m[1],t[1],u),dx=2*(1-u)*(m[0]-o[0])+2*u*(t[0]-m[0]),dy=2*(1-u)*(m[1]-o[1])+2*u*(t[1]-m[1]),l=Math.hypot(dx,dy)||1,w=mix(w0,w1,Math.min(1,u*1.8))*s;return[x-dy/l*w,y+dx/l*w]}};
const voltrix=j=>{const l=j.l,o=j.on,sk=VT,dk=VT,su=VD,sd=VD,lt=VD;
vHead(j,1);inBody(j);
// far arm and leg
let q=cont(l.sf,l.e2,l.h2,VA);ink(q,shade(...across(l.sf,l.e2,.02),VT,dk));fist(l.e2,l.h2,.024,dk);
q=cont(l.hf,l.k2,l.f2,VL);ink(q,shade(...across(l.hf,l.k2,.045),VT,dk));ink(cont(l.hf,l.k2,l.f2,VL,0,.34,.002),VD);shoe(j,l.k2,l.f2,.036,sd,1);ink(cont(l.hf,l.k2,l.f2,VL,1.12,2,.003,.1),shade(...across(l.k2,l.f2,.03),VD,sd));
// near leg
q=cont(l.hn,l.k1,l.f1,VL);ink(q,shade(...across(l.hn,l.k1,.045),dk,sk,VT));sketch(q,1);pen([mid(l.hn,l.k1,l.f1,.92).map((v,i)=>v+(i?0:.016)),mid(l.hn,l.k1,l.f1,1.05).map((v,i)=>v+(i?0:.02))],.005);
ink(cont(l.hn,l.k1,l.f1,VL,0,.34,.002),shade(...across(l.hn,l.k1,.045),VD,sd));shoe(j,l.k1,l.f1,.037,su,1);q=cont(l.hn,l.k1,l.f1,VL,1.12,2,.004,.12);ink(q,shade(...across(l.k1,l.f1,.03),sd,su,lt));sketch(q,2);{const a=mid(l.hn,l.k1,l.f1,1.2),b=nrm(l.k1,l.f1);penc([[a[0]-b[1]*.034,a[1]+b[0]*.034],[a[0]+b[0]*.008,a[1]+b[1]*.008],[a[0]+b[1]*.03,a[1]-b[0]*.03]],.006,VTRIM);star(a[0]+b[0]*.022,a[1]+b[1]*.022,.013,'#e2f6ff',.2)};pen([mid(l.hn,l.k1,l.f1,1.5),mid(l.hn,l.k1,l.f1,1.68)],.006);
// body, neck
const nk=neckOf(j,.027,.019,.004);ink(shape([nk(0,-1),nk(.5,-1),nk(1,-1),nk(1,1),nk(.5,1),nk(0,1)]),shade(o(1,-.03),o(1,.03),VT,sk));
q=shape([o(-.06,-.05),o(.14,-.05),o(.42,-.032),o(.62,-.035),o(.8,-.044),o(.93,-.043),o(1,-.022),o(1,.024),o(.93,.042),o(.8,.052),o(.68,.06),o(.56,.045),o(.42,.033),o(.14,.046),o(-.06,.044)]);ink(q,shade(o(.5,-.05),o(.5,.05),dk,sk,VT));
pen([o(.94,-.006),o(.92,.018),o(.93,.034)],.005);
// top with a sweetheart neckline and strap
q=shape([o(.4,-.034,1),o(.62,-.037),o(.8,-.046,1),o(.79,-.014),o(.75,.018,1),o(.84,.036),o(.8,.054,1),o(.68,.0625),o(.56,.047),o(.4,.035,1)].map((p,i)=>[p[0],p[1],[0,2,4,6,9].includes(i)?1:0]));ink(q,shade(o(.6,-.05),o(.6,.06),sd,su,lt));sketch(q,3);{g.save();g.lineJoin='miter';const Z=new Path2D();[o(.7,.012),o(.6,-.006),o(.585,.018),o(.48,-.002),o(.465,.02),o(.38,.004)].forEach((p,i)=>Z[i?'lineTo':'moveTo'](p[0],p[1]));g.strokeStyle=INK;g.lineWidth=.0105;g.stroke(Z);g.strokeStyle='#8fe6f5';g.lineWidth=.0055;g.stroke(Z);g.restore();penc([o(.79,-.04),o(.755,.014),o(.835,.036)],.0055,VTRIM)}
pen([o(.8,-.036),o(.9,-.034),o(.98,-.022)],.009);pen([o(.72,.018),o(.62,.026),o(.58,.044)],.0055);pen([o(.68,-.02),o(.55,-.012),o(.44,-.014)],.005);pen([o(.52,.03),o(.43,.02)],.005);
ink(shape([o(.2,-.047),o(.02,-.056),o(-.09,-.048),o(-.11,0),o(-.08,.046),o(.02,.052),o(.2,.044)]),VD);
// skirt follows both thighs
const tp=(h,a)=>{a=cl(a,-.62,1.2);return[h[0]+Math.sin(a)*THI*.52,h[1]+Math.cos(a)*THI*.52]},T1=tp(l.hn,j.p[6]),T2=tp(l.hf,j.p[8]),sw=.006*Math.sin(t*3.1),tn=[Math.cos(j.p[0]),Math.sin(j.p[0])],pr=p=>p[0]*tn[0]+p[1]*tn[1],[bk,fr]=pr(T1)<pr(T2)?[T1,T2]:[T2,T1];
const db=nrm(l.hip,bk),df=nrm(l.hip,fr),out=(p,d,m,e)=>[p[0]+d[1]*m+d[0]*e,p[1]-d[0]*m+d[1]*e];const h0=out(bk,db,-.066+sw,.0),h1=out(fr,df,.064+sw,.0),w=(u,e)=>[mix(h0[0],h1[0],u)+(db[0]+df[0])*.5*e,mix(h0[1],h1[1],u)+(db[1]+df[1])*.5*e];
const hem=[[...h0,1],w(.12,.02),w(.25,-.004),w(.4,.026),w(.55,.002),w(.7,.026),w(.86,.002),[...h1,1]];
ink(shape([o(.27,-.042),[...out(bk,db,-.07+sw,.022),1],...hem.slice(1,7).map((p,i)=>[p[0]+(db[0]+df[0])*.011,p[1]+(db[1]+df[1])*.011]),[...out(fr,df,.068+sw,.02),1],o(.27,.04)]),VD);
q=shape([[...o(.3,-.04),1],o(.06,-.056),...hem,o(.06,.054),[...o(.3,.04),1]]);ink(q,shade(o(.1,-.07),o(.1,.07),sd,su,lt));sketch(q,4);{const hm=hem.slice(1,7).map(p=>[p[0]-(db[0]+df[0])*.006,p[1]-(db[1]+df[1])*.006]);penc(hm,.0055,VTRIM);for(const[u,e]of[[.2,-.04],[.42,-.085],[.62,-.04],[.8,-.09]]){const c=w(u,e);stitch(c[0],c[1],.0105)}}
pen([o(.2,-.02),w(.22,-.05),w(.25,-.01)],.006);pen([o(.2,.008),w(.52,-.055),w(.55,-.008)],.006);pen([o(.18,.028),w(.8,-.05),w(.85,-.006)],.0055);
ink(shape([[...o(.36,-.036),1],[...o(.36,.036),1],[...o(.28,.042),1],[...o(.28,-.043),1]]),VI,.0045);star(...w(.2,-.035),.015,VD,.2);
// choker and star
ink(shape([nk(.42,-1.04),nk(.36,0),nk(.42,1.04),nk(.6,1.04),nk(.54,0),nk(.6,-1.04)]),GLOW,.0025);
star(...o(.99,.022),.0085,'#dff8ff');
inBody(j);vHead(j);inBody(j);
// near arm and the Bolt
const fd=nrm(l.e1,l.h1),hd=[l.h1[0]+fd[0]*.02,l.h1[1]+fd[1]*.02];if(t>2.9){const up=t>3.6&&t<4.75?fd:[mix(fd[0],.25,.5),mix(fd[1],-1,.5)],n=Math.hypot(...up);zap(hd,[up[0]/n,up[1]/n],.105)}
q=cont(l.sh,l.e1,l.h1,VA);ink(q,shade(...across(l.sh,l.e1,.02),dk,sk,VT));sketch(q,5);{const c=cont(l.sh,l.e1,l.h1,VA,1.35,1.8,.004);ink(c,VD);}fist(l.e1,l.h1,.025,sk);
{const a=mid(l.sh,l.e1,l.h1,1.9);star(a[0],a[1],.0125,VD,.3)}inPage()};

// Every joint is placed by hand; the weight sits in the triangle between hand, knee and far foot.
const VP={deep:{n:[-.005,-.262],w:[.052,-.152],sl:[-.09,-.236],sr:[.074,-.247],h:[-.022,-.328],hl:[.008,-.152],hr:[.096,-.157],kl:[-.165,-.045],fl:[-.05,-.03],kr:[.24,-.17],fr:[.35,-.035],el:[-.15,-.125],pl:[-.1,-.014],er:[.186,-.262],pr:[.3,-.275]},
set:{n:[-.02,-.345],w:[.038,-.205],sl:[-.102,-.306],sr:[.064,-.324],h:[-.034,-.418],hl:[-.006,-.198],hr:[.084,-.205],kl:[-.168,-.045],fl:[-.055,-.03],kr:[.225,-.215],fr:[.325,-.035],el:[-.14,-.158],pl:[-.1,-.014],er:[.172,-.338],pr:[.282,-.372]}};
const LEAP={"n": [-0.1, -0.576], "w": [0.084, -0.419], "sl": [-0.125, -0.522], "sr": [-0.045, -0.607], "h": [-0.162, -0.64], "hl": [0.071, -0.397], "hr": [0.116, -0.446], "kl": [-0.1, -0.357], "fl": [-0.232, -0.184], "kr": [-0.054, -0.244], "fr": [-0.074, -0.028], "el": [-0.232, -0.556], "pl": [-0.31, -0.644], "er": [-0.17, -0.666], "pr": [-0.25, -0.753]},
TUCK={n:[-.035,-.61],w:[.035,-.455],sl:[-.112,-.58],sr:[.045,-.6],h:[-.07,-.69],hl:[0,-.435],hr:[.072,-.445],kl:[-.165,-.5],fl:[-.045,-.36],kr:[-.075,-.53],fr:[.05,-.375],el:[-.2,-.5],pl:[-.115,-.415],er:[.1,-.485],pr:[-.005,-.43]},
OPEN={n:[-.035,-.485],w:[.045,-.325],sl:[-.115,-.452],sr:[.04,-.478],h:[-.055,-.568],hl:[.008,-.303],hr:[.09,-.312],kl:[-.125,-.2],fl:[-.02,-.085],kr:[.17,-.17],fr:[.2,-.01],el:[-.195,-.36],pl:[-.215,-.24],er:[.15,-.4],pr:[.16,-.29]};
const AIR=[[0,LEAP],[.24,TUCK],[.64,TUCK],[.9,OPEN],[1,VP.deep]],SPIN=[[0,0],[.1,.16],[.24,1.0],[.64,4.95],[.82,6.1],[.92,TAU],[1,TAU]],spinAt=v=>thru(SPIN,v,k=>k[1]);
const airJ=v=>{const J={},a=-spinAt(v),c=Math.cos(a),n=Math.sin(a),C=[0,-.5];for(const q in VP.deep){const p=[0,1].map(z=>thru(AIR,v,k=>k[1][q][z]))/*about her middle*/,x=p[0]-C[0],y=p[1]-C[1];J[q]=[C[0]+x*c-y*n,C[1]+x*n+y*c]}return J},airAt=v=>[.237*(1-v),-.371*(1-Math.pow(v,3))-.34*4*v*(1-v)*(.75+.25*v)];
const spun=(p,a,f)=>{g.save();g.translate(p[0],p[1]);g.rotate(a);g.translate(-p[0],-p[1]);f();g.restore()};
let vT=0;const vLand=(u,x,sc,dt,air=1)=>{// u: seconds since she hit
const k=1-Math.exp(-u*5.2)*Math.cos(u*9.5),l=1-Math.exp(-u*4.2)*Math.cos(u*8-.5),up=ease(.16,.62,u),br=.0022*Math.sin(u*3.4),J={},R=VP;for(const q in R.set){const a=q==='er'||q==='pr'?l:q==='h'?mix(k*.75,1,up):k;J[q]=[mix(R.deep[q][0],R.set[q][0],a),mix(R.deep[q][1],R.set[q][1],a)]}
if(air<1){const A=airJ(air),D0=airAt(air);for(const q in A)J[q]=[A[q][0]+D0[0],A[q][1]+D0[1]]}const gr=air<1?1-ss((air-.88)/.12):0,an=(a,b,z)=>{let v=Math.atan2(b[1]-a[1],b[0]-a[0])-z;while(v>Math.PI)v-=TAU;while(v<-Math.PI)v+=TAU;return v*gr},ftR=an(J.kr,J.fr,.15),ftL=an(J.kl,J.fl,.12),pmL=an(J.el,J.pl,1.35);for(const q of['n','sl','sr'])J[q][1]-=br;J.h[1]-=br*1.4;const tilt=(air<1?spinAt(air)-mix(-.1,.34,ss((air-.88)/.12))+.35*ss(air/.24)*(1-ss((air-.62)/.2))+.6*(1-ss(air/.24)):-(mix(.34,-.09,up)+.012*Math.sin(u*2.6))),W=p=>[x-p[0]*sc,p[1]*sc],h=W(J.h),j={l:{head:h},head:h,ha:tilt,s:sc,S:sc,cs:1,sn:0,c:[0,0],y:air<1?mix(.3,.2,air):mix(.2,-.12,up),f:1,up:[Math.sin(tilt),-Math.cos(tilt)],fw:[Math.cos(tilt),Math.sin(tilt)]};
// the hair arrives a moment after she does
const s0=strands[0].n;if(s0){const dx=h[0]-s0[0][0],dy=h[1]-HR*.5-s0[0][1];if(Math.hypot(dx,dy)>.12)for(const q of strands)q.n?.forEach(p=>{p[0]+=dx;p[2]+=dx;p[1]+=dy;p[3]+=dy-.016})}
const keep=t;t=3;for(let i=0;i<Math.max(1,Math.round(dt*60));i++)hairStep(j,1/60);t=keep;
inWorld();j.s=j.S=1;const vh=q=>{inWorld();g.translate(h[0],h[1]);g.scale(sc*1.03,sc*1.03);g.translate(-h[0],-h[1]);const T=base;vHead2(j,q,sc*1.03,h)};vHead2(j,1,sc*1.03,h);
const w0=()=>{inWorld();g.translate(x,0);g.scale(-sc,sc)};w0();const sk=VT,lat=nrm(J.sl,J.sr),ax=nrm(J.w,J.n),P=(u2,f,c)=>[mix(J.w[0],J.n[0],u2)+lat[0]*f,mix(J.w[1],J.n[1],u2)+lat[1]*f,c];
// the arm thrown back, holding the storm
let q=cont(J.sr,J.er,J.pr,VA);const fd=nrm(J.er,J.pr);ink(q,sk);ink(cont(J.sr,J.er,J.pr,VA,1.35,1.8,.004),VD);fist(J.er,J.pr,.025,sk);
// the long leg
q=cont(J.hr,J.kr,J.fr,VL);ink(q,sk);spun(J.fr,ftR,()=>{const f=J.fr,z=(a,b,c)=>[f[0]+a,f[1]+b,c];ink(shape([z(-.026,-.026),z(.012,-.03),z(.03,-.008),z(.062,.006),z(.088,.024),z(.086,.034,1),z(-.004,.034),z(-.012,.026),z(-.034,.034,1),z(-.042,.02)]),VD)});
const boot=cont(J.hr,J.kr,J.fr,VL,1.12,2,.004,.1);ink(boot,VD);{const a=mid(J.hr,J.kr,J.fr,1.2),v=nrm(J.kr,J.fr);penc([[a[0]-v[1]*.034,a[1]+v[0]*.034],[a[0]+v[0]*.008,a[1]+v[1]*.008],[a[0]+v[1]*.03,a[1]-v[0]*.03]],.006,VTRIM);star(a[0]+v[0]*.022,a[1]+v[1]*.022,.013,'#e2f6ff',.2)}pen([mid(J.hr,J.kr,J.fr,1.5),mid(J.hr,J.kr,J.fr,1.72)],.006);
// the kneeling leg: shin tucked behind, thigh in front
ink(cont(J.kl,[mix(J.kl[0],J.fl[0],.5),mix(J.kl[1],J.fl[1],.5)+.004],[J.fl[0]+.02*(1-gr),J.fl[1]],[[0,.03,.03],[1,.03,.026],[2,.02,.018]]),VD);spun(J.fl,ftL,()=>{const f=J.fl;ink(shape([[f[0]+.005,f[1]-.022],[f[0]+.04,f[1]-.02],[f[0]+.052,f[1]+.008],[f[0]+.04,f[1]+.03,1],[f[0]+.012,f[1]+.03,1]]),VD)});
ink(cont(J.hl,[mix(J.hl[0],J.kl[0],.5),mix(J.hl[1],J.kl[1],.5)-.006],J.kl,[[0,.05,.05],[.6,.05,.05],[1.5,.04,.042],[2,.034,.036]]),sk);ink(shape([[J.kl[0]-.034,J.kl[1]-.012],[J.kl[0]-.012,J.kl[1]-.03],[J.kl[0]+.026,J.kl[1]-.018],[J.kl[0]+.03,J.kl[1]+.03],[J.kl[0]-.026,J.kl[1]+.032]]),VD);penc([[J.kl[0]-.034,J.kl[1]-.012],[J.kl[0]-.01,J.kl[1]-.024],[J.kl[0]+.027,J.kl[1]-.016]],.0055,VTRIM);
// body: shoulders toward us, hips behind
ink(shape([P(1.06,-.03),P(1,-.088),P(.8,-.08),P(.4,-.055),P(0,-.058),P(0,.06),P(.4,.056),P(.8,.074),P(1,.084),P(1.06,.03)]),sk);
const th=(h2,k2,u2,m)=>{const v=nrm(h2,k2);return[mix(h2[0],k2[0],u2)-v[1]*m,mix(h2[1],k2[1],u2)+v[0]*m]},sw=.006*Math.sin(u*5)*Math.exp(-u*2);
{const d1=nrm(J.hl,J.kl),d2=nrm(J.hr,J.kr);if(d1[0]*d2[0]+d1[1]*d2[1]>.24){
// tucked up in the spin: one skirt wrapped round her hips and both thighs
const side=(h2,k2,v,r)=>{const d=nrm(h2,k2);return[mix(h2[0],k2[0],v)-d[1]*r,mix(h2[1],k2[1],v)+d[0]*r]},pt=[P(.1,-.058),P(.1,.06),P(-.06,-.074),P(-.06,.076)];
for(const[a,b,e]of[[J.hl,J.kl,.74],[J.hr,J.kr,.7]])for(const v of[-.17,0,.35,e])for(const r of[-.061,.061])pt.push(side(a,b,v,v<0?r*.75:r));
const S_=pt.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),half=A=>{const H=[];for(const q of A){while(H.length>1&&cr(H[H.length-2],H[H.length-1],q)<=0)H.pop();H.push(q)}H.pop();return H},hull=[...half(S_),...half(S_.slice().reverse())];
const q=shape(hull.map(p=>[p[0],p[1],0]));ink(q,VD);
const e1=[side(J.hl,J.kl,.76,.066),side(J.hl,J.kl,.76,-.066)],e2=[side(J.hr,J.kr,.72,.066),side(J.hr,J.kr,.72,-.066)];let best=null,bd=-1;for(const a of e1)for(const b of e2){const l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(l>bd){bd=l;best=[a,b]}}
const md=[mix(mix(J.hl[0],J.kl[0],.93),mix(J.hr[0],J.kr[0],.9),.5),mix(mix(J.hl[1],J.kl[1],.93),mix(J.hr[1],J.kr[1],.9),.5)],edge=f=>[(1-f)*(1-f)*best[0][0]+2*f*(1-f)*md[0]+f*f*best[1][0],(1-f)*(1-f)*best[0][1]+2*f*(1-f)*md[1]+f*f*best[1][1]],W0=P(.05,-.05),W1=P(.05,.05),sw_=(best[0][0]-best[1][0])*(W0[0]-W1[0])+(best[0][1]-best[1][1])*(W0[1]-W1[1])<0,top=f=>{const k=sw_?1-f:f;return[mix(W0[0],W1[0],k),mix(W0[1],W1[1],k)]};
g.save();g.clip(q);g.fillStyle='#173a6e';const al=g.globalAlpha;g.globalAlpha=al*.75;for(let k=0;k<9;k+=2)g.fill(shape([[...top(k/9),1],[...edge(k/9),1],[...edge((k+1)/9),1],[...top((k+1)/9),1]]));g.globalAlpha=al;for(let k=1;k<9;k++){const a=top(k/9),b=edge(k/9);pen([a,[mix(a[0],b[0],.5),mix(a[1],b[1],.5)],[mix(a[0],b[0],.95),mix(a[1],b[1],.95)]],k%2?.0042:.003)}
penc([0,.17,.33,.5,.67,.83,1].map(f=>{const a=edge(f),d=nrm(a,J.w);return[a[0]+d[0]*.012,a[1]+d[1]*.012]}),.005,VTRIM);for(const[f,e,r]of[[.2,.7,.008],[.5,.55,.0065],[.78,.75,.0085]]){const a=top(f),b=edge(f);star(mix(a[0],b[0],e),mix(a[1],b[1],e),r,'#e2f6ff',.2)}g.restore()}
else{const sw=.006*Math.sin(u*5)*Math.exp(-u*2),on=(h2,k2,u2,r)=>{const v=nrm(h2,k2),z=h2===J.hl?nrm(J.hr,J.kr):nrm(J.hl,J.kl);let n=[-v[1],v[0]];if((n[0]*z[0]+n[1]*z[1]>0)===(r>0))n=[-n[0],-n[1]];r=Math.abs(r);return[mix(h2[0],k2[0],u2)+n[0]*r,mix(h2[1],k2[1],u2)+n[1]*r]};
const L=v=>on(J.hl,J.kl,v,.063+.012*v),R=v=>on(J.hr,J.kr,v,.06+.012*v),D1=nrm(J.hl,J.kl),D2=nrm(J.hr,J.kr),op=cl((1.05-D1[0]*D2[0]-D1[1]*D2[1])/1.1),a0=L(.66),a1=on(J.hl,J.kl,.6,-.01-.064*op),b0=R(.62),b1=on(J.hr,J.kr,.56,-.01-.064*op),bd=nrm(J.n,J.w),dn=nrm([0,0],[D1[0]+D2[0]+bd[0],D1[1]+D2[1]+bd[1]]),far=p=>(p[0]-J.w[0])*dn[0]+(p[1]-J.w[1])*dn[1],mm=[mix(a1[0],b1[0],.5),mix(a1[1],b1[1],.5)],up_=Math.max(far(a1),far(b1),far(mm)+.02)*.5+far(mm)*.5+.03+sw-far(mm),low=[mm[0]+dn[0]*up_,mm[1]+dn[1]*up_];
// the hem, end to end, then in and out for every pleat
const Hm=[a0,[mix(a0[0],a1[0],.5)+(a0[0]-b0[0])*.03,mix(a0[1],a1[1],.5)],a1,[mix(a1[0],low[0],.55),mix(a1[1],low[1],.75)],low,[mix(b1[0],low[0],.55),mix(b1[1],low[1],.75)],b1,[mix(b0[0],b1[0],.5)+(b0[0]-a0[0])*.03,mix(b0[1],b1[1],.5)],b0],n=16,W0=P(.08,-.056),W1=P(.08,.058);
const hp=f=>{const x=f*(Hm.length-1),k=Math.min(Hm.length-2,x|0),e=x-k,p=Hm[Math.max(0,k-1)],q=Hm[k],r=Hm[k+1],t=Hm[Math.min(Hm.length-1,k+2)],c=d=>.5*(2*q[d]+(r[d]-p[d])*e+(2*p[d]-5*q[d]+4*r[d]-t[d])*e*e+(3*q[d]-p[d]-3*r[d]+t[d])*e*e*e);return[c(0),c(1)]};
const C0=[mix(J.w[0],low[0],.35),mix(J.w[1],low[1],.35)],hem=[];for(let k=0;k<=n;k++){const p=hp(k/n),z=k%2?.0085:-.004,d=nrm(C0,p);hem.push(k===0||k===n?[...p,1]:[p[0]+d[0]*z,p[1]+d[1]*z])}
const top=k=>{const f=k/n;return[mix(W0[0],W1[0],f),mix(W0[1],W1[1],f)]},bend=(k,e)=>{const a=top(k),b=hem[k],f=k/n,sd=Math.abs(f-.5)*2,h=f<.5?L(.3):R(.3),m=[mix(a[0],b[0],e),mix(a[1],b[1],e)],w=Math.pow(sd,2.2)*Math.sin(Math.PI*e)*.85;return[mix(m[0],h[0],w),mix(m[1],h[1],w)]};
const q=shape([[...P(.12,-.056),1],L(-.12*(1-op)+.06*op),L(.4),...hem,R(.4),R(-.12*(1-op)+.06*op),[...P(.12,.058),1]]);ink(q,VD);
g.save();g.clip(q);g.fillStyle='#173a6e';g.globalAlpha*=.75;for(let k=1;k<n;k+=2)g.fill(shape([[...top(k),1],bend(k,.5),[...hem[k],1],[...hem[k+1],1],bend(k+1,.5),[...top(k+1),1]]));g.restore();
for(let k=1;k<n;k++)pen([bend(k,.1),bend(k,.5),bend(k,k%2?.96:.8)],k%2?.0042:.003);
penc(hem.map(p=>{const d=nrm(p,C0);return[p[0]+d[0]*.011,p[1]+d[1]*.011]}),.005,VTRIM);
for(const[k,e,r]of[[3,.72,.0085],[6,.6,.007],[9,.78,.009],[12,.66,.0075],[14,.8,.0065]]){const p=bend(k,e);star(p[0],p[1],r,'#e2f6ff',.2)}}}
ink(shape([P(.1,-.056,1),P(.45,-.057),P(.84,-.08,1),P(.92,-.046),P(.78,-.002,1),P(.92,.044),P(.84,.076,1),P(.45,.058),P(.1,.058,1)]),VD);penc([P(.84,-.076),P(.915,-.045),P(.785,-.002),P(.915,.043),P(.84,.072)],.0055,VTRIM);{g.save();g.lineJoin='miter';const Z=new Path2D();[P(.7,.01),P(.56,-.01),P(.53,.014),P(.38,-.008),P(.34,.014),P(.2,.0)].forEach((p,i)=>Z[i?'lineTo':'moveTo'](p[0],p[1]));g.strokeStyle=INK;g.lineWidth=.0105;g.stroke(Z);g.strokeStyle='#8fe6f5';g.lineWidth=.0055;g.stroke(Z);g.restore()}
ink(shape([P(.14,-.058,1),P(.14,.06,1),P(.02,.062,1),P(.02,-.06,1)]),VI,.0045);
// neck and choker
{const a=[J.n[0]+lat[0]*0,J.n[1]],v=nrm(a,J.h),N=(u2,f)=>[mix(a[0],J.h[0],u2)-v[1]*f,mix(a[1],J.h[1],u2)+v[0]*f];ink(shape([N(-.15,-.03),N(.2,-.022),N(.8,-.022),N(.8,.022),N(.2,.022),N(-.15,.03)]),sk);ink(shape([N(.12,-.024),N(.06,0),N(.12,.024),N(.32,.023),N(.26,0),N(.32,-.023)]),GLOW,.0025);star(...N(-.1,0),.0085,'#dff8ff')}pen([P(1.0,-.066),P(.97,-.034),P(.985,-.012)],.0045);pen([P(1.0,.064),P(.97,.034),P(.985,.014)],.0045);
// the arm that takes her weight
q=cont(J.sl,J.el,J.pl,VA.map(a=>[a[0],a[1]*1.08,a[2]*1.08]));ink(q,sk);ink(cont(J.sl,J.el,J.pl,VA,1.3,1.8,.005),VD);{const a=mid(J.sl,J.el,J.pl,1.55);star(a[0],a[1],.011,'#e2f6ff',.2)}
spun(J.pl,pmL,()=>{const p=J.pl;for(const[a,m,z]of[[-.036,.006,.8],[-.02,.02,1],[-.001,.024,1],[.018,.018,.95]])ink(shape([[p[0]+a*.5-.007,p[1]-.004],[p[0]+a*.5+.007,p[1]-.004],[p[0]+a+.0065,p[1]+m*z],[p[0]+a,p[1]+m*z+.007],[p[0]+a-.0065,p[1]+m*z]]),sk,LW*.75);ink(shape([[p[0]+.012,p[1]-.012],[p[0]+.034,p[1]+.004],[p[0]+.036,p[1]+.012],[p[0]+.026,p[1]+.012],[p[0]+.006,p[1]+.002]]),sk,LW*.75);ink(shape([[p[0]-.015,p[1]-.02],[p[0]+.014,p[1]-.02],[p[0]+.018,p[1]+.002],[p[0],p[1]+.008],[p[0]-.02,p[1]+.003]]),sk,LW*.85)});
vHead2(j,2,sc*1.03,h);inPage();return[x-J.pr[0]*sc-fd[0]*.03,J.pr[1]*sc+fd[1]*.03]};
const vHead2=(j,part,S,h)=>{const a=inBody,k=HR;vHS=S;vHead(j,part);vHS=0};let vHS=0;
// Titan's hair: a mop of curls that lags behind his head, then catches.
const lag={x:0,y:0,vx:0,vy:0,px:null,py:0};let way=0;
// One lock, curling over at the tip like a breaking wave. [root, direction, length, width, which way it curls]
const wave=(b,a,L,w,k,q=1)=>{const d=[Math.cos(a),Math.sin(a)],n=[-d[1]*k,d[0]*k],P=(u,v)=>[b[0]+d[0]*u*L+n[0]*v*w,b[1]+d[1]*u*L+n[1]*v*w],p=new Path2D(),T=P(1,1.15*q);p.moveTo(...P(-.15,-1));p.bezierCurveTo(...P(.62,-1.2),...P(1.42,-.55*q),...T);p.bezierCurveTo(...P(.98,.35*q),...P(.42,.35),...P(-.15,1));p.closePath();return{p,s:[P(.1,-.15),P(.45,-.35),P(.78,-.25),P(1,.35*q)]}};
const union=(ps,fill,w)=>{g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=w*2;for(const p of ps)g.stroke(p);g.fillStyle=fill;for(const p of ps)g.fill(p)};
const MOP=[[-.74,-.3,2.75,.42,.22,-1],[-.72,-.62,3.45,.58,.3,-1],[-.5,-.92,4.05,.66,.33,-1],[-.12,-1,4.5,.66,.34,-1],[.2,-.98,4.95,.72,.35,1],[.48,-.82,5.55,.66,.33,1],[.56,-.6,6.15,.48,.25,1],[.36,-.62,1.15,.34,.17,-1],[.1,-.6,1.5,.36,.17,1],[-.18,-.58,1.75,.28,.15,1]];
const tHair=(j,dt,fl)=>{const wy=Math.sign(j.s),h=[j.head[0]+j.up[0]*.09,j.head[1]+j.up[1]*.09];if(lag.px===null||wy!==way){lag.px=h[0];lag.py=h[1];lag.x=lag.y=lag.vx=lag.vy=0}way=wy;
if(dt>0){const ax=-(h[0]-lag.px)/dt*.55,ay=-(h[1]-lag.py)/dt*.55;lag.vx+=((ax-lag.x)*150-lag.vx*13)*dt;lag.vy+=((ay-lag.y)*150-lag.vy*13)*dt;lag.x=cl(lag.x+lag.vx*dt,-.9,.9);lag.y=cl(lag.y+lag.vy*dt,-.9,.9)}lag.px=h[0];lag.py=h[1];
};
const blaze=(j,fl)=>{if(fl<.03)return;inHead(j);const ps=[],sp=[],e=.4+.6*fl;const disc=new Path2D();disc.ellipse(-.02,-.3,1.12,1.05,0,0,TAU);ps.push(disc);const tilt=-j.ha-j.r*0;
[[2.55,.55,.34,-1],[3.1,.75,.4,1],[3.65,.95,.42,-1],[4.15,1.15,.44,1],[4.62,1.3,.44,-1],[5.1,1.15,.44,1],[5.6,.95,.42,-1],[6.15,.7,.36,1]].forEach(([a,L,w,k],i)=>{const n=Math.sin(t*8+i*2.3)*.5+Math.sin(t*13+i*3.7)*.35,b=[-.02+Math.cos(a)*.85,-.3+Math.sin(a)*.85],u=mix(a,-Math.PI/2+tilt+(a>4.7?TAU:TAU),.45);const o=wave(b,u+n*.13,L*1.3*e*(1+n*.16),w,k,.75);ps.push(o.p);sp.push(o.s)});
const c=g.createRadialGradient(0,-.4,.6,0,-.7,2.5);c.addColorStop(0,'#ffcf3e');c.addColorStop(.5,'#ffa01c');c.addColorStop(1,'#f0501a');g.globalAlpha=cl(fl*1.6);union(ps,c,.065);sp.forEach(q=>pen(q.slice(1),.05));g.globalAlpha=1;inWorld();const h=j.head;
if(fl>.4&&Math.random()<.5)parts.push({x:h[0]+rnd(-.07,.07),y:h[1]-rnd(.1,.2),u:rnd(-.1,.1),v:-rnd(.25,.6),l:1,d:rnd(1,1.8),c:'#ffd36b',s:rnd(.002,.006),g:-.2})};
const tHead=j=>{inHead(j);small(1.9,()=>{const k=.0049;g.transform(-k,0,0,k,.05+300*k,1.3-557*k);hisBust({only:1,lag:-lag.x*.6*(j.s<0?-1:1),smirk:.8,brow:.5,open:.6,yaw:-cl(j.y,-.6,.6)})})};
// Titan's dagger: a long, sharp blade on a handle that opens into a trident.
const sai=(h,d)=>{const q=(a,b,s)=>[h[0]+d[0]*a-d[1]*b,h[1]+d[1]*a+d[0]*b,s];ink(shape([q(-.075,-.006),q(-.075,.006),q(.03,.006),q(.03,-.006)]),TD,.0035);ink(shape([q(.03,-.012,1),q(.12,-.009),q(DAG,0,1),q(.12,.009),q(.03,.012,1)]),'#e6ecf5',.0035);pen([q(.035,0),q(.1,0),q(DAG*.92,0)],.003);
ink(shape([q(.022,-.036,1),q(.036,-.012),q(.036,.012),q(.022,.036,1),q(.024,0)]),EMBER,.0035);ink(shape([q(-.068,-.006),q(-.08,-.034),q(-.138,-.04,1),q(-.1,-.022),q(-.094,-.007),q(-.155,0,1),q(-.094,.007),q(-.1,.022),q(-.138,.04,1),q(-.08,.034),q(-.068,.006)]),EMBER,.0035)};
const TB=TA.map(([u,a,b])=>[u,a*(u<.9?1.1:.98),b*(u<.9?1.08:.98)]),TM=TL.map(([u,a,b])=>[u,a*.9,b*.9]);
// the scale suit runs all the way down his arms
const sleeve=(q,...p)=>{ink(q,SC);const X=p.map(a=>a[0]),Y=p.map(a=>a[1]),m=.07;scales(q,Math.min(...X)-m,Math.min(...Y)-m,Math.max(...X)+m,Math.max(...Y)+m,.021,.0014)};
const titan=(j,dt)=>{const l=j.l,o=(u,f)=>j.on(u,f*(u>.95?1:u>.55?(f<0?1.1:.98):u>.3?1:u>.05?.98:1)),sk=TT,Z=.021,sc=(q,a,b,r)=>{ink(q,SC);scales(q,Math.min(a[0],b[0])-r,Math.min(a[1],b[1])-r,Math.max(a[0],b[0])+r,Math.max(a[1],b[1])+r,Z,.0014)},seam=(p,w=.0045)=>penc(p,w,EMBER),plate=(q,k)=>{ink(q,PL);if(k)sketch(q,k)};
inBody(j);
// far arm and leg
const db=nrm(l.e2,l.h2);if(j.far!==0)sai([l.h2[0]+db[0]*.02,l.h2[1]+db[1]*.02],db);
const flex=(a,e,h)=>{const f=nrm(a,e),P=(u,v)=>[mix(a[0],e[0],u)-f[1]*v,mix(a[1],e[1],u)+f[0]*v];pen([P(.34,-.016),P(.55,-.023),P(.8,-.012)],.0052);};let q=cont(l.sf,l.e2,l.h2,TB);sleeve(q,l.sf,l.e2,l.h2);flex(l.sf,l.e2);plate(cont(l.sf,l.e2,l.h2,TB,1.12,1.92,.003,.1));fist(l.e2,l.h2,.031,PL);
q=cont(l.hf,l.k2,l.f2,TM);sc(q,l.hf,l.k2,.06);shoe(j,l.k2,l.f2,.041,PL);plate(cont(l.hf,l.k2,l.f2,TM,.9,2,.003,.16));
// near leg: scaled thigh, plated knee and shin
q=cont(l.hn,l.k1,l.f1,TM);sc(q,l.hn,l.k1,.06);sketch(q,6);plate(cont(l.hn,l.k1,l.f1,TM,.14,.62,.002,-.06));seam(cross(l.hn,l.k1,l.f1,TM,.6,-.03));
shoe(j,l.k1,l.f1,.042,PL);q=cont(l.hn,l.k1,l.f1,TM,1.14,2,.003,.1);plate(q,7);{const a=mid(l.hn,l.k1,l.f1,1.25),b=mid(l.hn,l.k1,l.f1,1.55),c=mid(l.hn,l.k1,l.f1,1.85);seam([a,b,c]);const k=l.k1,d=nrm(l.hn,l.k1),e=nrm(l.k1,l.f1),v=nrm([0,0],[d[0]+e[0],d[1]+e[1]]),z=(x,y,s)=>[k[0]+v[0]*x+v[1]*y,k[1]+v[1]*x-v[0]*y,s];ink(shape([z(-.062,.006,1),z(-.03,.036),z(.02,.04),z(.066,.012,1),z(.022,-.024),z(-.026,-.026)]),PL);seam([z(-.03,.012),z(0,.02),z(.034,.012)],.004)}
// neck, torso
{const nk=neckOf(j,.037,.028,.004);ink(shape([nk(0,-1),nk(.5,-1),nk(1,-1),nk(1,1),nk(.5,1),nk(0,1)]),SC)};
q=shape([o(-.03,-.052),o(.14,-.046),o(.36,-.04),o(.58,-.052),o(.78,-.066),o(.92,-.07),o(.995,-.04),o(1.03,-.027),o(1.02,.03),o(.98,.045),o(.9,.066),o(.76,.077),o(.6,.062),o(.36,.045),o(.14,.046),o(-.02,.05),[...o(-.2,.012),1]]);sc(q,l.hip,l.neck,.09);sketch(q,8);
plate(shape([[...o(.98,-.05),1],o(.84,-.071),o(.66,-.06),[...o(.52,-.02),1],[...o(.47,.016),1],[...o(.54,.05),1],o(.7,.076),o(.84,.077),[...o(.97,.05),1],o(.93,.004)]));seam([o(.93,.006),o(.72,.016),o(.5,.016)]);pen([o(.8,.074),o(.7,.044),o(.66,.016),o(.7,-.02),o(.76,-.066)],.0055);
ink(shape([o(.56,-.03),o(.52,.012),o(.56,.046),o(.36,.036),o(.16,.036),o(.16,-.024),o(.36,-.022)]),PL,.002);pen([o(.5,.012),o(.34,.01),o(.18,.01)],.0048);for(const u of[.42,.32,.22])pen([o(u+.012,-.02),o(u-.008,.01),o(u+.012,.034)],.0044);
ink(shape([o(.985,-.034),o(1.09,-.032),o(1.07,.004),o(1.075,.035),o(.98,.04),o(.955,.004)]),PL);seam([o(1,-.03),o(.975,.004),o(1,.034)],.004);
// belt and hip guards
ink(shape([[...o(.17,-.05),1],[...o(.17,.052),1],[...o(.09,.054),1],[...o(.09,-.053),1]]),PL);for(const[a,b]of[[-.05,-.012],[.02,.056]])ink(shape([[...o(.1,a),1],[...o(.1,b),1],o(-.06,b),[...o(-.2,(a+b)/2),1],o(-.06,a)]),PL);ink(shape([[...o(.18,.006),1],[...o(.13,.022),1],[...o(.07,.006),1],[...o(.13,-.01),1]]),EMBER,.002);
const fd=nrm(l.e1,l.h1);if(j.near!==0)sai([l.h1[0]+fd[0]*.02,l.h1[1]+fd[1]*.02],fd);
tHead(j);tHair(j,dt,0);inBody(j);
// near arm: layered shoulder, scaled upper arm, long gauntlet
q=cont(l.sh,l.e1,l.h1,TB);sleeve(q,l.sh,l.e1,l.h1);sketch(q,9);flex(l.sh,l.e1);q=cont(l.sh,l.e1,l.h1,TB,1.1,1.94,.004,.14);plate(q);seam([mid(l.sh,l.e1,l.h1,1.2),mid(l.sh,l.e1,l.h1,1.5),mid(l.sh,l.e1,l.h1,1.8)]);
{const d=nrm(l.sh,l.e1),z=(a,b,c)=>[l.sh[0]+(d[0]*a-d[1]*b)*1.02,l.sh[1]+(d[1]*a+d[0]*b)*1.02,c];for(const k of[.022,0])ink(shape([[...z(k-.03,-.03)],[...z(k-.044,.002)],[...z(k-.028,.036)],[...z(k+.022,.046,1)],[...z(k+.036,.002)],[...z(k+.02,-.042,1)]]),PL);seam([z(.014,-.034),z(.026,.002),z(.016,.038)],.005)}
fist(l.e1,l.h1,.032,PL);inPage()};
// The drop, drawn from the front: every joint is placed by hand, then eased from one pose to the next.
const HP={
fall:{n:[-.03,-.6],w:[.05,-.38],sl:[-.14,-.6],sr:[.08,-.575],h:[-.055,-.69],hl:[0,-.37],hr:[.1,-.37],kl:[-.15,-.42],fl:[-.06,-.235],kr:[.2,-.21],fr:[.4,-.11],el:[-.265,-.735],pl:[-.235,-.885],er:[.22,-.6],pr:[.35,-.68]},
up:{n:[.02,-.6],w:[.03,-.36],sl:[-.1,-.6],sr:[.13,-.575],h:[.012,-.685],hl:[-.02,-.35],hr:[.08,-.35],kl:[-.115,-.2],fl:[-.17,-.04],kr:[.19,-.2],fr:[.27,-.04],el:[-.245,-.7],pl:[-.215,-.85],er:[.25,-.47],pr:[.34,-.36]},
back:{n:[.045,-.625],w:[.03,-.375],sl:[-.07,-.64],sr:[.15,-.585],h:[.045,-.712],hl:[-.02,-.365],hr:[.08,-.365],kl:[-.125,-.215],fl:[-.17,-.04],kr:[.185,-.205],fr:[.27,-.04],el:[-.22,-.765],pl:[-.17,-.915],er:[.265,-.5],pr:[.37,-.42]},
hit:{n:[-.01,-.312],w:[.045,-.15],sl:[-.125,-.272],sr:[.092,-.305],h:[-.05,-.378],hl:[-.01,-.148],hr:[.1,-.15],kl:[-.185,-.052],fl:[-.29,-.045],kr:[.275,-.225],fr:[.315,-.04],el:[-.155,-.14],pl:[-.065,-.022],er:[.235,-.35],pr:[.335,-.43]},
hold:{n:[-.022,-.385],w:[.03,-.188],sl:[-.132,-.35],sr:[.088,-.37],h:[-.05,-.462],hl:[-.025,-.182],hr:[.09,-.184],kl:[-.185,-.052],fl:[-.29,-.045],kr:[.27,-.258],fr:[.315,-.04],el:[-.118,-.19],pl:[-.065,-.022],er:[.215,-.455],pr:[.325,-.545]}};
const hjoin=(a,b,u)=>{const o={},e=ss(u);for(const k in HP[a])o[k]=[mix(HP[a][k][0],HP[b][k][0],e),mix(HP[a][k][1],HP[b][k][1],e)];return o};
const hero=(J,x,y,sc,rot,o={})=>{inWorld();g.translate(x,y);g.rotate(rot);g.scale(sc,sc);const seam=(p,w=.0045)=>penc(p,w,EMBER),plate=q=>{ink(q,PL);sketch(q,3)},Z=.021;
const scaled=(q,a,b,r)=>{ink(q,SC);scales(q,Math.min(a[0],b[0])-r,Math.min(a[1],b[1])-r,Math.max(a[0],b[0])+r,Math.max(a[1],b[1])+r,Z,.0014)};
const lat=nrm(J.sl,J.sr),wide=(p,d)=>[p[0]+lat[0]*d,p[1]+lat[1]*d];J={...J,sl:wide(J.sl,-.008),sr:wide(J.sr,.008)};const t=(a,b,c)=>(b*=a<.62?1.1:1,[mix(J.n[0],J.w[0],a)+lat[0]*b,mix(J.n[1],J.w[1],a)+lat[1]*b,c]);
const arm=(s,e,h)=>{const q=cont(s,e,h,TB);sleeve(q,s,e,h);sketch(q,4);const F=nrm(s,e),P=(u,v)=>[mix(s[0],e[0],u)-F[1]*v,mix(s[1],e[1],u)+F[0]*v];pen([P(.4,-.017),P(.6,-.024),P(.84,-.012)],.0052);plate(cont(s,e,h,TB,1.1,1.94,.004,.14));seam([mid(s,e,h,1.22),mid(s,e,h,1.5),mid(s,e,h,1.8)]);fist(e,h,.033,PL)};
const pauldron=(s,e,m)=>{const d=nrm(s,e),z=(a,b,c)=>[s[0]+(d[0]*a-d[1]*b*m)*1.02,s[1]+(d[1]*a+d[0]*b*m)*1.02,c];for(const k of[.023,0])ink(shape([z(k-.034,-.03),z(k-.05,.004),z(k-.03,.04),z(k+.022,.05,1),z(k+.038,.002),z(k+.02,-.044,1)]),PL);seam([z(.012,-.036),z(.026,.002),z(.015,.042)],.005)};
const boot=(f,m)=>ink(shape([[f[0]-m*.028,f[1]-.03],[f[0]+m*.03,f[1]-.03],[f[0]+m*.078,f[1]+.012],[f[0]+m*.084,f[1]+.038,1],[f[0]-m*.036,f[1]+.038,1],[f[0]-m*.036,f[1]]]),PL);
const leg=(h,k,f,m)=>{const kn=k[1]>-.09&&f[1]>-.09;if(kn){boot([f[0],f[1]],m);plate(cont([mix(k[0],f[0],.02),k[1]],[mix(k[0],f[0],.5),mix(k[1],f[1],.5)-.004],f,[[0,.036,.036],[1,.036,.032],[2,.02,.02]]));scaled(cont(h,[mix(h[0],k[0],.5),mix(h[1],k[1],.5)-.008],k,[[0,.05,.052],[.6,.056,.056],[1.5,.046,.046],[2,.036,.036]]),h,k,.07);plate(cont(h,[mix(h[0],k[0],.5),mix(h[1],k[1],.5)-.008],k,[[0,.05,.052],[.6,.056,.056],[1.5,.046,.046],[2,.036,.036]],.35,1.7,.001,-.04))}else scaled(cont(h,k,f,TM,0,1.12),h,k,.07);if(!kn){{const q=cont(h,k,f,TM,.16,.78,.001,-.04);plate(q)}boot(f,m);plate(cont(h,k,f,TM,1.04,1.96,.004,.08));seam([mid(h,k,f,1.25),mid(h,k,f,1.55),mid(h,k,f,1.86)])}
const a=kn?[.12,.99]:nrm(k,f),z=(x,y,c)=>[k[0]-a[0]*x-a[1]*y*m,k[1]-a[1]*x+a[0]*y*m,c];ink(shape([z(.062,0,1),z(.026,.045),z(-.026,.038),z(-.062,0,1),z(-.026,-.038),z(.026,-.045)]),PL);seam([z(.012,-.03),z(-.008,0),z(.012,.03)],.0045)};
// arm flung back with the dagger
const bd=nrm(J.er,J.pr);sai([J.pr[0]+bd[0]*.02,J.pr[1]+bd[1]*.02],bd);arm(J.sr,J.er,J.pr);
// torso
const body=shape([t(-.02,-.05),t(.06,-.115),t(.4,-.1),t(.8,-.062),t(1.12,-.075),t(1.22,0),t(1.12,.075),t(.8,.062),t(.4,.1),t(.06,.115),t(-.02,.05)]);scaled(body,J.n,J.w,.14);
ink(shape([t(.5,-.052),t(.56,0),t(.5,.052),t(.7,.05),t(.95,.046),t(.95,-.046),t(.7,-.05)]),PL,.002);pen([t(.54,0),t(.74,0),t(.93,0)],.005);for(const u of[.65,.77,.88])for(const m of[-1,1])pen([t(u-.01,.006*m),t(u+.02,.024*m),t(u-.012,.045*m)],.0044);
plate(shape([t(.0,-.05,1),t(.08,-.112),t(.36,-.106),t(.54,-.078),t(.56,-.03),t(.5,0,1),t(.56,.03),t(.54,.078),t(.36,.106),t(.08,.112),t(.0,.05,1),t(.08,0)]));pen([t(.12,0),t(.34,0),t(.49,0)],.005);for(const m of[-1,1])seam([t(.36,.093*m),t(.5,.07*m),t(.52,.03*m),t(.46,.006*m)],.0045);
ink(shape([t(-.1,-.036),t(-.13,0),t(-.1,.036),t(.05,.05),t(.12,0),t(.05,-.05)]),PL);seam([t(.02,-.04),t(.08,0),t(.02,.04)],.004);
// legs come forward of the body
leg(J.hr,J.kr,J.fr,1);leg(J.hl,J.kl,J.fl,-1);pauldron(J.sr,J.er,1);
plate(shape([t(.86,-.066,1),t(.86,.066,1),t(1.06,.07),t(1.3,.034),t(1.42,0,1),t(1.3,-.034),t(1.06,-.07)]));seam([t(1.02,-.05),t(1.14,0),t(1.02,.05)],.004);ink(shape([t(.8,-.066,1),t(.8,.066,1),t(.92,.068,1),t(.92,-.068,1)]),PL);ink(shape([t(.78,0,1),t(.86,.022,1),t(.94,0,1),t(.86,-.022,1)]),EMBER,.002);
arm(J.sl,J.el,J.pl);pauldron(J.sl,J.el,-1);
g.save();INKC.k=1.9;const K=HR*.0049;g.translate(...J.h);g.rotate(o.tilt||0);g.transform(K,0,0,K,-296*K,1.1*HR-557*K);hisBust({only:1,lag:o.lag||0,smirk:o.smirk??.8,brow:.8,open:.62,lx:.1,yaw:.1});INKC.k=1;g.restore();inPage()};


// Close-ups. One flat colour for each character, thin loose ink on top, and light only where there is magic.
const VT='#a56d48',TT='#efc7aa',VD='#2a5592',VN='#1b3a70',VI='#17386e',VTRIM='#c3dcec',TD='#6f2436',GLOW='#62e2ea',EMBER='#ffb04a',PL='#8c2b38',SC='#4b1629';
const ICE={a:'#2f8fd0',b:'#8fe6fb',rim:'#06152e'},FLAME={a:'#d3261a',b:'#ff9a3c',rim:'#1c0406'};
const pupilStar=(x,y,r)=>{const p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2+.12,z=i%2?r*.42:r;p.push([x+Math.cos(a)*z,y+Math.sin(a)*z,1])}fillP(p,INK)},pupilSlit=(x,y,a,b)=>fillP([[x,y-b,1],[x+a,y-b*.3],[x+a,y+b*.3],[x,y+b,1],[x-a,y+b*.3],[x-a,y-b*.3]],INK);
// Cut crystal: flat facets that catch the light one after another, and loose shards of it.
const ICES=['#174a8c','#2263ab','#2f80c6','#4aa3dc','#7fd0f0','#c9f4ff'];
const crystal=(q,x0,y0,x1,y1,z,w,al=1)=>{const H=(i,j,k)=>{const v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5;return v-Math.floor(v)},T=two(s),nx=Math.ceil((x1-x0)/z)+1,ny=Math.ceil((y1-y0)/(z*1.15))+1,P=(i,j)=>[x0+(i-.5+(j%2)*.5+(H(i,j,1)-.5)*.62)*z,y0+(j-.5+(H(i,j,2)-.5)*.62)*z*1.15],E=new Path2D();g.save();g.clip(q);g.globalAlpha=al;
for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=P(i,j),b=P(i+1,j),c=P(i+(j%2),j+1),d=P(i+1+(j%2),j+1),e=P(i-1+(j%2),j+1);for(const[t,k]of[[[a,b,c],3],[[b,c,d],4]]){const mx=(t[0][0]+t[1][0]+t[2][0])/3-x0,my=(t[0][1]+t[1][1]+t[2][1])/3-y0,f=Math.sin(mx/z*.4+my/z*.3-T*1.6+H(i,j,k)*1.2),n=.35+H(i,j,k)*1.9+(f>.8?(f-.8)*3.4:0);g.fillStyle=ICES[Math.min(5,Math.floor(n))];g.beginPath();t.forEach((p,m)=>g[m?'lineTo':'moveTo'](p[0],p[1]));g.closePath();g.fill();t.forEach((p,m)=>E[m?'lineTo':'moveTo'](p[0],p[1]));E.closePath()}}
g.strokeStyle='#d6f7ff';g.globalAlpha=.16*al;g.lineWidth=w;g.stroke(E);g.restore()};
const shard=(x,y,a,l,w,lw=2.4,k=0)=>{const c=Math.cos(a),n=Math.sin(a),Q=(u,v,z)=>[x+c*u*l-n*v*w,y+n*u*l+c*v*w,z],f=Math.max(0,Math.sin(two(s)*3.1+k*1.7));ink(shape([Q(0,-.55,1),Q(.62,-1,1),Q(1,0,1),Q(.7,.95,1),Q(0,.55,1)]),'#2f80c6',lw);fillP([Q(0,-.55,1),Q(.62,-1,1),Q(1,0,1),Q(.6,-.12,1),Q(0,-.05,1)],f>.9?'#7cc4e8':'#5aa9d8');fillP([Q(.62,.1,1),Q(1,0,1),Q(.7,.95,1)],'#1f5fa6');g.strokeStyle='#bfe6f7';g.globalAlpha=.5;g.lineWidth=lw*.45;g.beginPath();g.moveTo(...Q(0,-.05));g.lineTo(...Q(.6,-.12));g.lineTo(...Q(1,0));g.stroke();g.globalAlpha=1};
// Dragon scales. A band of light runs across them, and each one it touches flashes gold, orange or rose.
const scales=(q,x0,y0,x1,y1,z,w)=>{const T=two(s),h=z*.56,P=new Path2D(),L=[[],[],[]];let r=0;for(let y=y0;y<y1;y+=z*.62,r++){let i=0;for(let x=x0+(r%2)*h;x<x1;x+=2*h,i++){if(z>35&&x>366&&x<590&&y>716&&y<1290)continue;const c=new Path2D();c.moveTo(x-h,y);c.quadraticCurveTo(x-h*.85,y+z*.62,x,y+z);c.quadraticCurveTo(x+h*.85,y+z*.62,x+h,y);P.moveTo(x-h,y);P.quadraticCurveTo(x-h*.85,y+z*.62,x,y+z);P.quadraticCurveTo(x+h*.85,y+z*.62,x+h,y);const v=Math.sin((x-x0)/z*.42+(y-y0)/z*.3-T*5.2);if(v>.45){const q=L[(i*2+r)%3],n=Math.min(2,Math.floor((v-.45)/.55*3));(q[n]??=new Path2D()).addPath(c)}}}
g.save();g.clip(q);['#ffc261','#ff7a3a','#e2557c'].forEach((c,i)=>{g.fillStyle=c;L[i].forEach((p,n)=>{const a=(n+.6)/3;g.globalAlpha=a*a*.62;g.fill(p)})});g.globalAlpha=.75;g.strokeStyle=INK;g.lineWidth=w;g.stroke(P);g.restore()};
const penc=(p,w,c)=>{const keep=INKC.c;INKC.c=c;pen(p,w);INKC.c=keep};
const bez=(p,n=10)=>{const o=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<n;k++){const f=k/n,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)],h=z=>.5*(2*b[z]+(c[z]-a[z])*f+(2*a[z]-5*b[z]+4*c[z]-d[z])*f*f+(3*b[z]-a[z]-3*c[z]+d[z])*f*f*f);o.push([h(0),h(1)])}o.push(p[p.length-1]);return o};
const fillP=(p,c)=>{g.fillStyle=c;g.fill(p instanceof Path2D?p:shape(p))};
const glowing=(fn,c,b=20)=>{if(b<=14)return fn();g.save();g.shadowColor=c;g.shadowBlur=b*D;fn();g.restore()};
const joint=(ps,fill,w=2.6)=>{union(ps,fill,w*INKC.k);if(INKC.k===1)ps.forEach((p,i)=>i%2||0)};
// A lock of hair around a centre line: full in the middle, a point at the tip.
const lockOf=(P,w,root=.7,n=5,e=.95)=>{const c=bez(P,n),m=c.length-1,L=[],R=[];c.forEach((q,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/m,k=w*(u<.35?mix(root,1,ss(u/.35)):Math.pow(1-(u-.35)/.65,e)),x=-(b[1]-a[1])/l*k,y=(b[0]-a[0])/l*k;if(i===m)L.push([q[0],q[1],1]);else{L.push([q[0]+x,q[1]+y]);R.unshift([q[0]-x,q[1]-y])}});return{p:shape([...L,...R]),c}};
const unit=(x,y)=>{const l=Math.hypot(x,y)||1;return[x/l,y/l]};

const oval=(x,y,a,b)=>{const q=new Path2D();q.ellipse(x,y,a,b,0,0,TAU);return q};
const eyeOf=(x,y,w,h,d,o)=>{const{open=1,lx=0,ly=0,iris,white,star,lash,squint=0}=o;h*=1.34;w*=1.08;const P=(u,v)=>[x+d*w*u,y+h*v];
if(open<.12){pen([P(-1,.2),P(-.45,.44),P(.3,.42),P(1.12,.02)],h*.3);if(lash)for(const u of[.45,.75,1.02])pen([P(u,.38-.3*(u-.4)),P(u+.2,.52-.34*(u-.4))],h*.13);pen([P(-.4,.78),P(.2,.8),P(.75,.6)],h*.09);return}
const O=cl(open,0,1.05),lo=.5-.2*squint,top=v=>mix(lo-.12,v,O),I=P(-1,.36),E=P(1,-.14),up=[I,P(-.62,top(-.3)),P(-.08,top(-.78)),P(.5,top(-.7)),E],dn=[E,P(.62,lo-.12),P(.05,lo+.06),P(-.55,lo+.02),I];
const U=bez(up,7),N=bez(dn,7),sh=new Path2D();[...U,...N].forEach((p,i)=>sh[i?'lineTo':'moveTo'](p[0],p[1]));sh.closePath();
g.save();fillP(sh,white);g.clip(sh);const cx=x+d*w*-.02+lx*w*.4,cy=y+h*(-.1+ly*.26),R=h*.66,c=g.createLinearGradient(0,cy-R,0,cy+R);c.addColorStop(0,iris.a);c.addColorStop(.45,iris.a);c.addColorStop(1,iris.b);
fillP(oval(cx,cy,R*1.1,R*1.14),iris.rim);fillP(oval(cx,cy,R*.88,R*.94),c);if(star)pupilStar(cx,cy+R*.04,R*.56);else pupilSlit(cx,cy+R*.02,R*.24,R*.84);
g.globalAlpha=.34;fillP([P(-1.2,-1.6),P(1.3,-1.6),P(1.3,top(-.42)),P(.4,top(-.42)),P(-.3,top(-.46)),P(-1.2,.12)],INK);g.globalAlpha=1;g.save();g.translate(cx-R*.42,cy-R*.36);g.rotate(-.5);fillP(oval(0,0,R*.25,R*.15),'#fff');g.restore();g.restore();
// upper lid: thin at the nose, heavy in the middle, swept out at the corner
const W=lash?P(1.4,-.62):P(1.2,-.3),T=U.map((p,i)=>{const u=i/(U.length-1);return[p[0],p[1]-h*(lash?.3:.25)*Math.pow(Math.sin(Math.PI*cl(u*.8+.12)),.8)]});g.fillStyle=INK;g.beginPath();g.moveTo(...P(-1.1,.46));U.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(...P(1.02,.0));g.lineTo(...W);T.reverse().forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill();
if(lash){pen([P(.8,top(-.66)),P(1.04,top(-.9)),P(1.2,top(-1.12))],h*.12)}
pen([P(1.04,-.06),P(.6,lo),P(0,lo+.13),P(-.5,lo+.08)],h*(lash?.17:.14));pen([P(-.6,top(-.78)),P(0,top(-1.2)),P(.66,top(-1.08))],h*.075)};
const blush=(p,a)=>{if(a<.02)return;g.save();g.globalAlpha=a;for(const q of p)for(let i=0;i<3;i++)penc([[q[0]+i*13-13,q[1]+10],[q[0]+i*13-8,q[1]],[q[0]+i*13-3,q[1]-9]],4.6,q[q.length-1]);g.restore()};

// ---- the same pen, light and shadow as the art page ----
const ON=()=>{NX.set(g);NX.boil(0)};
let NOCEL=0;const CELS=new Set([VT,TT,VD,VN,VI,TD,PL,SC,'#cf8a79']);
// A flat shadow down the side of a shape that faces away from the light, whichever way the figure is turned.
const autoCel=(q,al=.3,col='#150f3a')=>{const p=q.pts;if(!p)return;let A=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1];x0=Math.min(x0,a[0]);y0=Math.min(y0,a[1]);x1=Math.max(x1,a[0]);y1=Math.max(y1,a[1])});const d=Math.hypot(x1-x0,y1-y0)||1,m=Math.abs(A)/2/d*.34,M=g.getTransform(),dt=M.a*M.d-M.b*M.c||1,dx=.86,dy=.5;let X=(M.d*dx-M.c*dy)/dt,Y=(-M.b*dx+M.a*dy)/dt;const l=Math.hypot(X,Y)||1;X*=m/l;Y*=m/l;
const r=new Path2D();r.rect(x0-d,y0-d,x1-x0+2*d,y1-y0+2*d);r.addPath(q,new DOMMatrix([1,0,0,1,-X,-Y]));g.save();g.clip(q);g.globalAlpha*=al;g.fillStyle=col;g.fill(r,'evenodd');g.restore()};
// The outline: three quick strokes with light ends, and a short echo.
const edge=(q,w)=>{const d=NX.dense(q.pts,1,INKC.k===1&&w>1?7:5),n=d.length,B=0,sd=q.pts.length+Math.round(Math.abs(q.pts[0][0]*7))%9,h=NX.hash,cut=(a,l)=>{const o=[],k=Math.max(3,Math.ceil(l*n)),b=Math.floor(a*n);for(let i=0;i<=k;i++)o.push(d[(b+i)%n]);return o},jog=(z,k,f)=>{g.save();g.translate((h(B*3.1+z)-.5)*k,(h(B*5.7+z+9)-.5)*k);f();g.restore()};
NX.set(g);const c=INKC.c,a=h(sd);for(let i=0;i<3;i++)jog(sd+i,w*.3,()=>NX.brush(cut(i/3+a*.3,.37),w,sd+i,c,.34));if(n>40)jog(sd+20,w*1.7,()=>NX.brush(cut(h(sd*3),.12),w*.5,sd+4,c))};
const ink=(q,c,w=LW)=>{g.lineJoin=g.lineCap='round';g.fillStyle=c;if(!q.pts){g.strokeStyle=INK;g.lineWidth=w*2;g.stroke(q);g.fill(q);return}g.fill(q);if(CELS.has(c)&&!NOCEL)c===TT?autoCel(q,.26,'#7a2436'):autoCel(q);edge(q,w*1.75)};
const sketch=()=>{},loose=()=>{};
const line=(p,c,w=2.6)=>{const q=p instanceof Path2D?p:shape(p);ink(q,c,w*INKC.k*.8);return q};

// ---- Voltrix, up close ----
const V0={smile:0,sw:0,pitch:0,arm:1,yaw:0,smirk:0,open:.72,brow:0,lx:0,ly:0,tilt:0,dir:[0,1],wind:0};
const streams=[];const FX=920,FY=505,FS=1.25;
const PT={};const herBust=o=>{o={...V0,...o};let lean=0,rise=0,sway=0,swing=0,shrug=0,pitch=0;if(!o.only){const br=Math.sin(CLK*1.9);o.yaw=spring('hy',o.yaw)+.12*drift(.9,1);o.tilt=spring('ht',o.tilt,60,9)+.03*drift(1.05,0)-(SPR.hq?.x||0)*.045;o.smirk=spring('hs',o.smirk,70,13);o.brow=spring('hb',o.brow);lean=spring('hl',(o.lean||0),46,8)+.005*drift(.9,2);rise=br*2.6;sway=spring('hq',o.sw+lean*4.5+.24*drift(.95,5),30,6.2);swing=spring('ha',-vel('hl')*2.6-vel('hq')*.28+.14*drift(1.15,1.2),24,4.6);shrug=br*3.2+vel('hq')*3.4+Math.abs(vel('hl'))*16;pitch=spring('hp',o.pitch,58,8.4)+.13*drift(1.25,3.4)-vel('hl')*.25;o.lift!=null&&(o.lift=spring('hf',o.lift,62,9));const sw=-vel('hq')*.09-vel('hl')*.5-vel('ht')*.35-vel('hy')*.05;o.wind=spring('hw',o.wind,30,9);let a=cl(Math.atan2(o.dir[0]+sw,Math.max(.02,o.dir[1])),-1.32,1.32);o.as=[];for(let i=0;i<5;i++)o.as.push(a=spring('hc'+i,a*(i?.97:1),[70,62,52,42,34][i],[10,8.4,7.2,6.2,5.4][i]))}ON();const b=CLK;streams.length=0;NX.blow({a:o.as[1],as:o.as,w:o.wind,b,only:o.only,log:P=>streams.push(P.map(q=>[FX+q[0]*FS,FY+q[1]*FS]))});g.save();if(!o.only){g.translate(920,1290);g.rotate(lean);g.translate(-920,-1290+rise)}g.translate(FX,FY);g.scale(FS,FS);
const F={t:b,open:o.open*1.36,openL:undefined,lx:o.lx,ly:o.ly,sway,swing,shrug,pitch,brow:o.brow,browR:o.brow*1.25+.25*o.smirk,yaw:o.yaw*1.1,lips:{smile:cl(.38+o.smirk*.85+o.smile*.6,0,1.15),lop:.75*cl(o.smirk)},tilt:o.tilt-lean*.6};
if(o.only){NX.wk(INKC.k);NX.lod(1);NX.bustHead(F,o.part);NX.lod(0);NX.wk(1)}else{g.translate(0,-32);NX.volt({...F,k:0,bust:1,right:o.armFn?0:o.arm<0?1:2,lift:o.lift??1,mid:o.armFn&&(()=>{const m=g.getTransform();PT.h=[m.a*122+m.c*286+m.e,m.b*122+m.d*286+m.f];g.save();o.armFn();g.restore();ON()})})}g.restore();NX.blow(null)};
const mane=()=>{};
// ---- his face gets the same light ----
const warm=(x,y,rx,ry,c,a,r=0)=>{g.save();g.translate(x,y);g.rotate(r);NX.spot(0,0,rx,ry,c,a);g.restore()};
const hisEye=(x,y,w,d,o,z=1)=>{ON();NX.wk(INKC.k===1?1:INKC.k*.8);NX.eye(x,y,w,d,{...o,t:CLK,open:o.open*1.3,iris:['#7a1212','#e2451c','#ffb650'],white:'#f3e3dc',slit:1,man:1,shade:'#a8543c'});NX.wk(1)};
const stitch=(x,y,z)=>{g.fillStyle='#d9f0fb';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,k=i%2?z*.26:z;g[i?'lineTo':'moveTo'](x+Math.sin(a)*k,y-Math.cos(a)*k)}g.closePath();g.fill()};
// ---- the city: painted once, then kept ----
const NIGHT={sky:['#0c1238','#18265c','#2b4684','#4a6ca6'],cl:['#1b2a5e','#22356e','#2e4682'],edge:'#7f9fd4',far:'#22366e',far2:'#1a2a5c',mid:['#1c2452','#232c60','#18204a','#2a3066'],stone:'#4a5488',stone2:'#363e70',brick:'#262a5a',lit:'#ffcf7a',moon:'#dfeaff',glow:'#6aa8ff'},
EMB={sky:['#1c0e30','#3f1a46','#7a2f4c','#b85a48'],cl:['#341a40','#462048','#5e2a4c'],edge:'#e08a68',far:'#5a2748',far2:'#43203f',mid:['#33183c','#3d1c42','#2a1434','#482246'],stone:'#6a4260',stone2:'#4c2c4e',brick:'#381a3c',lit:'#ffb75a',moon:'#ffd9b0',glow:'#ff8a4a'};
const onto=(w,h,fn)=>{const c=document.createElement('canvas'),o=g;c.width=Math.ceil(w);c.height=Math.ceil(h);g=c.getContext('2d');NX.set(g);NX.boil(0);fn(c.width,c.height);g=o;NX.set(g);return c};
// Clouds are heaps of soft rounds, lit along the top and flat underneath.
const cloud=(x,y,w,h,c,P,sd)=>{const H_=NX.hash,n=8,R=[],q=new Path2D();for(let i=0;i<n;i++){const u=(i+.5)/n,r=h*(.32+.62*Math.sin(Math.PI*u))*(.78+.4*H_(sd+i));R.push([x-w/2+u*w,y-r*.42,r*1.25,r])}
g.save();g.beginPath();g.rect(x-w,y-h*4,w*2,h*4);g.clip();for(const[a,b,rx,ry]of R)q.addPath(NX.oval(a,b,rx,ry));g.fillStyle=NX.lin(0,y-h*1.4,0,y-h*.25,P.edge,P.edge+'00');g.globalAlpha=.5;g.save();g.translate(0,-h*.014);g.fill(q);g.restore();g.globalAlpha=1;g.fillStyle=NX.lin(0,y-h*1.3,0,y,c,[.5,c],[1,c+'00']);g.fill(q);g.clip(q);g.fillStyle=NX.lin(0,y-h*1.1,0,y,'#0c0a2a','#0c0a2a00');g.globalAlpha=.2;for(const[a,b,rx,ry]of R){g.beginPath();g.ellipse(a+rx*.12,b+ry*.62,rx*1.02,ry*.72,0,0,TAU);g.fill()}g.restore();
R.forEach(([a,b,rx,ry],i)=>{if(i%4!==1)return;g.globalAlpha=.3;NX.pen([[a-rx*.5,b-ry*.45],[a-rx*.1,b-ry*.72],[a+rx*.36,b-ry*.56]],h*.014,i+sd,P.edge);g.globalAlpha=1})};
const skyPic=(P,town,bare)=>onto(Math.min(2200,W*1.25),Math.min(2200,W*1.25)*H/W,(w,h)=>{const m=Math.min(w,h);NX.fill(new Path2D(`M0 0h${w}v${h}h${-w}Z`),NX.lin(0,0,0,h,...P.sky));for(let i=0;i<90;i++){const r=m*(.0012+.0022*NX.hash(i*5)),x=NX.hash(i)*w,y=NX.hash(i*3.3)*h*.62;g.globalAlpha=.35+.6*NX.hash(i*7);NX.fill(NX.star5(x,y,r*1.9,0,.3),'#eef4ff')}g.globalAlpha=1;
const C=[[.12,.2,.62,.12,0],[.9,.3,.66,.13,0],[.42,.36,.8,.12,1],[.04,.5,.7,.14,1],[.82,.55,.9,.15,1],[.35,.66,1,.14,2],[1,.74,.8,.13,2]];C.forEach(([x,y,a,b,k],i)=>{if(i===2&&!bare){const mx=w*(P===NIGHT?.74:.27),my=h*.2,R=m*.085;NX.spot(mx,my,R*5,R*5,P.glow,.42);NX.fill(NX.oval(mx,my,R,R),P.moon);for(const[a,b,r]of[[-.3,-.2,.2],[.25,.3,.26],[.35,-.35,.13],[-.35,.42,.12]])NX.spot(mx+a*R,my+b*R,r*R,r*R,P.glow,.45);}cloud(x*w,y*h,a*Math.max(w,h*.8),b*h,P.cl[k],P,i*9+2)});
if(town){const X=w/1000;g.save();g.scale(X,X);const B=h/X;for(const[y,c,n,hh,sd]of[[B*.8,P.far,17,B*.3,3],[B*.92,P.far2,13,B*.3,31]])for(let i=-1;i<n;i++){const bw=1000/n,x=i*bw+NX.hash(i+sd)*20,t=hh*(.35+.65*NX.hash(i*3+sd));tower(x,y+B*.3,bw*1.12,t+B*.3,c,P,i+sd,0,1)}g.restore();NX.fill(new Path2D(`M0 ${h*.6}h${w}v${h*.4}h${-w}Z`),NX.lin(0,h*.6,0,h,P.sky[2]+'00',P.sky[2]+'88'))}
NX.fill(new Path2D(`M0 0h${w}v${h}h${-w}Z`),NX.lin(0,0,0,h*.3,'#0a082888','#0a082800'))});
// One building: a front, a side in shadow, windows, and something on the roof.
const tower=(x,y,w,h,c,P,sd,lw=2.4,far)=>{const H_=NX.hash,sw=w*.2,top=y-h,q=NX.poly([[x,top],[x+w,top],[x+w,y],[x,y]]);const roof=Math.floor(H_(sd*3.7)*5);
if(roof===0){const a=[[x+w*.2,top],[x+w*.2,top-w*.14],[x+w*.75,top-w*.14],[x+w*.75,top]];NX.fill(NX.poly(a),c);if(lw)NX.outline(NX.dense(a.map(p=>[...p,1])),lw,sd)}else if(roof===1){NX.brush([[x+w*.5,top],[x+w*.5,top-w*.5],[x+w*.5,top-w*.9]],far?2.4:3.4,sd,lw?INK:c,.3);NX.spot(x+w*.5,top-w*.9,12,12,'#ff5a5a',.9)}else if(roof===2){const a=[[x+w*.08,top,1],[x+w*.5,top-w*.5,1],[x+w*.92,top,1]];NX.fill(NX.poly(a),c);if(lw)NX.outline(NX.dense(a),lw,sd)}else if(roof===3&&lw){const cx=x+w*.5,r=w*.17,yy=top-w*.24;for(const k of[-1,1])NX.brush([[cx+k*r*.7,yy],[cx+k*r*.9,top]],3,sd,INK,.2);NX.blob([[cx-r,yy,1],[cx-r,yy-r*1.5,1],[cx,yy-r*2.4,1],[cx+r,yy-r*1.5,1],[cx+r,yy,1]],P.stone2,lw,sd,()=>NX.cel([[cx+r*.3,yy-r*3],[cx+r*2,yy-r*3],[cx+r*2,yy+9],[cx+r*.3,yy+9]]));NX.pen([[cx-r,yy-r*1.5],[cx,yy-r*1.4],[cx+r,yy-r*1.5]],1.6,sd)}
NX.fill(q,c);NX.inside(q,()=>{g.globalAlpha=.35;NX.fill(NX.poly([[x+w-sw,top],[x+w,top],[x+w,y],[x+w-sw,y]]),'#0a0826');g.globalAlpha=1;const n=Math.max(2,Math.round(w/(far?15:23))),cw=(w-sw)/n,ch=cw*1.35,on=new Path2D(),off=new Path2D();for(let r=0;r*ch<h-ch*.6;r++)for(let i=0;i<n;i++){const z=H_(sd*13+r*7.1+i*3.3);if(H_(sd+r*1.7)<.14)continue;(z<.24?on:off).rect(x+(i+.26)*cw,top+ch*(.55+r),cw*.48,ch*.55)}g.fillStyle='#0b0a2c';g.globalAlpha=far?.25:.4;g.fill(off);g.globalAlpha=far?.55:.92;g.fillStyle=P.lit;g.fill(on);g.globalAlpha=1;NX.fill(q,NX.lin(0,top,0,y,P.sky[2]+'00',P.sky[2]+(far?'99':'44')))});
if(lw){NX.outline(NX.dense([[x,y,1],[x,top,1],[x+w,top,1],[x+w,y,1]],1,10),lw,sd);NX.pen([[x+w-sw,top+3],[x+w-sw,y]],lw*.6,sd);NX.brush(NX.dense([[x-5,top+9],[x+w+5,top+9]],0),lw*.7,sd+2,P.edge)}};
// The rooftops they fight on. One world unit is a thousand of these.
const TOWN={x:-3.7,w:7.4,y:-1.25,h:2.5};
const townPic=P=>onto(Math.min(4000,TOWN.w*U*1.7*D),Math.min(4000,TOWN.w*U*1.7*D)*TOWN.h/TOWN.w,w=>{const k=w/TOWN.w/1000,H_=NX.hash;g.scale(k,k);g.translate(-TOWN.x*1000,-TOWN.y*1000);const sd=P===NIGHT?5:71;
for(let i=0;i<32;i++){const x=-3800+i*238+H_(i+sd)*60;tower(x,60,190+90*H_(i*3+sd),260+560*Math.pow(H_(i*5+sd),1.4),P.far,P,i+sd,0,1)}
NX.fill(NX.poly([[-3800,-520],[3800,-520],[3800,80],[-3800,80]]),NX.lin(0,-520,0,60,P.sky[3]+'00',P.sky[3]+'66'));
for(let i=0;i<24;i++){const x=-3750+i*318+H_(i*7+sd)*90;tower(x,60,180+110*H_(i*11+sd),130+390*Math.pow(H_(i*13+sd),1.5),P.mid[i%4],P,i*3+sd,3.4)}
// strings of lights between the roofs
for(let j=0;j<5;j++){const a=-3000+j*1270,L=NX.dense([[a,-250],[a+240,-185],[a+520,-265]],0,12);NX.brush(L,2.6,j,INK);L.forEach((p,i)=>{if(i%3)return;NX.spot(p[0],p[1]+7,24,24,P.lit,.55);NX.fill(NX.oval(p[0],p[1]+7,4.5,6),'#fff0cc')})}
// the ledge, its moulding, and the brick beneath
const bar=(a,b,c,w)=>{NX.fill(NX.poly([[-3800,a],[3800,a],[3800,b],[-3800,b]]),c);if(w)for(let i=0;i<16;i++)NX.brush(NX.dense([[-3800+i*475,a],[-3560+i*475,a+(H_(i*3+a)-.5)*3],[-3315+i*475,a]],0),w,i+a,INK,.25)};
bar(118,1300,P.brick,0);for(let r=0;r<44;r++){const y=150+r*27;NX.fill(NX.poly([[-3800,y],[3800,y],[3800,y+1.6],[-3800,y+1.6]]),'#0a08268c');for(let i=0;i<108;i++){const x=-3800+i*70+(r%2)*35;if(H_(i*3+r*7)>.2)NX.fill(new Path2D(`M${x} ${y}h1.6v27h-1.6Z`),'#0a082655');if(H_(i*7+r*13+sd)>.9)NX.fill(new Path2D(`M${x+3} ${y+3}h64v22h-64Z`),P.stone2+'99')}}
for(let i=0;i<17;i++){const x=-3640+i*450,on=H_(i*3+sd)>.35,p=[[x,560,1],[x,330],[x+20,268],[x+75,240],[x+130,268],[x+150,330],[x+150,560,1]];NX.blob(p.map(a=>[a[0]+(a[0]-x-75)*.2,a[1]+(a[1]-400)*.08,a[2]]),P.stone2,3,i);NX.blob(p,on?P.lit:'#131238',2.6,i+3,()=>{if(on){NX.fill(NX.poly(NX.dense(p)),NX.lin(0,240,0,560,'#fff0c0aa',P.lit+'00'));NX.cel([[x,230],[x+34,230],[x+20,420],[x+30,570],[x,570]],.4);NX.cel([[x+150,230],[x+112,230],[x+130,420],[x+118,570],[x+150,570]],.4)}else{g.globalAlpha=.35;NX.fill(NX.poly([[x+20,560],[x+90,230],[x+130,230],[x+60,560]]),P.edge);g.globalAlpha=1}});NX.pen([[x+75,242],[x+75,558]],4,i);NX.pen([[x+2,390],[x+148,390]],4,i+2);if(on)NX.spot(x+75,420,230,260,P.lit,.16);NX.blob([[x-24,560,1],[x+174,560,1],[x+166,586,1],[x-16,586,1]],P.stone,2.8,i+8)}
bar(0,66,P.stone,4);bar(66,84,P.stone2,3);bar(84,120,P.stone,3);NX.fill(NX.poly([[-3800,120],[3800,120],[3800,170],[-3800,170]]),'#0a082666');for(let i=0;i<52;i++){const x=-3750+i*146;NX.blob([[x,120,1],[x+34,120,1],[x+30,150],[x+17,168],[x+4,150]],P.stone2,2.4,i)}
for(let i=0;i<34;i++){const x=-3700+i*222+H_(i)*30;NX.pen([[x,4],[x+3,34],[x,64]],2.2,i);if(i%4===1)NX.pen([[x+60,10],[x+72,26],[x+66,40],[x+82,54]],1.8,i)}NX.brush(NX.dense([[-3800,5],[0,7],[3800,5]],0,40),5,3,P.edge,.1);
// wet stone
for(let i=0;i<13;i++){const x=-3500+i*560+H_(i*3)*160,l=120+H_(i)*150;g.globalAlpha=.55;NX.fill(NX.oval(x,17,l,8),P.sky[3]);g.globalAlpha=.8;NX.fill(NX.oval(x-l*.2,15,l*.4,2.4),P.moon);g.globalAlpha=1}
// what lives on a roof: a vent, a chimney, a door, a row of plants
const chim=x=>{NX.blob([[x,2,1],[x,-150,1],[x+92,-150,1],[x+92,2,1]],P.stone2,3.4,x&7,()=>{for(let r=0;r<7;r++){NX.fill(new Path2D(`M${x} ${-150+r*22}h92v1.8h-92Z`),'#0a082688');for(let i=0;i<4;i++)NX.fill(new Path2D(`M${x+i*28+(r%2)*14} ${-150+r*22}h1.8v22h-1.8Z`),'#0a082677')}NX.cel([[x+58,-160],[x+99,-160],[x+99,9],[x+58,9]],.4)});NX.blob([[x-9,-148,1],[x+101,-148,1],[x+101,-168,1],[x-9,-168,1]],P.stone,3.2,2);for(const k of[18,56])NX.blob([[x+k,-168,1],[x+k+3,-204,1],[x+k+21,-204,1],[x+k+24,-168,1]],'#7a4a52',2.6,k)},vent=x=>{NX.blob([[x,2,1],[x,-54,1],[x+150,-54,1],[x+150,2,1]],P.stone,3.2,4,()=>NX.cel([[x+108,-60],[x+160,-60],[x+160,9],[x+108,9]],.36));for(let i=0;i<5;i++)NX.pen([[x+12,-44+i*9],[x+92,-44+i*9]],2.4,i);NX.fill(NX.oval(x+128,-28,13,17),'#0b0a2c')},pots=x=>{for(let i=0;i<4;i++){const X=x+i*56;for(let j=0;j<8;j++){const a=-1.3+j*.37,l=34+H_(i*3+j)*26;NX.brush(NX.dense([[X+17,-28],[X+17+Math.sin(a)*l*.5,-32-l*.6],[X+17+Math.sin(a)*l,-32-Math.cos(a)*l]],0),9,j,j%2?'#2f6a62':'#245450',.7)}NX.blob([[X,-30,1],[X+34,-30,1],[X+28,2,1],[X+6,2,1]],'#8a5350',2.8,i)}};
for(const x of P===NIGHT?[-2350,-1720,800]:[-1900,-820,1250])chim(x);for(const x of P===NIGHT?[-2900,190]:[-2500,-430,2000])vent(x);for(const x of P===NIGHT?[-1420,1200]:[960,-1500])pots(x);
NX.fill(NX.poly([[-3800,420],[3800,420],[3800,1300],[-3800,1300]]),NX.lin(0,420,0,1250,P.sky[0]+'00',P.sky[0]+'ee'))});
// Rain, a few thin strokes at a time.
const rain=(o=.4,n=70,a=.16)=>{g.setTransform(D,0,0,D,0,0);const m=Math.min(W,H),k=Math.floor(s*12),h=NX.hash;g.strokeStyle='#cfe2ff';g.lineCap='round';for(let i=0;i<n;i++){const l=m*(.03+.06*h(i*3)),q=h(i*5)+s*(1.5+1.1*h(i*3)),c=Math.floor(q),y=(q-c)*1.25*H-l,x=(h(i+c*7.7)*1.3-.05)*W-y*a;g.globalAlpha=o*(.25+.75*h(i*9));g.lineWidth=.6+1.3*h(i*7);g.beginPath();g.moveTo(x,y);g.lineTo(x-l*a,y+l);g.stroke()}g.globalAlpha=1};
const ground=(lit,warm)=>{base();const c=warm?(TOWN.b??=townPic(EMB)):(TOWN.a??=townPic(NIGHT));g.imageSmoothingQuality='low';g.drawImage(c,TOWN.x*U,TOWN.y*U,TOWN.w*U,TOWN.h*U);if(lit){g.globalCompositeOperation='lighter';g.globalAlpha=.3;g.drawImage(c,TOWN.x*U,TOWN.y*U,TOWN.w*U,TOWN.h*U);g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
// Titan: thick, tousled curls falling over his brow, cut close around the ears.
const H0={arm:1,ly:0,smile:0,wink:0,yaw:0,nod:0,toss:0,lag:0,fire:0,open:.68,smirk:0,lx:0,brow:0};
// One outline for the whole head of hair, with the waves drawn inside it. A third value of 1 is a pointed tip or a parting.
const HAIRLINE=[[462,268],[486,274],[506,262],[506,242],[494,232,1],[516,218],[518,192],[492,178,1],[508,150],[494,122],[458,120,1],[452,92],[424,74],[386,90,1],[362,62],[326,56],[296,80,1],[262,54],[222,58],[204,84],[196,92,1],[160,78],[126,90],[112,120,1],[82,122],[56,140],[52,164],[62,180,1],[36,192],[24,222],[34,262,1],[52,248],[80,256],[106,244],[104,274],[90,304,1],[124,282],[138,250,1],[150,288],[136,326,1],[172,304],[186,260,1],[198,290],[190,318,1],[218,294],[228,256,1],[242,290],[230,322,1],[264,300],[274,260,1],[286,284],[280,306,1],[304,286],[314,256,1],[330,280],[328,304,1],[352,282],[362,254,1],[376,272],[380,292,1],[396,268],[424,262]];
const HX=x=>x<205?205-(205-x)*.74:x>380?380+(x-380)*.86:x,HY=(x,y)=>y<215?215-(215-y)*.8:y>250?250+(y-250)*(x>300?.7:.92)-(x>240?(x-240)*.07:0):y;for(const p of HAIRLINE){const x=p[0];p[0]=HX(x);p[1]=HY(x,p[1])}
const STRANDS=[[[138,250],[128,206],[160,160],[224,138],5],[[186,260],[172,214],[202,170],[268,150],5],[[228,256],[216,214],[248,178],[312,164],5],[[274,260],[262,224],[292,188],[350,178],5],[[314,256],[306,228],[330,200],[380,194],4.6],[[362,254],[356,232],[374,212],[408,212],4.4],[[62,180],[92,150],[150,130],4.6],[[112,120],[156,102],[222,106],4.6],[[196,92],[250,86],[310,116],4.6],[[296,80],[346,92],[384,138],4.6],[[386,90],[420,110],[426,156],4.6],[[458,120],[466,152],[446,190],4.4],[[492,178],[484,204],[456,222],4.2],[[494,232],[476,248],[446,248],4],[[232,68],[262,66],[286,82],3],[[340,68],[366,74],[384,94],3],[[430,86],[446,100],[450,124],3],[[82,134],[70,150],[72,172],3],[[500,136],[500,156],[486,178],3],
[[142,312],[154,282],[148,248],[172,204],3.2],[[194,306],[206,278],[202,240],[222,204],3.2],[[236,310],[250,282],[246,246],[266,212],3.2],[[284,296],[294,272],[288,240],3],[[332,292],[340,268],[336,242],3],[[96,290],[106,262],[94,228],[116,186],3.2],[[48,254],[60,226],[86,198],3.2],[[196,88],[236,106],[286,116],3],[[130,112],[158,120],[190,126],3],[[402,118],[404,146],[396,170],3]];
for(const s of STRANDS)for(const p of s)if(Array.isArray(p)){const x=p[0];p[0]=HX(x);p[1]=HY(x,p[1])}
const hisHair=o=>{const f=o.fire,L=o.lag,b=CLK,mc=(a,z)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B=p(z);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],f))).join()})`};
const col=(x,y,r)=>{const c=g.createRadialGradient(x,y,10,x,y,r);c.addColorStop(0,mc('#4e0d18','#a01f14'));c.addColorStop(.35,mc('#7d1a1c','#d9431a'));c.addColorStop(.68,mc('#c74a22','#ff8a26'));c.addColorStop(1,mc('#f79a3c','#ffd873'));return c};
const sway=(x,y,k,i)=>[x+L*70*k+Math.sin(b*(1.9+7*f)+i*1.1)*(3+12*f)*k,y+Math.cos(b*(1.5+6*f)+i*1.7)*(2+9*f)*k-Math.abs(L)*24*k];
// cropped side, fading into skin
const side=shape([[338,238],[352,292],[356,330],[374,336],[384,300],[408,292],[428,318],[428,372],[420,412],[430,450],[452,470],[461,424],[474,380],[482,330],[482,280],[466,226],[410,196]].map(([x,y])=>o.only&&y>366?[x>450?444:x-6,366+(y-366)*.25]:[x,y])),sg=g.createLinearGradient(0,235,0,425);sg.addColorStop(0,mc('#5a1520','#7a1c18'));sg.addColorStop(.45,mc('#a86450','#b3684c'));sg.addColorStop(.9,TT);sg.addColorStop(1,TT);fillP(side,sg);pen(o.only?[[482,268],[482,322],[472,366]]:[[481,262],[483,322],[474,380],[461,426],[456,474]],o.only?4:4.2);
for(let i=0;i<26;i++){const r=z=>{const v=Math.sin((i+1)*z)*43758.5;return v-Math.floor(v)},x=434+r(1.3)*46,y=262+r(2.7)*62;if(x>444)pen([[x,y],[x+3,y+8]],1.7)}
const wv=([x,y,c],i)=>{const k=cl(Math.hypot(x-350,y-195)/230-.12,0,1.3),up=y<200?1:.25,q=sway(x+(x-350)*.1*f,y-f*k*26*up,k*(y>240&&c?1:.75),(x+y)*.018);return[q[0],q[1],c]},paint=col(404,186,350);
{const q=line(HAIRLINE.map(wv),paint,2.6,5);g.save();g.clip(q);ON();NX.cel([[520,150],[470,150],[440,190],[380,216],[300,232],[200,236],[100,244],[20,250],[20,340],[520,340]].map(p=>wv(p)),.26+0*f,'#3a0818');STRANDS.slice(0,18).forEach((p,i)=>{const P=p.slice(0,-1).map(a=>{const z=wv(a);return[z[0]+9,z[1]-7]});g.globalAlpha=.55;NX.wk(INKC.k===1?1:INKC.k*.7);NX.pen(P,i<12?6:4,i,mc('#e88a4a','#ffe08a'));NX.wk(1);g.globalAlpha=1});g.restore()}for(const p of STRANDS){const w=p[p.length-1];pen(p.slice(0,-1).map(q=>wv(q)),w*(INKC.k===1?1:.8))}};
const PX=(x,y)=>[x*.557+140,y*.557+37];
const HAIRP={
back:[[486,430],[562,436],[584,468],[592,540],[576,602],[562,650],[562,690],[580,734,1],[546,706],[520,690],[494,655],[486,590],[498,520]],
lower:[[330,350],[362,388],[402,424],[428,452],[480,455],[560,447],[602,430],[620,385],[607,325],[584,292],[555,284,1],[546,306],[566,332],[549,350],[520,350],[490,324],[450,300]],
left:[[-30,296],[52,318],[42,378],[28,412],[4,446],[-22,430,1],[-14,400],[-44,404,1],[-52,360]],
main:[[8,312],[-34,322],[-78,300],[-104,250],[-98,180],[-60,118],[4,86],[80,72],[160,66],[205,52],[248,20],[286,14,1],[268,42],[212,70],[176,100],[196,94],[240,88],[284,98],[308,82],[318,56,1],[338,92],[326,124],[296,150],[280,164],[340,176],[400,200],[442,196],[464,166],[450,134],[424,117],[394,114,1],[432,105],[478,120],[514,164],[533,214],[528,258],[508,302],[470,334],[404,346],[300,351],[200,350],[112,338],[50,322]],
curl:[[44,322],[36,376],[33,412],[54,456],[92,482],[132,476],[160,452],[163,424],[146,408],[114,402,1],[136,420],[132,444],[110,440],[94,410],[106,384],[150,358],[196,342]]};
const HAIRL=[[[152,234],[141,178],[164,116],[196,90]],[[153,236],[176,192],[222,170],[282,165]],[[330,214],[400,240],[470,272],[512,290]],[[-92,232],[-40,262],[40,262],[120,238]],[[-78,170],[-10,146],[60,142],[128,158]],[[230,300],[310,292],[400,300],[470,318]],[[190,262],[270,236],[350,252]],[[540,452],[553,540],[546,640],[532,688]],[[460,300],[500,330],[545,372],[560,404]],[[56,346],[52,392],[72,440],[104,462]],[[-26,322],[-14,364],[-10,408]]];
const HAIRH=[[[-66,220],[-34,150],[40,110],[130,104]],[[190,212],[250,192],[330,206],[400,232]],[[186,140],[226,118],[280,122]],[[484,150],[508,200],[506,248]],[[584,322],[600,372],[588,410]],[[60,372],[66,420],[92,452]],[[150,300],[230,322],[320,322]]];
const hisCurls=(o,layer)=>{if(!layer)return;const part=layer===2?['back']:['lower','left','main','curl'],f=o.fire,L=o.lag,b=CLK,mc=(a,z)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B=p(z);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],f))).join()})`};
// tips trail and lift; the hair near his scalp stays put
const mv=(p,ph)=>p.map(([x,y,c])=>{const q=PX(x,y),h=cl((330-y)/300)+(y>400?cl((y-400)/320)*.9:0)+cl((x-440)/180)*.5,t=c?1.7:1;return[q[0]+L*44*h*t+(Math.sin(b*(1.9+6*f)+x*.011+ph)*(2.2+7*f)+Math.sin(b*(3.2+7*f)+y*.02)*1.1)*h*t,q[1]+Math.cos(b*(1.6+5*f)+x*.014+ph)*(1.8+6*f)*h*t-Math.abs(L)*14*h,c]});
const G=g.createLinearGradient(90,60,480,260);G.addColorStop(0,mc('#e23a1c','#ffd268'));G.addColorStop(.38,mc('#c9200f','#ff9a2a'));G.addColorStop(.72,mc('#94130e','#ee641e'));G.addColorStop(1,mc('#6a0c0e','#b8301a'));const K=INKC.k===1?1:INKC.k*.75;
part.forEach((k,i)=>{const q=shape(mv(HAIRP[k],0));line(q,k==='back'?mc('#6a0c0e','#b8301a'):G,k==='main'?4.4:3.6);g.save();g.clip(q);ON();
if(k==='main'){NX.cel(mv([[-120,262],[-40,272],[60,300],[180,318],[320,316],[440,296],[540,230],[560,340],[300,370],[-60,360]],0),.3,'#2a0408');NX.cel(mv([[146,232],[140,170],[170,110],[206,96],[184,140],[170,190]],0),.34,'#2a0408')}
if(k==='lower')NX.cel(mv([[330,340],[430,352],[500,372],[560,400],[600,440],[400,470]],0),.32,'#2a0408');if(k==='back')NX.cel(mv([[540,430],[600,430],[600,740],[540,700]],0),.4,'#2a0408');
NX.wk(K);g.globalAlpha=.8;HAIRH.forEach((p,n)=>NX.pen(mv(p,0),n<2?13:9,n,mc('#f4683a','#fff0a8')));g.globalAlpha=1;HAIRL.forEach((p,n)=>NX.pen(mv(p,0),n<3?7.5:5,n+2));NX.wk(1);g.restore()})};
let HTT=0;const Fl2=(p,c=INK)=>fillP(p,c);const HD=1.46,HO=[290,334];
// jaw, cheekbones and brow, seen almost straight on; he is turned a little to our left
const JAW=[[-101,-62],[-100,-10],[-99,30],[-95,64],[-88,98],[-64,128],[-34,148],[-16,152],[8,152],[28,147],[59,127],[83,97],[91,64],[96,26],[99,-14],[98,-62],[80,-116],[0,-150],[-82,-114]];
const HT=(x,y)=>[(x-250)*.392+3,(y-345)*.45-77];
const LOCKS={
backR:[[392,330],[470,318],[540,330],[590,372],[604,430],[582,474],[552,496,1],[556,462],[528,470],[508,520,1],[496,480],[450,440]],
backL:[[70,322],[10,330],[-52,372],[-66,430],[-40,470],[-16,492,1],[-14,462],[10,470],[22,506,1],[34,466],[60,420]],
main:[...HAIRP.main.slice(0,36).filter((a,i)=>i>2),[510,300],[486,340],[456,372],[428,392],[402,398,1],[408,374],[392,346,1],[370,374],[338,394],[304,400,1],[314,376],[300,344,1],[262,360],[222,360],[176,344,1],[122,356],[76,380],[46,410],[32,430,1],[26,398],[6,368],[-22,352,1],[-52,338],[-80,316]],
sideR:[[372,330],[420,372],[448,420],[482,436],[540,430],[590,404],[606,360],[590,312],[560,286],[532,284,1],[528,306],[550,330],[536,350],[508,350],[480,328],[440,302]],
sideL:[[92,300],[40,332],[8,372],[-8,420],[-34,428],[-58,412],[-64,384,1],[-84,396],[-92,350],[-70,306],[-20,286]],
curl:[[96,318],[88,366],[96,412],[124,452],[166,466],[202,450],[220,420],[212,392],[186,378],[158,384,1],[180,398],[182,420],[160,428],[140,406],[142,372],[178,344],[214,328]],
wisp:[[236,336],[250,372],[284,398],[318,396],[336,374,1],[312,380],[290,368],[280,340]]};
const curlsOf=(o,layer)=>{const f=o.fire,L=o.lag,b=CLK,mc=(a,z)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),A=p(a),B=p(z);return`rgb(${A.map((v,i)=>Math.round(mix(v,B[i],f))).join()})`};
let KSH=0,KSY=0;const mv=p=>p.map(([x,y,c])=>{const q=HT(x,y);q[0]=q[0]*(q[0]>0?1+.12*HTT:1+.03*HTT)+KSH;q[1]+=KSY;const h=cl((330-y)/300)+(y>350?cl((y-350)/150)*.5:0),t=c?1.7:1;return[q[0]+L*31*h*t+(Math.sin(b*(1.9+6*f)+x*.011)*(1.6+5*f)+Math.sin(b*(3.2+7*f)+y*.02)*.8)*h*t,q[1]+Math.cos(b*(1.6+5*f)+x*.014)*(1.3+4*f)*h*t-Math.abs(L)*10*h,c]});
const G=g.createLinearGradient(-110,-190,120,-40);G.addColorStop(0,mc('#e23a1c','#ffd268'));G.addColorStop(.4,mc('#c9200f','#ff9a2a'));G.addColorStop(.75,mc('#94130e','#ee641e'));G.addColorStop(1,mc('#6a0c0e','#b8301a'));const K=(INKC.k===1?1:INKC.k*.75)*.72;
for(const k of layer?['sideL','sideR','main','curl','wisp']:['backL','backR']){if((k==='backL'&&HTT>.25)||(k==='sideL'&&HTT>.62))continue;KSH={main:HTT*4,curl:-27*Math.min(1,HTT*2)+13*cl(HTT*2-1),wisp:-34*Math.min(1,HTT*2)+16*cl(HTT*2-1),sideL:HTT*62,sideR:HTT*12}[k]||0;KSY=k==='curl'||k==='wisp'?-9*cl(HTT*2-1):0;const q=shape(mv(LOCKS[k]));line(q,layer?G:mc('#6a0c0e','#c23a1a'),k==='main'?2.7:2.2);g.save();g.clip(q);ON();
if(k==='main')NX.cel(mv([[-120,250],[-40,268],[60,300],[180,320],[320,318],[440,298],[540,230],[560,360],[300,380],[-60,370]]),.3,'#2a0408');if(k==='sideR'||k==='sideL')NX.cel(mv(k==='sideR'?[[360,320],[470,350],[560,380],[620,400],[500,470],[400,440]]:[[100,320],[20,350],[-60,380],[-100,400],[-20,460],[40,420]]),.32,'#2a0408');
NX.wk(K);if(k==='main'){g.globalAlpha=.85;HAIRH.slice(0,4).forEach((p,n)=>NX.pen(mv(p),n<2?12:8,n,mc('#f4683a','#fff0a8')));g.globalAlpha=1;HAIRL.slice(0,7).forEach((p,n)=>NX.pen(mv(p),n<3?7:4.6,n+2))}
if(k==='sideR'){NX.pen(mv([[450,330],[500,372],[556,388]]),4,3);g.globalAlpha=.8;NX.pen(mv([[574,320],[588,356],[574,390]]),7,5,mc('#f4683a','#fff0a8'));g.globalAlpha=1}if(k==='sideL'){NX.pen(mv([[40,318],[-20,346],[-52,376]]),4,3)}if(k==='curl'){NX.pen(mv([[112,350],[112,398],[140,440],[176,446]]),4,4);g.globalAlpha=.8;NX.pen(mv([[128,350],[122,386],[134,414]]),6,6,mc('#f4683a','#fff0a8'));g.globalAlpha=1}
NX.wk(1);g.restore()}};
let HDT=0;
const K3=(T,a,b,c)=>T<.5?mix(a,b,T*2):mix(b,c,T*2-1),KP=(T,A,B,C)=>A.map((p,i)=>[K3(T,p[0],B[i][0],C[i][0]),K3(T,p[1],B[i][1],C[i][1]),p[2]]),KX=(T,A,b,c)=>A.map((p,i)=>[K3(T,p[0],b[i],c[i]),p[1],p[2]]);
const HEADS=[
[[-99,-70],[-101,-50],[-101,-34],[-100,-14],[-100,6],[-99.5,24],[-98.5,36],[-97.5,48],[-95.5,60],[-93.5,74],[-91,86],[-88,97],[-82,107],[-73,119],[-60,131],[-36,147],[-10,152],[20,150],[58,127],[84,96],[92,62],[97,20],[99,-14],[99,-40],[98,-70],[78,-118],[0,-150],[-82,-114]],
[[-92,-74],[-97,-50],[-98,-32],[-91,-13],[-93,8],[-95,24],[-94,38],[-91,52],[-87,64],[-85,76],[-84,87],[-82,97],[-81,107],[-78,118],[-73,131],[-56,146],[-32,152],[2,146],[40,124],[66,96],[76,60],[84,24],[96,4],[106,-34],[105,-76],[74,-126],[0,-150],[-72,-120]],
[[-82,-84],[-87,-56],[-91,-36],[-84,-15],[-90,6],[-99,28],[-105,43],[-101,53],[-89,58],[-89,71],[-94,82],[-87,90],[-92,99],[-86,109],[-93,122],[-91,140],[-70,151],[-30,144],[14,128],[46,103],[54,72],[60,34],[90,14],[114,-26],[116,-82],[76,-132],[0,-150],[-60,-126]]];
const hisFace=o=>{g.save();g.translate(...HO);g.scale(HD,HD);const sk=TT,T=cl(o.only?HDT:o.head||0),SHD='#9a3a44',k=o.smirk,n=o.smile,y=0,fr1=1-ss((T-.5)/.3),side=ss((T-.62)/.2);HTT=T;
const near=K3(T,44,12,-40),nx=near-44;curlsOf(o,0);
// ears, when both can be seen
if(T<.3)for(const s of[1,-1]){const X=s<0?T*70:0,A=s>0?KP(T,[[94,-16],[104,-27],[114,-19],[113,6],[106,28],[95,38]],[[64,-14],[73,-29],[88,-26],[92,2],[84,28],[72,42]],[[18,-12],[28,-30],[46,-30],[53,-4],[44,22],[28,40]]):[[-94,-16],[-104,-27],[-114,-19],[-113,6],[-106,28],[-95,38]].map(p=>[p[0]+X,p[1]]);if(s>0&&T>.12)continue;line(A,sk,1.7);pen(s>0?[[101,-10],[108,-13],[107,6],[101,18]]:[[-101+X,-10],[-108+X,-13],[-107+X,6],[-101+X,18]],2.2)}
const J=KP(T,...HEADS);NOCEL=1;line(J,sk,1.8);NOCEL=0;g.save();g.clip(shape(J));ON();
NX.cel([[-120,-160],[120,-160],[116,-30],[88,-34],[60,-46],[24,-52],[-20,-48],[-52,-42],[-84,-34],[-120,-24]],.26,SHD);
NX.cel(KP(T,[[104,-60],[84,-24],[84,20],[74,52],[66,80],[48,108],[24,134],[10,150],[60,160],[120,90]],[[110,-20],[86,14],[74,40],[62,66],[48,88],[24,110],[0,132],[-20,148],[40,165],[120,90]],[[90,16],[60,34],[46,66],[38,90],[16,110],[-12,126],[-40,136],[-66,150],[20,170],[120,90]]),.2,SHD);
if(fr1>.05)NX.cel(KX(T,[[-104,24],[-84,40],[-70,62],[-62,92],[-52,122],[-70,130],[-110,80]],[-104,-92,-86,-82,-76,-84,-110],[-120,-112,-106,-104,-100,-104,-120]),.13*fr1,SHD);
if(T>.3)NX.cel(KP(T,[[60,30],[50,50],[40,74],[38,96],[56,84],[74,60]],[[60,36],[32,50],[8,72],[0,94],[26,82],[54,62]],[[20,40],[-10,52],[-36,72],[-44,90],[-16,80],[12,62]]),.12*ss((T-.3)/.3),SHD);
if(fr1>.05)NX.cel(KX(T,[[-26,-6],[-30,18],[-36,42],[-32,54],[-22,48],[-22,20]],[-66,-70,-78,-74,-62,-62],[-88,-92,-102,-98,-88,-86]),.2*fr1,SHD);
NX.cel(KX(T,[[-22,110],[-6,113],[12,109],[4,118],[-8,120],[-18,117]],[-68,-54,-40,-46,-56,-64],[-90,-82,-72,-74,-80,-88]),.16,SHD);
warm(K3(T,60,24,-28),48,28,14,'#ec8a70',.26,.4);if(fr1>.05)warm(K3(T,-62,-84,-100),46,24*fr1,12,'#ec8a70',.22*fr1,-.4);warm(K3(T,66,34,-20),30,22,5,'#fff0d8',.5,.42);if(fr1>.05)warm(K3(T,-14,-56,-90),18,3.4,24,'#fff0d8',.5*fr1);g.restore();
// eyes: almonds from the front, a wedge from the side
const op=o.open*(o.turnBlink??1),E={open:op,lx:o.lx,ly:o.ly||0},no=op*(1-o.wink);
if(side<.5)hisEye(near,0,K3(T,31,30,19),1,{...E,open:no});
else{const c=near-13,q=cl(no/.62,0,1.15),ex=cl(o.lx||0,-1,1)*3;g.save();g.translate(c-8,0);g.scale(1.36,1.36);g.translate(8-c,0);if(q<.12){pen([[c-6,3],[c+8,6],[c+26,1]],3.2)}else{const al=[[c-7,-11*q],[c-10,0],[c-6,9*q],[c+8,6*q],[c+25,-1,1],[c+10,-9*q]];g.save();g.clip(shape(al));fillP(al,'#f3e3dc');const I=oval(c-1+ex,0,6.6,11.5),gr=g.createLinearGradient(0,-10,0,11);gr.addColorStop(0,'#6a0d10');gr.addColorStop(.45,'#e2451c');gr.addColorStop(1,'#ffd26a');fillP(I,gr);const fl=Math.sin(CLK*9)*1.2,f2=Math.cos(CLK*7)*1.2;fillP([[c-6+ex,11],[c-5+ex+fl*.4,1,1],[c-2.6+ex,5],[c-1+ex+f2*.5,-5,1],[c+1.4+ex,4],[c+4+ex-fl*.4,-1,1],[c+5+ex,11]],'#ffb23c');fillP([[c-1.5+ex,-7,1],[c-.2+ex,0],[c-1.5+ex,7,1],[c-2.8+ex,0]],INK);fillP(oval(c+1+ex,-5,2,2.4),'#fffaf0');fillP([[c-14,-13],[c+26,-13],[c+26,-3],[c+10,-6*q],[c-10,-8*q]],'#7a2c3a55');g.strokeStyle=INK;g.lineWidth=1.3;g.stroke(I);g.restore();pen([[c-11,-7*q],[c-6,-12*q],[c+10,-9.5*q],[c+27,-1]],4.2);pen([[c-9,3],[c-6,9*q],[c+8,7*q]],1.8);pen([[c-6,-17*q],[c+8,-15*q],[c+20,-9*q]],1.5)}g.restore()}
const fw=K3(T,28,18,0);if(T<.68&&fw>6){g.save();g.clip(shape(J));hisEye(K3(T,-55,-73,-96),1,fw,-1,E);g.restore()}
// the mark through his eye
const bw=o.wink*5,b=o.brow*4,mw=K3(T,1,.95,.75),mk=p=>p.map(a=>[near+(a[0]-43.5)*mw-(side>.5?5:0),a[1],a[2]]);Fl2(mk([[43,-66,1],[47.5,-48],[45,-34],[41,-34],[38.5,-48]]));Fl2(mk([[38,20],[48,20],[47,34],[43.5,60,1],[39.5,34]]));
// brows
Fl2(KP(T,[[14,-25,1],[16,-34],[44,-41],[70,-45],[92,-33,1],[70,-36],[44,-31.5]],[[-20,-25,1],[-18,-34],[10,-41],[38,-45],[64,-32,1],[38,-36],[10,-31.5]],[[-87,-28,1],[-88,-38],[-64,-44],[-34,-46],[-4,-32,1],[-34,-37],[-64,-34]]).map((p,i)=>[p[0],p[1]+bw+b*[1,1,0,-.5,-.4,-.4,0][i],p[2]]));
if(T<.7){g.save();g.clip(shape(J));Fl2(KX(T,[[-27,-24+b,1],[-29,-33+b],[-54,-40],[-76,-43-b*.5],[-95,-31-b*.4,1],[-76,-34.5-b*.4],[-54,-30.5]],[-54,-55,-70,-84,-100,-84,-70],[-88,-90,-98,-106,-112,-106,-98]));g.restore()}
// nose: drawn on the face, until the turn carries it out to the edge
const nw=1-ss((T-.68)/.13);if(nw>.05){pen(KP(T,[[-23,-12],[-25,6],[-30,26],[-36,40]],[[-64,-12],[-67,6],[-76,26],[-85,40]],[[-84,-15],[-90,6],[-99,28],[-105,43]]),2.4*nw+.3);pen(KP(T,[[-36,40],[-39,50],[-33,58],[-22,60]],[[-85,40],[-88,49],[-80,58],[-67,60]],[[-105,43],[-102,52],[-96,57],[-88,58]]),2.9*nw+.3)}
pen(KP(T,[[-2,49],[3,54],[-1,60],[-8,60]],[[-51,48],[-44,54],[-48,60],[-56,60]],[[-84,43],[-76,48],[-77,56],[-85,58]]),2.4);if(T>.7)pen([[-98,54],[-94,51],[-89,53]],1.9*ss((T-.7)/.2));
// mouth
const kr=k*7+n*5;Fl2(KP(T,[[-40,95],[-26,90],[-14,87.5],[-8,89.5],[-2,87.5],[14,89],[31,95],[10,97],[-8,96.5],[-24,97]],[[-78,95],[-71,90],[-64,87],[-59,89],[-54,87],[-37,89],[-17,95],[-38,97],[-54,96.5],[-68,97]],[[-86,90],[-93,86],[-93,80],[-89,76],[-82,79],[-68,85],[-50,92],[-62,93],[-73,93],[-81,92]]).map((p,i)=>[p[0],p[1]-kr*[0,0,0,0,.1,.35,1,.3,.1,0][i],p[2]]),'#cf8a79');
Fl2(KP(T,[[-28,98],[-8,98],[12,97.5],[20,97],[8,106],[-8,108.5],[-20,106]],[[-71,98],[-54,98],[-37,97.5],[-28,97],[-39,106],[-54,108.5],[-65,106]],[[-86,92],[-76,94.5],[-64,94],[-58,94],[-67,102],[-78,106],[-91,102]]).map((p,i)=>[p[0],p[1]-kr*[0,0,.25,.45,.2,0,0][i],p[2]]),'#dd9f8c');
const LM=KP(T,[[-40,95],[-26,96],[-8,97.5],[12,96.5],[31,95]],[[-78,95],[-68,96],[-54,97.5],[-36,96.5],[-17,95]],[[-88,90],[-79,93],[-70,94],[-60,94],[-49,91]]).map((p,i)=>[p[0],p[1]-kr*[0,0,0,.3,1][i],p[2]]),R=LM[4];pen(LM,3.1);pen([[R[0]+3,R[1]-4],[R[0]+5.5,R[1]],[R[0]+3,R[1]+4]],1.4+k*.8);
if(T<.75)pen(KX(T,[[-18,109],[-7,111],[5,109]],[-64,-54,-43],[-88,-82,-76]),2);if(T<.4)pen([[-10-T*90,130],[-9-T*90,136]],1.6);
// cropped hair behind the ear, a sideburn in front of it, then the ear itself
if(T>.12){const v=ss((T-.12)/.2),w=Math.sin(CLK*2.1)*2,hc=o.fire>.5?'#c23a1a':'#6a0c0e',S=KP(T,[[96,-70],[99,-60],[99,-20],[98,10],[97,30],[95,20],[95,-20]],[[74,-90],[112,-72],[124,-24],[116,22],[98,52],[88,34],[82,-6]],[[44,-90],[112,-82],[124,-26],[112,24],[84,64],[62,44],[52,-8]]);line(S.map((p,i)=>[p[0]+(i>2&&i<5?w:0),p[1],i===4?1:0]),hc,1.9);if(T>.4)pen(KP(T,S,[[104,-50],[112,-20],[106,10],[96,34],[0,0],[0,0],[0,0]],[[92,-60],[106,-24],[98,10],[82,42],[0,0],[0,0],[0,0]]).slice(0,4),2.2);
g.globalAlpha=v;fillP(KP(T,[[84,-74],[100,-66],[99,-40],[95,-14,1],[88,-40]],[[50,-74],[84,-66],[76,-30],[66,6,1],[56,-26]],[[-2,-76],[46,-66],[30,-28],[14,14,1],[6,-20]]),hc);g.globalAlpha=1;
line(KP(T,[[94,-16],[104,-27],[114,-19],[113,6],[106,28],[95,38]],[[64,-14],[73,-29],[88,-26],[92,2],[84,28],[72,42]],[[18,-12],[28,-30],[46,-30],[53,-4],[44,22],[28,40]]),sk,1.7);pen(KP(T,[[101,-10],[108,-13],[107,6],[101,18]],[[71,-12],[82,-17],[84,4],[77,22]],[[26,-12],[40,-20],[45,-4],[34,18]]),2.2);if(T>.4)pen(KP(T,[[100,0],[102,4],[100,10]],[[72,-2],[77,2],[74,12]],[[27,-2],[34,2],[29,12]]),1.8)}
curlsOf(o,1);g.restore()};
const hisBust=o=>{if(!o.only&&!o.raw){const t=(o.head||0)+.02*drift(.7,3),h0=spring('hhd',t,34,10.5),sp=Math.abs(vel('hhd'));o.head=cl(h0);o.turnBlink=1-.85*ss((sp-1.1)/1.2);o.lag=(o.lag||0)-cl(vel('hhd')*.16,-.4,.4)}o={...H0,...o};let lean=0,rise=0;if(!o.only){o.yaw=spring('ty',o.yaw)+.05*drift(1,2);o.nod=spring('tn',o.nod,70,9.5)+.03*drift(1.2,.6);o.toss=spring('tt',o.toss,95,10);o.smirk=spring('ts',o.smirk,70,13);o.brow=spring('tb',o.brow);lean=spring('tl',o.lean||0,46,8)+.011*drift(.8,4);rise=Math.sin(CLK*1.7+1)*2.8;o.lag=spring('tg',o.lag+vel('tn')*.05-vel('tt')*.055+vel('tl')*.8,85,7.5)+.03*drift(1.9,3)}const y=o.yaw,sk=TT,F=(p,d=1)=>p.map(a=>[a[0]+y*26*d,a[1],a[2]]),f=(x,yy,d=1)=>F([[x,yy]],d)[0];
g.save();if(!o.only){g.translate(456,1290);g.rotate(lean);g.translate(-456,-1290+rise)}if(!o.only){g.save();g.translate(438,640);const TN=o.turn||0,BK=TN>.5,sq=Math.max(.62,Math.abs(Math.cos(Math.PI*TN)));g.scale(1.2*sq,1.12);g.translate(-438,-640);const plate=(p,k)=>line(p,PL,2.6,k),seam=(p,w=5)=>glowing(()=>penc(p,w,EMBER),'#ff8a2e',10);
// torso: shoulders, ribs, waist, hips
const body=line([[384,612],[330,652],[282,684],[258,728],[272,800],[300,900],[330,1000],[344,1100],[340,1190],[326,1280],[312,1410],[636,1410],[616,1280],[604,1190],[602,1100],[620,1000],[652,900],[678,800],[694,728],[664,684],[610,652],[556,628],[506,606]],SC);scales(body,250,590,700,1410,36,1.7);
if(BK){// lower back
plate([[350,900],[450,930],[590,900],[596,1010],[576,1110],[574,1200],[590,1300],[366,1300],[374,1200],[370,1110],[350,1010]],3);for(const y2 of[985,1065,1145]){pen([[380,y2-10],[420,y2+4],[454,y2-2]],3.6);pen([[566,y2-10],[520,y2+4],[486,y2-2]],3.6)}
plate([[318,694,1],[396,662],[506,656],[608,684],[656,716,1],[676,780],[660,856],[606,916],[520,956],[470,972,1],[416,954],[340,908],[300,850],[284,774]],5);
plate([[452,664,1],[492,664,1],[484,780],[492,880],[470,1010,1],[448,880],[460,780]],7);for(const y2 of[720,780,840,900])pen([[456,y2],[470,y2+8],[486,y2]],3.4);
pen([[430,742],[384,756],[348,800],[352,850],[396,872]],4.6);pen([[508,742],[556,756],[596,800],[592,850],[546,872]],4.6);seam([[306,840],[350,888],[414,928],[466,944]]);seam([[474,944],[526,930],[604,890],[650,838]]);
for(const[x,y2,l,w]of[[352,700,62,4],[374,696,76,4.8]])pen([[x,y2],[x+l*.3,y2+l*.5],[x+l*.66,y2+l]],w);
glowing(()=>{for(const p of[[[566,688,1],[540,716],[534,760],[556,800],[600,836,1],[572,786],[560,752],[562,716]],[[512,690,1],[502,716],[514,752,1],[522,718]]])fillP(p,EMBER)},'#ff8a2e',14);
line([[322,1266,1],[456,1284],[620,1262,1],[628,1322,1],[458,1344],[314,1326,1]],TD,2.6);for(const[x,w]of[[366,46],[556,56]])plate([[x-w,1332,1],[x+w,1332,1],[x+w*.7,1410],[x-w*.7,1410]],x)
}else{
// stomach panel, muscle drawn in line
line([[344,912],[438,900],[586,922],[592,1010],[574,1110],[572,1200],[584,1300],[374,1300],[378,1200],[374,1110],[352,1010]],PL,2.6,3);pen([[446,908],[456,1080],[466,1262]],4.6);for(const[y,l,r]of[[988,58,96],[1066,52,84],[1144,48,76]]){pen([[446,y-6],[424,y+6],[454-l-12,y-7]],3.8);pen([[466,y-6],[498,y+8],[456+r,y-6]],3.8)}pen([[396,1210],[424,1262],[452,1298]],4);pen([[562,1210],[520,1264],[484,1298]],4);
// chest
plate([[322,694,1],[400,672],[500,664],[604,684],[650,714,1],[668,776],[654,850],[604,902],[530,914],[472,902],[440,880,1],[404,902],[350,894],[310,846],[292,772]],5);pen([[442,704],[436,790],[440,876]],4.6);for(const[x,y2,l,w]of[[338,722,74,4.6],[360,716,92,5.4],[384,722,66,4]])pen([[x,y2],[x+l*.26,y2+l*.5],[x+l*.62,y2+l]],w);for(const[x,y2,a2,b2]of[[612,716,28,12],[500,700,-22,30],[486,846,34,-12],[632,846,-14,22],[322,800,20,16]])pen([[x,y2],[x+a2*.5,y2+b2*.6],[x+a2,y2+b2]],3);fillP([[650,776,1],[668,786,1],[650,800,1],[646,788]],SC);fillP([[402,901,1],[420,886,1],[432,884,1],[424,900]],SC);seam([[312,838],[352,880],[402,888],[434,868]]);seam([[448,868],[478,890],[532,900],[600,888],[644,844]]);
glowing(()=>{for(const p of[[[590,700,1],[552,742],[540,794],[566,842],[606,868,1],[582,812],[566,770],[572,732]],[[522,812,1],[512,838],[534,858,1],[532,832]]])fillP(p,EMBER)},'#ff8a2e',14);pen([[590,697],[550,742],[536,794],[562,846],[604,871]],3.6);
// belt
line([[322,1266,1],[456,1290],[620,1262,1],[628,1322,1],[458,1352],[314,1326,1]],TD,2.6);line([[462,1282,1],[494,1318,1],[462,1356,1],[430,1318,1]],EMBER,2.6);for(const[x,w]of[[366,46],[556,56]])plate([[x-w,1332,1],[x+w,1332,1],[x+w*.7,1410],[x-w*.7,1410]],x);
}// arms that hang at his sides
const hang=(a,e,c)=>limbOf(a,c,1,e);hang([704,768],[730,1050],[706,1310]);BEND=.18;if(o.arm>=0){hang([276,768],[246,1050],[262,1310]);BEND=.18}else{const m=g.getTransform();PT.t=[m.a*286+m.c*770+m.e,m.b*286+m.d*770+m.f]}g.restore()}
g.save();const HA=o.nod*-.13+o.toss*.12-lean*.55;
if(o.only){g.translate(285,520);g.rotate(HA);g.translate(-285-o.nod*6,-520+o.nod*16-o.toss*7);if(o.flames)o.flames()}
else{// the neck joins his head to his shoulders wherever each one goes
const NF=(o.turn||0)>.5?0:1,CN=NF?0:(o.crane||0),hx=(NF?446:424)-34*CN,hy=(NF?572:566)+7*CN,HS=.93,c=Math.cos(HA),z=Math.sin(HA),J=(x,yy)=>{const a=(x-290-o.nod*6)*HS,b=(yy+o.nod*16-o.toss*7-520)*HS;return[hx+a*c-b*z,hy+a*z+b*c]},HQ=cl(o.head||0),A=J(mix(202,238,HQ),440),B=J(mix(374,392,HQ),mix(440,330,HQ)),A2=J(mix(208,240,HQ),540),B2=J(mix(368,386,HQ),mix(540,500,HQ));
g.save();g.translate(hx,hy);g.rotate(HA);g.scale(HS,HS);g.translate(-290-o.nod*6,-520+o.nod*16-o.toss*7);if(o.flames)o.flames();g.restore();
const NP=NF?[A,A2,[368,632],[338,652],[352,684],[448,706],[544,684],[558,652],[528,632],B2,B]:[J(232,450),J(240,530),[mix(J(240,530)[0],386,.55),mix(J(240,530)[1],640,.6)],[384,644],[396,690],[524,690],[526,640],[mix(526,J(388,500)[0],.42)+5*CN,mix(640,J(388,500)[1],.42)],[mix(526,J(388,500)[0],.8)+3*CN,mix(640,J(388,500)[1],.8)],J(386,480),J(374,340)];line(NP,sk);
{ON();g.save();g.clip(shape(NP));NX.cel([J(180,470),J(400,mix(470,420,HQ)),J(mix(392,372,HQ),mix(560,470,HQ)),J(356,mix(590,520,HQ)),J(330,mix(622,560,HQ)),J(290,mix(640,592,HQ)),J(244,622),J(214,586),J(190,556)],.36,'#8a2c40');NX.cel([[508,560],[560,560],[580,700],[500,700],[516,640]],.2,'#8a2c40');g.restore()}
if(NF){pen([J(222,560),[404,628],[430,668]],3);pen([J(356,560),[492,628],[466,668]],3);pen([[444,634],[449,642],[445,650]],2.2)}else if(CN<.25)pen([J(380,520),[492,600],[478,640]],3*(1-CN*4));
if((o.turn||0)>.5){line([[344,662,1],[372,632],[412,612,1],[470,600],[528,606,1],[546,636],[566,676,1],[500,700],[440,706],[380,692]],PL);pen([[470,600],[474,650],[470,704]],3.4);glowing(()=>penc([[380,656],[440,640],[540,652]],4.6,EMBER),'#ff8a2e',10)}else{line([[340,640,1],[366,664],[404,684],[448,692,1],[492,684],[530,664],[556,640,1],[570,664],[566,700,1],[512,728],[448,738,1],[384,728],[330,700,1],[326,664]],PL);pen([[448,692],[446,714],[448,738]],3.4);glowing(()=>{penc([[356,690],[394,708],[432,714]],4.4,EMBER);penc([[464,714],[502,708],[540,690]],4.4,EMBER)},'#ff8a2e',10)}g.translate(hx,hy);g.rotate(HA);g.scale(HS,HS);g.translate(-290-o.nod*6,-520+o.nod*16-o.toss*7)}

hisFace(o);g.restore();g.restore()};

// A real arm: shoulder, elbow and wrist, with the upper arm, forearm and wrist each their own width.
const HERARM=[[0,40,40],[.2,45,41],[.5,42,39],[.85,33,32],[1,33,36],[1.2,41,36],[1.5,36,31],[1.85,24,23],[2,22,22]],HISARM=[[0,58,58],[.2,68,60],[.5,64,57],[.8,48,47],[1,47,51],[1.2,58,50],[1.5,51,44],[1.85,36,35],[2,34,34]],HAND=1.85;
const elbowOf=(a,c,l1,l2)=>{const dx=c[0]-a[0],dy=c[1]-a[1],d0=Math.hypot(dx,dy)||1,k=Math.max(1,d0/(l1+l2)*1.004),d=Math.max(d0,Math.abs(l1-l2)+20);l1*=k;l2*=k;const t=Math.atan2(dy,dx),q=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),f=dx>0?1:-1;return[a[0]+Math.cos(t+f*q)*l1,a[1]+Math.sin(t+f*q)*l1]};
const limbOf=(a,c,him,el)=>{const W=him?HISARM:HERARM,e=(BEND=.1,el||elbowOf(a,c,him?350:328,him?308:284)),q=cont(a,e,c,W),f=nrm(e,c),P=(u,v)=>{const m=mid(a,e,c,u);return[m[0]-f[1]*v,m[1]+f[0]*v]};
const s0=el?(a[0]>470?-1:1):Math.sign(c[0]-a[0]);
if(!him){line(q,VT);pen([P(.3,-15*s0),P(.5,-20*s0),P(.68,-14*s0)],3);pen([P(.97,8*s0),P(1.02,14*s0),P(1.08,11*s0)],3.2);line(cont(a,e,c,W,1.6,1.86,3),VI,2.4);for(const u of[1.64,1.82])penc([P(u,-25*s0),P(u+.01,0),P(u,25*s0)],3.2,VTRIM);return e}
// a full sleeve of dragon scale, plated at the shoulder, elbow and forearm
const seam=(p,w=5)=>glowing(()=>penc(p,w,EMBER),'#ff8a2e',10),n=nrm(a,e);{const b=line(q,SC),xs=[a[0],e[0],c[0]],ys=[a[1],e[1],c[1]];scales(b,Math.min(...xs)-70,Math.min(...ys)-70,Math.max(...xs)+70,Math.max(...ys)+70,30,1.6)}
pen([P(.5,-14*s0),P(.68,-20*s0),P(.84,-12*s0)],4);
line(cont(a,e,c,W,1.24,1.97,4,.07),PL);seam([mid(a,e,c,1.38),mid(a,e,c,1.62),mid(a,e,c,1.86)]);
const Z=(x,y,z)=>[a[0]+(n[0]*x-n[1]*y)*.86,a[1]+(n[1]*x+n[0]*y)*.86,z];for(const k of[44,0])line([Z(k-70,-54),Z(k-92,2),Z(k-68,64),Z(k+14,88,1),Z(k+52,3,1),Z(k+14,-84,1)],PL);seam([Z(2,-68),Z(34,3),Z(2,72)],5);pen([Z(-58,-22),Z(-34,-6),Z(-22,20)],3.6);pen([Z(-44,-30),Z(-18,-14),Z(-6,10)],2.8);pen([Z(-52,36),Z(-36,44)],2.6);return e};
// The wrist, drawn over the join so hand and arm read as one.
const wrist=(e,w,him)=>{const f=nrm(e,w),Q=(x,y,z)=>[w[0]+(f[0]*x-f[1]*y)*1.16,w[1]+(f[1]*x+f[0]*y)*1.16,z];if(him){line([Q(-22,-34,1),Q(14,-31,1),Q(18,0),Q(14,31,1),Q(-22,34,1),Q(-17,0)],PL);glowing(()=>penc([Q(0,-21),Q(5,0),Q(0,21)],5,EMBER),'#ff8a2e',8)}else fillP([Q(-12,-17.6,1),Q(12,-17.6,1),Q(12,17.6,1),Q(-12,17.6,1)],VT)};
const VIOLET='#b46cff';
// Her open hand at the end of her wrist; rot turns it from reaching out to held up.
const openHand=(w,rot)=>{ON();g.save();g.translate(w[0],w[1]);g.rotate(rot);g.scale(FS,FS);g.translate(-335,-222);NX.hand(CLK);g.restore()};
const letGo=(p,th)=>{const d=[-Math.cos(th),Math.sin(th)];palm(p[0]+50*d[0],p[1]+50*d[1],-1,PL,.4,th)};
const UPW=[267,-80],DOWN=[-26,636];
const palm=(x,y,d,col,grip,rot=0)=>{g.save();g.translate(x,y);g.scale(d*HAND,HAND);g.rotate(rot);const finger=(p,w)=>digit(p,w,col),unused=(p,w)=>{const c=bez(p,6),m=c.length-1,L=[],R=[];c.forEach((q,i)=>{if(i%3&&i<m)return;const a=c[Math.max(0,i-1)],b=c[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=w*(1-.3*i/m)*(i===m?.45:1),X=-(b[1]-a[1])/l*k,Y=(b[0]-a[0])/l*k;L.push([q[0]+X,q[1]+Y]);R.unshift([q[0]-X,q[1]-Y])});line([...L,...R],col,2.3)};
const k=col===VT?.9:1.06;g.scale(k,k);for(const[i,v,l]of[[3,15,48],[2,5,61],[1,-5,66],[0,-15,58]])finger([[40,v],[40+l*.44,v-4+i*1.5],[40+l*.78,v+1+i*2+8*grip],[40+l*(1-.22*grip),v+9+i*2+16*grip]],6.7);
line([[-28,-14],[-8,-17],[12,-23],[36,-25],[52,-17],[55,2],[46,19],[20,23],[-4,17],[-28,14]],col,2.3);fillP([[30,-17],[50,-15],[52,2],[44,15],[30,17]],col);finger([[2,-15],[20,-32],[42,-41],[62,-38+6*grip]],7.4);fillP([[0,-15],[14,-20],[20,-9],[2,-5]],col);pen([[44,-14],[48,-10]],2);pen([[47,-4],[50,0]],2);
g.restore()};
const clasp=(x,y,k,b)=>{glowing(()=>{g.globalAlpha=k;const q=g.createRadialGradient(x,y,6,x,y,330);q.addColorStop(0,'#f3e2ffee');q.addColorStop(.2,'#c084ffbb');q.addColorStop(.55,'#8a3cff55');q.addColorStop(1,'#8a3cff00');g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-330,y-330,660,660);g.globalCompositeOperation='source-over';g.globalAlpha=1},VIOLET,1)};

// One finger: slim, tapering, rounded at the tip.
const digit=(p,w,col)=>{const c=bez(p,6),m=c.length-1,L=[],R=[];c.forEach((q,i)=>{if(i%2&&i<m)return;const a=c[Math.max(0,i-1)],b=c[Math.min(m,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/m,k=w*(1-.26*u)*(1+.07*Math.cos(u*12.6))*(i===m?.5:1),X=-(b[1]-a[1])/l*k,Y=(b[0]-a[0])/l*k;L.push([q[0]+X,q[1]+Y]);R.unshift([q[0]-X,q[1]-Y])});line([...L,...R],col,2.2)};
// Two hands holding: hers laid in his, her fingers over the side of his hand, his fingers closing round from beneath.
const held=(x,y)=>{g.save();g.translate(x,y);g.scale(HAND,HAND);
line([[110,-17],[84,-25],[50,-24],[28,-8],[18,14],[24,34],[48,41],[84,30],[110,18]],PL);
for(const[i,q]of[[3,[[-22,2],[6,4],[26,18],[32,34]]],[2,[[-16,-8],[14,-6],[36,10],[42,29]]],[1,[[-10,-17],[22,-15],[46,2],[52,22]]],[0,[[-4,-25],[28,-24],[54,-8],[61,12]]]])digit(q,8.2,VT);
line([[-100,-12],[-72,-15],[-32,-30],[0,-32],[10,-20],[2,-4],[-8,12],[-34,24],[-70,15],[-100,12]],VT);fillP([[-14,-28],[2,-29],[8,-18],[0,-4],[-12,8],[-20,4]],VT);
pen([[-2,-28],[4,-23]],2.4);pen([[-9,-17],[-3,-12]],2.2);pen([[-16,-6],[-10,-1]],2.2);pen([[-62,-12],[-44,-18],[-28,-24]],2.2);
for(const[i,q]of[[0,[[34,22],[4,24],[-24,16],[-38,2]]],[1,[[36,30],[6,33],[-22,27],[-36,14]]],[2,[[42,37],[14,41],[-12,37],[-26,26]]]])digit(q,8.8,PL);
fillP([[30,14],[46,14],[52,36],[36,37]],PL);digit([[70,-20],[46,-34],[20,-42],[-6,-40]],9.6,PL);fillP([[58,-25],[78,-26],[80,-8],[60,-10]],PL);pen([[84,-20],[90,0],[84,24]],3.4);pen([[22,-49],[20,-36]],2.4);
for(const q of[[-8,20],[-6,30],[2,39]])pen([[q[0],q[1]-6],[q[0]-3,q[1]],[q[0],q[1]+6]],2.2);g.restore()};

// Hand-drawn lightning: one tapering brush line and a few forks.
const boltLine=(p,w,c)=>{const n=p.length;g.fillStyle=c;g.beginPath();const L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=w*(1-.75*i/n)*(.6+.4*Math.sin(i*2.7));L.push([q[0]-(b[1]-a[1])/l*k,q[1]+(b[0]-a[0])/l*k]);R.unshift([q[0]+(b[1]-a[1])/l*k,q[1]-(b[0]-a[0])/l*k])});[...L,...R].forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();g.fill()};
const strike=(x0,y0,x1,y1,w=1)=>{const a=bolt(x0,y0,x1,y1,.2,5),f=[];for(let i=0;i<5;i++){const q=a[Math.floor(rnd(4,a.length*.8))];f.push(bolt(q[0],q[1],q[0]+rnd(-.42,.42),q[1]+rnd(.12,.5),.22,3))}strikes.push({a,f,l:1,w});flash=Math.max(flash,.5*w)};
const drawStrikes=(c='#eafcff',halo='#4fd2ff')=>{base();g.scale(U,U);for(const k of strikes){const o=cl(k.l*1.5);g.globalAlpha=o*.28;for(const[p,w]of[[k.a,.05],...k.f.map(f=>[f,.022])])boltLine(p,w*k.w,halo);g.globalAlpha=o;for(const[p,w]of[[k.a,.0105],...k.f.map(f=>[f,.0045])])boltLine(p,w*k.w,c)}g.globalAlpha=1};
const spark=(x,y,n,c,v,up=1)=>{for(let i=0;i<n;i++){const a=rnd(Math.PI*1.02,TAU*.99),k=rnd(.2,1)*v;parts.push({x,y,u:Math.cos(a)*k,v:Math.sin(a)*k*up,l:1,d:rnd(.9,2.2),c,s:rnd(.0025,.007)})}};
const drawParts=()=>{base();g.scale(U,U);g.lineCap='round';for(const p of parts){g.globalAlpha=cl(p.l*1.4);g.strokeStyle=p.c;g.lineWidth=p.s;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.u*.05,p.y-p.v*.05);g.stroke()}g.globalAlpha=1};

const back=(img,dx=0,z=1.12)=>{g.setTransform(D,0,0,D,0,0);const w=W*z,h=H*z;g.imageSmoothingQuality='low';g.drawImage(img,(W-w)/2+dx,(H-h)/2,w,h);if(img!==dawn)rain(img===night||img===nightC?.5:.3)};
const veil=(c,a)=>{if(a<=.004)return;g.setTransform(D,0,0,D,0,0);g.globalAlpha=cl(a);g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1};
let VG=null;const vign=(a=.75)=>{a*=.42;if(!VG){VG=document.createElement('canvas');VG.width=VG.height=128;const q=VG.getContext('2d'),c=q.createRadialGradient(64,61,64*.42,64,61,64*1.42);c.addColorStop(0,'#03040c00');c.addColorStop(1,'#03040c');q.fillStyle=c;q.fillRect(0,0,128,128)}g.setTransform(D,0,0,D,0,0);g.globalAlpha=a;g.drawImage(VG,0,0,W,H);g.globalAlpha=1};
const streaks=(a,c,n,o)=>{g.setTransform(D,0,0,D,0,0);g.translate(W/2,H/2);g.rotate(a);const M=Math.hypot(W,H),k=Math.floor(s*12);g.strokeStyle=c;g.lineCap='round';for(let i=0;i<n;i++){const r=z=>{const v=Math.sin((i+1)*z+k*7.13)*43758.5;return v-Math.floor(v)};g.globalAlpha=o*r(3.1);g.lineWidth=1+r(5.7)*M*.004;const x=(r(1.3)-.5)*M*1.2,y=(r(2.9)-.5)*M,l=(.12+r(4.4)*.4)*M;g.beginPath();g.moveTo(x-l/2,y);g.lineTo(x+l/2,y);g.stroke()}g.globalAlpha=1};

// Draw a figure to its own sheet, then light one edge of it.
const lit=(draw,c,dx,dy,mode)=>{if(mode!=='flat')return draw();g=fg;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,fig.width,fig.height);draw();g=screen;rg.setTransform(1,0,0,1,0,0);rg.globalCompositeOperation='copy';rg.drawImage(fig,0,0);{rg.globalCompositeOperation='source-in';rg.fillStyle=c;rg.fillRect(0,0,rim.width,rim.height);g.setTransform(1,0,0,1,0,0);g.drawImage(rim,0,0);return}
};
const pointGlow=(x,y,r,c)=>{base();const q=g.createRadialGradient(x*U,y*U,0,x*U,y*U,r*U);q.addColorStop(0,c);q.addColorStop(1,c.slice(0,7)+'00');g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect((x-r)*U,(y-r)*U,2*r*U,2*r*U);g.globalCompositeOperation='source-over'};

// The drawing itself. Pixel positions are in the 1500 by 1370 artwork.
const path=p=>{const q=new Path2D();p.forEach((a,i)=>q[i?'lineTo':'moveTo'](a[0],a[1]));q.closePath();return q};
const SMOOTH=p=>{const q=new Path2D(),n=p.length;q.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);p.forEach((a,i)=>{const b=p[(i+1)%n];q.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)});q.closePath();return q};
const HEAD=SMOOTH([[-60,-120],[620,-120],[600,300],[500,480],[470,520],[415,520],[330,590],[270,640],[120,620],[60,440],[-60,460]]);
const NOHEAD=new Path2D();NOHEAD.addPath(HEAD);NOHEAD.rect(-300,-300,2100,2000);
const HAIR=SMOOTH([[-60,-140],[620,-140],[600,250],[530,310],[500,470],[455,440],[425,300],[372,262],[345,234],[270,232],[228,240],[226,290],[190,312],[150,280],[128,262],[98,300],[70,390],[-60,400]]);
const NOHAIR=new Path2D();NOHAIR.addPath(HAIR);NOHAIR.rect(-300,-300,2100,2000);
const at2=(fx,fy,z,r=0)=>{g.setTransform(D,0,0,D,0,0);g.translate(W/2+cam.sx,H/2+cam.sy);g.rotate(r);g.scale(z,z);g.translate(-fx,-fy)};
const put=(im,a=1)=>{if(!im?.complete||!im.naturalWidth)return;g.globalAlpha*=a;g.drawImage(im,0,0,AW,AH);g.globalAlpha=1};
const layers=(f,glow)=>{put(ART.full,1);g.globalCompositeOperation='lighter';put(ART.glow,glow);g.globalCompositeOperation='source-over'};
const inside=(p,fn,rule)=>{g.save();g.clip(p,rule||'nonzero');fn();g.restore()};
const turn=(px,py,a,x=0,y=0,k=0)=>{g.translate(px+x,py+y);g.rotate(a);g.transform(1,0,k,1,0,0);g.translate(-px,-py)};

// Flames for his hair, drawn in ink and lit from inside.
const TONGUES=[[22,300,3.4,120,34,-1],[34,200,3.65,170,42,1],[60,110,3.95,230,48,-1],[105,60,4.2,270,50,1],[160,30,4.42,330,54,-1],[215,20,4.62,300,50,1],[265,20,4.75,390,56,-1],[320,40,4.95,310,50,1],[375,70,5.2,280,48,-1],[425,110,5.45,230,44,1],[465,170,5.7,190,40,-1],[490,250,5.95,140,34,1]];
const CREST_FIRE=[[462,372,6.35,190,40,1],[452,312,6.1,240,44,-1],[430,256,5.8,280,48,1],[396,212,5.5,320,52,-1],[354,180,5.2,370,54,1],[306,162,4.98,410,56,-1],[256,158,4.75,430,56,1],[212,168,4.5,380,52,-1],[180,190,4.25,300,46,1]];
const lick=(b,a,L,w,k)=>{const d=[Math.cos(a),Math.sin(a)],n=[-d[1]*k,d[0]*k],P=(u,v)=>[b[0]+d[0]*u*L+n[0]*v*w,b[1]+d[1]*u*L+n[1]*v*w],p=new Path2D();p.moveTo(...P(-.1,-1));p.bezierCurveTo(...P(.3,-1.75),...P(.68,-.75),...P(1,1.15));p.bezierCurveTo(...P(.8,.5),...P(.52,.55),...P(-.1,1.15));p.closePath();return{p,s:[P(.12,-.1),P(.4,-.1),P(.66,-.05),P(.86,.45)]}};
const flames=(f,full,from=TONGUES)=>{if(f<=.02)return;const b=CLK*.8,set=(k,w)=>{const ps=[],sp=[];from.forEach(([x,y,a,L,wd,c],i)=>{const n=Math.sin(b*8+i*2.3)*.5+Math.sin(b*13+i*3.7)*.4,o=lick([mix(262,x,k),mix(190,y,k)],mix(a,-Math.PI/2+TAU,.42)+n*.1,L*.82*f*k*(1+n*.26),wd*w*1.05,c);ps.push(o.p);sp.push(o.s)});return[ps,sp]};
const fill=(a,z,m,o)=>{const c=g.createRadialGradient(262,190,60,262,120,a);c.addColorStop(0,z);c.addColorStop(.5,m);c.addColorStop(1,o);return c};g.save();g.globalAlpha=cl(f*1.6);const[A,sA]=set(1,1);const c=fill(470,'#ffb438',full>.5?'#f7801e':'#dc5a1c',full>.5?'#d9341a':'#7d1c24');
g.shadowColor='#ff7a1e';g.shadowBlur=30*D;g.fillStyle=c;g.fill(A[4]);g.fill(A[6]);g.fill(A[8]);g.fill(A[2]);g.shadowBlur=0;union(A,c,2.6);sA.forEach((q,i)=>i%2||pen(q.slice(1),5));
const[B]=set(.8,.62);g.fillStyle=fill(330,'#ffe08a','#ffbe48','#ff8f2a');g.globalAlpha=cl(f*1.6)*.85;for(const p of B)g.fill(p);g.restore()};
const crown=f=>{g.save();g.translate(30,-58);flames(f,0,CREST_FIRE);g.restore()};
const embers=[];const emit=(n,x,y,w)=>{for(let i=0;i<n;i++)embers.push({x:x+rnd(-w,w),y:y+rnd(-w*.4,w*.4),u:rnd(-60,60),v:-rnd(120,420),l:1,d:rnd(.5,1.1),s:rnd(2,5.5)})};
const drawEmbers=()=>{g.globalCompositeOperation='lighter';for(const e of embers){g.globalAlpha=cl(e.l*1.3);g.fillStyle='#ffb45a';g.beginPath();g.ellipse(e.x+Math.sin(s*5+e.d*9)*10,e.y,e.s*.7,e.s*1.5,0,0,TAU);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'};
// Live lightning between her fingers.
const handSpark=(f,n=4)=>{const b=Math.floor(s*12);const r=i=>{const v=Math.sin(i*91.7+b*13.3)*43758.5;return v-Math.floor(v)};g.save();g.globalCompositeOperation='lighter';if(n>4){const q=g.createRadialGradient(1285,590,4,1285,590,190);q.addColorStop(0,'#c8f7ffcc');q.addColorStop(.18,'#6fe0ff66');q.addColorStop(1,'#6fe0ff00');g.globalAlpha=f*(.75+.25*r(2));g.fillStyle=q;g.fillRect(1080,390,400,400)}g.lineJoin='round';g.lineCap='round';for(let k=0;k<n;k++){let x=[1326,1364,1408,1306,1370][k%5]+r(k)*14,y=[652,612,600,706,740][k%5]+r(k+9)*10;const ax=1200+r(k+3)*110,ay=(k%2?600:470)+r(k+5)*110,p=[[x,y]];for(let i=1;i<12;i++)p.push([mix(x,ax,i/11)+(r(k*7+i)-.5)*46,mix(y,ay,i/11)+(r(k*11+i)-.5)*42]);g.shadowColor='#5fe0ff';g.shadowBlur=22*D;g.strokeStyle='#dffaff';g.globalAlpha=f*(.7+.3*r(k+20));g.lineWidth=(n>4?2.6:1.6)+3*r(k+30);g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()}g.restore()};
// Titan, with his head and hair free to move.
const him=({nod=0,toss=0,lag=0,fire=0,full=0,glow=1})=>{const L=()=>layers(full,glow);inside(NOHEAD,L,'evenodd');g.save();turn(395,560,nod*-.12+toss*.1,-nod*8,nod*20-toss*6);
if(fire){g.save();turn(270,240,lag*-.05,0,0,lag*-.12);flames(fire,full);g.restore()}
inside(HEAD,()=>{L();g.save();turn(270,250,lag*.04,lag*10,0,lag*.17);inside(HAIR,()=>{L();if(fire)put(ART.hair,fire)});g.restore()});g.restore()};

// His dagger, drawn with its point at zero: a long keen blade and a handle that opens into a trident.
const dagger=eyes=>{const m=(p,c,w=3)=>line(p,c,w);
m([[-13,-590],[13,-590],[15,-850],[-15,-850]],TD);for(let y=-615;y>-840;y-=32)pen([[-14,y],[0,y+9],[14,y-4]],5);
m([[-14,-842],[-44,-872],[-108,-890],[-128,-960],[-120,-1060],[-146,-1050,1],[-108,-1150,1],[-80,-1044,1],[-98,-1056],[-96,-970],[-78,-922],[-16,-908],[-13,-1090],[-36,-1078,1],[0,-1200,1],[36,-1078,1],[13,-1090],[16,-908],[78,-922],[96,-970],[98,-1056],[80,-1044,1],[108,-1150,1],[146,-1050,1],[120,-1060],[128,-960],[108,-890],[44,-872],[14,-842]],EMBER);
const blade=[[0,0,1],[-60,-230],[-124,-470],[-132,-560,1],[132,-560,1],[124,-470],[60,-230]],q=shape(blade),c=g.createLinearGradient(-130,-560,130,-100);c.addColorStop(0,'#8f9dbb');c.addColorStop(.5,'#d9e2f0');c.addColorStop(1,'#a3aec8');line(q,c,3.4,3);
g.save();g.clip(q);g.fillStyle='#ffffff55';g.beginPath();g.moveTo(0,0);g.lineTo(0,-560);g.lineTo(140,-560);g.fill();
if(eyes){const{k,open,lx,narrow}=eyes;g.globalAlpha=k;fillP([[-140,-570,1],[140,-570,1],[130,-400],[90,-330],[0,-318],[-90,-330],[-130,-400]],TT);g.globalAlpha=k*.45;fillP([[-140,-570,1],[140,-570,1],[130,-470],[0,-440],[-130,-470]],'#2a0a18');g.globalAlpha=k;
glowing(()=>{for(const d of[-1,1])hisEye(d*62,-430,46,d,{open,lx,ly:0})},'#ff5a1e',34);for(const d of[-1,1])fillP([[d*20,-458+narrow*10,1],[d*34,-474+narrow*8],[d*84,-490],[d*122,-476,1],[d*84,-478],[d*36,-462+narrow*9]],INK);
for(let i=0;i<7;i++){const x=-114+i*38;fillP([[x-26,-575,1],[x+26,-575,1],[x+8,-530],[x-8,-508-((i*7)%3)*8,1],[x-6,-532]],i%2?'#8c1f1c':'#c9481f')}g.globalAlpha=1}
const sw=((s*1.1)%1.6)*900-760;g.globalAlpha=.22;g.fillStyle='#fff';g.beginPath();g.moveTo(-200,sw);g.lineTo(200,sw-190);g.lineTo(200,sw-240);g.lineTo(-200,sw-50);g.fill();g.globalAlpha=1;g.restore();pen([[0,-556],[1,-300],[0,-40]],4.5);
m([[-190,-556,1],[-90,-590],[0,-604],[90,-590],[190,-556,1],[96,-562],[0,-552],[-96,-562]],EMBER)};
const CR=Array.from({length:9},(_,i)=>bolt(0,0,Math.cos(i/9*TAU+.3)*rnd(220,620),Math.sin(i/9*TAU+.3)*rnd(60,150),.22,3));

// A four-pointed glint of light.
const glint=(x,y,r,a=0,o=1,warm)=>{if(r<1)return;g.save();g.translate(x,y);g.rotate(a);g.globalCompositeOperation='lighter';g.globalAlpha=o;const q=g.createRadialGradient(0,0,0,0,0,r*.9);q.addColorStop(0,warm===2?'#ecd2ffcc':warm?'#ffe3b0cc':'#c9f6ffcc');q.addColorStop(.3,warm===2?'#a24dff66':warm?'#ff8a3a55':'#5fd8ff55');q.addColorStop(1,warm===2?'#a24dff00':warm?'#ff8a3a00':'#5fd8ff00');g.fillStyle=q;g.fillRect(-r,-r,2*r,2*r);g.globalCompositeOperation='source-over';g.fillStyle='#f4fdff';g.beginPath();for(let i=0;i<8;i++){const w=i*Math.PI/4,z=i%2?r*.13:r*(i%4?.72:1);g[i?'lineTo':'moveTo'](Math.sin(w)*z,Math.cos(w)*z)}g.closePath();g.fill();g.restore()};
const glit=[];
// The fire Titan leaves in the air behind him, along the path he has just flown.
const fireTrail=(path,tt,o)=>{const N=26,P=[],b=Math.floor(s*12);for(let i=0;i<N;i++){const q=path(Math.max(0,tt-i*.034)),x=(q.hip[0]+q.f1[0]+q.f2[0])/3,y=(q.hip[1]+q.f1[1]+q.f2[1])/3,l=P[P.length-1];if(!l||Math.hypot(x-l[0],y-l[1])>.012)P.push([x,y])}if(P.length<3)return;
const M=P.length-1,r=(i,z)=>{const y=s*10,f=Math.floor(y),h=k=>{const v=Math.sin((i+1)*z+k*7.13)*43758.5;return v-Math.floor(v)};return mix(h(f),h(f+1),ss(y-f))};base();g.scale(U,U);
const layer=(w,L,seed)=>{const A=[],B=[],ls=[];P.forEach((p,i)=>{const u=i/M,a=P[Math.max(0,i-1)],c=P[Math.min(M,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l,ny=(c[0]-a[0])/l,k=w*Math.pow(1-u,.75)*(.75+.5*r(i,seed))*Math.min(1,.12+i*.3)+.002;A.push([p[0]+nx*k,p[1]+ny*k-u*.03]);if(i<M)B.unshift([p[0]-nx*k,p[1]-ny*k-u*.03]);if(i%2===0&&i<M-1)for(const d of[1,-1]){const dir=Math.atan2((c[1]-a[1])/l+ny*d*.75-.55,(c[0]-a[0])/l+nx*d*.75);ls.push(lick([p[0]+nx*k*d*.55,p[1]+ny*k*d*.55-u*.03],dir,L*(1-u*.7)*(.6+.7*r(i+d,seed*1.7)),k*.62,d))}});return[shape([...A,...B]),...ls.map(q=>q.p)]};
g.globalAlpha=o;g.shadowColor='#ff6a1e';g.shadowBlur=26*D;const h=P[0],e=P[M],col=(a,m,z)=>{const q=g.createLinearGradient(h[0],h[1],e[0]+.001,e[1]);q.addColorStop(0,a);q.addColorStop(.5,m);q.addColorStop(1,z);return q};
const X1=layer(.115,.3,3.1);g.fillStyle='#c23a14';g.fill(X1[0]);g.shadowBlur=0;union(X1,col('#e8571a','#c4301a','#5c0f16'),.0045);
g.fillStyle=col('#ffa02c','#f2701c','#b32c16');for(const q of layer(.074,.19,5.3))g.fill(q);g.fillStyle=col('#fff0b4','#ffc84e','#f0761c');for(const q of layer(.034,.1,7.7))g.fill(q);g.globalAlpha=1};

// Axel's entrance.
const POSE={wind:[-.3,.25,4.35,-.95,1.45,.35,-.5,.35,.62,.5],hurl:[.42,-.2,1.62,-.05,-1.5,-.35,-.72,.15,.78,.95],leap:[.35,-.35,2.2,-.5,-2.1,-.35,1.75,2.1,.15,1.5],drop:[.7,-.6,.7,-.1,-2.3,-.3,1.85,2.3,-.6,.6],land:[1.02,-.78,.12,-.04,-2.25,-.2,1.9,2.45,-1.3,.05],hold:[1.03,-1,.1,-.02,-2,-.35,1.86,2.42,-1.28,.05]};
POSE.set=[-.06,.06,3.3,-.5,.9,.3,-.36,.3,.5,.42];POSE.deep=[-.4,.32,4.6,-1.15,1.62,.42,-.62,.42,.66,.56];POSE.past=[.58,-.32,1.1,-.2,-1.72,-.5,-.82,.22,.84,1.02];POSE.rest=[.5,-.26,1.2,-.3,-1.6,-.42,-.78,.2,.82,1];
const ATK=[[0,'set'],[.27,'wind'],[.38,'deep'],[.5,'hurl'],[.6,'past'],[.85,'rest']],toss=t=>build({p:POSE.set.map((_,j)=>thru(ATK,t,k=>POSE[k[1]][j])),r:0,f:-1,y:0},'t');
const pos=(a,b,u,r=0)=>build({p:POSE[a].map((x,i)=>mix(x,POSE[b][i],ss(u))),r,f:-1,y:0},'t');
// Fire gathered round his fist, and the blast when it lands.
const fistFire=(x,y,k)=>{if(k<.03)return;const b=Math.floor(s*12),R=i=>{const z=s*9,f=Math.floor(z),h=k=>{const v=Math.sin(i*47.3+k*11.1)*43758.5;return v-Math.floor(v)};return mix(h(f),h(f+1),ss(z-f))};inWorld();g.save();g.shadowColor='#ff7a1e';g.shadowBlur=26*D;const set=(w,L,c,o)=>{const ps=[oval(x,y,w,w)];for(let i=0;i<9;i++){const a=i/9*TAU+R(i)*.4,up=-Math.PI/2,q=[x+Math.cos(a)*w*.6,y+Math.sin(a)*w*.6];ps.push(lick(q,mix(a,Math.sin(a)>.3?a:(Math.cos(a)<0&&a>Math.PI?up+TAU:up+(a>Math.PI?TAU:0)),.55),L*(.6+.7*R(i+20)),w*.42,i%2?1:-1).p)}if(o)union(ps,c,.0045);else{g.fillStyle=c;ps.forEach(p=>g.fill(p))}g.shadowBlur=0};set(.075*k,.17*k,'#d8441a',1);set(.055*k,.115*k,'#ff9a2c');set(.034*k,.06*k,'#fff0b4');g.restore()};
const blast=(x,u,o)=>{const b=Math.floor(s*12),R=i=>{const z=s*9,f=Math.floor(z),h=k=>{const v=Math.sin(i*31.7+k*9.7)*43758.5;return v-Math.floor(v)};return mix(h(f),h(f+1),ss(z-f))},e=1-Math.pow(1-u,2.6);inWorld();g.save();g.globalAlpha=o;g.shadowColor='#ff7a1e';g.shadowBlur=22*D;for(const[w,h,c,k]of[[1,1,'#c93a16',1],[.94,.68,'#ff8f2a',0],[.86,.4,'#ffe59a',0]]){const ps=[];for(let i=0;i<46;i++){const d=(i-22.5)/22.5,X=x+d*(.12+1.25*e)*w,H0=(.34*Math.exp(-Math.pow(Math.abs(d)-e*.8,2)*7)+.05)*h*(1-u*.75)*(.65+.6*R(i));ps.push(lick([X,.012],-Math.PI/2+d*.28+(R(i+50)-.5)*.5,H0*(i%2?1.1:.7),.036*(1.25-u*.4),i%2?1:-1).p)}if(k)union(ps,c,.004);else{g.fillStyle=c;ps.forEach(p=>g.fill(p))}g.shadowBlur=0}g.restore();
g.save();g.globalAlpha=o*(1-u);for(const[k,w,c]of[[1,.016,'#ffd58a'],[.72,.008,'#ff8a3a']]){g.strokeStyle=c;g.lineWidth=w*(1-u*.6);g.beginPath();g.ellipse(x,.012,(.1+1.7*e)*k,(.02+.2*e)*k,0,0,TAU);g.stroke()}g.restore()};
const ROCK=Array.from({length:13},(_,i)=>({a:-Math.PI*(.12+.76*i/12)+rnd(-.08,.08),v:rnd(1.1,2.3),r:rnd(.014,.036),w:rnd(-9,9),p:Array.from({length:6},(_,k)=>[Math.cos(k/6*TAU)*rnd(.7,1.15),Math.sin(k/6*TAU)*rnd(.7,1.1),1])}));
const rocks=(x,t)=>{for(const k of ROCK){const X=x+Math.cos(k.a)*k.v*t*.6,Y=Math.sin(k.a)*k.v*t+2.6*t*t;if(Y>.02&&t>.1)continue;inWorld();g.translate(X,Y);g.rotate(k.w*t);g.scale(k.r,k.r);const q=shape(k.p);g.strokeStyle=INK;g.lineWidth=.22;g.stroke(q);g.fillStyle='#4b2f49';g.fill(q)}};
const HOLD=.27,S1=x=>S0(x+HOLD);
const axel=(a0,dt)=>{const a=a0<2.3?a0:a0<2.3+HOLD?2.3:a0-HOLD,am='#ffac52',T0=tall(),b=two(s),q=two(a);cam.r=0;
if(a<.85){ // he winds up and throws
once('ax0',S0(0),()=>{sfx.entrance();lag.px=null});once('ax1',S0(.42),()=>{sfx.hurl();shake=.35});const j=toss(a);feet(j,TX+.1);j.near=q<.48?1:0;aim(TX-.12-ss((a-.4)/.2)*.14,T0?-.6:-.58,(T0?.98:1.18)+a*.12,.05);back(ember,20-a*30,1.25);ground(0,1);pointGlow(TX,-.4,.9,'#ff8a2e2e');HDT=mix(.3,.86,ss((a-.08)/.34));titan(j,1/60);
if(q>=.48){const u=(a-.48)/.22,x=j.h1[0]-.1-u*1.5,y=j.h1[1]-.02;inWorld();for(let i=0;i<3;i++){g.globalAlpha=.7-.22*i;boltLine([[x+.1+i*.05,y],[x+.45+i*.12,y+(i-1)*.02],[x+.95,y+(i-1)*.03]],.014-.003*i,['#ffe9b0','#ffb04a','#e2541c'][i])}g.globalAlpha=1;sai([x,y],[-1,.02])}vign()}
else if(a<1.25){ // it spins across the city
const u=(a-.85)/.4,Z=(T0?W*1.05:H*.6)/1240,hgt=v=>3000*(1-Math.pow(cl(v),2.3)),rt=v=>(Math.PI/2+TAU)*(1-Math.pow(ss(cl((v+.12)/1.0)),1.05)),h=hgt(u),cy2=h*.95,k=1-ss((u-.45)/.4);
g.setTransform(D,0,0,D,0,0);{const w=W*1.4,H2=H*1.4;g.imageSmoothingQuality='low';g.drawImage(ember,(W-w)/2,(H-H2)/2+H*.2*cy2/3000,w,H2);rain(.3)}streaks(.12,'#ffb45a',40,.5*k);streaks(Math.PI/2-.12,'#ffb45a',34,.6*ss((u-.45)/.3));
const fr=()=>{g.setTransform(D,0,0,D,0,0);g.translate(W/2+cam.sx,H/2+cam.sy);g.scale(Z,Z);g.rotate(-.16);g.translate(0,T0?560:520)};
fr();g.rotate(.16);g.translate(0,cy2);g.fillStyle='#1c1229';g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.rect(-6000,-14,12000,6000);g.fill();g.stroke();
for(let i=3;i>=0;i--){const v=u-i*.022,q=hgt(v);fr();g.translate(-W/Z*.3*(1-ss(v/.36))+i*0,0);g.rotate(.16);g.translate(0,-(q-cy2));g.rotate(-.16);g.translate(0,-600);g.rotate(rt(v));g.translate(0,600);g.globalAlpha=i?.2:1;if(i){fillP([[0,0,1],[-124,-470],[-132,-560,1],[-15,-850],[0,-1200,1],[15,-850],[132,-560,1],[124,-470]],'#ff8a3a')}else dagger();g.globalAlpha=1}vign()}
else if(a<2.75){ // it bites into the roof, and his eyes open in the blade
const u=a0-1.25;once('ax2',S0(1.25),()=>{sfx.strike();shake=1.3;flash=.55;embers.length=0});once('ax3',S0(1.8),()=>sfx.growl());const k=ss((u-.2)/.45),Z=mix((T0?W*1.05:H*.6)/1240,(T0?W*.86:H*1.02)/300,k)*(1+.05*cl((u-.65)/1.1)),fy=mix(T0?-560:-520,-430,k),qv=Math.sin(u*70)*Math.exp(-u*9)*.06;
back(ember,0,1.4+k*.2);veil('#ffb060',flash*.45);const fr=()=>{g.setTransform(D,0,0,D,0,0);g.translate(W/2+cam.sx,H/2+cam.sy);g.scale(Z,Z);g.rotate(mix(-.16,-.05,k));g.translate(0,-fy)};
fr();g.rotate(.16);g.fillStyle='#1c1229';g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.rect(-6000,-14,12000,6000);g.fill();g.stroke();g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffb45a';g.shadowColor='#ff8a2e';g.shadowBlur=18*D;for(const p of CR){g.lineWidth=6;g.beginPath();p.slice(0,2+Math.ceil(cl(u*7)*p.length)).forEach((c,i)=>g[i?'lineTo':'moveTo'](c[0],Math.abs(c[1])));g.stroke()}g.restore();
fr();g.rotate(qv);const o=two(u);dagger({k:ss((u-.28)/.18),open:.92*ss((o-.5)/.13)-.36*ss((o-1.28)/.14),lx:.4*ss((o-.78)/.1)-.4*ss((o-1.12)/.1),narrow:ss((o-1.28)/.14)});if(u>.62&&u<1.05)glint(84,-452,46*Math.sin(Math.PI*(u-.62)/.43),u,1,1);if(u<.5){fr();if(Math.random()<.8)emit(2,0,-20,60)}fr();drawEmbers();vign(.8)}
else if(a<3.4){ // he falls out of the sky, burning fist cocked, and the punch is his landing
const u=(a-2.75)/.65,q=u,at=v=>{v=cl(v);const e=v*v*.6+v*.4;return{x:TX+(1-e)*(T0?.55:.95),y:-(1-e)*1.55,sc:mix(.66,1.22,e),rot:-.42*Math.pow(1-v,.8)}},d=at(q),hit=cl((q-.68)/.32),J=hjoin('fall','hit',Math.pow(hit,1.3));for(const[k,m]of[['er',1],['pr',1.8],['kl',.8],['fl',1.6],['kr',.8],['fr',1.6],['h',.4]]){const w=(1-hit)*m*.011;J[k]=[J[k][0]+w*Math.sin(a*11+m*2),J[k][1]+w*Math.cos(a*9+m*3)]}once('ax4',S1(2.75),()=>{sfx.wind();embers.length=0;parts.length=0});
const co=Math.cos(d.rot),si=Math.sin(d.rot),P=(x,y)=>[d.x+(x*co-y*si)*d.sc,d.y+(x*si+y*co)*d.sc],f=P(...J.pl),c=P(0,-.45);aim(mix(c[0],TX-.05,.3+.5*hit),mix(c[1]-.12*(1-hit),-.4,.06+.8*hit),(T0?1.02:1.12)+u*.22,.07-u*.04);back(ember,20-u*60,1.3);streaks(2.05,'#ffb45a',30,.45);ground(0,1);sai([TX-.66,-DAG+.012],[.1,.995]);
fireTrail(v=>{const k=at(v),p=[k.x+.06*k.sc,k.y-.42*k.sc];return{hip:p,f1:p,f2:p}},q,1);if(Math.random()<.9)parts.push({x:c[0]+rnd(-.12,.12),y:c[1]+rnd(-.12,.12),u:rnd(-.1,.5),v:rnd(-1,-.2),l:1,d:1.4,c:'#ffc45e',s:rnd(.004,.01)});pointGlow(f[0],f[1],.7,'#ff8a2e66');drawParts();hero(J,d.x,d.y,d.sc,d.rot,{lag:-.45*(1-hit),tilt:-d.rot*.7,smirk:0});fistFire(f[0],f[1],(.45+.35*u)*d.sc);vign(.7)}
else if(a<3.5){ // impact
once('ax5',S1(3.4),()=>{sfx.slam();shake=1.6});aim(TX-.12,-.32,T0?1.25:1.45,.04);veil('#ffe9c4',1);inWorld();const fx=TX-.079;for(let i=0;i<26;i++){const an=-Math.PI*i/25,R=1.6+.5*Math.sin(i*7.3);g.fillStyle='#1a0510';g.beginPath();g.moveTo(fx+Math.cos(an-.018)*R*1.6,Math.sin(an-.018)*R*1.6);g.lineTo(fx+Math.cos(an)*(.42+.2*Math.sin(i*3.7)),Math.sin(an)*(.42+.2*Math.sin(i*3.7)));g.lineTo(fx+Math.cos(an+.018)*R*1.6,Math.sin(an+.018)*R*1.6);g.fill()}g.fillRect(-6,.012,12,3);HDT=.85;lit(()=>hero(HP.hit,TX,0,1.22,0,{}),'#1a0510',0,0,'flat');inWorld();for(const c of VCR)boltLine(c.map(p=>[p[0]*1.3+fx,Math.abs(p[1])*1.6+.02]),.012,'#ff7a2a')}
else if(a<4.6){ // fist in the roof, fire rolling outwards
const u=a-3.5,fx=TX-.079;once('ax6',S1(3.5),()=>{flash=.5;shake=.9;parts.length=0;spark(fx,-.03,80,'#ffc27a',2)});const e=cl((two(u)-.35)/.45);aim(TX-.05,T0?-.4:-.33,(T0?1.3:1.42)+u*.14,.03-u*.02);back(ember,0,1.2);veil('#ffb060',flash*.4);ground(0,1);const w=cl(u/.75);if(w<1)blast(fx,w,1-ss((w-.6)/.4));inWorld();g.globalAlpha=1-cl(u*.55);for(const c of VCR)boltLine(c.map(p=>[p[0]*1.25+fx,Math.abs(p[1])*1.1+.008]),.0085,'#ffa24a');g.globalAlpha=1;sai([TX-.66,-DAG+.012],[.1,.995]);pointGlow(fx,-.05,.9,'#ff8a2e55');const HJ=hjoin('hit','hold',e);{const d=.026*Math.exp(-u*5)*Math.cos(u*15)+.0035*Math.sin(u*3.2),l=.03*Math.exp(-u*4)*Math.cos(u*15-1.1);for(const k of['n','sl','sr'])HJ[k]=[HJ[k][0],HJ[k][1]+d];HJ.h=[HJ.h[0]-l*.3,HJ.h[1]+d*1.1+l*.2];HJ.er=[HJ.er[0]+l*.4,HJ.er[1]+l*.8];HJ.pr=[HJ.pr[0]+l*.5,HJ.pr[1]+l*1.5]}HDT=mix(.85,.1,ease(.28,.86,u));hero(HJ,TX,0,1.22,0,{lag:.4*Math.exp(-u*4)*Math.sin(u*16),tilt:.12*(1-e),smirk:.7*e});rocks(fx,u);fistFire(fx,-.04,.7*(1-ss(u/.7)));drawParts();vign()}
else if(a<6.75){ // eyes up, the hair flip, the wink
const u=a-4.6,o=two(u),nod=1-ss(o/.3),toss=ss((o-.42)/.16)*(1-ss((o-.8)/.4)),lagv=o>.4?Math.sin(cl((o-.4)/1)*Math.PI*2.4)*(1-cl((u-.42)/1.1))*.85:0,fire=ss((u-.72)/.35),wk=ss((o-.92)/.1)*(1-ss((o-1.5)/.14)),e=ss(u/2.1);
once('ig',S1(5.32),()=>{sfx.fire(1.1,.5);sfx.embers();flash=.8;shake=.5;emit(46,260,90,200)});once('wk',S1(5.56),()=>sfx.wink());if(fire>.3&&Math.random()<.7)emit(1,260,40,190);
const vis=H-2*bars(),z=T0?mix(W/840,W/900,e):mix(vis/900,vis/960,e),fr=()=>at2(T0?mix(430,440,e):mix(290,275,e),T0?mix(420,370,e):mix(400,372,e),z,.03-e*.02);cam.z=1;back(emberC,-30*e,1.35);veil('#ff9a3c',flash*.4+fire*.1);fr();hisBust({head:.03,nod:nod*.9,toss,lag:lagv,fire,open:.72-.35*nod+.08*fire,smirk:ss((o-.75)/.2),brow:.5*ss((o-.85)/.15),wink:wk,lx:.32,yaw:.05+.22*toss,flames:()=>crown(fire)});
fr();if(u>1&&u<1.5)glint(512,392,44*Math.sin(Math.PI*(u-1)/.5),u*1.5,1,1);drawEmbers();vign(.6)}
else gaze(a-6.75,dt)};
// Standing apart, a stolen sideways glance. They reach across the gap, pause as they touch, then pull.
const ring=[];
const LOOK=2.5,SKIP=1.3;
const glance=(a,dt)=>{const T0=tall(),b=two(s),hers=a<1.25,u=hers?a:a-1.25,o=two(u),turn=ss((o-.3)/.2),soft=ss((o-.55)/.35),bl=1-cl(1-Math.abs(o-.24)/.1),z=hers?(T0?W/mix(680,640,u):(H-2*bars())/mix(690,660,u)):(T0?W/mix(860,820,u):(H-2*bars())/mix(840,800,u));back(dusk,(hers?18:-18)-8*u,1.35);
if(hers){at2(T0?935:1130,T0?650:600,z,-.015);herBust({arm:-1,sw:mix(-.7,.55,ease(.12,.6,o))-.35*soft,lean:mix(-.035,.03,ease(.15,.7,o)),pitch:.45*(1-ease(.05,.4,o))+.16*soft,open:(.74-.16*soft)*bl,lx:mix(-.3,1.02,turn),ly:.1*soft,yaw:mix(-.5,-.05,turn),smirk:.95*soft,smile:.18*soft,brow:mix(0,.35,soft),tilt:mix(.07,-.085,ease(.3,.85,o)),dir:[.14*Math.sin(b*1.6)-.22,1],wind:.24})}
else{at2(T0?430:170,T0?460:405,z,.015);hisBust({head:mix(.06,.58,turn),open:(.74-.18*soft)*bl,lx:mix(.35,-1,turn),ly:.1*soft,yaw:mix(.6,.1,turn),smirk:1.05*soft,brow:mix(0,.3,soft),nod:.1*soft,lag:.07*Math.sin(b*1.8)})}
if(Math.random()<.45)glit.push({x:(hers?1000:150)+rnd(-640,640),y:(hers?560:380)+rnd(0,330),u:rnd(-12,12),v:-rnd(25,70),l:1,d:rnd(.4,.8),r:rnd(6,15),p:rnd(0,9)});for(let i=glit.length;i--;){const q=glit[i];q.l-=dt*q.d;q.x+=q.u*dt;q.y+=q.v*dt;if(q.l<=0){glit.splice(i,1);continue}glint(q.x,q.y,q.r*(.4+.6*Math.abs(Math.sin(b*4+q.p))),0,.8*cl(q.l*2)*cl((1-q.l)*5),hers?0:1)}
if(!hers&&u<.05)glit.length=0;if(T0){g.setTransform(D,0,0,D,0,0);const f=g.createLinearGradient(0,H*.88,0,H*1.08);f.addColorStop(0,'#05071200');f.addColorStop(1,'#050712');g.fillStyle=f;g.fillRect(0,H*.6,W,H*.4+1)}vign(.6)};
const gaze=(a1,dt)=>{once('gz',S1(6.75),()=>{sfx.gaze();embers.length=0;glit.length=0;ring.length=0;flash=0});cam.r=0;cam.z=1;if(a1<LOOK)return glance(a1,dt);once('gw',S1(6.75+LOOK),()=>{glit.length=0});NX.lod(1);const a=a1-SKIP,T0=tall(),o=two(a),b=two(s),TOUCH=1.85,PULL=2.85;once('tc',S1(6.75+SKIP+TOUCH),()=>{sfx.touch();flash=.3;shake=.2});once('sw',S1(6.75+SKIP+PULL),()=>sfx.swing());
const hg=ss((o-.4)/.14),mg=ss((o-.78)/.14),sm=ss((o-.62)/.35),hm=ss((o-.95)/.35),blink=t=>1-cl(1-Math.abs(o-t)/.09),REL=.34,v=cl((a-PULL)/1.1),lean=ease(PULL-.3,PULL,a)*(1-ss(v/.35)),e=ease(0,1,v),hop=Math.sin(Math.PI*e),after=1-ss(v/.6);
const far=[-790,930],HX=mix(far[0],0,e)-34*lean,MX=mix(far[1],0,e)+40*lean,hs=mix(1.11,1,e)*(1+.07*hop),ms=mix(1.06,1,e)*(1-.07*hop);
const k0=ss(a/PULL)*.07,z0=T0?W/(1900-60*k0*10):Math.min(W/2230,(H-2*bars())/1270)*(1+k0*.5),z=mix(z0,endZ(T0),ss(cl(v*1.25))),yb0=Math.min(.9,.42+1140*z0/H),y0=T0?1370-(yb0-.5)*H/z0:738,yy=mix(y0,T0?560:412,ss(cl(v*1.25))),c=[mix(748,750,e),T0?yy:Math.min(yy,1370-(H/2-bars())/z)],fr=()=>at2(c[0],c[1],z,0);
back(dusk,-4*a,1.2);veil(VIOLET,flash*.35);
const her0=f=>{fr();g.translate(HX+mix(-118,0,e)-862*(hs-mix(1.11,1,e)),mix(-66,0,e)-26*hop);g.scale(hs,hs);f()},him0=f=>{fr();g.translate(MX-262*(ms-mix(1.06,1,e))-16,mix(120,0,e)+10*hop-mix(92,88,e));g.scale(ms*1.05,ms*1.05);f()};
// their hands: reach, hesitate a breath apart, then close
const near=.84*ease(.7,1.5,a)+.16*ease(1.56,1.86,a),join=near>.985&&v<REL,out=a>.62,away=ease(REL,.96,v),mid0=far[0]+941+.475*(far[1]-far[0]-665),cx=mix(mid0,900,e),shk=a>TOUCH?Math.sin((a-TOUCH)*10.5)*Math.exp(-(a-TOUCH)*2.6)*17:0,cy=1078+shk-34*lean-60*hop,glow=ss((a-TOUCH+.03)/.12)*(1-ss((v-REL)/.3)),sh=[HX+mix(945,960,e),mix(953,926,e)],bs=[MX+mix(280,262,e),mix(944,800,e)],nr=ease(.62,1.4,a),nh=.84*ease(.78,1.58,a)+.16*ease(1.56,1.86,a),nq=ease(.7,1.48,a),hx=mix(sh[0]+60,cx-136,near),hy=mix(1520,cy,nr)-46*Math.sin(Math.PI*nr)*(1-near*.5),mx=mix(bs[0]-90,cx+146,nh),my=mix(1520,cy,nq)-46*Math.sin(Math.PI*nq)*(1-nh*.5),wp=join?[cx-178,cy+1]:[hx-42,hy],up=join?[cx+196,cy+1]:[mx+50,my];let he=null,me=null;
const swirl=front=>{fr();g.lineCap='round';for(let i=1;i<ring.length;i++){const p=ring[i-1],q=ring[i];if((q.f>0)!==front)continue;const l=q.l*(1-(ring.length-i)/ring.length*.4);if(l<=0)continue;for(const[w,c,o]of[[46,'#8a3cff',.5],[11,'#e9d0ff',1]]){g.globalAlpha=cl(l)*o;g.strokeStyle=c;g.lineWidth=w*l;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}g.globalAlpha=1};
if(v>0&&v<.95)for(let k=0;k<3;k++){const w=v+k*.01,an=.5+w*TAU*1.05;ring.push({x:850-90*w+Math.cos(an)*560*(.35+.65*Math.min(1,w*3)),y:985+Math.sin(an)*150-w*120,f:Math.sin(an),l:1})}for(let i=ring.length;i--;){ring[i].l-=dt*1.7;if(ring[i].l<=0)ring.splice(i,1)}
swirl(false);
const pulse=glow*(.8+.2*Math.sin(s*9)),drift=glow*after;
const inn=ease(.6,1.8,a)*(1-ease(0,.5,v)),pullH=lean*.9;him0(()=>hisBust({lean:-.075*inn+.05*pullH-.05*Math.sin(Math.PI*e),arm:out?-1:1,fire:ss((v-.4)/.4),lag:.05*Math.sin(b*1.8)+.8*hop,open:.66*blink(.7)*blink(2.35),lx:mix(mix(.12,-.95,mg)*(v>.4?1-ss((v-.4)/.3)*.8:1),.72,ease(18.88,19.3,s)),ly:.1*mg*after,crane:ease(18.9,19.8,s),head:v<=0?mix(.3,.48,mg):mix(mix(mix(.48,.34,ease(0,.3,v)),.56,ease(.36,.74,v)),.42,ease(18.98,19.62,s)),turn:ease(.4,.9,v),yaw:mix(.55,.3,mg)*after,nod:.06*after,smirk:mix(1.05*hm,.8,ss(v/.8)),smile:0,brow:mix(-.1,.3,v),flames:()=>crown(ss((v-.4)/.4))}));
once('rl',S1(6.75+SKIP+PULL+REL*1.1),()=>{flash=1.5;shake=2;for(let i=0;i<54;i++)glit.push({x:cx+rnd(-30,30),y:cy+rnd(-30,30),u:rnd(-520,520),v:rnd(-520,260),l:1,d:rnd(.8,1.7),r:rnd(9,24),p:rnd(0,9)})});if(out){fr();clasp(cx,cy,pulse);{const p=g.getTransform().inverse().transformPoint(new DOMPoint(...PT.t));bs[0]=p.x;bs[1]=p.y}if(v>=REL){const q=away,z=1-q;up[0]=mix(cx+196,bs[0]+DOWN[0],q)+60*Math.sin(Math.PI*q);up[1]=mix(cy+1,bs[1]+DOWN[1],q)}me=limbOf(bs,up,1);if(v>=REL){wrist(me,up,1);letGo(up,1.45*away)}BEND=.18}
her0(()=>herBust({sw:-.55*(1-ease(.2,.9,a))+.6*ease(.7,1.7,a)*(1-ease(.1,.5,v))-1.0*Math.sin(Math.PI*cl(v*1.1))+.35*ease(.75,1,v),pitch:.3*ease(.9,1.6,a)*(1-ss((a-TOUCH)/.15))-.35*ss((a-TOUCH)/.12)*(1-ss((a-TOUCH-.45)/.35)),lean:.06*inn-.06*pullH+.09*Math.sin(Math.PI*e),armFn:out?()=>{g.save();fr();{const p=g.getTransform().inverse().transformPoint(new DOMPoint(...PT.h));sh[0]=p.x;sh[1]=p.y}if(v>=REL){const q=away,z=1-q,A=[cx-178,cy+1],C=[sh[0]+UPW[0],sh[1]+UPW[1]],B=[Math.max(A[0],C[0])+60,A[1]+90];for(const k of[0,1])wp[k]=z*z*A[k]+2*z*q*B[k]+q*q*C[k]}he=limbOf(sh,wp);BEND=.18;fillP(oval(sh[0]-22,sh[1]-1,34,36),VT);g.restore()}:null,arm:v>.5?1:-1,lift:ss((v-.5)/.45),open:.68*blink(.34)*blink(2.2),lx:mix(-.15,1,hg)*(v>.4?1-ss((v-.4)/.3)*.85:1),ly:.12*hg*after,yaw:mix(mix(-.55,-.35,hg),.1,v),smile:.12*sm*after,smirk:mix(1.05*sm,.9,ss(v/.8)),brow:mix(.05,.6,v),tilt:mix(.05,-.08,ease(.55,1.3,a))*after+.1*Math.sin(Math.PI*cl(v*1.2)),dir:[.1*Math.sin(b*1.6)-.2*drift-1.25*Math.sin(Math.PI*Math.pow(cl(v*1.15),.9)),1-.12*drift],wind:.12+.12*drift+.4*Math.sin(Math.PI*cl(v))}));
if(out){fr();if(join)held(cx,cy);else if(v>=REL){wrist(he,wp);openHand(wp,1.5*(1-ease(REL,.9,v)))}else{const k=ss((near-.86)/.12);palm(mx,my,-1,PL,k,.9*(1-nh));palm(hx,hy,1,VT,k,-.9*(1-near))}if(v<REL){wrist(he,wp);wrist(me,up,1)}
if(glow>.05){g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(cx,cy,2,cx,cy,130);q.addColorStop(0,'#e8c8ff');q.addColorStop(.35,'#a855ff88');q.addColorStop(1,'#8a3cff00');g.globalAlpha=pulse*.85;g.fillStyle=q;g.fillRect(cx-130,cy-130,260,260);g.restore();for(const t of[0,.3,.62]){const bu=cl((a-TOUCH-t)/.6);if(bu>0&&bu<1){g.save();g.globalAlpha=(1-bu)*(1-t*.6);g.strokeStyle='#d9b0ff';g.lineWidth=11*(1-bu);g.beginPath();g.arc(cx,cy,60+560*bu,0,TAU);g.stroke();g.restore()}}}}
if(glow>.1||v>0&&v<.85)for(let i=0;i<(v>0?3:1);i++){const q=v>0&&ring.length?ring[ring.length-1]:{x:cx,y:cy};glit.push({x:q.x+rnd(-50,50),y:q.y+rnd(-40,40),u:rnd(-190,190),v:rnd(-280,20),l:1,d:rnd(.6,1.4),r:rnd(9,25),p:rnd(0,9)})}
swirl(true);if(v>.7){fr();handSpark(.95*ss((v-.7)/.3),7)}
fr();for(let i=glit.length;i--;){const q=glit[i];q.l-=dt*q.d;q.x+=q.u*dt;q.y+=q.v*dt;if(q.l<=0){glit.splice(i,1);continue}glint(q.x,q.y,q.r*(.4+.6*Math.abs(Math.sin(b*6+q.p))),q.p*.1,cl(q.l*1.8),2)}
parapet(fr);vign(.5)};
const S0=x=>4.7+GAP+x;
// Framing that holds in any window: where the shot ends, how deep the bars are, and a fade only where the drawing would run out.
const endZ=T0=>T0?W/1390:Math.min(Math.min(W/1560,H*.8/1330)*1.7,W/1250),bars=()=>tall()?0:Math.max(H*.055,Math.min(H*.115,(H-W/2.3)/2));
const wall=()=>{const a=TOWN.a,k=a.width/TOWN.w,w=1.58,h=1.2,X=(-900+1155)/2100-TOWN.x;return onto(w*k,h*k,(cw,ch)=>{const sx=X*k,sy=-TOWN.y*k;g.drawImage(TOWN.b,sx,sy,cw,ch,0,0,cw,ch);g.globalCompositeOperation='destination-in';g.fillStyle=NX.lin(cw*.3,0,cw*.68,0,'#0000','#000');g.fillRect(0,0,cw,ch);g.globalCompositeOperation='destination-over';g.drawImage(a,sx,sy,cw,ch,0,0,cw,ch);g.globalCompositeOperation='source-over'})};
const parapet=fr=>{fr();const y=1318;if(TOWN.c)g.drawImage(TOWN.c,-900,y,1.58*2100,1.2*2100);const q=g.createLinearGradient(0,y-70,0,y);q.addColorStop(0,'#0a082600');q.addColorStop(1,'#0a082688');g.fillStyle=q;g.fillRect(-1200,y-70,4200,70)};
const dusky=(cy,z,k=1)=>{if(k<.01)return;const yb=.5+(1365-cy)*z/H,b=Math.min(1,yb),a=mix(b-.08,.8,ss((yb-1)/.2));g.setTransform(D,0,0,D,0,0);const f=g.createLinearGradient(0,H*a,0,H*b);f.addColorStop(0,'#05071200');f.addColorStop(1,'#050712');g.globalAlpha=k;g.fillStyle=f;g.fillRect(0,H*(a-.02),W,H*(1.02-a)+1);g.globalAlpha=1};
const VCR=Array.from({length:11},(_,i)=>bolt(0,0,Math.cos(i/11*TAU)*rnd(.3,.8),Math.sin(i/11*TAU)*rnd(.04,.13),.2,3));

// The last beat: broad brushstrokes lay the finished painting over the sketch.
const paintIn=(u,scene)=>{g=fg;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,fig.width,fig.height);scene();g=screen;const w=rim.width,h=rim.height,N=17;rg.setTransform(1,0,0,1,0,0);rg.globalCompositeOperation='source-over';rg.clearRect(0,0,w,h);rg.strokeStyle='#fff';rg.lineCap='round';
for(let i=0;i<N;i++){const k=(i*7)%N,q=ss(cl(u*2-k/N)),y=(i+.5)/N*h*1.24-h*.02,flip=i%2;if(q<=0)continue;const a=flip?w*1.08:-w*.08,b=flip?-w*.08:w*1.08,x=mix(a,b,q),yy=v=>y-(v/w-.5)*h*.2;rg.lineWidth=h/N*1.75*(.55+.45*q);rg.beginPath();const wob=Math.sin(i*2.7)*h*.03;rg.moveTo(a,yy(a));rg.quadraticCurveTo((a+x)/2,yy((a+x)/2)+wob,x,yy(x));rg.stroke();
for(let z=0;z<14;z++){const o=(z/13-.5)*h/N*1.7,e=(flip?-1:1)*w*(.03+.15*Math.abs(Math.sin(i*7.1+z*3.3)));rg.lineWidth=h*(.003+.004*Math.abs(Math.sin(z*5+i)));rg.beginPath();rg.moveTo(x-e*.5,yy(x)+o);rg.lineTo(x+e,yy(x+e)+o);rg.stroke()}}
rg.globalCompositeOperation='source-in';rg.drawImage(fig,0,0);g.setTransform(1,0,0,1,0,0);g.globalAlpha=ss(u*1.15)*.85;g.drawImage(fig,0,0);g.globalAlpha=1;g.drawImage(rim,0,0)};
size();const fired={};const once=(k,a,f)=>{if(s>=a&&!fired[k]){fired[k]=1;f()}};
let hairT=0;
const pose=(tt)=>{t=tt;const v=V(tt);while(hairT<tt){hairT+=1/60;hairStep(V(hairT),1/60)}return v};
const two=x=>x;
const SPR={};let DT=1/60,CLK=0;
const spring=(k,to,st=80,dp=11.5)=>{let q=SPR[k];if(!q||CLK-q.s>.25||CLK<q.s)q=SPR[k]={x:to,v:0,s:CLK};const n=Math.max(1,Math.ceil(DT/.008)),h=DT/n;if(CLK!==q.s)for(let i=0;i<n;i++){q.v+=((to-q.x)*st-q.v*dp)*h;q.x+=q.v*h}q.s=CLK;return q.x};
const vel=k=>SPR[k]?.v||0,drift=(f,p)=>Math.sin(CLK*f+p)*.6+Math.sin(CLK*f*1.63+p*2.3)*.4,ease=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(x*6-15)+10)},local=q=>{const p=g.getTransform().inverse().transformPoint(new DOMPoint(...q));return[p.x,p.y]};
const aim=(x,y,z,r=0)=>{cam.x=x;cam.y=y;cam.z=z;cam.r=r};
const tall=()=>W<H*.8;

// Every cut is a move: a whip pan, a push through, or a slash of lightning or fire.
const CUTS=[[3.4,'push',.34],[6.6,'whip',.5,1],[7.45,'whip',.28,-1],[9.62,'rise',.36],[11.47,'push',.34],[13.62,'slash',.5,'#e9ccff','#8a3cff'],[14.87,'whip',.4,-1],[16.12,'pull',.46]];
const buf=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;return c};let MB=null,MC=null,was=null,old=null,cur=null,TR=null,lastS=0;
const smear=(im,x,y,n,k,a=1)=>{const q=screen;for(let i=0;i<n;i++){q.globalAlpha=a/(i+1);q.drawImage(im,x+(i-(n-1)/2)*k*(y?0:1),y+(i-(n-1)/2)*k*(y?1:0))}q.globalAlpha=1};
const moveCut=S=>{const q=screen,w=cv.width,h=cv.height;if(!was||was.width!==w||was.height!==h){was=buf();old=buf();cur=buf();TR=null}
const c=CUTS.find(c=>lastS<c[0]&&S>=c[0]);if(c&&S-lastS<.7){old.getContext('2d').drawImage(was,0,0);TR={c,t:tt}}lastS=S;const cp=was.getContext('2d');cp.globalCompositeOperation='copy';cp.drawImage(cv,0,0);
if(!TR)return;const[,kind,d,a,b]=TR.c,u=(tt-TR.t)/d;if(u>=1||u<0){TR=null;return}const e=u<.5?8*u*u*u*u:1-Math.pow(-2*u+2,4)/2,v=Math.sin(Math.PI*u),k=cur.getContext('2d');k.globalCompositeOperation='copy';k.drawImage(cv,0,0);q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle='#07081c';
if(kind==='whip'||kind==='drop'||kind==='rise'){const V=kind!=='whip',L=V?h:w,s0=kind==='whip'?a:kind==='drop'?-1:1,n=window.introFilm?44:9,R=.55,f=ss((u-.28)/.4);
// each side is mirrored past its edge, so the sweep never shows a join
const tile=(im,x)=>{V?q.drawImage(im,0,x):q.drawImage(im,x,0);for(const m of[-1,1]){if(m<0?x<=0:x>=0)continue;q.save();V?(q.translate(0,2*x+(m<0?0:2*L)-x),q.scale(1,-1)):(q.translate(2*x+(m<0?0:2*L)-x,0),q.scale(-1,1));q.drawImage(im,0,0);q.restore()}};
const pass=(im,x,al)=>{const j=v*L*.3/n;for(let i=0;i<n;i++){q.globalAlpha=al/(i+1);tile(im,Math.max(-L,Math.min(L,x+(i-(n-1)/2)*j)))}q.globalAlpha=1};q.fillRect(0,0,w,h);
if(f<1)pass(old,-s0*e*L*R,1);if(f>0){if(f>=1)pass(cur,s0*(1-e)*L*R,1);else{const k=MB??=buf();if(k.width!==w||k.height!==h){k.width=w;k.height=h}const z=k.getContext('2d');z.globalCompositeOperation='copy';z.drawImage(cv,0,0);pass(cur,s0*(1-e)*L*R,1);const t2=MC??=buf();if(t2.width!==w||t2.height!==h){t2.width=w;t2.height=h}const y=t2.getContext('2d');y.globalCompositeOperation='copy';y.drawImage(cv,0,0);q.globalAlpha=1;q.drawImage(k,0,0);q.globalAlpha=f;q.drawImage(t2,0,0);q.globalAlpha=1}}}
else if(kind==='push'||kind==='pull'){const p=kind==='push',Z=(im,z,al)=>{q.globalAlpha=al;q.drawImage(im,w/2*(1-z),h/2*(1-z),w*z,h*z)};q.fillRect(0,0,w,h);const z0=p?1+e*.9:1+e*.12,z1=p?1.0+(1-e)*.0+(1-e)*.22:1+(1-e)*.55,n=window.introFilm?14:5,zz=.05/n;for(let i=0;i<n;i++)Z(cur,z1*(1+i*zz*v),1/(i+1));const f=1-ss((u-.12)/.6);if(f>0)for(let i=0;i<n;i++)Z(old,z0*(1+i*zz*1.6*v),f/(i+1));q.globalAlpha=1}
else if(kind==='slash'){// a jagged tear of light crosses the frame and the next scene is behind it
const A=-.32,R=Math.hypot(w,h),X=-R*.62+e*R*1.24,P=z=>{const p=[];for(let i=0;i<=16;i++){const y=(i/16-.5)*R*1.3;p.push([X+z*((i%2?1:-1)*(.018+.05*Math.abs(Math.sin(i*7.3)))*R),y])}return p},path=(p,close)=>{q.beginPath();p.forEach((c,i)=>q[i?'lineTo':'moveTo'](c[0],c[1]));if(close){q.lineTo(-R,R);q.lineTo(-R,-R);q.closePath()}};
q.drawImage(old,0,0);q.save();q.translate(w/2,h/2);q.rotate(A);path(P(1),1);q.clip();q.rotate(-A);q.translate(-w/2,-h/2);q.drawImage(cur,0,0);q.restore();q.translate(w/2,h/2);q.rotate(A);q.lineJoin='miter';q.globalCompositeOperation='lighter';for(const[W0,cl0,al]of[[.09,b,.28],[.042,b,.6],[.016,a,1],[.006,'#ffffff',1]]){q.globalAlpha=al*Math.min(1,v*2.2);q.strokeStyle=cl0;q.lineWidth=R*W0*(.5+.5*v);path(P(1));q.stroke()}
for(let i=0;i<22;i++){const r=z=>{const y=Math.sin((i+1)*z)*43758.5;return y-Math.floor(y)};q.globalAlpha=v*(.4+.6*r(3.1));q.strokeStyle=r(1.7)>.5?a:'#fff';q.lineWidth=R*.0028*(1+r(5));const y=(r(2.3)-.5)*R*1.1,x=X+(r(4.1)-.3)*R*.22*(.4+u);q.beginPath();q.moveTo(x,y);q.lineTo(x+R*.05*(r(6.6)+.3),y+R*.012*(r(8)-.5));q.stroke()}}
q.restore();if(!tall()){q.setTransform(D,0,0,D,0,0);q.fillStyle='#020309';const m=bars();q.fillRect(0,0,W,m);q.fillRect(0,H-m,W,m+1);q.setTransform(1,0,0,1,0,0)}};
const draw=dt=>{const S=s,five=S>=3.4&&S<4.7+GAP,a=S-4.7-GAP;if(a>=ACT)s=S-LATE;paintFrame(dt,S,five,a>=0&&a<ACT?a:-1);s=S;moveCut(S)};
const paintFrame=(dt,S,five,a)=>{DT=Math.max(.001,dt);CLK=S;shake*=Math.exp(-dt*6);flash*=Math.exp(-dt*7);const q=shake*Math.min(W,H)*.02;cam.sx=q*(Math.sin(CLK*83)*.6+Math.sin(CLK*131+1)*.4);cam.sy=q*(Math.sin(CLK*97+2)*.6+Math.sin(CLK*149)*.4);
for(const k of strikes)k.l-=dt*3.1;for(let i=strikes.length;i--;)if(strikes[i].l<=0)strikes.splice(i,1);
for(let i=parts.length;i--;){const p=parts[i];p.l-=dt*p.d;p.v+=1.5*dt;p.x+=p.u*dt;p.y+=p.v*dt;if(p.y>0){p.y=0;p.v*=-.3}if(p.l<=0)parts.splice(i,1)}
for(let i=embers.length;i--;){const e=embers[i];e.l-=dt*e.d;e.x+=e.u*dt;e.y+=e.v*dt;if(e.l<=0)embers.splice(i,1)}
NX.lod(0);g=screen;const T0=tall(),cy='#7ee9ff',am='#ffac52';
if(a>=0)axel(a,dt);
else if(s<1.5){ // 1. The swing
once('rise',.1,()=>sfx.rise());once('a',.18,()=>{strike(1.5,-2.2,1.1,-.1,1.2);sfx.bolt()});once('b',.95,()=>{strike(-1.9,-2.2,-1.5,-.2,1);sfx.bolt()});
const v=pose(two(.42+s*.79));aim(mix(-1.12,-.62,ss(s/1.5)),T0?-.62:-.66,(T0?.95:1.15)+s*.08,-.06+s*.02);back(night,-s*14);veil('#8fdcff',flash*.55);drawStrikes();ground(flash>.2);
base();g.scale(U,U);const e=t<1.55?v.h1:ropeEnd(1.55);g.globalAlpha=t<1.55?1:.4;const p=bolt(-1.35,-2.8,e[0],e[1],.05,5);g.globalAlpha*=.3;boltLine(p,.03,'#4fd2ff');g.globalAlpha=t<1.55?1:.4;boltLine(p,.009,'#eafcff');g.globalAlpha=1;
lit(()=>voltrix(v),cy,-1,.7);pointGlow(e[0],e[1],.3,'#7ee9ff66');vign()}
else if(s<2.4){ // 2. The jump, one movement all the way down
const v=(s-1.5)/.9,k=ss((v-.76)/.24),u0=ss(v/.45),D0=airAt(v),mx=VX-.02-D0[0]*1.12,my=(D0[1]-.5)*1.12,E=ss(v);
aim(mix(mix(-.62,mx+.05,u0),VX-.17,k),mix(mix(T0?-.62:-.66,my+mix(.08,-.07,ss((v-.5)/.25)),u0),-.36,k),mix(T0?1.07:1.27,T0?1.2:1.5,E),mix(-.03,-.07,E));back(night,mix(-21,-30,E),mix(1.12,1.25,E));veil('#8fdcff',flash*.55);drawStrikes();ground(flash>.2);
if(v<.2){base();g.scale(U,U);const e=ropeEnd(1.55),p=bolt(-1.35,-2.8,e[0],e[1],.05,5),al=.4*(1-v/.2);g.globalAlpha=al*.3;boltLine(p,.03,'#4fd2ff');g.globalAlpha=al;boltLine(p,.009,'#eafcff');g.globalAlpha=1}
streaks(1.1+v*.3,'#9fe9ff',22,.24*ss((v-.15)/.3)*(1-k*.7));let q=null;lit(()=>{q=vLand(0,VX-.02,1.12,dt,Math.min(.999,v))},cy,-1,.7);pointGlow(q[0],q[1],.24,'#7ee9ff66');if(v<.3)pointGlow(mx,my,.55,'#bff2ff'+Math.round(150*(1-ss(v/.3))).toString(16).padStart(2,'0'));inWorld();for(let i=0;i<3;i++){const a=rnd(0,TAU),l=rnd(.04,.11);boltLine(bolt(q[0],q[1],q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l,.3,3),.005,'#dffaff')}vign()}
else if(s<2.53){ // 3. Impact frame
once('land',2.4,()=>{sfx.blast();shake=1.2;strikes.length=0;strikes.push({a:bolt(VX+.35,-2.4,VX-.08,0,.2,5),f:Array.from({length:7},()=>bolt(VX+.1,-rnd(.6,1.7),VX+rnd(-1,1),-rnd(.2,1),.22,3)),l:9,w:2.2})});
aim(VX-.17,-.36,T0?1.2:1.5,-.07);veil('#dff8ff',1);drawStrikes('#050816','#8fdcff');lit(()=>vLand(0,VX-.02,1.12,0),'#050816',0,0,'flat');base();g.scale(U,U);for(const c of VCR)boltLine(c.map(p=>[p[0]+VX,p[1]+.03]),.011,'#050816')}
else if(s<3.4){ // 4. The landing
once('dust',2.53,()=>{strikes.forEach(k=>k.l=1);spark(VX,-.02,60,'#9ff0ff',1.5);flash=.6});
const u=(s-2.53)/.87;aim(VX-.17,T0?-.32:-.27,(T0?1.3:1.72)+u*.16,-.05+u*.04);back(night,20,1.2);veil('#8fdcff',flash*.6);drawStrikes();ground(flash>.2);base();g.scale(U,U);g.globalAlpha=1-u*.6;let HP2=null;for(const c of VCR)boltLine(c.map(p=>[p[0]+VX,p[1]+.03]),.0065,'#8feaff');g.globalAlpha=1;pointGlow(VX,0,1,'#4fd2ff3a');lit(()=>{HP2=vLand(s-2.53+.05,VX-.02,1.12,dt)},cy,-1,.6);pointGlow(HP2[0],HP2[1],.26,'#7ee9ff77');inWorld();for(let i=0;i<4;i++){const a=rnd(0,TAU),l=rnd(.05,.13);boltLine(bolt(HP2[0],HP2[1],HP2[0]+Math.cos(a)*l,HP2[1]+Math.sin(a)*l,.3,3),.006,'#dffaff')}drawParts();vign()}
else if(five){ // 5. Close on her: lightning in hand, a sparkle in her eye, then she sweeps away
once('face',3.95,()=>{flash=.55});once('f2',4.2,()=>{flash=.35});
const b=two(s),e=ss((s-3.4)/1.3),c=ss((s-4.45)/.5),x=cl((s-5.42)/1.33),go=Math.pow(x,2.1),wind=ss((s-5.2)/.22)*(1-ss(x*2.6)),lit5=ss((s-3.97)/.12)*(1-ss((s-4.5)/.25)),wide=ss(x*1.5);
let z=T0?mix(W/640,W/500,e):mix(W/1120,W/900,e),fx=T0?mix(955,925,e):mix(1030,1000,e),fy=T0?mix(700,580,e):mix(620,560,e);z=mix(z,T0?W/330:W/520,c);fx=mix(fx,T0?955:965,c);fy=mix(fy,T0?520:535,c);z=mix(z,T0?W/800:W/1420,wide);fx=mix(fx,T0?930:940,wide);fy=mix(fy,T0?600:520,wide);
const dx=go*(T0?2400:3000)-wind*46,dy=Math.sin(x*Math.PI*2.1)*-58*(1-x*.4)+wind*14,tr=ss((s-5.36)/.5),rot=Math.sin(x*Math.PI*2.1+.5)*.05*tr+go*.1-wind*.03;
const fr=()=>at2(fx,fy,z,-.05+cl((s-3.4)/1.3)*.03),her=()=>{fr();g.translate(862+dx,1100+dy);g.rotate(rot);g.translate(-862,-1100)};cam.z=1;back(nightC,40*cl((s-3.4)/1.3)-dx*z*.05,1.35);veil('#5cc8ff',flash*.45);
const wink=ss((b-4.25)/.2);lit(()=>{her();herBust({pitch:mix(1.5,-.12,ease(3.44,3.92,b))+.25*ss((b-5.25)/.2),sw:mix(-.75,.5,ease(3.45,4.05,b))-.75*ease(4.3,4.95,b)+.9*tr,lift:ease(3.5,4.0,b),lean:mix(-.07,.03,ease(3.42,4.0,b))-.04*wind+.12*tr,open:mix(.02,.62,ss((b-3.55)/.16))-.2*wink+.3*ss((b-4.6)/.16)-.25*ss((b-5.3)/.2),smirk:ss((b-4.2)/.25),brow:wink*(1-.4*c),lx:.55*ss((b-4.1)/.15)*(1-c)+.7*tr,yaw:-.25+.4*ss((b-4.05)/.3)+.55*ss((s-5.4)/.4),dir:[.14*Math.sin(b*1.7)+.5*wind-1.25*tr,1-.86*tr+.16*Math.sin(b*5)*tr],wind:.1+.25*wind+.9*tr,tilt:mix(.13,-.05,ease(3.44,3.98,b))+.07*ease(4.2,4.7,b)+.05*tr})},cy,-1,.7);her();handSpark(lit5,7);
// the sparkle
const k=cl((s-4.86)/.52);if(k>0&&k<1){once('ting',4.86,()=>{sfx.ting();flash=Math.max(flash,.18)});const q=Math.sin(Math.PI*Math.pow(k,.6));fr();glint(1004,503,74*q,k*.7,1);glint(868,503,30*Math.sin(Math.PI*cl(k*1.5-.35)),-k*.5,.9)}
once('shim',5.4,()=>sfx.shimmer());
// glitter shed from her hair
if(tr>.15&&x<.97)for(let i=0;i<4;i++){const L=streams[Math.floor(Math.random()*streams.length)];if(!L)break;const q=L[1+Math.floor(Math.random()*6)];glit.push({x:q[0]+dx+rnd(-20,20),y:q[1]+dy+rnd(-26,26),u:rnd(20,190),v:rnd(-40,60),l:1,d:rnd(.55,1.3),r:rnd(9,30),p:rnd(0,9)})}
fr();for(let i=glit.length;i--;){const q=glit[i];q.l-=dt*q.d;q.x+=q.u*dt;q.y+=q.v*dt;q.v+=40*dt;if(q.l<=0){glit.splice(i,1);continue}glint(q.x,q.y,q.r*(.35+.65*Math.abs(Math.sin(b*9+q.p)))*cl(q.l*1.8),q.p*.08,.95)}
if(tr>0){her();streams.forEach((L,i)=>{for(const m of[2,4,6]){const w=Math.sin(b*11+i*2.1+m*1.7);if(w>.1)glint(L[m][0],L[m][1],24*w*tr,0,1)}})}
vign(.6)}
else{NX.lod(1); // 10. Back to back, then her painting
once('col',10.55,()=>{sfx.bloom();flash=1.1;shake=.9;emit(30,260,60,200)});if(s<9.35)return;const u=cl((s-9.35)/(END-9.35)),w=cl((s-10.58)/1.05),b=two(s);if(Math.random()<.5)emit(1,260,20,180);
const e=1-Math.pow(1-u,2.2),fit=Math.min(W/1560,H*.8/1330),z=mix(endZ(T0),T0?W/1560:fit,e),fy=T0?mix(560,590,e):mix(412,396,e),fr=()=>at2(mix(750,760,e),fy,z,0),sw=Math.sin(b*2.2)*.16,foot=()=>parapet(fr);
cam.r=0;cam.z=1;if(w<1){back(dusk,-15-4*u,1.2);veil('#dff6ff',flash*.35);if(s>10.5&&s<11.1){aim(0,-1,1);once('st',10.52,()=>{strike(1.3,-2.2,1,-.2,1.6);strike(-1.2,-2.3,-.9,-.3,1.3)});drawStrikes()}
const calm=1-ss((b-10.05)/.35);lit(()=>{fr();g.translate(-16,-88);g.scale(1.05,1.05);hisBust({crane:1,head:.42,turn:1,arm:-1,fire:1,lag:sw,smirk:.8*calm,brow:.5*calm,open:.7,lx:.72,ly:.05,flames:()=>crown(1)})},am,1,.7);fr();{const p=local(PT.t),w=[p[0]+DOWN[0],p[1]+DOWN[1]],e=limbOf(p,w,1);wrist(e,w,1);letGo(w,1.45);BEND=.18}let HW=null,HE=null;lit(()=>{fr();herBust({sw:.35,armFn:()=>{g.save();fr();const p=local(PT.h);HW=[p[0]+UPW[0],p[1]+UPW[1]];HE=limbOf(p,HW);BEND=.18;fillP(oval(p[0]-22,p[1]-1,34,36),VT);g.restore()},smirk:.9*calm,brow:.6*calm,open:.68,dir:[.16*Math.sin(b*1.6),1],wind:.12,yaw:.1*calm,lx:.15*calm})},cy,-1,.7);fr();wrist(HE,HW);openHand(HW,0);handSpark(.95,7);foot()}
const hers=()=>{back(dawn,-24*u,1.16+.03*u);fr();him({fire:1,full:1,glow:.55,lag:sw});handSpark(.75);foot()};if(w>=1)hers();else if(w>0)paintIn(w,hers);fr();drawEmbers();vign(.5)}
g.globalCompositeOperation='source-over';g.setTransform(D,0,0,D,0,0);
veil('#eafbff',Math.max(0,flash-.85)*2);if(!T0){g.fillStyle='#020309';const bar=Math.max(H*.055,Math.min(H*.115,(H-W/2.3)/2));g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar+1)}veil('#020309',1-s/.4)};
// Slow device? Draw fewer pixels so it stays smooth.
let pace=.016,eased=0;
const frame=now=>{if(!alive)return;const raw=(now-(last||now))/1000;let dt=Math.min(.06,raw);last=now;if(raw>0&&raw<.3)pace=pace*.9+raw*.1;if(pace>.029&&s-eased>.5&&D>.6){D=Math.max(.6,D*.74);eased=s;pace=.018;for(const c of[cv,fig,rim]){c.width=W*D;c.height=H*D}}if(s<.02&&TOWN.b&&ac?.state==='running'&&SCORE===null&&now-(frame.t1??=now)<3500){last=0;raf=requestAnimationFrame(frame);return}if(s<.02&&!(TOWN.a&&TOWN.b)){if(!TOWN.a)TOWN.a=townPic(NIGHT);else{TOWN.b=townPic(EMB);TOWN.c=wall();try{g=screen;dawn&&g.drawImage(dawn,0,0);for(const k in ART)ART[k]?.complete&&g.drawImage(ART[k],0,0)}catch{}g.setTransform(1,0,0,1,0,0);g.fillStyle='#020309';g.fillRect(0,0,cv.width,cv.height)}last=0;raf=requestAnimationFrame(frame);return}if(ART.glow.complete&&ART.full.complete||now-(frame.t0??=now)>4000){if(SCORE&&!MUS&&ac?.state==='running')music(tt);if(MUS){const e=AC.currentTime-MUS.t-tt;dt=Math.max(0,Math.min(.3,Math.abs(e)>.3?e:dt+(e-dt)*.25))}tt+=dt;const z=warp(tt);dt=Math.max(0,z-s);s=z}draw(dt);if(s>=END+LATE)return done();raf=requestAnimationFrame(frame)};
if(window.introTest)window.introBust=fn=>{g=screen;g.setTransform(1,0,0,1,0,0);g.fillStyle='#101a34';g.fillRect(0,0,W,H);cam.sx=cam.sy=0;fn({g,lit,her:herBust,his:hisBust,at2,W,H})};if(window.introTest)window.introStep=d=>{if(!TOWN.a){TOWN.a=townPic(NIGHT);TOWN.b=townPic(EMB);TOWN.c=wall()}if(!d)return draw(0),s;tt+=d;const z=warp(tt);d=z-s;s=z;draw(d);return s};else raf=requestAnimationFrame(frame)};
if(!window.introWait)window.playIntro()}
