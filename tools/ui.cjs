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
 p.setDefaultTimeout(5500)
 await p.goto(url)
 await p.evaluate(()=>document.fonts.ready)
 await p.waitForFunction(()=>!document.querySelector('#menu').hidden)
 assert.equal(requests.filter(v=>v.includes('.mp4')).length,0)
 const $=s=>p.locator(s)
 async function measure(state){
   const bad=await p.evaluate(()=>{
    // Ignore only the ornamental rings outside .handover, checking its content and the viewport instead.
    const list=[...document.querySelectorAll('.top,.q-buttons button,.intro,.plan,.example,.reading,.handover>*,.tabs,.assignment,.product-pair,.story,.math,.choices,.cta-line,.caption,.amount,.report-body,.plan li,.plan .button,.lead,.conditions p,.tabs button, .shortcuts .wrap,.bot, .nav-end,footer,summary,.bubble')]
    return [document.body.scrollWidth-innerWidth,...list.filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>[e.className||e.tagName,e.scrollWidth-e.clientWidth])]
   })
   if(bad.length>1||bad[0]>0)errors.push([width,state,bad])
 }
 await measure('initial')
 if(!interact){await p.close();return}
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
 for(const [i,value] of ['2 dias','68 dias','R$ 8.620','R$ 1.380'].entries()){
   await qs.nth(i).click()
   assert.equal(await $('#metric').innerText(),value)
   await measure('metric'+i)
 }
 await $('.actor').scrollIntoViewIfNeeded()
 await p.waitForFunction(()=>{const c=document.querySelector('.actor');return c.getContext('2d').getImageData(250,205,20,20).data.some(n=>n>0)})
 for(const [key,expected] of [['Home','59,90'],['End','1.437,60']]){
   await $('#qty').press(key)
   assert((await $('#amount').innerText()).includes(expected))
   await measure('slider'+key)
 }
 assert(await $('.intel a.text-link').isVisible())
 for(const [i,s] of (await $('[data-screen]').all()).entries()){
   const key=await s.getAttribute('data-screen')
   await s.click()
   const path='/assets/telas/'+key+(width<=680?'-m':'')+'.webp'
   await p.waitForFunction(path=>{
     const im=document.querySelector('#screen-shot')
     return im.complete&&im.naturalWidth>0&&im.currentSrc.endsWith(path)
   },path)
   assert.equal(await s.getAttribute('aria-pressed'),'true')
   assert.equal(await $('.pager span').innerText(),(i+1)+' / 8')
 }
 await $('.next').click()
 assert.equal(await $('.pager span').innerText(),'1 / 8')
 await $('.prev').click()
 assert.equal(await $('.pager span').innerText(),'8 / 8')
 await $('.screen').click()
 assert(await $('#zoom').isVisible())
 await p.keyboard.press('Escape')
 assert(await $('#zoom').isHidden())
 await $('#equipe a[data-open]').click()
 assert.equal(await $('.pager span').innerText(),'6 / 8')
 for(const i of [1,2,0]){
   await $('#mission').click()
   assert.equal(await $('.handover').getAttribute('data-stage'),String(i))
   assert.equal(await $('.delivered').isVisible(),!!i)
   await measure('mission'+i)
 }
 for(const k of ['loja','lio']){
   await $('a[data-film="'+k+'"]').click()
   assert(await $('#film').isVisible())
   const video=await p.evaluate(async()=>{
    const v=document.querySelector('video')
    for(let i=0;i<65;i++){
     if(v.currentTime>.05||v.error)break
     await new Promise(r=>setTimeout(r,60))
    }
    return {duration:v.duration,played:v.currentTime>0,error:v.error?.message,source:v.src,support:v.canPlayType('video/mp4;codecs="avc1.64001f"')}
   })
   assert(video.source.endsWith(k+'.mp4'))
   if(video.support){if(!(video.played&&Math.abs(video.duration-(k==='loja'?33:25))<.1))errors.push([width,video])}
   else console.log('engine lacks H.264',k)
   await $('#film summary').click()
   assert((await $('#film details p').innerText()).length>140)
   if(k==='lio')await p.keyboard.press('Escape')
   else await $('#film .dismiss').click()
   await p.waitForFunction(()=>!document.querySelector('video').hasAttribute('src'))
 }
 await $('.intro .button').click()
 assert.equal(new URL(p.url()).hash,'#preco')
 const expected=['essencial','pro','intelligence'].map(k=>'https://painel.lojario.com/checkout?plano='+k)
 assert.deepEqual(await $('.plan .button').evaluateAll(bs=>bs.map(n=>n.href)),expected)
 assert.equal(await $('.story .text-link').getAttribute('href'),expected[2])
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
 if(browserName==='chromium')for(const w of [320,360,375,410,411,428,640,680,681,740,741,767,820,900,901,1020,1021,1080,1200,1280,1366,1920])await testPage(browser,w,true,false)
 for(const w of browserName==='chromium'?[390,1440,320,768]:[390,1366])await testPage(browser,w)
 if(browserName==='chromium')for(const w of [1280,390])await testPage(browser,w,false)
 }finally{await browser.close();console.log(browserName,JSON.stringify(errors))}
 if(errors.length)process.exitCode=1
})().catch(e=>{console.error(e);process.exit(1)})
