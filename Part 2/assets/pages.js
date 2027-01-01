// Sample chapters: on wide screens the text sits in a two-page book that turns. On phones it simply scrolls.
(()=>{
const T=document.querySelector('.flip');if(!T)return;
const leaf=T.querySelector('.bkleaf'),flow=T.querySelector('.bkflow'),sheet=T.querySelector('.bksheet'),bars=[...document.querySelectorAll('.bkturn')],say=document.querySelector('.bkturn [role=status]');
const wide=matchMedia('(min-width:861px)'),calm=matchMedia('(prefers-reduced-motion:reduce)'),chap=[...T.querySelectorAll('.bkch')];
let step=0,n=1,at=0,busy=false,keep=0;const blank=document.createElement('div');blank.className='bkblank';
const show=()=>{say.textContent=`Pages ${at*2+1} and ${at*2+2} of ${n*2}`;document.querySelector('[data-step="-1"]').disabled=at===0;document.querySelector('[data-step="1"]').disabled=at===n-1;
  const c=chap.findLastIndex(x=>place(x)<=at);document.querySelectorAll('[data-to]').forEach((b,i)=>b.setAttribute('aria-pressed',i===c))};
const place=x=>Math.floor((x.querySelector('header').getBoundingClientRect().left-flow.getBoundingClientRect().left+4)/step);
const fit=()=>{T.classList.toggle('on',wide.matches);bars.forEach(b=>b.hidden=!wide.matches);if(!wide.matches||!leaf.clientWidth)return;
  blank.remove();const gap=parseFloat(getComputedStyle(flow).columnGap),w=leaf.clientWidth;step=w+gap;
  const cols=Math.round((flow.scrollWidth+gap)/(step/2));if(cols%2)flow.append(blank);n=Math.ceil(cols/2);at=Math.min(n-1,Math.round(keep*(n-1)));leaf.scrollLeft=at*step;show()};
const go=k=>{k=Math.max(0,Math.min(n-1,k));if(k===at||busy)return;const d=k>at?1:-1;at=k;keep=n>1?at/(n-1):0;
  if(calm.matches){leaf.scrollLeft=at*step;show();return}
  busy=true;leaf.style.opacity=0;sheet.className='bksheet '+(d>0?'fwd':'back');
  setTimeout(()=>{leaf.scrollLeft=at*step;leaf.style.opacity=1;show()},260);setTimeout(()=>{sheet.className='bksheet';busy=false},620)};
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(at+ +b.dataset.step));
document.querySelectorAll('[data-to]').forEach((b,i)=>b.onclick=()=>go(place(chap[i])));
addEventListener('keydown',e=>{if(!T.classList.contains('on')||!T.offsetWidth||e.altKey||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;
  const r=T.getBoundingClientRect();if(r.bottom<100||r.top>innerHeight-100)return;if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
// Find-in-page can jump the book on its own: settle on the right spread.
let s;leaf.addEventListener('scroll',()=>{clearTimeout(s);s=setTimeout(()=>{if(busy||!step)return;const k=Math.round(leaf.scrollLeft/step);leaf.scrollLeft=k*step;if(k!==at){at=k;keep=n>1?k/(n-1):0;show()}},120)});
new ResizeObserver(fit).observe(T.querySelector('.pages'));wide.addEventListener('change',fit);document.fonts?.ready.then(fit);fit();
})();
