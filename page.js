import {lioDraw} from './lio.js'

const $ = (s,node=document) => node.querySelector(s)
const all = (s,node=document) => [...node.querySelectorAll(s)]
const setText = (s,t) => { $(s).textContent=t }
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const narrow = matchMedia('(max-width: 1020px)')
const topBar = $('.top'), menu = $('#menu')
const navigation = open => {
  topBar.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
}
menu.hidden=false
menu.onclick=e=>{
  const open=!topBar.classList.contains('open')
  navigation(open)
  if(open && e.detail===0) $('#navegacao a').focus()
}
document.addEventListener('click',e=>{
  if (!menu.contains(e.target)) navigation(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && topBar.classList.contains('open')) {
    navigation(false)
    menu.focus()
  }
})
document.addEventListener('focusin',e=>{
  if(!topBar.contains(e.target)) navigation(false)
})
narrow.addEventListener('change',()=>navigation(false))

// The same gestures appear on the dashboard, the storefront and both films.
const skin = new Image()
const actors = all('canvas[data-actor]')
const pause = $('.pause')
let paused=false
const still = () => reduce.matches || paused
const actorState = new Map(actors.map(canvas=>[canvas,{on:false,begin:0,last:0}]))
function draw(canvas,now){
  const a=actorState.get(canvas)
  if(!skin.complete || !skin.naturalWidth) return
  if(!a.begin) a.begin=now
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  ctx.setTransform(canvas.width/320,0,0,canvas.height/320,0,0)
  const time=still()?1.18:(now-a.begin)/1000
  lioDraw(ctx,skin,canvas.dataset.actor,time,{x:-.47+.4*Math.sin(time*1.7),y:.16},still())
  a.last=now
}
let frame
function animate(now){
  let active=false
  for (const [canvas,a] of actorState) if(a.on) {
    if (still() || now-a.last>=32) draw(canvas,now)
    active=true
  }
  if(!still() && active && !document.hidden) frame=requestAnimationFrame(animate)
}
function refresh(){
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(animate)
}
const observe=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries) actorState.get(target).on=isIntersecting
  refresh()
})
actors.forEach(actor=>observe.observe(actor))
skin.onload=refresh
skin.src='/assets/lio.webp'
function manageMotion(){
  pause.hidden=reduce.matches
  pause.setAttribute('aria-label',paused?'Retomar o Lio':'Pausar o Lio')
  document.documentElement.classList.toggle('stopped',paused)
  refresh()
}
pause.onclick=()=>{paused=!paused;manageMotion()}
reduce.addEventListener('change',manageMotion)
document.addEventListener('visibilitychange',manageMotion)
manageMotion()

// Only attach a movie once it reaches the viewport. A short scroll away
// pauses it in place. A pause made on the controls belongs to the viewer.
const phone=matchMedia('(max-width:680px)')
function setupFilm(container) {
  const video=$('video',container)
  const retry=$('.retry',container), direct=$('.direct',container)
  let inside=false, manualPause=false, pausedByPage=false
  const visible=()=>inside&&!document.hidden&&!document.querySelector('dialog[open]')
  const sizePoster=()=>{
    if(video.hasAttribute('src'))return
    if(phone.matches)video.poster=video.dataset.cover
    else video.poster=video.dataset.cover.replace('-m-poster','-poster')
  }
  sizePoster()
  phone.addEventListener('change',sizePoster)
  function start(){
    if(!video.hasAttribute('src')){
      // WebKit can otherwise restart native autoplay after a manual pause.
      video.autoplay=false
      video.muted=true
      video.playsInline=true
      container.dataset.layout=phone.matches?'phone':'wide'
      video.src=phone.matches?video.dataset.phone:video.dataset.wide
      direct.href=video.src
    }
    if(!video.paused)return
    video.play().catch(error=>{
      if(error.name!=='AbortError'&&visible()&&!video.error)retry.hidden=false
    })
  }
  function update(){
    if(visible()){
      if(!manualPause)start()
    }else if(!video.paused&&!document.fullscreenElement&&!video.webkitDisplayingFullscreen){
      pausedByPage=true
      video.pause()
    }
  }
  video.addEventListener('play',()=>{
    retry.hidden=true
    manualPause=false
  })
  video.addEventListener('pause',()=>{
    // The native player can resume before the intersection callback in WebKit.
    // Look at the actual frame when the viewer uses the pause control.
    const rect=video.getBoundingClientRect()
    if(!pausedByPage&&!document.hidden&&!video.ended&&rect.top<innerHeight&&rect.bottom>60)manualPause=true
    pausedByPage=false
  })
  video.addEventListener('error',()=>{
    direct.hidden=false
    retry.hidden=true
  })
  retry.onclick=()=>{manualPause=false;start()}
  video.addEventListener('loadedmetadata',()=>{if(!visible())update()})
  document.addEventListener('visibilitychange',update)
  document.addEventListener('fullscreenchange',update)
  document.addEventListener('zoom-toggle',update)
  new IntersectionObserver(([entry])=>{
    inside=entry.isIntersecting && entry.intersectionRatio>=.18
    update()
  },{threshold:[0,.18],rootMargin:'-60px 0px 0px 0px'}).observe(video)
}
all('.cinema').forEach(setupFilm)

// Keep the demonstration out of the reading flow until someone asks to see it.
const shot=$('#screen-shot'), choose=$('#choose')
const screens=[...choose.options]
const openTour=$('#explore'), tour=$('#tour')
function selectScreen(index){
  choose.selectedIndex=(index+screens.length)%screens.length
  const {value, textContent, dataset}=screens[choose.selectedIndex]
  shot.alt='Lojario · '+textContent
  $('.showcase source').srcset='/assets/celular/'+value+'.webp'
  shot.src='/assets/telas/'+value+'.webp'
  setText('.caption',dataset.copy)
}
openTour.hidden=false
openTour.onclick=()=>{
  const opening=tour.hidden
  if(opening&&!shot.hasAttribute('src'))selectScreen(choose.selectedIndex)
  tour.hidden=!opening
  openTour.setAttribute('aria-expanded',String(opening))
  $('span',openTour).textContent=opening?'Fechar as telas':'Ver as telas da Lojario'
  if(opening) {
    openTour.scrollIntoView({block:'start'})
    choose.focus({preventScroll:true})
  }
}
choose.onchange=()=>selectScreen(choose.selectedIndex)
$('.next').onclick=()=>selectScreen(choose.selectedIndex+1)
$('.prev').onclick=()=>selectScreen(choose.selectedIndex-1)

for(const link of all('a[href^="#"]')){
  const target=document.getElementById(link.hash.slice(1))
  if(target?.matches('details'))link.addEventListener('click',()=>{target.open=true})
}
function openLinkedQuestion(){
  const question=document.getElementById(location.hash.slice(1))
  if(question?.matches('details'))question.open=true
}
window.addEventListener('hashchange',openLinkedQuestion)
openLinkedQuestion()

const zoom=$('#zoom')
function preview(source,title) {
  const img=$('img',zoom)
  img.src=phone.matches?$('.showcase source').srcset:source.src
  img.alt=source.alt
  setText('#zoom-title',title)
  if(!zoom.showModal){location.href=img.src;return}
  zoom.showModal()
  $('.zoom-pane').scrollTo(0,0)
  document.dispatchEvent(new Event('zoom-toggle'))
}
zoom.onclose=()=>document.dispatchEvent(new Event('zoom-toggle'))
$('.showcase .screen').onclick=()=>preview(shot,screens[choose.selectedIndex].textContent)
$('.dismiss',zoom).onclick=()=>zoom.close()
zoom.addEventListener('click',e=>{
  if(e.target!==zoom)return
  const box=zoom.getBoundingClientRect()
  if(e.clientX<box.left||e.clientY<box.top||e.clientX>box.right||e.clientY>box.bottom)zoom.close()
})

const aliases={'#seu-time':'equipe','#ia':'lio','#planos':'preco','#telas':'sistema','#como-funciona':'vsl','#gestao':'sistema','#equipe-ia':'lio','#precos':'preco'}
if(Object.hasOwn(aliases,location.hash))document.getElementById(aliases[location.hash]).scrollIntoView()
