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
  ['Estoque baixo','Camiseta básica M','2 dias',2,'low',
    'Reponha a camiseta M primeiro.',
    'Saíram 7 em uma semana e restam 2. Se o ritmo continuar, elas acabam em dois dias. Confira o prazo do fornecedor hoje.'],
  ['Clientes','Desde a última compra','68 dias',7,'people',
    'Vale retomar a conversa com Marina.',
    'Ela já comprou 4 vezes e costumava levar camisetas. Confira as peças que ela escolheu antes de sugerir uma novidade.'],
  ['Fechamento','Resultado estimado','R$ 8.620',3,'money',
    'Confira a margem antes de dar desconto.',
    'Dos R$ 32.450 vendidos, saíram R$ 17.300 em produtos, R$ 680 em taxas e R$ 5.850 em despesas. Sobraram 26,6% das vendas.'],
  ['Meta de lucro','Faltam para a meta','R$ 1.380',9,'trophy',
    'Faltam R$ 276 de lucro por dia.',
    'Você chegou a R$ 8.620 da meta de R$ 10 mil. Com 5 dias pela frente, priorize os itens com boa margem que já têm saída.']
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

const slider=$('#qty')
const reais=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})
const simulate=()=>{
  const n=Number(slider.value)
  const value= n===1?'1 boné':n+' bonés'
  setText('#units',value)
  setText('#formula',n+' × R$ 59,90')
  setText('#amount','+ '+reais.format(n*5990/100))
  slider.setAttribute('aria-valuetext',value+' a mais')
}
slider.addEventListener('input',simulate)
simulate()

const shot=$('#screen-shot')
const screens=all('[data-screen]')
const next=$('.next'),prev=$('.prev')
let page=0
function selectScreen(index){
  page=(index+screens.length)%screens.length
  const chosen=screens[page]
  const {screen,title,copy}=chosen.dataset
  screens.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===page)))
  $('.screen source').srcset='/assets/telas/'+screen+'-m.webp'
  shot.src='/assets/telas/'+screen+'.webp'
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

// Real links still open playable films when dialog support is unavailable.
const zoom=$('#zoom'), film=$('#film'), video=$('video')
const filmText={
  loja:['A Lojario em 33 segundos','Uma venda no caixa reduz o estoque de três camisetas M para duas. No ritmo de uma venda por dia, o Lio avisa que restam dois dias. A loja consulta uma cliente que não volta há 68 dias e passa uma tarefa de reposição para a equipe. No fechamento, R$ 32.450 em vendas menos R$ 17.300 em produtos, R$ 680 em taxas e R$ 5.850 em despesas deixam R$ 8.620. O Lio sugere combinar o boné com a camiseta. Dados de exemplo.'],
  lio:['Lojario Intelligence em 25 segundos','O dono pergunta se deve baixar o preço de 24 bonés. Na loja de exemplo, saíram 30 camisetas e dois bonés em 30 dias. O Lio sugere experimentar os dois produtos juntos no provador. A camiseta de R$ 89,90 com o boné de R$ 59,90 sai a R$ 149,80, sem desconto. Se cinco clientes levarem também o boné, são R$ 299,50 em vendas adicionais, antes dos custos.']
}
for(const btn of all('a[data-film]')) btn.addEventListener('click',e=>{
  if(!film.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return
  e.preventDefault()
  const key=btn.dataset.film
  setText('#film-title',filmText[key][0])
  setText('#film details p',filmText[key][1])
  $('#film details').open=false
  $('#film .fallback').href=btn.href
  video.setAttribute('aria-label',filmText[key][0])
  video.poster='/assets/'+key+'-poster.webp'
  video.src=btn.href
  film.showModal()
  video.play().catch(()=>{/* Native controls stay available if autoplay is blocked. */})
})
film.addEventListener('close',()=>{
  video.pause()
  video.removeAttribute('src')
  video.removeAttribute('poster')
  video.load()
})
$('.screen').onclick=()=>{
  const img=$('img',zoom)
  img.src=shot.currentSrc||shot.src
  img.alt=shot.alt
  setText('#zoom-title',screens[page].textContent.trim())
  if(zoom.showModal)zoom.showModal()
  else location.href=img.src
}
for(const dlg of [film,zoom]){
  $('.dismiss',dlg).onclick=()=>dlg.close()
  dlg.addEventListener('click',e=>{
    if (e.target!==dlg) return
    const box=dlg.getBoundingClientRect()
    if (e.clientX<box.left || e.clientY<box.top || e.clientX>box.right || e.clientY>box.bottom) dlg.close()
  })
}

const turn=$('.handover')
const statusLine=$('.delivered',turn)
const mission=$('#mission')
const states=[
  ['Simular envio da missão',''],
  ['Concluir como Lucas','Lucas recebeu a missão no início do turno.'],
  ['Simular de novo','Lucas marcou a missão como concluída às 9h28.']
]
mission.onclick=()=>{
  const i=(Number(turn.dataset.stage)+1)%states.length
  turn.dataset.stage=String(i)
  statusLine.hidden=!i
  setText('#mission span',states[i][0])
  setText('.delivered span',states[i][1])
  if(!still()){
    $('.assignment').animate([{transform:'translateX(0)'},{transform:'translateX(8px) scale(1.022)'},{transform:'translateX(0)'}],{duration:430})
    all('#mission svg')[i].animate([{transform:'translateY(8px) scale(.7)',opacity:0},{transform:'translateY(-3px) scale(1.12)',opacity:1},{transform:'none',opacity:1}],{duration:430})
  }
}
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
const aliases={'#seu-time':'lio','#ia':'lio','#planos':'preco','#telas':'sistema','#como-funciona':'sistema','#gestao':'sistema','#equipe-ia':'lio','#precos':'preco'}
if(Object.hasOwn(aliases,location.hash))document.getElementById(aliases[location.hash]).scrollIntoView()
