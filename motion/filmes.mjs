import { lioDraw } from '../lio.js'
import { films } from './story.mjs'

const white='#f8fbff', ink='#061225', blue='#165dff', sky='#78beff', mint='#56ebbe', lime='#bcfa56'
const grey='#c3d1e7', soft='#354d6d', coral='#ff9e83'
const clamp=v=>Math.min(1,Math.max(0,v))
const mix=(a,b,p)=>a+(b-a)*p
const S=v=>clamp(v)**2*(3-2*clamp(v))
const E=v=>1-(1-clamp(v))**4
const B=v=>1+2.52*(clamp(v)-1)**3+1.52*(clamp(v)-1)**2
export function studio(c,img,film,portrait,width) {
 const {story,seconds}=films[film], isAI=film==='lio'
 const W=portrait?900:1600,H=portrait?1125:900,F=width/W,edge=portrait?48:68
 const actor=img.make(630,630),pen=actor.getContext('2d')
 const backgrounds=new Map(),measures=new Map()
 let t,mode,fg,accent,theme,duration
 const phone=portrait
 function at(x,y,z,r,fn,a=1){
  if(z<=0||a<=0)return
  c.save();c.globalAlpha*=clamp(a);c.translate(x,y);c.rotate(r);c.scale(z,z);fn();c.restore()
 }
 function rect(x,y,w,h,r,fill,stroke,lw=2){
  c.beginPath();c.roundRect(x,y,w,h,r)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
 }
 function line(x,y,a,b,col='#5173a5',size=2){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=size;c.lineCap='round';c.stroke()
 }
 function circ(x,y,r,col,stroke,lw=2){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2)
  if(col){c.fillStyle=col;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
 }
 function font(px,w,track){
  c.font=px+'px P'+w;c.letterSpacing=px*track+'px'
 }
 function measure(s){
   const key=c.font+c.letterSpacing+s
   if(!measures.has(key))measures.set(key,c.measureText(s).width)
   return measures.get(key)
 }
 function text(s,x,y,px,col=white,w=800,align='left',limit=1550,tracking=px>=55?-.051:-.026){
  font(px,w,tracking);c.fillStyle=col;c.textBaseline='middle';c.textAlign=align
  const size=measure(s)
  if(size>limit+1) font(Math.floor(px*limit/size),w,tracking)
  c.fillText(s,x,y,limit)
 }
 function mark(x,y,size,full=false){
  at(x,y,size,0,()=>{c.drawImage(img.logo,0,-32,64,64);text('Lojario',76,-2,55,fg,800,'left',187,-.066)
    if(full)text('Intelligence',273,-1,43,fg,600)})
 }
 function lio(pose,x,y,d,dt=t){
  pen.setTransform(actor.width/320,0,0,actor.height/320,0,0)
  lioDraw(pen,img.skin,pose,Math.max(0,dt),{x:-.6+.27*Math.sin(dt*2),y:.28*Math.cos(dt*2)},false)
  c.drawImage(actor,x-d/2,y-d/2,d,d)
 }
 function background(kind){
  if(!backgrounds.has(kind)){
   const surf=img.make(W,H),a=surf.getContext('2d')
   const b=a.createLinearGradient(0,0,W,H)
   const colors={dark:['#040710','#081327'],ice:['#f8fbff','#e5efff'],blue:['#1146d9','#047afe']}[kind]
   b.addColorStop(0,colors[0]);b.addColorStop(1,colors[1]);a.fillStyle=b;a.fillRect(0,0,W,H)
   const glow=(x,y,d,col)=>{const g=a.createRadialGradient(x,y,0,x,y,d);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');a.fillStyle=g;a.fillRect(0,0,W,H)}
   glow(.88*W,H*.8,W*.55,{dark:'#005aff6d',ice:'#95b9ff9b',blue:'#031051cf'}[kind])
   glow(W*.64,-80,630,{dark:'#212e6038',ice:'#ffffffaf',blue:'#4ecbffbf'}[kind])
   backgrounds.set(kind,surf)
  }
  c.drawImage(backgrounds.get(kind),0,0)
 }
 const pi=Math.PI,cos=Math.cos,sin=Math.sin
 const gold='#ffd579', teal='#19c5b0', violet='#b0a3fc'
 function shade(a,b,x=0,y=-100,u=0,v=100){
   const g=c.createLinearGradient(x,y,u,v)
   g.addColorStop(0,a);g.addColorStop(1,b);return g
 }
 function poly(points,fill,stroke=null,w=2){
   c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p)
   c.closePath();c.fillStyle=fill;c.fill()
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 }
 function floor(x=0,y=222,rx=284){
   at(x,y,1,0,()=>{
    c.scale(1,.17)
    const g=c.createRadialGradient(0,0,2,0,0,rx)
    g.addColorStop(0,'#00133487');g.addColorStop(1,'#00133400')
    circ(0,0,rx,g)
   })
 }
 function glint(x,y,r,when,color=white){
   const a=clamp((t-when)/.36)
   if(!a)return
   at(x,y,a*r*(.77+.27*cos(t*3+when)),(1-a)*pi/2,()=>{
     poly([[0,-1],[.21,-.2],[.84,0],[.21,.19],[0,1],[-.18,.2],[-.85,0],[-.19,-.21]],color)
   })
 }
 function stars(){
   for(const [x,y,r,d] of [[-275,-132,23,1.1],[236,-207,28,.83],[258,-160,11,1.12],[-247,-156,9,1.37]]){
     glint(x,y+8*sin(t*1.4+d*4),r,d,theme==='ice'?blue:white)
   }
 }
 function tick(x,y,d,when=1){
   const q=B((t-when)/.46),p=S((t-when-.16)/.39)
   at(x,y,d*q/100,.3*(q-1),()=>{
     circ(0,6,50,'#038c8c');circ(0,0,50,shade('#adffe7','#31e5ba',0,-50,0,50),white,3)
     if(p>0)line(-23,0,-23+16*clamp(p*3),16*clamp(p*3),ink,10)
     if(p>.33)line(-7,16,-7+31*clamp((p-.33)*1.51),16-33*clamp((p-.33)*1.51),ink,10)
   })
 }
 function bag(x,y,z,angle,front=false){
   at(x,y,z,angle,()=>{
     if(!front){
       rect(-134,-91,268,237,15,'#092f9b')
       rect(-62,-196,124,156,62,null,'#144985',17)
       rect(-62,-200,124,156,62,null,'#76c4ff',9)
       rect(-126,-89,252,38,13,'#001958')
     }else{
       poly([[-134,-86],[-93,-54],[153,-54],[133,-86]],'#1436ac')
       poly([[-134,-91],[-161,123],[-124,151],[-92,-55]],shade('#2862dd','#031f70'))
       rect(-125,-62,276,216,16,shade('#408dff','#092fb9',-65,-74,89,160),'#5baeff',3)
       for(const k of [-1,1])circ(k*62+14,-31,10,'#0b347a')
       c.beginPath();c.moveTo(-48,-31);c.bezierCurveTo(-47,70,77,70,76,-31);c.strokeStyle='#051e68';c.lineWidth=13;c.stroke()
       line(-32,76,53,76,white,17);line(-32,108,19,108,'#82ccff',16)
     }
   })
 }
 function garment(x,y,z,angle,col=teal,loose=false){
   at(x,y,z,angle,()=>{
     if(!loose){
       c.beginPath();c.moveTo(0,-76);c.lineTo(0,-99);c.bezierCurveTo(37,-109,10,-145,-8,-130)
       c.quadraticCurveTo(-15,-128,-16,-120);c.strokeStyle='#d2e5fc';c.lineWidth=7;c.stroke()
       line(-79,-45,0,-79,gold,14);line(79,-45,0,-79,gold,14)
     }
     c.beginPath();c.moveTo(-31,-70);c.bezierCurveTo(-25,-26,25,-26,31,-70)
     for(const p of [[76,-57],[114,-5],[79,22],[61,-6],[65,97],[-65,97],[-61,-6],[-79,22],[-114,-5],[-76,-57]]) c.lineTo(...p)
     c.closePath();c.lineJoin='round';c.lineWidth=10;c.strokeStyle=col;c.stroke();c.fillStyle=col;c.fill()
     c.save();c.clip()
     rect(-120,-78,240,190,0,shade('#ffffff55','#061a464b',-25,-85,18,90))
     poly([[-58,-20],[-20,99],[-66,99]],'#05113116')
     poly([[52,15],[21,104],[65,104]],'#ffffff18')
     line(-65,87,65,87,'#ffffff50',3)
     line(21,-4,50,-4,'#ffffff8c',5)
     c.restore()
     c.beginPath();c.moveTo(-34,-69);c.bezierCurveTo(-28,-25,28,-25,34,-69);c.strokeStyle='#ffffff82';c.lineWidth=6;c.stroke()
   })
 }
 function plant(x,y,z){
   at(x,y,z,0,()=>{
    for(let i=-1;i<2;i++)at(0,0,1,i*.62+.07*sin(t*1.4+i),()=>{
      c.beginPath();c.ellipse(0,-52,18,69,0,0,pi*2);c.fillStyle=shade(mint,'#007a82');c.fill()
    })
    poly([[-45,-15],[45,-15],[36,61],[-35,61]],shade('#f4c998','#aa6639'))
    rect(-50,-18,100,14,5,'#f0b467')
   })
 }
 function shop(night){
   const light=night?1-S((t-1.22)/.96):1
   floor(0,235,364)
   rect(-269,-172,538,405,24,shade('#4877e6','#021949',0,-120,0,240),'#78b5ff',4)
   rect(-243,-115,290,289,8,'#122e58')
   rect(69,-115,176,348,8,'#0a285a')
   at(0,0,1,0,()=>{
     const sun=shade('#ffe8ab','#ee955b',-170,-109,66,179)
     rect(-243,-115,290,289,8,sun);rect(78,-115,158,328,5,sun)
   },light)
   line(-230,-39,26,-39,'#693622',7)
   for(let i=0;i<3;i++){
     const a=.09*sin(t*2+i*.7)*Math.exp(-t*.5)
     garment(-182+i*80,32,.54,a,[blue,teal,white][i])
   }
   rect(-243,-115,290,289,9,'rgba(8,22,65,'+(.5*(1-light))+')')
   rect(-247,159,300,25,5,'#618bdf')
   for(let i=0;i<10;i++) {
     const x=-292+i*58.4,y=i%2?'#e2efff':'#1766fd'
     rect(x,-189,59,84,[0,0,29,29],shade(y,i%2?'#a0c1fc':'#0039b7',0,-174,0,-104))
     poly([[x,-166],[x+59,-166],[x*.91+54,-211],[x*.91,-211]],shade(i%2?white:'#6cb9ff',y,0,-214,0,-166))
   }
   line(-252,-212,252,-212,'#b4daff',5)
   const angle=night?.18*Math.exp(-.65*t)*sin(t*4.5):.028*sin(t*2.3)
   at(158,-47,1,angle,()=>{
    line(-40,44,0,0,'#583a22',3);line(40,44,0,0,'#583a22',3)
    rect(-67,41,134,58,11,night?'#07152e':'#0756d1',white,3)
    text(night?'Fechado':'Aberto',0,69,26,white,800,'center',118)
   })
   circ(211,66,8,gold)
   plant(-264,177,1.05)
   if(night) {
     circ(215,-266,38,gold);circ(232,-279,34,'#0a1634')
     glint(-206,-274,17,.44);glint(294,-182,17,1.51);glint(128,-242,12,1.08)
   }else{
     glint(-212,-89,22,.66);glint(15,98,21,1.42)
     lio('clock',176,123,286)
   }
 }
 function envelope(){
   const p=E((t-.66)/1.24)
   floor(0,195,329)
   at(0,33+6*cos(2*t),1,-.09+.04*cos(1.66*t),()=>{
     rect(-205,-73,410,237,23,'#043ab9')
     poly([[-199,-63],[0,-213],[198,-63]],shade('#0f56cc','#0548bd'))
     at(0,-34-81*p,.84+.12*p,.09,()=>{
      rect(-159,-136,318,237,14,white,'#c5e1ff',3)
      for(let i=0;i<3;i++)line(-123,-44+i*36,-122+(i===2?110:222)*E((t-.62-.18*i)/.62),-44+i*36,'#99b5dc',9)
      for(const a of [-1,1])at(0,-90,1,.76*a,()=>rect(-11,-24,22,43,12,'#ff6881'))
     })
     poly([[-203,-67],[-201,152],[201,152],[202,-67],[0,67]],shade('#2d8bff','#0750ec'))
     poly([[-204,158],[0,4],[205,158]],shade('#89c1ff','#1760ff',0,-7,0,146))
     c.drawImage(img.logo,-37,44,74,74)
   })
   glint(222,-108,34,1.86,blue);glint(-239,-19,22,2.11,blue)
 }
 function key(){
   const a=.5*sin(3.4*t)*Math.exp(-.58*t)
   floor(0,241,272)
   at(0,-130,1,a-.13,()=>{
    function pendant(angle,x,y,z){
     at(x,y,z,angle,()=>{
       rect(-31,95,62,238,12,'#b47524')
       poly([[-20,120],[27,120],[27,290],[73,290],[73,329],[49,329],[49,304],[26,304],[26,339],[-19,339]],shade('#fff2b1','#f8bc45',-23,251,74,255))
       circ(0,89,78,'#a56922');circ(0,83,78,'#ffdf85',white,4)
       circ(0,83,42,'#11275c','#f8b446',8)
       line(-6,168,-6,297,'#fff7bd',6)
     })
    }
    pendant(-.34,.5,0,1)
    at(-3,11,1,.44+.12*sin(t*2),()=>{
     rect(-80,69,160,192,38,shade('#68c2ff','#0055e9',-75,52,80,235),'#afddff',5)
     c.drawImage(img.logo,-55,132,110,110)
     circ(0,100,12,ink)
    })
    circ(0,24,76,null,'#87a4d6',19);circ(0,22,77,null,'#e5f6ff',11)
   })
   glint(134,158,31,1.53);glint(-138,51,21,1.16)
 }

 function memo(x,y,z,r,col=white){
   at(x,y,z,r,()=>{
    rect(-106,-116,211,246,14,'#19234b4c')
    rect(-106,-124,211,246,14,col)
    for(let i=0;i<4;i++)line(-78,-45+29*i,i===3?4:72,-45+29*i,'#244b8450',8)
    line(-78,-84,4,-84,'#2045a9',13)
    poly([[77,122],[106,88],[106,122]],'#3c2f5d33')
   })
 }
 function calendar(){
   at(-90,-19,1,-.13+.045*sin(t*2),()=>{
    rect(-180,-167,360,345,30,'#acd1ff')
    rect(-180,-177,360,339,30,white)
    rect(-180,-177,360,93,[30,30,0,0],ink)
    for(const k of [-1,1])rect(k*101-13,-207,26,65,13,sky)
    for(let i=0;i<12;i++){
      const x=-114+(i%4)*76,y=-32+Math.floor(i/4)*73
      if(i===6)tick(x,y,68,.93)
      else rect(x-24,y-24,48,48,12,'#d5e8ff')
    }
   })
   lio('clock',150,88,359)
 }
 function rail(){
   const stock=mode==='rack',select=mode==='reserve',together=mode==='outfit'
   floor(0,236)
   const pipe=shade('#5571a4','#a8cfff',0,-190,0,225)
   for(const k of [-1,1]){
     line(k*262,-170,k*262,226,pipe,15)
     line(k*262-38,226,k*262+38,226,pipe,16)
   }
   line(-276,-170,276,-170,pipe,15)
   for(const i of [0,2,1]){
     const pull=i===1?S((t-.82)/1.12):0
     const x=i*155-155+pull*(stock?86:0)+(i!==1?(i-1)*45*S((t-1.01)/1.1):0)
     const v=together?B((t-.12-i*.16)/.81):1
     const y=-34-pull*40+pull*(stock?190:81)
     garment(x,y,(.99+pull*(stock?-.38:.43))*v,.13*Math.exp(-.39*t)*sin(t*4+i),[gold,teal,'#678eff'][i])
   }
   if(stock){
     const q=E((t-.36)/1.29)
     bag(94,398-273*q,.78,-.08,true)
     tick(177,139,105,2.14)
   }else if(select){
     at(105,64,.94*B((t-1.88)/.57),.18+.06*sin(3*t),()=>{
       line(-93,-140,-66,-28,ink,4)
       rect(-109,-31,224,82,17,'#073fce','#68adff',3)
       text('Reservado',3,7,33,white,800,'center')
     })
   }else{
     tick(194,-126,92,2.13)
     glint(-193,106,21,1.6,blue)
   }
 }
 function stall(){
   floor(0,232)
   rect(-211,-216,422,447,211,shade('#5696ff','#2040b6'),'#9ecfff',6)
   rect(-182,-187,364,387,184,shade('#fff4d9','#ffd698'))
   garment(-19,35,1,.06*sin(2.8*t),teal)
   const open=S((t-.49)/1.75)
   for(const k of [-1,1])for(let i=0;i<7;i++){
     const x=k*(34*i+(231-23*i)*open)
     rect(x-30,-209,60,410+7*cos(2*i+1),[12,12,26,26],shade('#618eff','#092296',x-30,-110,x+25,-106))
   }
   line(-305,-214,305,-214,sky,14)
   for(const k of [-1,1])circ(k*302,-214,14,white)
   const z=E((t-1.88)/.7)
   at(180+(1-z)*130,103,z,0,()=>lio('clock',0,0,275,t-1.83),z)
 }
 function wallet(){
   floor(0,219)
   const p=E((t-.38)/1.18)
   at(-16,-5+12*cos(t*1.68),1,-.05,()=>{
    rect(-217,-108,432,293,43,'#0e3caf')
    for(let i=-1;i<2;i++)at(0,-18-76*p,1,p*.31*i,()=>{
       rect(-118,-103,236,237,18,i===0?'#55dfaf':'#34ab91',mint,5)
       rect(-97,-84,194,190,18,null,'#148462',6)
       circ(0,-12,52,'#258675')
    })
    rect(-217,-64,447,273,36,shade('#3c95ff','#0240bb',-120,-75,132,191),'#60adff',4)
    rect(88,19,171,96,29,shade('#196bff','#062f9e',99,13,245,92),'#4d90ff',4)
    circ(137,69,19,gold,white,4)
    c.drawImage(img.logo,-159,25,87,87)
   })
   tick(198,-129,133,1.57)
 }
 function vignette(){
   const wave=sin(t*1.71)
   switch(mode){
     case 'night':case 'window':shop(mode==='night');break
     case 'notes':
       for(let i=0;i<4;i++){
         const ang=(i-1.5)*1.32-1.59+.16*t
         memo(261*cos(ang),186*sin(ang)-40,.77*B((t-.11*i)/.61),ang+.55,[white,gold,sky,mint][i])
       }
       lio('search',0,51,431);break
     case 'pack':{
       floor(0,207)
       const d=S((t-.81)/1.04)
       bag(0,48,1.09,-.064)
       garment(0,-173+240*d,1-d*.16,-.17+.18*d,teal,true)
       bag(0,48,1.09,-.064,true)
       tick(146,-41,135,1.86);stars();break
     }
     case 'rack':case 'reserve':case 'outfit':rail();break
     case 'credit':calendar();break
     case 'curtain':stall();break
     case 'pass':
       at(-206+189*E((t-.31)/1.44),0,1,.07+wave*.04,()=>{
         memo(0,0,1.65,0)
         rect(-60,-234,118,65,14,'#082659')
         tick(98,117,159,1.64)
       });stars();break
     case 'purse':wallet();break
     case 'profit':
       for(let i=0;i<3;i++)memo((i-1)*122,-4+(i===1?46:0),1.29*B((t-.19*i)/.67),.38*(i-1)+.044*wave,i===1?white:i===0?'#bae2ff':mint)
       lio('search',94,53,404);break
     case 'keys':key();break
     case 'letter':envelope();break
     default:{
       const pose={low:'low',book:'people',learn:'book',clock:'clock',chat:'point',pen:'write'}[mode]
       floor(0,242)
       if(mode==='chat'){
         at(156,-153,.94*B((t-.57)/.5),-.083,()=>{
           rect(-88,-50,181,104,46,white)
           poly([[-37,39],[-62,77],[4,49]],white)
           for(let i=0;i<3;i++)circ((i-1)*42,2-12*Math.max(0,sin(t*4-i*.8)),12,blue)
         })
       }
       lio(pose,mode==='chat'?-64:0,mode==='chat'?43:10,mode==='chat'?471:548)
       if(!['low','chat'].includes(mode))stars()
       break
     }
   }
 }
 function stillPhoto(){
   const source=img.people
   const h=phone?651:900,w=phone?900:1010
   const y=H-h,x=W-w
   const k=Math.max(w/source.width,h/source.height)
   const sw=k*source.width,sh=k*source.height
   c.drawImage(source,x+(w-sw)*.48,y+(h-sh)*.44,sw,sh)
   const base='#050a16'
   const g=phone?c.createLinearGradient(0,0,0,H):c.createLinearGradient(0,0,W,0)
   g.addColorStop(0,base);g.addColorStop(phone?.44:.382,base);g.addColorStop(phone?.55:.566,base+'00')
   c.fillStyle=g;c.fillRect(0,0,W,H)
   if(mode==='team')tick(phone?763:1405,phone?923:660,phone?112:150,1.29)
 }
 function copy(lines){
   const arr=lines.split('|'),end=mode==='end',photo=theme==='photo'
   const limit=phone?810:photo?723:774
   let px=phone?(arr.length>3?64:74):arr.length>3?72:91
   font(px,800,-.052)
   px=Math.min(px,Math.floor(px*limit/Math.max(...arr.map(s=>measure(s)))))
   const x=phone?450:edge,y=phone?(arr.length===4?162:192):(end?387:437)-(arr.length-1)*px*.565
   for(let i=0;i<arr.length;i++){
     const f=E((t-.075-i*.174)/.65)
     at(x,y+i*px*1.15+(1-f)*44,1,0,()=>{
       text(arr[i],0,0,px,i===arr.length-1?accent:fg,800,phone?'center':'left',limit,-.052)
     },f)
   }
   if(end){
     const f=E((t-1.17)/.66)
     at(x,y+(arr.length-.08)*px*1.15+(phone?7:23)+(1-f)*20,1,0,()=>text(isAI?'Conheça o plano Intelligence':'Escolha seu plano na Lojario',0,0,phone?34:37,white,600,phone?'center':'left',limit),f)
   }
 }
 function draw(second){
   const index=story.findLastIndex(v=>v[0]<=second)
   const [s,key,light,lines]=story[index]
   t=second-s;mode=key;theme=light
   duration=(story[index+1]?.[0]||seconds)-s
   fg=theme==='ice'?ink:white
   accent=theme==='ice'?'#0b56eb':theme==='blue'?lime:'#8cc8ff'
   c.setTransform(F,0,0,F,0,0)
   background(theme==='photo'?'dark':theme)
   if(theme==='photo')stillPhoto()
   if(theme!=='photo'){
     const x=phone?450:1219,y=phone?(mode==='end'?778:739):459
     const f=E((t+.085)/.6)
     at(x+78*(1-f),y+27*(1-f),(phone?1:.916)*(.945+.055*f)*(.988+.012*sin(t*.74)),0,()=>{
       if(mode==='end'){
         for(let k=0;k<3;k++){
           const q=(t*.31+k/3)%1
           circ(0,0,161+q*273,null,'rgba(158,222,255,'+.48*(1-q)+')',3)
         }
         lio(isAI?'point':'win',0,0,phone?524:622)
       }else vignette()
     },f)
   }
   mark(phone?49:edge,phone?64:79,phone?.76:.94,isAI)
   copy(lines)
   // A curved wipe connects the big changes of subject.
   const dt=t<.2?t:-(duration-t)
   if((dt<0?index+1:index)%3===0&&Math.abs(dt)<.16&&second>.24&&second<seconds-.22){
     const progress=(dt+.16)/.32, x=-W+W*2*progress
     rect(x<0?x-90:x,0,W+90,H,79,'#185afa')
   }
 }
 return draw
}
