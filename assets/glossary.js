// Each word lights its own star. Clicking a star finds its word and keeps it lit.
document.querySelectorAll('.sky').forEach(s=>{
const stars=s.querySelectorAll('.map .star'),words=[...s.querySelectorAll('.word')];let pin=-1;
const show=n=>words.forEach((w,j)=>{w.classList.toggle('on',j===n);stars[j]?.classList.toggle('on',j===n)});
const watch=(el,i)=>{el.addEventListener('pointerenter',()=>show(i));el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')show(pin)})};
words.forEach((w,i)=>watch(w,i));
stars.forEach((t,i)=>{if(!words[i])return;watch(t,i);
t.addEventListener('click',()=>{pin=i;show(i);words[i].scrollIntoView({block:'center'})})})});
