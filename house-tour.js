(()=>{
const rooms=[
 ['Кухня-гостиная','29,52','Из гостиной можно выйти во двор. Вдоль двух стен кухни расположены рабочие поверхности, у окна стоит обеденный стол.',[[0,'Гостиная'],[7,'Кухня'],[20,'Столовая']],'M801 111H1118V805H845V393H801Z'],
 ['Спальня 1','13,39','Двуспальная кровать с прикроватными тумбами. Окно выходит на боковую сторону дома.',[[1,'От двери'],[8,'К окну']],'M135 111H459V393H135Z'],
 ['Спальня 2','13,30','Напротив кровати расположен встроенный шкаф с нишей для телевизора и нижними ящиками.',[[9,'Кровать'],[10,'Шкаф и ТВ']],'M469 111H792V393H469Z'],
 ['Детская','13,01','Письменный стол у окна, выдвижные ящики для учебных принадлежностей и полка для книг. У соседней стены стоит кровать.',[[11,'Рабочее место'],[12,'Кровать']],'M135 530H458V805H135Z'],
 ['Гардеробная','3,59','На открытых полках удобно хранить бельё и коробки. В центральной секции предусмотрена штанга для одежды.',[[3,'От входа'],[13,'От окна']],'M135 402H344V520H135Z'],
 ['Коридор','4,55','Из коридора можно пройти в три спальни, ванную и гардеробную.',[[14,'К гардеробной'],[15,'К холлу']],'M353 402H616V520H353Z'],
 ['Холл','10,53','Справа от входа расположен шкаф с зеркалом до потолка. Из холла можно пройти в кухню-гостиную и спальное крыло.',[[16,'Прихожая'],[17,'От входа']],'M626 402H835V553H751V697H835V805H626Z'],
 ['Гостевой санузел','1,35','Небольшой санузел с умывальником и зеркалом рядом с главным входом.',[[18,'От двери'],[19,'Умывальник']],'M761 563H835V687H761Z'],
 ['Ванная комната','6,00','Ванна и отдельная душевая кабина 900 × 900 мм. Рядом с тумбой под раковиной предусмотрено место для стиральной машины.',[[2,'Ванна'],[5,'Душевая'],[22,'Отделка']],'M468 530H616V805H468Z']
]
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const a=$('#hotspot-photo'),img=a.querySelector('img'),options=$('#room-views'),chooser=$('#room-choice')
const map=$('.map-inner'),label=k=>rooms[k][0]+' · '+rooms[k][1]+' м²'
// Coordinates in the floor plan viewBox. Offset close viewpoints to clear the area labels.
const points={
 0:[1035,318,-145],7:[1062,481,118],20:[950,680,-51],
 1:[395,337,-134],8:[407,218,169],9:[546,338,-46],10:[723,328,-137],
 11:[401,573,125],12:[334,723,-143],3:[299,439,149],13:[175,439,22],
 14:[568,459,-178],15:[399,454,4],16:[674,641,26],17:[683,762,-82],
 18:[798,577,56],19:[798,686,-55],2:[502,563,74],5:[544,736,-76],22:[587,617,46]
}
let current=-1
function highlight(k,zone,on){
 all('[data-room="'+k+'"]').forEach(el=>el.classList.toggle('over',on))
 if(zone!=null)all('[data-view="'+zone+'"]').forEach(el=>el.classList.toggle('over',on))
}
function hover(el,k,zone){
 const paint=on=>highlight(k,zone,on)
 el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')paint(true)})
 el.addEventListener('pointerleave',()=>paint(false))
 el.addEventListener('focus',()=>{if(el.matches(':focus-visible'))paint(true)})
 el.addEventListener('blur',()=>paint(false))
}
function selectAngle(k,index){
 const [zone,name]=rooms[k][3][index]
 img.src='/zolotarev-zastroyshchik/dom23/views/room-'+zone+'.webp?v=10'
 img.alt=rooms[k][0]+' — '+name
 a.href='/zolotarev-zastroyshchik/dom23/?zone='+zone+'#walk'
 a.setAttribute('aria-label','Открыть в 3D · '+img.alt)
 all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.view)===zone))
}
function choose(k,index=0){
 if(current!==k){
  current=k
  chooser.value=String(k)
  all('[data-room]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.room)===k))
  $('#hotspot-title').textContent=label(k)
  $('#hotspot-text').textContent=rooms[k][2]
  options.replaceChildren(...rooms[k][3].map(([zone,name],j)=>{
   const button=document.createElement('button')
   button.type='button';button.textContent=name;button.dataset.view=zone
   button.onclick=()=>selectAngle(k,j)
   hover(button,k,zone)
   return button
  }))
 }
 selectAngle(k,index)
}
function activate(k,el,index=0){
 choose(k,index)
 const modal=el.closest('dialog')
 if(modal){
  all('.over[data-room],.over[data-view]').forEach(x=>x.classList.remove('over'))
  modal.close()
 }
 if(modal||el.closest('.explication')){
  requestAnimationFrame(()=>{map.closest('.hotspot-wrap').scrollIntoView({block:'center',behavior:'instant'});a.focus({preventScroll:true})})
 }
}
function bind(el,k){
 el.dataset.room=k
 el.setAttribute('role','button');el.setAttribute('aria-label',label(k));el.tabIndex=0
 el.addEventListener('click',()=>activate(k,el))
 el.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();activate(k,el)}})
 hover(el,k)
}
function makePin(k,[zone,name],index){
 const pin=document.createElement('button'),[x,y,angle]=points[zone]
 pin.type='button';pin.className='view-pin';pin.dataset.view=zone
 pin.title=rooms[k][0]+' — '+name
 pin.setAttribute('aria-label',pin.title)
 pin.style.left=x/1220*100+'%';pin.style.top=y/950*100+'%'
 pin.style.setProperty('--direction',angle+'deg')
 pin.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 20 12 5 18.5 8 12Z" fill="currentColor"/></svg>'
 pin.onclick=()=>activate(k,pin,index)
 hover(pin,k,zone)
 return pin
}
rooms.forEach((room,k)=>chooser.add(new Option((k+1)+'. '+label(k),k)))
chooser.onchange=()=>choose(Number(chooser.value))
for(const target of all('.map-inner,.zoom-plan')){
 const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg')
 overlay.setAttribute('viewBox','0 0 1220 950')
 overlay.setAttribute('aria-label','Выберите помещение на плане')
 overlay.classList.add('room-overlay')
 target.append(overlay)
 rooms.forEach((room,k)=>{
  const path=document.createElementNS(overlay.namespaceURI,'path')
  path.setAttribute('d',room[4]);bind(path,k);overlay.append(path)
  room[3].forEach((view,j)=>target.append(makePin(k,view,j)))
 })
}
for(const list of all('.explication ol,.plan-viewer-legend ol'))Array.from(list.children).forEach(bind)
choose(0)


const base=new URL('/zolotarev-zastroyshchik/',location.href)
const title=document.title
let box,frame,opener,previousOverflow,watchdog,restoring=false
function prepare(){
 if(frame||restoring)return
 box=document.createElement('div')
 box.id='tourBox';box.hidden=true
 box.innerHTML='<div><strong>Открываем 3D-прогулку…</strong><button type="button">Вернуться на сайт</button></div>'
 box.querySelector('button').onclick=()=>history.back()
 frame=document.createElement('iframe')
 frame.name='tour101';frame.title='Дом 101 · Прогулка в 3D'
 frame.src=new URL('/zolotarev-zastroyshchik/dom23/?tour=10#walk',base).href
 frame.addEventListener('tourload',()=>{
  clearTimeout(watchdog);box.classList.add('loaded')
  if(!box.hidden)frame.focus()
 })
 box.append(frame);document.body.append(box)
}
function openTour(url){
 prepare()
 const zone=url.searchParams.get('zone')
 frame.dataset.zone=zone??'-1'
 frame.dataset.open='yes'
 previousOverflow=document.documentElement.style.overflow
 document.documentElement.style.overflow='hidden'
 box.hidden=false
 document.title='Дом 101 · Прогулка в 3D'
 frame.dispatchEvent(new Event('tourstart'))
 if(box.classList.contains('loaded'))frame.focus()
 else watchdog=setTimeout(()=>{if(box&&!box.hidden&&!box.classList.contains('loaded'))location.replace(url.href)},15000)
}
function leave(){
 if(!box||box.hidden)return
 clearTimeout(watchdog)
 document.documentElement.style.overflow=previousOverflow
 document.title=title
 box.remove();frame=box=null
 restoring=true;opener?.focus({preventScroll:true});restoring=false
}
window.addEventListener('popstate',e=>{
 if(e.state?.house101)openTour(new URL(location.href))
 else leave()
})
const links=document.querySelectorAll('.tour101,#hotspot-photo')
const limited=navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType)
for(const link of links){
 link.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.defaultPrevented)return
  const url=new URL(link.href)
  if(url.origin!==location.origin)return
  e.preventDefault()
  opener=link
  prepare()
  history.pushState({house101:true},'',url.href)
  openTour(url)
 })
 if(!limited)for(const ev of ['pointerenter','focus','touchstart'])link.addEventListener(ev,prepare,{passive:true})
}
if(!limited&&navigator.connection?.effectiveType==='4g')window.addEventListener('load',()=>{
 if(!document.hidden&&!frame)prepare()
},{once:true})

})()

const documentsPanel = document.getElementById('house-documents')
if (documentsPanel) {
  function showDocuments() {
    documentsPanel.open = true
  }
  document.querySelectorAll('a[href="#house-documents"]').forEach(link => link.addEventListener('click',showDocuments))
  if (location.hash === '#house-documents') showDocuments()
  window.addEventListener('hashchange', () => {
    if (location.hash === '#house-documents') showDocuments()
  })
}
