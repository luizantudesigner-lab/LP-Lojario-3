const {strict:assert}=require('node:assert')
const browsers=require('playwright')
const browserName=process.argv[2]||'chromium',url=process.env.SITE||'http://127.0.0.1:3000'
const errors=[]
async function testPage(browser,width,reduced=true,interact=true){
 const height=width<500?844:900
 const p=await browser.newPage({viewport:{width,height},reducedMotion:reduced?'reduce':'no-preference'})
 const requests=[]
 p.on('pageerror',e=>{errors.push([width,e.message])})
 p.on('response',r=>{if(r.status()>=400)errors.push([width,r.status(),r.url()])})
 p.on('request',q=>requests.push(q.url()))
 p.setDefaultTimeout(browserName==='webkit'?50000:14000)
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForFunction(()=>!document.querySelector('#menu').hidden)
 assert.equal(requests.filter(v=>v.includes('.mp4')).length,0)
 const $=s=>p.locator(s)
 async function measure(state){
   const bad=await p.evaluate(()=>{
    const list=[...document.querySelectorAll('.top,.intro,.plan,.cta-line,.caption,.amount,.plan li,.plan .button,.lead,.conditions p,.nav-end,footer,summary,.cinema,.film-frame,.select-line,.together,.benefits,h1,h2,h3,.over,p,.brand')].filter(e=>e.clientWidth)
    return [document.body.scrollWidth-innerWidth,...list.filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>[e.className||e.tagName,e.scrollWidth-e.clientWidth])]
   })
   if(bad.length>1||bad[0]>0)errors.push([width,state,bad])
 }
 await measure('initial')
 if(!interact){await p.close();return}
 const supports=await $('video').first().evaluate(v=>!!v.canPlayType('video/mp4; codecs="avc1.64001f"'))
 // Scroll into view without first unlocking playback with a gesture.
 for(const [key,duration,slug] of [['loja',86,'sua-loja-em-ordem'],['lio',56,'um-motivo-para-voltar']]){
   const movie=$('[data-film='+key+']'),video=movie.locator('video')
   const center=v=>v.scrollIntoView({block:'center',behavior:'instant'})
   await video.evaluate(center)
   const expected='/videos/'+slug+(width<=680?'-m':'')+'.mp4'
   await p.waitForFunction(fn=>[...document.querySelectorAll('video')].some(v=>v.src.endsWith(fn)),expected)
   if(key==='loja')assert(!requests.some(u=>u.endsWith('um-motivo-para-voltar.mp4')||u.endsWith('um-motivo-para-voltar-m.mp4')))
   if(supports){
     await p.waitForFunction(k=>{const v=document.querySelector('[data-film='+k+'] video');return !v.paused&&v.currentTime>.1&&v.muted&&v.playsInline&&v.loop},key)
     assert.equal(Math.round(await video.evaluate(v=>v.duration)),duration)
     await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
     await p.waitForFunction(()=>[...document.querySelectorAll('video')].every(v=>v.paused))
     const before=await video.evaluate(v=>v.currentTime)
     await video.evaluate(center)
     await p.waitForFunction(([k,time])=>{const v=document.querySelector('[data-film='+k+'] video');return !v.paused&&v.currentTime>time+.08},[key,before])
     await video.evaluate(v=>v.pause())
     await p.waitForTimeout(120)
     await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));await p.waitForTimeout(170)
     await video.evaluate(center);await p.waitForTimeout(180)
     assert(await video.evaluate(v=>v.paused),'Manual pause was lost')
   }else{
     console.log('engine lacks H.264',key)
     await movie.locator('.direct').waitFor({state:'visible'})
   }
   await movie.locator('summary').click()
   assert.equal(await movie.locator('.transcript p').count(),key==='loja'?5:3)
   await movie.locator('summary').click()
 }
 await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
 await $('a.play').click()
 assert.equal(new URL(p.url()).hash,'#vsl')
 await p.waitForFunction(()=>document.querySelector('video').getBoundingClientRect().top<120)
 const snap=await $('video').first().boundingBox()
 assert(snap.y>48&&snap.y+snap.height<height+8,'Video is clipped '+JSON.stringify(snap))

 if(width<=1020){
  await $('#menu').click()
  assert.equal(await $('#navegacao').isVisible(),true)
  await p.keyboard.press('Escape')
  assert.equal(await $('#navegacao').isVisible(),false)
  await $('#menu').focus();await p.keyboard.press('Enter')
  assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('href')),'#vsl')
  await $('#navegacao a[href="#sistema"]').click()
  assert.equal(await $('#navegacao').isVisible(),false)
 }
 if(!reduced){
   await $('.pause').click()
   assert(await p.evaluate(()=>document.documentElement.classList.contains('stopped')))
   await $('.pause').click()
   assert(!(await p.evaluate(()=>document.documentElement.classList.contains('stopped'))))
 }else assert(await $('.pause').isHidden())
 assert(await $('#tour').isHidden())
 assert.equal(await $('#screen-shot').getAttribute('src'),null)
 assert(!requests.some(v=>/\/assets\/(telas|celular)\//.test(v)))
 await $('#explore').click()
 await $('#tour').waitFor({state:'visible'})
 assert.equal(await $('#explore').getAttribute('aria-expanded'),'true')
 const shot=$('#screen-shot')
 const filenames=await $('#choose option').evaluateAll(list=>list.map(o=>o.value))
 await shot.scrollIntoViewIfNeeded()
 assert.equal(filenames.length,24)
 for (const f of filenames){
   await $('#choose').selectOption(f)
   const path='/assets/'+(width<=680?'celular':'telas')+'/'+f+'.webp'
   await p.waitForFunction(fn=>{
     const img=document.getElementById('screen-shot')
     return img.complete && img.naturalWidth>0 && img.currentSrc.endsWith(fn)
   },path)
   assert((await $('.caption').textContent()).length>30)
   assert.equal(await $('#choose').inputValue(),f)
 }
 await $('.next').click()
 assert.equal(await $('#choose').inputValue(),filenames[0])
 await $('.prev').click()
 assert.equal(await $('#choose').inputValue(),filenames.at(-1))
 await measure('expanded')
 await $('.screen').click()
 await $('#zoom[open]').waitFor()
 assert.equal(await $('#zoom-title').innerText(),'Ajuda passo a passo')
 await p.keyboard.press('Escape')
 await $('#zoom').waitFor({state:'hidden'})
 await $('#explore').click()
 assert(await $('#tour').isHidden())
 for (const id of ['acessos','limites']){
   await $('a[href="#'+id+'"]').click()
   await $('#'+id+'[open]').waitFor()
   await $('#'+id+' summary').click()
 }
 const rows=$('#faq summary')
 assert.equal(await rows.count(),9)
 for(let i=0;i<await rows.count();i++)await rows.nth(i).click()
 assert.equal(await $('#faq [open]').count(),9)
 await measure('faq')
 assert.equal(await $('.plan-grid a').count(),3)
 for (const slug of ['essencial','pro','intelligence']){
  assert.equal(await $('#plano-'+slug+' a').getAttribute('href'),'https://painel.lojario.com/checkout?plano='+slug)
 }
 assert(!requests.some(u=>u.startsWith('https://painel.lojario.com')))
 console.log(width,reduced?'reduced':'motion','complete',requests.filter(v=>v.includes('.mp4')).length,'video requests')
 await p.close()
}
;(async()=>{
 const options=process.env.BROWSER_PATH?{executablePath:process.env.BROWSER_PATH}:{}
 const browser=await browsers[browserName].launch(options)
 try{
 if(!process.env.FAST&&browserName==='chromium')for(const w of [320,360,375,410,411,428,640,680,681,740,741,767,820,900,901,1020,1021,1080,1200,1280,1366,1920])await testPage(browser,w,true,false)
 for(const w of process.env.FAST?[390]:browserName==='chromium'?[390,1440,320,768]:[390,1366])await testPage(browser,w)
 if(!process.env.FAST&&browserName==='chromium')for(const w of [1280,390])await testPage(browser,w,false)
 }finally{await browser.close();console.log(browserName,JSON.stringify(errors))}
 if(errors.length)process.exitCode=1
})().catch(e=>{console.error(e);process.exit(1)})
