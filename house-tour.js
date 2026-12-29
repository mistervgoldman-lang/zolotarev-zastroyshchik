(()=>{
const a=document.getElementById('hotspot-photo'),img=a.querySelector('img')
a.href='/zolotarev-zastroyshchik/dom23/?zone=0#walk'
const bathOptions=document.getElementById('bath-options')
function selectBath(shower){
 const name=shower?'Душевая кабина 900 × 900 мм':'Ванна и раковина'
 img.src=shower?'/zolotarev-zastroyshchik/dom23/shower.jpg?v=6':'/zolotarev-zastroyshchik/dom23/bath.jpg?v=6'
 img.alt=name
 a.href='/zolotarev-zastroyshchik/dom23/?zone='+(shower?5:2)+'#walk'
 a.setAttribute('aria-label','Открыть в 3D · '+name)
 bathOptions.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===Number(shower))))
}
bathOptions.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>selectBath(j===1))
const views=['kitchen101','bedroom','bath','storage','yard']
document.querySelectorAll('[data-hotspot]').forEach(btn=>{
 const i=Number(btn.dataset.hotspot)
 const update=()=>{
 btn.setAttribute('aria-pressed',String(btn.classList.contains('active')))
 if(!btn.classList.contains('active'))return
 bathOptions.hidden=i!==2
 if(i===2){selectBath(false);return}
 img.src='/zolotarev-zastroyshchik/dom23/'+views[i]+'.jpg?v=6'
 img.alt=btn.getAttribute('aria-label').replace('Показать описание: ','')
 a.href='/zolotarev-zastroyshchik/dom23/?zone='+i+'#walk'
 a.setAttribute('aria-label','Открыть в 3D · '+img.alt)
 }
 new MutationObserver(update).observe(btn,{attributes:true,attributeFilter:['class']})
 btn.addEventListener('click',update)
 update()
})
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
 frame.src=new URL('/zolotarev-zastroyshchik/dom23/?tour=4#walk',base).href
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
