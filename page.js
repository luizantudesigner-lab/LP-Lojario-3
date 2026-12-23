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
const notices = all('.notice')
let paused = false
let noticeIndex = 0
let noticeTimer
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
let heroVisible = true
function manageMotion(){
  pause.hidden=reduce.matches
  pause.setAttribute('aria-label',paused?'Retomar animações':'Pausar animações')
  document.documentElement.classList.toggle('stopped',paused)
  clearInterval(noticeTimer)
  if(!still() && heroVisible && !document.hidden) noticeTimer=setInterval(()=>{
    noticeIndex=(noticeIndex+1)%notices.length
    notices.forEach((n,i)=>{n.hidden=i!==noticeIndex})
    $('.signal').dataset.slide=String(noticeIndex)
  },4200)
  refresh()
}
new IntersectionObserver(([entry])=>{
  heroVisible=entry.isIntersecting
  manageMotion()
}).observe($('.hero'))
pause.onclick=()=>{paused=!paused;manageMotion()}
reduce.addEventListener('change',manageMotion)
document.addEventListener('visibilitychange',manageMotion)
manageMotion()

// No remote request is made. Sample quantities stay in the visitor's browser.
const insights=[
  ['Estoque baixo','Camiseta básica M','3 dias',3,'low',
    'Reponha a camiseta M primeiro.',
    'Saíram 36 em 30 dias e restam 3. Nesse ritmo, elas acabam em cerca de 3 dias. Confira o prazo de entrega hoje.'],
  ['Clientes','Desde a última compra','68 dias',7,'people',
    'Vale retomar a conversa com Marina.',
    'Nas quatro visitas, ela levou oito camisetas M. Quando a reposição chegar, pergunte se ela quer provar uma peça.'],
  ['Fechamento','Resultado estimado','R$ 8.620',3,'money',
    'Confira a margem antes de dar desconto.',
    'Dos R$ 32.450 vendidos, saíram R$ 17.300 em produtos, R$ 680 em taxas e R$ 5.850 em despesas. Sobraram 26,6% das vendas.'],
  ['Meta de lucro','Faltam para a meta','R$ 530',9,'trophy',
    'A loja já alcançou 96,5% da meta.',
    'A meta é de R$ 15 mil de lucro operacional. Você chegou a R$ 14.470 depois de descontar o custo das peças e as taxas, antes das despesas.']
]
const problems=all('.q-buttons button')
function readInsight(i) {
  const [status,metricName,metric,bars,gesture,decision,reason]=insights[i]
  problems.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)))
  setText('#status',status)
  setText('#metric-name',metricName)
  setText('#metric',metric)
  setText('#decision',decision)
  setText('#reason',reason)
  $('#bars').replaceChildren(...Array.from({length:10},(_,index)=>{
    const bar=document.createElement('span')
    if(index<bars)bar.className='filled'
    bar.style.animationDelay=index*35+'ms'
    return bar
  }))
  const actor=$('.actor')
  actor.dataset.actor=gesture
  actorState.get(actor).begin=0
  draw(actor,performance.now())
  if(!still()) for(const item of all('.answer, .report-body')) item.animate(
    [{opacity:.55,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:370,easing:'ease-out'})
}
problems.forEach((btn,i)=>{btn.onclick=()=>readInsight(i)})
readInsight(0)

// Only attach a movie once it reaches the viewport. A short scroll away
// pauses it in place. A pause made on the controls belongs to the viewer.
const phone=matchMedia('(max-width:680px)')
function setupFilm(container) {
  const video=$('video',container)
  const retry=$('.retry',container), direct=$('.direct',container)
  const chapters=all('.chapters button',container)
  let inside=false, manualPause=false, pausedByPage=false, active=0, pending=null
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
  const sync=()=>{
    let i=0
    chapters.forEach((b,n)=>{if(+b.dataset.seek<=video.currentTime)i=n})
    if(active===i)return
    active=i
    chapters.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
  }
  video.addEventListener('timeupdate',sync)
  video.addEventListener('loadedmetadata',()=>{
    if(pending!==null){video.currentTime=pending; pending=null}
    if(!visible())update()
  })
  for(const b of all('[data-seek]',container)){
    b.onclick=()=>{
      const at=Number(b.dataset.seek)
      manualPause=false
      video.scrollIntoView({block:'center',behavior:'instant'})
      start()
      if(video.readyState>0) video.currentTime=at
      else pending=at
      if(b.closest('details'))video.focus({preventScroll:true})
      sync()
    }
  }
  document.addEventListener('visibilitychange',update)
  document.addEventListener('fullscreenchange',update)
  document.addEventListener('zoom-toggle',update)
  new IntersectionObserver(([entry])=>{
    inside=entry.isIntersecting && entry.intersectionRatio>=.18
    update()
  },{threshold:[0,.18],rootMargin:'-60px 0px 0px 0px'}).observe(video)
}
all('.cinema').forEach(setupFilm)

// A deterministic example of a size-by-size purchase, with no customer data.
const choices=all('[data-growth]')
function scenario(button) {
  const factor=1+Number(button.dataset.growth)/100
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
  const stock=[18,3,9]
  const demand=[6,36,18].map(q=>Math.ceil(q/2*factor))
  const order=demand.map((q,i)=>Math.max(0,q-stock[i]))
  const quantity=order.reduce((a,b)=>a+b)
  const cost=quantity*40
  const sizes=order.map((n,i)=>n?n+' '+'PMG'[i]:'').filter(Boolean).join(' e ')
  all('#demand td').forEach((td,i)=>td.textContent=demand[i])
  all('#buy td').forEach((td,i)=>td.textContent=order[i])
  setText('#suggest','Peça '+(factor===1?'só ':'')+sizes+' por R$ '+cost+'.')
  setText('#because','Com o pacote ainda faltariam '+(demand[1]-stock[1]-10)+' M e sobrariam '+(stock[0]+10-demand[0])+' P. '+
    (factor===1?'As peças P e G que você tem já cobrem a procura.':'A procura agora passa de 9 para 11 G. As duas extras cobrem essa diferença.'))
  setText('#days',factor===1?'2 dias e meio':'2 dias')
  setText('#saving','R$ '+(1080-cost))
  setText('#draft','Oi! Consegue me entregar '+sizes+' amanhã? São '+quantity+' peças a R$ 40. Confirma os R$ '+cost+' e o valor do frete?')
  setText('#copied','')
}
choices.forEach(b=>b.onclick=()=>scenario(b))
$('#copy-draft').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('#draft').textContent)
    setText('#copied','Texto copiado.')
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('#draft'))
    const selection=getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    setText('#copied','Copie o texto selecionado.')
  }
}


const shot=$('#screen-shot')
const screens=all('[data-screen]')
const next=$('.next'),prev=$('.prev')
let page=0
function selectScreen(index){
  page=(index+screens.length)%screens.length
  const chosen=screens[page]
  const {photo,title,copy}=chosen.dataset
  screens.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===page)))
  $('.showcase source').srcset='/assets/celular/'+photo+'.webp'
  shot.src='/assets/telas/'+photo+'.webp'
  shot.alt='Lojario · '+chosen.textContent.trim()+'. '+title
  setText('.caption h3',title)
  setText('.caption p',copy)
  setText('.pager span',(page+1)+' / '+screens.length)
  if(!still()) shot.animate([{opacity:.4,transform:'scale(1.02)'},{opacity:1,transform:'scale(1)'}],{duration:400,easing:'ease-out'})
}
screens.forEach((btn,i)=>{
  btn.onclick=()=>selectScreen(i)
  btn.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft') {
      e.preventDefault()
      selectScreen(i+(e.key==='ArrowRight'?1:-1))
      screens[page].focus()
    }
  })
})
next.onclick=()=>selectScreen(page+1)
prev.onclick=()=>selectScreen(page-1)
for(const a of all('[data-open]')) a.addEventListener('click',e=>{
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  const index=screens.findIndex(b=>b.dataset.screen===a.dataset.open)
  if(index<0)return
  selectScreen(index)
  if(location.hash!=='#sistema')history.pushState(null,'','#sistema')
  screens[index].focus({preventScroll:true})
  $('.showcase').scrollIntoView({block:'start'})
})

const zoom=$('#zoom')
function preview(source,title) {
  const img=$('img',zoom)
  img.src=source.currentSrc||source.src
  img.alt=source.alt
  setText('#zoom-title',title)
  if(!zoom.showModal){location.href=img.src;return}
  zoom.showModal()
  $('.zoom-pane').scrollTo(0,0)
  document.dispatchEvent(new Event('zoom-toggle'))
}
zoom.onclose=()=>document.dispatchEvent(new Event('zoom-toggle'))
$('.showcase .screen').onclick=()=>preview(shot,screens[page].textContent.trim())
$('.dismiss',zoom).onclick=()=>zoom.close()
zoom.addEventListener('click',e=>{
  if(e.target!==zoom)return
  const box=zoom.getBoundingClientRect()
  if(e.clientX<box.left||e.clientY<box.top||e.clientX>box.right||e.clientY>box.bottom)zoom.close()
})

for(const button of all('.see-team'))button.onclick=()=>{
  const src='/assets/'+(phone.matches?'celular':'telas')+'/'+button.dataset.photo+'.webp'
  const alt=button.textContent.trim()
  preview({src,alt},alt)
}

const steps=all('.shift-step')
let workIndex=0
const workPhoto=$('#work-photo')
const callToAction=['Ver a escala','Criar missões','Entrar como Lucas','Ver a conversa','Conferir o clima','Rever o dia']
function showShift(n) {
  workIndex=(n+steps.length)%steps.length
  steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===workIndex)))
  const step=steps[workIndex]
  const {photo,head,body,tip}=step.dataset
  setText('#work-text h3',head)
  setText('#work-text p',body)
  setText('#work-text p:last-child',tip)
  setText('#work-index',(workIndex+1)+' / '+steps.length)
  $('#next-step').firstChild.nodeValue=callToAction[workIndex]+' '
  $('#work-zoom source').srcset='/assets/celular/'+photo+'.webp'
  workPhoto.src='/assets/telas/'+photo+'.webp'
  workPhoto.alt='Lojario Equipe · '+$('span',step).textContent
  if(!still())for(const item of [workPhoto,$('#work-text')])item.animate(
    [{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
steps.forEach((b,i)=>b.onclick=()=>showShift(i))
$('#next-step').onclick=()=>showShift(workIndex+1)
$('#back-step').onclick=()=>showShift(workIndex-1)
$('#work-zoom').onclick=()=>preview(workPhoto,workPhoto.alt)


const reveal=new IntersectionObserver(entries=>{
  for(const item of entries) if(item.isIntersecting){
    item.target.classList.remove('before')
    reveal.unobserve(item.target)
  }
},{rootMargin:'0px 0px -4% 0px'})
if(!still()) {
  document.documentElement.classList.add('motion-ready')
  for(const part of all('.reveal')){
    if(part.getBoundingClientRect().top<innerHeight)continue
    part.classList.add('before')
    reveal.observe(part)
  }
}
const aliases={'#seu-time':'equipe','#ia':'lio','#planos':'preco','#telas':'sistema','#como-funciona':'sistema','#gestao':'sistema','#equipe-ia':'lio','#precos':'preco'}
if(Object.hasOwn(aliases,location.hash))document.getElementById(aliases[location.hash]).scrollIntoView()
