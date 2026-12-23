import { lioDraw } from '../lio.js'
import { films } from './story.mjs'

const white='#f8fbff', ink='#061225', blue='#165dff', sky='#78beff', mint='#56ebbe', lime='#bcfa56'
const grey='#c3d1e7', soft='#354d6d', coral='#ff9e83'
const clamp=v=>Math.min(1,Math.max(0,v))
const mix=(a,b,p)=>a+(b-a)*p
const S=v=>clamp(v)**2*(3-2*clamp(v))
const E=v=>1-(1-clamp(v))**4
const B=v=>1+2.52*(clamp(v)-1)**3+1.52*(clamp(v)-1)**2
const money=n=>'R$ '+Math.round(n).toLocaleString('pt-BR')

export function studio(c,img,film,portrait,width) {
 const {story,seconds}=films[film], isAI=film==='lio'
 const W=portrait?900:1600,H=portrait?1125:900,F=width/W,edge=portrait?48:68
 const actor=img.make(580,580),pen=actor.getContext('2d')
 const backgrounds=new Map(),measures=new Map()
 let T,t,idx,scene,mode,light,fg,acc,muted,theme,duration,phone=portrait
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
 function para(s,x,y,px,limit,col,weight=500,spacing=1.34,max=5,align='left'){
  const words=s.replace(/R\$ /g,'R$~').split(' ');let lines
  do{
   font(px,weight,-.021);lines=[];let row=''
   for(let word of words){
     word=word.replace('~',' ')
     if(row&&measure(row+' '+word)>limit){lines.push(row);row=''}
     row+=(row?' ':'')+word
   }
   lines.push(row)
   if(lines.length<=max)break
  }while(--px>=24)
  if(lines.length>1&&lines.at(-1).length<6&&lines.at(-2).includes(' ')){
    const a=lines.at(-2).split(' ');lines[lines.length-1]=a.pop()+' '+lines.at(-1);lines[lines.length-2]=a.join(' ')
  }
  lines.forEach((s,i)=>text(s,x,y+px*spacing*i,px,col,weight,align,limit,-.021))
  return lines.length*px*spacing
 }
 function rise(x,y,dt,fn,time=.53){
  const f=E((t-dt)/time)
  at(x,y+(1-f)*38,1,0,fn,f)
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
 function header(){
  const label=scene[1]
  mark(edge,64,phone?.7:.78,isAI&&!phone)
  if(mode!=='outro'&&mode!=='end')text(label,W-edge,64,phone?27:30,fg,700,'right',phone?545:715)
  const y=H-27
  line(edge,y,W-edge,y,light?'#a1bce2':'#ffffff2d',4)
  line(edge,y,edge+(W-edge*2)*T/seconds,y,light?blue:theme==='blue'?white:sky,5)
 }
 function editorial(){
   const title=scene[2].split('|'),body=scene[3],w=phone?W-2*edge:497
   const y=phone?165:268
   const big=phone?68:73
   title.forEach((row,i)=>rise(edge,y+i*(big*1.08),.045+i*.09,()=>text(row,0,0,big,i?acc:fg,800,'left',w)))
   rise(edge,y+(phone?165:182),.24,()=>para(body,0,0,phone?37:36,w,muted,500,1.345,phone?4:7))
 }
 function arrow(x,y,click){
   if(click>0&&click<.9)circ(x,y,18+E(click/.9)*41,null,'rgba(110,194,255,'+(1-clamp(click/.9))+')',6)
   at(x,y,1-.2*Math.exp(-120*click**2),-.16,()=>{
    c.beginPath();c.moveTo(0,0);c.lineTo(13,45);c.lineTo(22,28);c.lineTo(41,27);c.closePath()
    c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#0c1e40';c.stroke();c.fillStyle='#fff';c.fill()
   })
 }
 function badge(x,y,s,time,col=mint){
  const f=E((t-time)/.53)
  at(x,y+23*(1-f),1,0,()=>{
    font(30,800,-.029);const w=measure(s)+69
    rect(-w/2,-32,w,64,32,col)
    text(s,0,-1,30,ink,800,'center',w-34)
  },f)
 }
 // The virtual camera stays on a single action, then follows the result.
 function camera(x,y,w,h,keys,focus,wide=false){
  const [from,to]=keys.split('>'),z=to?S((t-2.05)/1.25):S((t-.83)/1.55)
  const flag=to&&t>=2.15, frame=img[flag?to:from]
  const [tx,ty,tw,th]=focus
  const initial=Math.max(w/1440,h/980)
  const target=Math.max(initial,Math.min(w/(tw*1.135),h/(th*1.28),initial*2.9))
  const size=mix(initial,target,z)
  const cx=mix(720,tx+tw/2,z),cy=mix(490,ty+th/2,z)
  let ox=Math.min(0,Math.max(w-1440*size,w*.5-cx*size))
  let oy=Math.min(0,Math.max(h-980*size,h*.5-cy*size))
  const ix=ox+tx*size,iy=oy+ty*size,iw=tw*size,ih=th*size
  c.save();c.translate(x,y)
  rect(-8,-8,w+16,h+16,35,light?'#d0e0fd':'#142951',light?'#96b7e9':'#416cab',2)
  rect(0,0,w,h,27,'#070b15');c.clip()
  c.drawImage(frame,ox,oy,1440*size,980*size)
  const hlt=E((t-(to?3.05:2.15))/.67)
  if(hlt){
   c.save();c.globalAlpha*=hlt
   c.beginPath();c.rect(0,0,w,h);c.roundRect(ix,iy,iw,ih,20);c.fillStyle='#01040ba6';c.fill('evenodd')
   rect(ix,iy,iw,ih,20,null,'#65bbff',4)
   c.restore()
  }
  if(to&&t>=2.15&&t<2.5){c.save();c.globalAlpha=.5*(1-E((t-2.15)/.35));rect(0,0,w,h,0,'#569aff');c.restore()}
  const aim={pos:[432,362],customers:[1120,247],tutorials:[690,555],escala:[384,181],turnos:[1260,126],intelligence:[766,586],settings:[324,221],desempenho:[575,180]}[from]
  const pinpoint=t<2.15&&to&&aim?aim:[tx+tw*.82,ty+th*.76]
  const click=to?2.15:2.48,mov=S((t-.41)/1.54)
  if(t>.38&&t<click+.87)at(0,0,1,0,()=>arrow(mix(w*.61,ox+pinpoint[0]*size,mov),mix(h*1.025,oy+pinpoint[1]*size,mov),t-click),clamp((click+.87-t)/.4))
  c.restore()
  proof(x,y,w,h)
  if(scene[7]&&![7,23,39,47,86,102,110,127,135,168,184].includes(scene[0]))badge(x+w*.5,y+h-9,scene[7],Math.min(4,duration*.58),isAI?lime:mint)
 }
 // Action close-ups. Keep the explanation in the frame while a piece of the UI opens.
 function proof(x,y,w,h){
   if(isAI||!['window','wide'].includes(mode))return
   const time=scene[0]
   const notes={
    31:['receipt','R$ 2,99 de taxa','O cliente paga os mesmos R$ 100.'],
    55:['chart','R$ 600 por 15 camisetas M','R$ 480 a menos antes do frete'],
    119:['trophy','R$ 11.350 em vendas','Faltam R$ 650 para a meta.'],
    152:['chart','Mais vendas no período','Ticket médio quase igual'],
    7:['chart','92 vendas no período','Ticket médio de R$ 352,72'],
    23:['receipt','Venda de R$ 100','Pix recebido. Recibo pronto.'],
    39:['low','36 em 30 dias','1,2 camiseta por dia'],
    47:['search','3 em estoque + 10 novas','São 13 M para 18 vendas.'],
    86:['clock','1 recibo em atraso','R$ 350 a receber'],
    102:['shield','Lucas · Acesso individual','Estoque liberado pelo dono'],
    110:['box','Missão de Lucas','Conferir 15 peças até as 10h'],
    127:['win','Conferência concluída','Joana pode atender a cliente.'],
    135:['people','3 relatos em 5 turnos','Falta de estoque'],
    168:['money','Aluguel, equipe e contas','R$ 5.850 no mês'],
    184:['write','Antes de confirmar','Revise as colunas da planilha.']
   }
   const note=notes[time]
   if(!note||t<4.3)return
   const y0=y+h-86, z=Math.min(1,(w-30)/758)
   at(x+w/2,y0+130*(1-E((t-4.3)/.69)),z*(.98+.02*B((t-4.3)/.62)),0,()=>{
     rect(-372,-75,744,154,30,'#0b1e40','#599cff',3)
     lio(note[0],-268,-19,196,t-4.3)
     text(note[1],-155,-25,40,white,800,'left',490)
     text(note[2],-155,29,32,mint,600,'left',494)
   },E((t-4.3)/.44))
 }

 function windowScene(){
  if(phone||mode==='window'){
    editorial()
    const x=phone?44:636,y=phone?520:146,w=phone?812:890,h=phone?504:604
    rise(x,y,.05,()=>camera(0,0,w,h,scene[5],scene[6]))
  }else{
    const title=scene[2].split('|').join(' ')
    rise(edge,186,.015,()=>text(title,0,0,75,fg,800,'left',W-135))
    rise(edge,270,.17,()=>para(scene[3],0,0,35,1430,muted,500,1.31,2))
    rise(170,378,.075,()=>camera(0,0,1260,400,scene[5],scene[6],true))
  }
 }
 function hero(){
   const photo=img.balcao
   const art=phone?680:900
   const size=Math.max(W/photo.width,art/photo.height)
   c.drawImage(photo,(W-photo.width*size)*.93,H-art+(art-photo.height*size)*.42,photo.width*size,photo.height*size)
   const bg=phone?c.createLinearGradient(0,0,0,H):c.createLinearGradient(0,0,W,0)
   bg.addColorStop(0,'#040813');bg.addColorStop(phone?.4:.29,'#040813');bg.addColorStop(phone?.6:.56,'#02071700')
   c.fillStyle=bg;c.fillRect(0,0,W,H)
   const dark=c.createLinearGradient(0,H-155,0,H)
   dark.addColorStop(0,'#04081200');dark.addColorStop(1,'#040812ce');c.fillStyle=dark;c.fillRect(0,H-155,W,155)
   const y=phone?157:241
   rise(edge,y,.015,()=>text('23 de dezembro   /   92 vendas',0,0,29,sky,700))
   const big=money(32450*E((t+.07)/1.14))
   text(big,edge,y+113,phone?132:124,white,800,'left',phone?795:666)
   rise(edge,y+219,.2,()=>text('em vendas.',0,0,phone?82:92,sky))
   rise(edge,y+(phone?306:332),.68,()=>para(scene[3],0,0,phone?40:45,phone?755:595,white,600,1.3,2))
 }
 function outro(){
   const sz=phone?440:600,xx=phone?W/2:1198,yy=phone?324:451
   for(let j=0;j<3;j++){
     const q=(t*.29+j/3)%1
     circ(xx,yy,sz*(.32+.52*q),null,'rgba(130,197,255,'+(.45*(1-q))+')',2)
   }
   lio(isAI?'point':'win',xx,yy,sz,t)
   const y=phone?586:229
   const center=phone?'center':'left',x=phone?W/2:edge
   scene[2].split('|').forEach((s,i)=>rise(x,y+i*(phone?78:99),.14*i,()=>text(s,0,0,phone?73:92,i?(isAI?sky:lime):fg,800,center,phone?820:873)))
   rise(x,y+(phone?188:231),.43,()=>para(scene[3],0,0,phone?37:41,phone?777:750,white,600,1.36,3,center))
   rise(x,y+(phone?368:432),.81,()=>text(isAI?'Lojario Intelligence':'Poucas vagas no lançamento',0,0,phone?36:37,white,800,center,780))
 }
 function mainStage(fn){
  const x=phone?44:634,y=phone?514:142,z=phone?.902:1
  at(x,y+29*(1-E(t/.48)),z,0,fn,E((t+.17)/.51))
 }
 function bubble(x,y,w,h,s,px=35,onBlue=true){
   rect(x,y,w,h,32,onBlue?blue:'#152541',onBlue?null:'#365280')
   para(s,x+33,y+44,px,w-66,white,600,1.34,Math.floor((h-18)/(1.28*px)))
 }
 function message(){
   editorial();mainStage(()=>{
     panel()
     lio('people',149,143,213)
     text('Marina Luz',285,119,53)
     text('8 camisetas M  ·  4 compras',285,187,35,grey,600)
     rise(65,278,.75,()=>bubble(0,0,777,226,'“Oi, Marina! Chegou a básica M que você gosta. Quer que eu separe uma para provar amanhã?”',40))
     rise(68,556,1.25,()=>text('Sugestão para revisar antes de enviar',0,0,30,mint,600))
   })
 }
 function panel(){
   rect(0,0,900,605,43,'#091326','#385580',2)
   rect(3,3,894,599,40,null,'#ffffff08')
 }
 function ledger(){
   editorial()
   mainStage(()=>{
     panel()
     const after=mode==='profit'
     const rows=after?[['Resultado operacional',14470],['Aluguel e equipe',-5300],['Energia e internet',-550]]:[['Vendas concluídas',32450],['Custo das peças',-17300],['Taxas de pagamento',-680]]
     let count=rows[0][1]
     for(let i=0;i<3;i++){
       const [s,n]=rows[i]
       const dt=.16+i*1.05,p=E((t-dt)/.72)
       if(i)count+=n*p
       rise(55,78+100*i,dt,()=>{
         text(s,0,0,34,grey,600,'left',470)
         text((n<0?'− ':'')+money(Math.abs(n)),790,0,43,n<0?coral:white,800,'right',335)
       })
     }
     line(55,347,845,347)
     text(after?'Lucro estimado':'Antes das despesas',55,419,34,mint,700)
     text(money(count),51,511,99,white,800,'left',565)
     if(after)lio('money',733,474,245)
     else lio('chart',737,474,232)
   })
   if(t>4.63){
     const f=S((t-4.63)/.58)
     mainStage(()=>at(0,0,1,0,()=>{const old=t;t-=3.25;camera(0,0,900,605,scene[5],scene[6]);t=old},f))
   }
 }

 function shirt(x,y,d,color,label='',dt=0){
   const f=B((t-dt)/.55)
   if(f<=0)return
   at(x,y,d*f/100,0,()=>{
     const path=()=>{c.beginPath();c.moveTo(-16,-41);c.bezierCurveTo(-10,-27,10,-27,16,-41)
       for(const [u,v] of [[31,-37],[51,-16],[36,0],[29,-6],[29,42],[-29,42],[-29,-6],[-36,0],[-51,-16],[-31,-37]])c.lineTo(u,v)
       c.closePath()}
     path();c.lineJoin='round';c.fillStyle=color;c.fill();c.strokeStyle=color;c.lineWidth=4;c.stroke()
     if(label)text(label,0,3,34,color===blue?white:ink,800,'center')
   })
 }
 function grid(head,rows,tint,rowMark=-1){
   const xx=[81,275,513,762]
   head.forEach((s,i)=>text(s,xx[i],73,32,grey,700,'center',i?212:106))
   line(44,123,856,123)
   rows.forEach((row,i)=>rise(0,184+108*i,.41+i*.23,()=>{
     const chosen=i===rowMark
     if(chosen)rect(29,-48,842,96,21,'#153367')
     shirt(xx[0],0,85,i===1?sky:white,row[0],.49+i*.23)
     for(let j=1;j<=3;j++)rise(xx[j],0,j*.24+i*.2,()=>text(row[j],0,0,49,j===3?tint[i]:white,800,'center',217))
   }))
   line(44,461,856,461)
 }
 function intelligence(){
   editorial();mainStage(()=>{
     if(mode==='ask'||mode==='send'||mode==='stress'){
       camera(0,0,900,605,scene[5],scene[6]||[470,337,773,417])
       const ask=mode==='ask',send=mode==='send'
       const time=ask?3.1:2.3
       rise(20,send?188:241,time,()=>{
         rect(0,0,860,send?400:341,33,'#091527','#5487eb')
         lio(send?'write':ask?'search':'chart',118,114,183,t-time)
         text(send?'Para o fornecedor':ask?'Pergunta do lojista':'Lio  ·  Nova projeção',236,85,42)
         text(send?'Revise antes de enviar':ask?'Na conversa com o Lio':'Vendas por tamanho',236,147,31,mint,700)
         const s=ask?'“A grade sai por R$ 1.080. Avulsa, R$ 40 a peça. Como cubro os próximos 15 dias?”':send?'“Você consegue entregar 19 M e 2 G amanhã? São 21 peças a R$ 40. Confirma os R$ 840 e o valor do frete?”':'Com mais 20% de procura, as 18 M viram 21,6. Para cobrir, conte com 22.'
         para(s,40,226,36,774,white,600,1.36,send?4:3)
       })
       return
     }
     panel()
     switch(mode){
       case 'quote':
         text('Pedido de 30 camisetas',49,72,42)
         lio('box',688,291,359)
         for(let i=0;i<3;i++){
           const y=168+114*i
           shirt(108,y,97,[white,sky,mint][i],'PMG'[i],.21+.27*i)
           for(let j=0;j<10;j++)shirt(215+56*(j%5),y-24+48*Math.floor(j/5),45,[white,sky,mint][i],'',.51+i*.36+.047*j)
         }
         line(54,468,846,468)
         rise(49,528,1.88,()=>text('De R$ 1.200 por',0,0,39,grey,600))
         rise(851,523,1.98,()=>text(money(1200-120*E((t-2.2)/.94)),0,0,75,mint,800,'right'))
         break
       case 'offer':
         text('Cotação do fornecedor',48,74,42)
         ;[['Grade fechada','10 P   +   10 M   +   10 G','R$ 36'],['Avulsas','Escolha os tamanhos','R$ 40']].forEach(([title,sub,v],i)=>rise(49,211+176*i,.45+.76*i,()=>{
           rect(0,-80,802,156,22,i?'#162642':'#133369')
           text(title,31,-28,42);text(sub,31,31,32,grey,600)
           text(v,767,-25,51,i?white:mint,800,'right');text('por peça',767,33,30,grey,600,'right')
         }))
         badge(450,533,'Orçamento de R$ 1.080',2.1,sky)
         break
       case 'mix':
         text('Vendas dos últimos 30 dias',49,69,42)
         ;[6,36,18].forEach((n,i)=>{
           const y=180+i*111,p=E((t-.26-.23*i)/1.4)
           shirt(96,y,98,i===1?mint:white,'PMG'[i],.24*i)
           rect(184,y-24,511,48,19,'#1d304f')
           if(p)rect(184,y-24,511*n*p/36,48,19,i===1?mint:blue)
           text(String(Math.round(p*n)),797,y,53,i===1?mint:white,800,'center')
         })
         badge(450,522,'36 das 60 peças eram M',1.97,lime)
         break
       case 'predict':
         grid(['Tam.','Na loja','Previsão','Diferença'],[['P','18','3','+15'],['M','3','18','−15'],['G','9','9','0']],[grey,coral,grey],1)
         rise(451,530,2.3,()=>text('Só falta o tamanho M.',0,0,44,coral,800,'center'))
         break
       case 'short':
         text('Para vender 18 M',48,72,48)
         for(let i=0;i<18;i++){
           const x=111+(i%6)*135,y=179+Math.floor(i/6)*95
           shirt(x,y,92,i<3?white:i<13?sky:'#522b36',i<13?'M':'',.25+i*.088)
           if(i>=13)rise(x,y,1.71+.08*(i-13),()=>text('?',0,3,39,coral,800,'center'))
         }
         ;[['3 na loja',white],['10 na grade',sky],['Faltam 5',coral]].forEach(([lab,color],i)=>rise(158+286*i,519,.3+.88*i,()=>text(lab,0,0,40,color,800,'center')))
         break
       case 'buy':case 'extra':{
         const up=mode==='extra'
         grid(['Tam.','Previsão','Na loja','Pedido'],up?[['P','4','18','0'],['M','22','3','19'],['G','11','9','2']]:[['P','3','18','0'],['M','18','3','15'],['G','9','9','0']],[grey,mint,up?mint:grey],1)
         rise(55,528,1.98,()=>text((up?'21':'15')+' peças × R$ 40',0,0,41,grey,600))
         rise(843,524,2.19,()=>text(money((up?840:600)*E((t-2.19)/.89)),0,0,62,mint,800,'right'))
         break
       }
       case 'compare':
         for(let i=0;i<2;i++){
           const y=82+160*i
           rise(47,y,.32*i,()=>{
             text(i?'Pedido avulso':'Grade fechada',0,0,41)
             text(i?'R$ 600':'R$ 1.080',800,0,44,i?mint:white,800,'right')
             rect(0,48,800,40,16,'#263654')
             const z=E((t-.35*i)/1.17)
             if(z)rect(0,48,800*(i?600/1080:1)*z,40,16,i?mint:sky)
           })
         }
         rise(47,464,1.72,()=>{
           text(money(480*E((t-1.8)/1.35)),0,-14,103,mint)
           text('a menos em mercadoria',0,73,36,grey,600)
         })
         lio('chart',700,462,251)
         break
     }
   })
 }

 function draw(second) {
   T=second
   idx=story.findLastIndex(v=>v[0]<=second)
   scene=story[idx];t=T-scene[0];mode=scene[4]
   duration=(story[idx+1]?.[0]||seconds)-scene[0]
   theme=(['wide','outro','mix','compare'].includes(mode)||scene[1]==='Clientes'||scene[1]==='Escala e missões')?'blue':(['message','profit','predict','buy','ask','extra'].includes(mode)||[1,4,9,10,14,19].includes(idx)&&!isAI)?'ice':'dark'
   light=theme==='ice';fg=light?ink:white;acc=light?blue:theme==='blue'?lime:sky;muted=light?soft:theme==='blue'?white:grey
   c.setTransform(F,0,0,F,0,0)
   background(theme)
   switch(mode){
    case 'hook': hero();break
    case 'window':case 'wide':windowScene();break
    case 'message':message();break
    case 'profit':case 'ledger':ledger();break
    case 'outro':case 'end':outro();break
    default:intelligence()
   }
   header()
   if(phone&&mode!=="outro"&&mode!=="end")text("Exemplo",W-edge,H-56,22,muted,600,"right")
   if(!phone&&!['outro','end','hook'].includes(mode))text('Loja de exemplo',edge,H-62,23,muted,600)
   // The chapter change is timed to a short sweep, never a cut mid-sentence.
   const dt=t<.23?t:-(duration-t)
   if((dt>=0?idx:idx+1)%3===0&&Math.abs(dt)<.17 && T>.25 && T<seconds-.3){
    const cut=(dt<0?1+dt/.17:dt/.17)*W
    rect(dt<0?0:cut,0,dt<0?cut:W-cut,H,0,'#145bfe')
   }
 }
 return draw
}
