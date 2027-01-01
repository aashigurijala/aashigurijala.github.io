// Tap the home page sky to place stars and join them into a constellation.
{
const sky=document.getElementById('sky'),svg=sky.querySelector('.mine'),NS='http://www.w3.org/2000/svg';
const colours=['#fff','#ffcf3f','#4cc9ff','#ff8a6b'];let last=null,n=0;
const add=(tag,attrs)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);svg.append(e)};
sky.addEventListener('click',ev=>{
  if(ev.target.closest('a'))return;
  const b=svg.getBoundingClientRect(),x=ev.clientX-b.left,y=ev.clientY-b.top,r=9+n%3*4,q=r*.18;
  if(last)add('line',{x1:last[0],y1:last[1],x2:x,y2:y,stroke:'#d9bdff','stroke-width':1.5});
  add('path',{d:`M${x} ${y-r}Q${x+q} ${y-q} ${x+r} ${y}Q${x+q} ${y+q} ${x} ${y+r}Q${x-q} ${y+q} ${x-r} ${y}Q${x-q} ${y-q} ${x} ${y-r}Z`,fill:colours[n%4]});
  last=[x,y];n++;
});
}
