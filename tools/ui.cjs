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
 p.setDefaultTimeout(9000)
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForFunction(()=>!document.querySelector('#menu').hidden)
 assert.equal(requests.filter(v=>v.includes('.mp4')).length,0)
 const $=s=>p.locator(s)
 async function measure(state){
   const bad=await p.evaluate(()=>{
    const list=[...document.querySelectorAll('.top,.q-buttons button,.intro,.plan,.reading,.tabs,.choices,.cta-line,.caption,.amount,.report-body,.plan li,.plan .button,.lead,.conditions p,.tabs button,.shortcuts .wrap,.nav-end,footer,summary,.shift-steps,.shift-step,.work-info,.quote,.order,.toggle,.chapters,.chapters button,.cinema,.film-frame,.shift-controls')].filter(e=>e.clientWidth)
    return [document.body.scrollWidth-innerWidth,...list.filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>[e.className||e.tagName,e.scrollWidth-e.clientWidth])]
   })
   if(bad.length>1||bad[0]>0)errors.push([width,state,bad])
 }
 await measure('initial')
 if(!interact){await p.close();return}
 const supports=await $('video').first().evaluate(v=>!!v.canPlayType('video/mp4; codecs="avc1.64001f"'))
 // Scroll into view without first unlocking playback with a gesture.
 for(const [key,duration,slug] of [['loja',208,'da-venda-ao-lucro'],['lio',96,'a-compra-certa']]){
   const movie=$('[data-film='+key+']'),video=movie.locator('video')
   const center=v=>v.scrollIntoView({block:'center',behavior:'instant'})
   await video.evaluate(center)
   const expected='/videos/'+slug+(width<=680?'-m':'')+'.mp4'
   await p.waitForFunction(fn=>[...document.querySelectorAll('video')].some(v=>v.src.endsWith(fn)),expected)
   if(key==='loja')assert(!requests.some(u=>u.endsWith('a-compra-certa.mp4')||u.endsWith('a-compra-certa-m.mp4')))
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
     const last=movie.locator('.chapters button').last()
     const seek=Number(await last.getAttribute('data-seek'))
     await last.click()
     await p.waitForFunction(([k,t])=>{const v=document.querySelector('[data-film='+k+'] video');return !v.paused&&v.currentTime>t},[key,seek])
     assert.equal(await last.getAttribute('aria-pressed'),'true')
   }else{
     console.log('engine lacks H.264',key)
     await movie.locator('.direct').waitFor({state:'visible'})
   }
   await movie.locator('summary').click()
   assert.equal(await movie.locator('li').count(),key==='loja'?26:12)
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
  assert.equal(await p.evaluate(()=>document.activeElement.getAttribute('href')),'#sistema')
  await $('#navegacao a[href="#lio"]').click()
  assert.equal(await $('#navegacao').isVisible(),false)
 }
 if(!reduced){
   await $('.pause').click()
   assert(await p.evaluate(()=>document.documentElement.classList.contains('stopped')))
   await $('.pause').click()
   assert(!(await p.evaluate(()=>document.documentElement.classList.contains('stopped'))))
 }else assert(await $('.pause').isHidden())
 const qs=$('.q-buttons button')
 for(const [i,value] of ['3 dias','68 dias','R$ 8.620','R$ 530'].entries()){
   await qs.nth(i).click()
   assert.equal(await $('#metric').innerText(),value)
   await measure('metric'+i)
 }
 await $('.actor').scrollIntoViewIfNeeded()
 await p.waitForFunction(()=>{const c=document.querySelector('.actor');return c.getContext('2d').getImageData(250,205,20,20).data.some(n=>n>0)})
 for(const [v,msg,qty,amount] of [['20','19 M e 2 G',['0','19','2'],'R$ 240'],['0','15 M',['0','15','0'],'R$ 480']]){
    await $('[data-growth="'+v+'"]').click()
    assert((await $('#draft').innerText()).includes(msg))
    assert.deepEqual(await $('#buy td').allInnerTexts(),qty)
    assert.equal(await $('#saving').innerText(),amount)
    await measure('scenario'+v)
 }
 await $('#copy-draft').click()
 await p.waitForFunction(()=>document.querySelector('#copied').textContent.length>0)
 for(const s of await $('.opportunities summary').all())await s.click()
 for(const [i,s] of (await $('[data-screen]').all()).entries()){
   const key=await s.getAttribute('data-photo')
   await s.click()
   const path='/assets/'+(width<=680?'celular/':'telas/')+key+'.webp'
   await p.waitForFunction(path=>{
     const im=document.querySelector('#screen-shot')
     return im.complete&&im.naturalWidth>0&&im.currentSrc.endsWith(path)
   },path)
   assert.equal(await s.getAttribute('aria-pressed'),'true')
   assert.equal(await $('.pager span').innerText(),(i+1)+' / 15')
 }
 await $('.next').click()
 assert.equal(await $('.pager span').innerText(),'1 / 15')
 await $('.prev').click()
 assert.equal(await $('.pager span').innerText(),'15 / 15')
 await $('.showcase .screen').click()
 assert(await $('#zoom').isVisible())
 await p.keyboard.press('Escape')
 for(const a of await $('[data-open]').all()){
   await a.click()
   assert.equal(await $('[data-screen][aria-pressed=true]').getAttribute('data-screen'),await a.getAttribute('data-open'))
 }
 await $('#work-photo').scrollIntoViewIfNeeded()
 for(const [i,s] of (await $('.shift-step').all()).entries()){
   if(i)await $('#next-step').click()
   await $('#work-photo').scrollIntoViewIfNeeded()
   const path='/assets/'+(width<=680?'celular/':'telas/')+(await s.getAttribute('data-photo'))+'.webp'
   await p.waitForFunction(path=>{const im=document.querySelector('#work-photo');return im.complete&&im.naturalWidth>0&&im.currentSrc.endsWith(path)},path)
   assert.equal(await s.getAttribute('aria-pressed'),'true')
   assert.equal(await $('#work-text h3').innerText(),await s.getAttribute('data-head'))
   await measure('shift'+i)
 }
 await $('#work-zoom').click()
 assert(await $('#zoom').isVisible())
 await $('#zoom .dismiss').click()
 await $('#next-step').click()
 assert.equal(await $('#work-index').innerText(),'1 / 6')
 await $('#back-step').click()
 assert.equal(await $('#work-index').innerText(),'6 / 6')
 await $('.shift-step').nth(2).click()
 assert((await $('#work-text').innerText()).includes('Lucas'))
 for(const s of await $('.team-more details').all()){
   if(!await s.evaluate(n=>n.open))await s.locator('summary').click()
   for(const control of await s.locator('.see-team').all()){
     await control.click()
     const key=await control.getAttribute('data-photo')
     await p.waitForFunction(key=>{
       const im=document.querySelector('#zoom img')
       return im.complete&&im.naturalWidth>0&&im.src.endsWith('/'+key+'.webp')
     },key)
     await $('#zoom .dismiss').click()
   }
 }

 await $('.intro .button').click()
 assert.equal(new URL(p.url()).hash,'#preco')
 const expected=['essencial','pro','intelligence'].map(k=>'https://painel.lojario.com/checkout?plano='+k)
 assert.deepEqual(await $('.plan .button').evaluateAll(bs=>bs.map(n=>n.href)),expected)
 assert.equal(await $('.deal .button').getAttribute('href'),expected[2])
 for(const s of await $('#faq summary').all())await s.click()
 assert.equal(await $('#faq [open]').count(),7)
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
