// Hover, tap or press a character's mask or name and it changes to their hero name, letter by letter.
document.querySelectorAll('.alias').forEach(b=>{
  const split=s=>window.Intl?.Segmenter?[...new Intl.Segmenter('te').segment(s)].map(x=>x.segment):[...s],name=split(b.dataset.name),alt=split(b.dataset.alt),out=b.querySelector('[data-letters]');let timers=[],on=false;
  const cells=Array.from({length:Math.max(name.length,alt.length)},(_,i)=>{const s=document.createElement('span');s.textContent=name[i]||'';return s});
  out.replaceChildren(...cells);
  const go=v=>{if(v===on)return;on=v;timers.forEach(clearTimeout);const w=v?alt:name;b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);
    timers=cells.map((s,i)=>setTimeout(()=>{s.textContent=w[i]||'';s.classList.toggle('lit',v);s.classList.remove('turn');void s.offsetWidth;s.classList.add('turn')},i*60))};
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')go(true)});
  b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')go(false)});
  b.addEventListener('click',e=>{if(e.pointerType!=='mouse')go(!on)});
});
