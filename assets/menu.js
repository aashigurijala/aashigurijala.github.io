// The Nakshatra Series menu: opens on hover with a mouse, and on a tap, a click or Enter everywhere else.
for(const m of document.querySelectorAll('nav .drop')){
const b=m.querySelector('button');let hov=0,late;
const open=v=>{clearTimeout(late);m.classList.toggle('open',v);b.setAttribute('aria-expanded',v)};
m.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){if(!m.classList.contains('open'))hov=performance.now();open(true)}});
m.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){clearTimeout(late);late=setTimeout(()=>open(false),180)}});
// a click just after the hover opened it should not shut it again
b.addEventListener('click',()=>{if(performance.now()-hov<600)return;open(!m.classList.contains('open'))});
m.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
m.addEventListener('focusout',e=>{if(e.relatedTarget&&!m.contains(e.relatedTarget))open(false)});
document.addEventListener('pointerdown',e=>{if(!m.contains(e.target))open(false)});
m.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){open(false);b.focus()}})}
