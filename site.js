const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
function fit(){$('#site').style.zoom=document.documentElement.clientWidth/1440}
fit();addEventListener('resize',fit)
const node=id=>$('[data-node-id="'+id+'"]'), named=name=>$('[data-name="'+name+'"]')
function jump(id){$('#'+id).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
for(const [id,section] of Object.entries({'2:4':'menu','2:9':'tarih','2:10':'kultur','75:39':'kutu','117:205':'menu','117:208':'kultur','2:18':'tarih'})) node(id).onclick=()=>jump(section)
const split=node('2:20')
split.onclick=()=>{
 const on=$('#giris').classList.toggle('split')
 split.querySelector('p').textContent=on?'Katmanları birleştir':'Katmanları ayır'
 split.setAttribute('aria-pressed',on)
}
document.addEventListener('keydown',e=>{if(e.target.matches('a[role=button]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}})
const selector='[data-name^="Hikâye kartı"]'
const cards=[all(selector).map(e=>e.cloneNode(true)),...[2,3,4].map(i=>[...$('#state'+i).content.children])]
function select(i){
 const old=all(selector)
 old.forEach((e,k)=>{
  const next=cards[i][k].cloneNode(true)
  e.replaceWith(next)
  if(i===k&&!matchMedia('(prefers-reduced-motion:reduce)').matches)next.animate([{opacity:.4,scale:.96},{opacity:1,scale:1}],{duration:340})
 })
}
$('#kultur').onclick=e=>{let item=e.target.closest(selector);if(item&&item.tagName==='A')select(all(selector).indexOf(item))}
const strip=$('#galeri'), slots=[...strip.children]
let current=1
function slide(delta){
 current=(current+delta+3)%3
 strip.style.translate=(1-current)*420+'px 0'
 node('I117:212;117:137').textContent=(current+1)+' / 3'
}
named('Önceki kutu').onclick=()=>slide(-1)
named('Sonraki kutu').onclick=()=>slide(1)
let start=null,swiped=false
strip.onpointerdown=e=>{start=e.clientX;swiped=false}
strip.onpointerup=e=>{if(start!==null&&Math.abs(e.clientX-start)>35){swiped=true;slide(e.clientX<start?1:-1)};start=null}
strip.ondragstart=()=>false
const modal=$('dialog')
function show(item,label){
 const img=modal.querySelector('img')
 img.src=item.querySelector('img').src;img.alt=label
 modal.querySelector('p').textContent=label;modal.showModal()
}
slots.forEach(el=>el.onclick=e=>(!swiped||!e.detail)&&show(el,el.querySelector('p').textContent))
all('button[data-name^="Tarihsel fotoğraf"]').forEach(el=>el.onclick=e=>(!swiped||!e.detail)&&show(el,el.dataset.name.split('/ ')[1]))
modal.onclick=()=>modal.close()
$('#ikram button').onclick=e=>e.currentTarget.classList.toggle('serve')
// Keep the single pastry crops identical to the four expanded Figma cards.
cards.forEach((state,i)=>{
 const visual=state[i].querySelector('[data-name^="Hikâye görseli"]').cloneNode(true)
 visual.style.left='0'
 $('#layers [data-name^="Katman '+(i+1)+' ·"]').replaceChildren(visual)
})
node('56:8').dataset.copy=node('56:8').textContent
split.setAttribute('aria-pressed','false')
all('#layers>div[data-name^="Katman "]').forEach(el=>{
 const i=Number(el.dataset.name[7])-1
 el.style.setProperty('--delay',i*65+'ms')
 el.style.setProperty('--stack',(1.5-i)*100+'px')
 el.onclick=()=>{select(i);jump('kultur')}
})
strip.onpointercancel=()=>{start=null}
slots.forEach(el=>{
 const btn=el.querySelector('button')||el.querySelector('div')
 btn.setAttribute('aria-label',el.querySelector('p').textContent)
 if(btn.tagName!=='BUTTON'){btn.tabIndex=0;btn.setAttribute('role','button');btn.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();btn.click()}}}
})
$('#ikram button').setAttribute('aria-label','Kutudan sofraya geçiş')
