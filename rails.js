'use strict'
// Keep wheel scrolling on the page when a horizontal list is already at its end.
function installRail(nav){
 const wrap=nav.parentElement
 const left=wrap.querySelector('.railPrev'),right=wrap.querySelector('.railNext')
 function syncRail(){
  if(!left)return
  const max=nav.scrollWidth-nav.clientWidth
  const needed=nav.scrollWidth>wrap.clientWidth+1
  wrap.classList.toggle('scrollable',needed)
  left.disabled=nav.scrollLeft<1
  right.disabled=nav.scrollLeft>=max-1
 }
 if(left){
  for(const arrow of [left,right])arrow.addEventListener('click',()=>{
   nav.scrollBy({left:(arrow===left?-1:1)*nav.clientWidth*.76,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  })
  nav.addEventListener('scroll',syncRail,{passive:true})
  new ResizeObserver(()=>{
   syncRail()
   const active=nav.querySelector('[aria-pressed=true]')
   if(active)revealTab(nav,active)
  }).observe(nav)
 }
 nav.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||!nav.clientWidth)return
  const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
  if(!d||(d<0?nav.scrollLeft<1:nav.scrollLeft+nav.clientWidth>=nav.scrollWidth-1))return
  e.preventDefault()
  nav.scrollLeft+=d*(e.deltaMode===1?22:e.deltaMode===2?nav.clientWidth:1)
 },{passive:false})
 let down=null,dragged=false
 nav.addEventListener('pointerdown',e=>{
  dragged=false
  if(e.pointerType!=='mouse'||e.button!==0||nav.scrollWidth<=nav.clientWidth)return
  down={pointer:e.pointerId,x:e.clientX,offset:nav.scrollLeft}
 })
 nav.addEventListener('pointermove',e=>{
  if(!down||down.pointer!==e.pointerId)return
  if(!(e.buttons&1))return stop()
  if(!dragged&&Math.abs(e.clientX-down.x)<5)return
  if(!dragged){
   nav.setPointerCapture(e.pointerId)
   nav.classList.add('dragging')
   dragged=true
  }
  nav.scrollLeft=down.offset+down.x-e.clientX
 })
 function stop(){
  down=null
  nav.classList.remove('dragging')
 }
 nav.addEventListener('pointerleave',()=>{if(!dragged)stop()})
 for(const type of ['pointerup','pointercancel','lostpointercapture'])nav.addEventListener(type,stop)
 nav.addEventListener('click',e=>{
  if(dragged&&e.detail){e.preventDefault();e.stopImmediatePropagation()}
  dragged=false
 },true)
 nav.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  const next=e.key==='Home'?nav.firstElementChild:e.key==='End'?nav.lastElementChild:e.key==='ArrowLeft'?e.target.previousElementSibling:e.target.nextElementSibling
  if(!next)return
  e.preventDefault()
  next.focus({preventScroll:true})
  next.scrollIntoView({block:'nearest',inline:'nearest'})
 })
 return syncRail
}
function revealTab(nav,active){
 const r=nav.getBoundingClientRect(),box=active.getBoundingClientRect()
 if(box.left<r.left-1||box.right>r.right+1)nav.scrollLeft+=box.left-r.left+(box.width-r.width)/2
}
const syncCategories=installRail(document.getElementById('cats'))
const syncTitles=installRail(document.getElementById('techNames'))
function renderTitles(reset){
 const nav=$('#techNames')
 $('#titleRow').hidden=!results.length
 const counts=new Map()
 for(const a of results)counts.set(a.name,(counts.get(a.name)||0)+1)
 nav.innerHTML=results.map(a=>`<button data-action="technique" data-id="${a.id}" title="${code(a.id)} · ${esc(a.en)}">${esc(a.name)}${counts.get(a.name)>1?' <small>'+code(a.id)+'</small>':''}</button>`).join('')
 if(reset)nav.scrollLeft=0
 syncCategories();syncTitles()
}
