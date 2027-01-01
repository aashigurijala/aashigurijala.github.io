// Turns a Word or text file into plain post text, in the browser. Nothing is sent anywhere.
window.Piece=(()=>{
const esc=s=>s.replace(/([*_\\])/g,'\\$1');
const mammoth=src=>window.mammoth?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
const wrap=(t,m)=>{const x=t.match(/^(\s*)([\s\S]*?)(\s*)$/);return x[2]?x[1]+m+x[2]+m+x[3]:t};
const inline=n=>[...n.childNodes].map(c=>c.nodeType===3?esc(c.data):c.nodeType!==1?'':c.tagName==='BR'?'\n':c.tagName==='EM'?wrap(inline(c),'*'):c.tagName==='STRONG'?wrap(inline(c),'**'):inline(c)).join('');
const blocks=n=>[...n.children].flatMap(c=>{
  if(/^H[1-6]$/.test(c.tagName))return[{h:c.tagName==='H1'?1:2,t:inline(c).replace(/\*\*/g,'').trim()}];
  if(c.tagName==='P'){const t=inline(c).trim();return[{t:/^[\\*#~\-–—•\s]+$/.test(t)&&t?'***':t}]}
  if(/^[UO]L$/.test(c.tagName))return[{t:[...c.children].map((l,i)=>(c.tagName==='UL'?'- ':i+1+'. ')+inline(l).trim()).join('\n')}];
  return blocks(c)}).filter(b=>b.t);
async function read(file,src){
  const name=file.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim(),ext=file.name.split('.').pop().toLowerCase();
  if(ext==='txt'||ext==='md'){const t=(await file.text()).replace(/\r\n?/g,'\n').trim();return{title:name,text:ext==='txt'?esc(t):t,images:0}}
  if(ext!=='docx')throw Error('type');
  await mammoth(src);let images=0;
  const r=await window.mammoth.convertToHtml({arrayBuffer:await file.arrayBuffer()},{styleMap:["p[style-name='Title'] => h1:fresh"],convertImage:window.mammoth.images.imgElement(async()=>{images++;return{src:''}})});
  const b=blocks(new DOMParser().parseFromString(r.value,'text/html').body);
  let title=name;if(b[0]?.h===1)title=b.shift().t.replace(/\\(.)/g,'$1').replace(/\*/g,'');
  return{title,images,text:b.map(x=>(x.h?'## ':'')+x.t).join('\n\n')}}
const span=(s,into)=>{let i=0;for(const m of s.matchAll(/\\([\s\S])|\*\*((?:\\[\s\S]|[^\\])+?)\*\*(?!\*)|\*((?:\\[\s\S]|[^*\\])+?)\*/g)){into.append(s.slice(i,m.index));i=m.index+m[0].length;
  if(m[1]!=null)into.append(m[1]);else{const e=document.createElement(m[2]!=null?'strong':'em');span(m[2]??m[3],e);into.append(e)}}into.append(s.slice(i));return into};
const render=t=>t.split(/\n\s*\n/).filter(x=>x.trim()).map(x=>{x=x.trim();
  if(x==='***')return document.createElement('hr');
  const h=/^#{1,6} /.test(x),e=document.createElement(h?'h2':'p');e.style.whiteSpace='pre-line';return span(h?x.replace(/^#+ /,''):x,e)});
const plain=t=>{const d=document.createElement('div');render(t).forEach(e=>d.append(e,' '));return d.textContent.replace(/\s+/g,' ').trim()};
// Fills a title box and a text box from a chosen file
const pick=(input,title,body,msg,src)=>input.addEventListener('change',async()=>{const f=input.files[0];if(!f)return;msg.textContent='Reading your file…';
  try{const p=await read(f,src);if(!p.text)throw Error('empty');if(body.value.trim()&&!confirm('Replace the text already in the box?')){msg.textContent='';input.value='';return}
    title.value=p.title;body.value=p.text;msg.textContent='Your piece is ready. Read it over, then post it.'+(p.images?' Pictures inside the file were left out.':'')}
  catch(e){msg.textContent=e.message==='type'?'That kind of file won’t open here. Save it as a Word document (.docx) and choose it again.':e.message==='empty'?'That file has no text in it. Choose another one.':'That file couldn’t be read. Save it again as a Word document (.docx), or paste the text below.'}
  input.value=''});
return{read,render,plain,pick}})();
