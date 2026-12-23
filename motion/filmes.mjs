// Two original, time-addressable films. All amounts and characters are illustrative.
import { lioDraw } from '../lio.js'

const ice='#f5f8ff',sky='#76bbff',night='#060910',blue='#1467ff',mint='#60e6b1',lime='#b9f24a'
const mid='#aab7cb',ink='#081831'
const clamp=n=>Math.min(1,Math.max(0,n))
const ease=n=>1-Math.pow(1-clamp(n),4)
const back=n=>1+2.55*(clamp(n)-1)**3+1.55*(clamp(n)-1)**2
const smooth=n=>clamp(n)**2*(3-2*clamp(n))
const br=n=>Math.round(n).toLocaleString('pt-BR')

export function studio(c, images, avatar, size) {
  let t=0, T=0
  const {skin, products, logo}=images
  const A=avatar.getContext('2d')
  function at(x,y,scale,angle,draw,alpha=1) {
    if (scale<=0 || alpha<=0) return
    c.save()
    c.globalAlpha*=clamp(alpha)
    c.translate(x,y)
    c.scale(scale,scale)
    c.rotate(angle)
    draw()
    c.restore()
  }
  function rect(x,y,w,h,r,fill,stroke) {
    c.beginPath()
    c.roundRect(x,y,w,h,r)
    if (fill) { c.fillStyle=fill; c.fill() }
    if (stroke) { c.lineWidth=2;c.strokeStyle=stroke;c.stroke() }
  }
  function line(x,y,to,end,color,width=2) {
    c.beginPath();c.moveTo(x,y);c.lineTo(to,end);c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  function circle(x,y,r,color) {
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
  }
  function type(s,x,y,px,color=ice,w=800,align='left',space=-.047,limit=1470) {
    c.font=px+'px P'+w
    c.letterSpacing=space*px+'px'
    c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
    const width=c.measureText(s).width
    if (width>limit*1.12) throw Error(s+' largo '+width+' > '+limit)
    c.fillText(s,x,y,limit)
  }
  const center=(s,y,px,color,w)=>type(s,800,y,px,color,w,'center')
  const small=(s,x,y,col=sky)=>type(s,x,y,24,col,700,'left',.085)
  function glow(x,y,r,a) {
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,a);g.addColorStop(1,a.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function bg(style='dark') {
    c.fillStyle=style==='dark'?night:style==='white'?'#f4f8ff':'#114bfb'
    c.fillRect(-600,-500,2800,1900)
    if (style==='dark') {
      glow(1130+65*Math.sin(T),420,690,'#075aff58')
      glow(110,975,740,'#0059ff20')
    } else if (style==='white') {
      glow(1440,680,970,'#82b9ff7a')
    } else {
      glow(1250,65,1100,'#68dcffbb')
      glow(1400,940,970,'#011056b7')
    }
  }
  function brand(x,y,scale,color=ice,full=false) {
    at(x,y,scale,0,()=>{
      c.drawImage(logo,0,-32,64,64)
      type('Lojario',75,-1,55,color,800,'left',-.066)
      if(full) type('Intelligence',266,1,45,color,600)
    })
  }
  function id(label,light=false,full=false){
    brand(86,79,.83,light?ink:ice,full)
    type(label,1514,79,22,light?'#274a81':ice,600,'right',.067)
  }
  function lio(scene,x,y,d,dt=t) {
    A.setTransform(avatar.width/320,0,0,avatar.height/320,0,0)
    lioDraw(A,skin,scene,Math.max(dt,0),{x:-.5+.34*Math.sin(dt*2.8),y:.2*Math.cos(dt*2)},false)
    c.drawImage(avatar,x-d/2,y-d/2,d,d)
  }
  function piece(cap,x,y,d,ang=0) {
    at(x,y,d/640,ang,()=>{
      c.shadowBlur=32;c.shadowOffsetY=22;c.shadowColor='#0015464f'
      c.drawImage(products,cap?624:0,0,cap?656:613,640,-320,-320,cap?656:613,640)
    })
  }
  function pop(dt,fn,end=.57) {
    const p=back(dt/end)
    at(800,450+(1-p)*100,.78+.22*p,(1-p)*.05,()=>{c.translate(-800,-450);fn()},ease(dt/.24))
  }
  function rise(s,x,y,px,delay,col=ice,width=1460,weight=800,align='left') {
    const v=ease((t-delay)/.62)
    c.save()
    c.beginPath();c.rect(x-(align==='center'?width/2+20:16),y-.78*px,width+40,px*1.47);c.clip()
    c.globalAlpha*=ease((t-delay)/.25)
    type(s,x,y+(1-v)*px*1.44,px,col,weight,align,-.05,width)
    c.restore()
  }
  function detail(s,x,y,dt=0,color=mid,px=37,limit=760){
    at(x,y+25*(1-ease((t-dt)/.52)),1,0,()=>type(s,0,0,px,color,500,'left',-.024,limit),ease((t-dt)/.5))
  }
  function panel(x,y,w,h,light=false){
    c.save()
    c.shadowColor='#00092232';c.shadowOffsetY=22;c.shadowBlur=50
    rect(x,y,w,h,36,light?'white':'#0c172c')
    c.restore()
    rect(x,y,w,h,36,null,light?'#c3d8fb':'#30497a')
  }
  function tick(x,y,dt,color=ink){
    let p=ease(dt/.34)
    if(!p)return
    c.lineCap='round'
    line(x-14,y,x-14+11*Math.min(1,p*2),y+10*Math.min(1,p*2),color,5)
    if(p>.5)line(x-3,y+10,x-3+18*(p*2-1),y+10-21*(p*2-1),color,5)
  }
  function tag(s,x,y,w,col=lime,txt=ink,px=34) {
    rect(x,y,w,80,40,col)
    type(s,x+w/2,y+38,px,txt,700,'center',-.03,w-46)
  }
  function tape(x,y,angle,dt) {
    const q=ease(dt/.65)
    at(x+550*(1-q),y-820*(1-q),.92,angle+.3*(1-q),()=>{
      panel(-208,-435,416,860,true)
      brand(-138,-332,.94,ink)
      for(let i=0;i<3;i++) {
        type(['Camiseta','Boné','Calça'][i],-146,-217+i*69,29,ink,600)
        type(['89,90','59,90','149,90'][i],146,-217+i*69,29,ink,700,'right')
      }
      line(-147,-23,146,-23,'#b6c6e0')
      type('R$ 299,70',-150,52,64,blue)
      small('VENDA CONCLUÍDA',-147,148,ink)
      for(let k=0;k<63;k++)rect(-145+4.7*k,223,k%3===0?3.6:k%5===1?1:2,86,0,ink)
    },q)
  }
  function ring(x,y,r,p,color,width=6){
    c.beginPath(); c.arc(x,y,r,-Math.PI/2,(clamp(p)*2-.5)*Math.PI)
    c.lineWidth=width;c.strokeStyle=color;c.lineCap='round';c.stroke()
  }
  function finish(intel) {
    bg()
    const v=ease(t/.95)
    glow(800,460,750,'#0654ff54')
    for(let j=0;j<5;j++)ring(800,440,410+j*92+t*13,ease(t/1.7),'#3b8cff30',2)
    at(800,345+260*(1-v),.65+.35*back(t/.8),0,()=>lio(intel?'point':'trophy',0,0,395),v)
    at(intel?411:538,614+36*(1-v),intel?1.5:2.03,0,()=>brand(0,0,1,ice,intel),v)
    const s=intel?'O que você perguntaria ao Lio?':'Leve a IA para sua loja física.'
    rise(s,800,762,50,.48,sky,1300,700,'center')
  }
  const shopScenes=[
    ()=>{
      bg('blue');brand(86,79,.83);small('LOJA DE EXEMPLO',350,83,ice)
      const v=ease(t/.58)
      at(0,0,1,0,()=>tape(1190,449+8*Math.sin(t*2),.19-.08*v,t))
      rise('A loja',90,266,127,0)
      rise('vendeu bem.',88,395,117,.12,ice,766)
      rise('Mas quanto',90,588,90,1.16,ice)
      rise('sobrou?',90,682,90,1.29,lime)
    },
    ()=>{
      bg('white');id('FRENTE DE CAIXA',true)
      rise('Uma venda.',82,274,94,.07,ink,710)
      rise('Estoque em',82,397,92,.19,blue,710)
      rise('dia.',82,494,92,.28,blue,710)
      detail('A baixa é automática.',85,650,.45,ink,38)
      const p=back((t-1.49)/.46)
      at(1140,456,.83+.17*back(t/.6),-.055+.045*p,()=>{
        panel(-333,-281,666,578)
        type('Pedido #0148',-279,-208,44)
        line(-280,-146,280,-146,'#30497a')
        piece(0,-199,-25,155)
        type('Camiseta M',-60,-55,39)
        type('R$ 89,90',-60,4,37,sky)
        rect(-282,124,564,102,25,p>.6?mint:blue)
        type(p>.6?'Venda concluída':'Finalizar venda',0,174,40,p>.6?ink:ice,800,'center')
        const f=ease((t-1.32)/.6)
        if(t>1.32)ring(155,178,11+92*f,1,'rgba(255,255,255,'+(1-f)+')',7)
      })
      pop(t-1.91,()=>{
        panel(744,380,744,136,true)
        type('Estoque',805,447,41,ink)
        type('3',1170,445,63,'#7385a1')
        line(1245,447,1293,447,blue,5);line(1278,430,1293,447,blue,5);line(1278,464,1293,447,blue,5)
        type('2',1356,443,75,blue)
      })
    },
    ()=>{
      bg();id('CENTRAL DO LIO  /  ESTOQUE')
      small('NO RITMO ATUAL',92,226)
      rise('Só mais',85,355,108,.04,ice)
      rise('2 dias.',80,521,176,.2,sky)
      detail('Sai uma por dia. Reponha',92,680,.65,ice)
      detail('antes que alguém peça e falte.',92,735,.78,ice)
      at(1168,473,.76+.24*back(t/.62),0,()=>lio('empty',0,0,600))
      pop(t-.87,()=>tag('2 camisetas M',927,707,480,ice,ink,38))
    },
    ()=>{
      bg('white');id('CLIENTES',true)
      rise('Quem comprava',85,290,79,.01,ink,710)
      rise('sempre e',85,385,87,.14,ink)
      rise('sumiu?',82,510,128,.29,blue)
      detail('Consulte o histórico antes',90,677,.8,ink)
      detail('de retomar a conversa.',90,728,.9,ink)
      ;['Clara Lima','Iara Silva','Marina Luz'].forEach((name,i)=>{
        const q=ease((t-i*.12)/.64)
        const front=i===2
        const s=ease((t-1)/.55)
        at(1165+(1-q)*530,291+116*i+(front? -12*s:0),front?1+s*.115:.875+i*.04,(i-2)*.048*(1-s),()=>{
          panel(-284,-128,568,256,!front)
          circle(-190,-36,49,front?blue:'#d2e2ff')
          type(name[0]+name.split(' ')[1][0],-190,-36,33,front?ice:ink,700,'center')
          type(name,-111,-58,41,front?ice:ink)
          if(front)type((i+2)+' compras',-111,-4,31,front?sky:blue,600)
          if(front)type('Há 68 dias sem voltar',-226,72,38,ice,700)
        },q)
      })
      pop(t-1.5,()=>tag('Ver perfil da cliente',903,715,516,blue,ice,36))
    },
    ()=>{
      bg('blue');id('LOJARIO EQUIPE')
      rise('O próximo',87,302,94,.05)
      rise('turno já sabe',87,405,91,.16,ice,700)
      rise('o que fazer.',87,508,93,.27,lime,704)
      detail('Defina a tarefa, o prazo',90,663,.7,ice)
      detail('e quem vai cuidar dela.',90,715,.8,ice)
      const p=ease((t-1.63)/.46)
      pop(t,()=>{
        panel(826,200,672,520)
        small('MISSÃO  /  HOJE, 14H',885,278)
        type('Conferir a grade M',883,387,54,ice)
        type('Responsável pela reposição',885,465,33,mid,500)
        type('Camila Rocha',885,524,42)
        rect(879,591,568,86,23,p>.5?mint:'#203358')
        if(p>.5)tick(976,633,t-1.75)
        type(p>.5?'Concluída':'Em andamento',1164,633,38,p>.5?ink:ice,700,'center')
      })
      pop(t-2.05,()=>lio('win',1392,247,218,t-2.05))
    },
    ()=>{
      bg();id('FECHAMENTO DO MÊS')
      rise('O que sobrou',85,270,86,.03,ice,692)
      rise('das vendas?',85,371,86,.2,sky,686)
      const lines=[['Vendas','32.450'],['Custo dos produtos','17.300'],['Taxas','680'],['Despesas','5.850']]
      lines.forEach(([name,value],i)=>{
        const p=ease((t-.1-i*.16)/.5)
        at(824+(1-p)*205,260+i*118,1,0,()=>{
          type(name,0,0,34,mid,500)
          type((i?'− ':'')+'R$ '+value,661,0,42,ice,700,'right')
          line(0,57,664,57,'#283b57')
        },p)
      })
      detail('Resultado estimado',90,563,.78,mid)
      const p=ease((t-.84)/1.14)
      if(p)type('R$ '+br(8620*p),85,678,115,mint,800,'left',-.06,690)
    },
    ()=>{
      bg('white');id('CONVERSA DE EXEMPLO',true,true)
      pop(t,()=>{
        rect(456,178,1000,137,[46,46,8,46],blue)
        type('Lio, o que posso vender junto?',953,245,54,ice,700,'center')
      })
      lio('point',287,552,397)
      pop(t-.63,()=>{
        panel(505,389,971,326,true)
        type('Lio',568,456,43,blue)
        type('Teste o boné com a camiseta.',567,543,49,ink,800)
        type('A camiseta vende bem e 24 bonés',568,612,41,ink,500)
        type('ainda estão na prateleira.',568,665,41,ink,500)
      })
    },
    ()=>finish(false)
  ]
  const aiScenes=[
    ()=>{
      bg();id('CONVERSA DE EXEMPLO',false,true)
      for(let i=0;i<4;i++){
        const p=back((t-i*.08)/.73)
        piece(1,1132+47*(3-i),373+59*i+(1-p)*410,505*p,-.1+.025*i+.035*Math.sin(t*2))
      }
      rise('Lio, tenho',84,255,86,.01)
      rise('24 bonés',80,377,126,.13,sky)
      rise('parados.',83,493,101,.22,sky)
      detail('Preciso baixar o preço?',90,679,.56,ice,48)
    },
    ()=>{
      bg('white');id('ÚLTIMOS 30 DIAS',true,true)
      rise('Olha o que já vende bem.',800,229,82,0,ink,1415,800,'center')
      for(let j=0;j<2;j++) {
        const k=ease((t-.24-j*.2)/.83), y=426+193*j
        at(0,(1-k)*63,1,0,()=>{
          piece(j,224,y,157,.03*Math.sin(t*3))
          type(j?'Bonés':'Camisetas',366,y,42,ink,700)
          rect(699,y-29,602,58,29,'#d3e0f7')
          rect(699,y-29,(j?41:602)*k,58,22,j?'#4c8aff':blue)
          type(String(Math.round(k*(j?2:30))),1384,y,68,blue,800,'center')
        },k)
      }
      detail('Unidades vendidas na loja de exemplo',472,799,.91,'#374e78',32)
    },
    ()=>{
      bg('blue');id('A IDEIA DO LIO',false,true)
      rise('Mostre os dois',85,267,83,.06,ice,740)
      rise('no provador.',85,359,88,.2,lime,719)
      detail('Quem já escolheu a camiseta',91,517,.45,ice,39)
      detail('pode experimentar o boné',91,570,.56,ice,39)
      detail('na frente do espelho.',91,623,.65,ice,39)
      const p=ease(t/.69), k=back((t-.23)/.73)
      piece(0,1114,440-280*(1-p),p*553,-.13+.03*Math.sin(t*3))
      piece(1,1280,602+202*(1-k),k*467,.12+.025*Math.sin(t*3))
    },
    ()=>{
      bg();id('SEM DESCONTO',false,true)
      const vals=['R$ 89,90','R$ 59,90']
      vals.forEach((v,i)=>{
        const p=ease((t-.2*i)/.62)
        at(325+492*i,405+(1-p)*245,.71+.29*p,.12*(1-p),()=>{
          circle(0,0,189,'#142446')
          piece(i,0,-13,308,-.05*Math.sin(t*2+i))
          type(v,0,276,56,ice,700,'center')
        },p)
      })
      type('+',568,410,87,sky,600,'center')
      pop(t-.74,()=>{
        type('=',1058,410,80,sky,500,'center')
        type('A dupla',1315,318,43,ice,600,'center')
        type('R$ 149,80',1310,423,80,lime,800,'center',-.061,398)
        type('Preço cheio',1315,532,39,mid,600,'center')
      })
    },
    ()=>{
      bg('white');id('NO BALCÃO',true,true)
      const p=ease(t/.59)
      at(348,466,p,.08*(p-1),()=>lio('wave',0,0,508))
      pop(t-.06,()=>{
        rect(667,192,813,251,[37,37,37,7],blue)
        type('“Quer ver como fica',723,279,58)
        type('com o boné azul?”',723,355,58)
      })
      detail('Se 5 clientes levarem o boné,',668,540,1.69,ink,44,817)
      detail('isso soma mais',668,601,1.86,ink,44)
      const v=ease((t-2.05)/1.18)
      if (v)type('R$ '+(299.5*v).toFixed(2).replace('.',','),666,708,114,blue)
      detail('Simulação de vendas, antes dos custos.',673,816,2.48,'#365477',28)
    },
    ()=>finish(true)
  ]
  return (film,time)=>{
    T=time
    const shop=film==='loja'
    const marks=shop?[0,3.75,7.75,11.75,15.75,19.75,23.75,29.25,33]:[0,4,8,12,16,21.85,25]
    const duration=marks.at(-1)
    const j=Math.max(0,Math.min(marks.length-2,marks.findLastIndex(m=>T>=m)))
    t=T-marks[j]
    const left=marks[j+1]-T
    const into=j?1-ease(t/.36):0, out=left<.33&&j<marks.length-2?smooth((.33-left)/.36):0
    c.setTransform(size/1600,0,0,size/1600,0,0)
    c.fillStyle=night;c.fillRect(0,0,1600,900)
    at(800,450,1+into*.08+out*.14,0,()=>{
      c.translate(-800,-450)
      ;(shop?shopScenes:aiScenes)[j]()
    })
    if(j>0&&t<.3 || left<.3&&j<marks.length-2) {
      const k=smooth(.5+(t<.3?t:-left)/.6)
      at(-1500+4600*k,450,1,-.16,()=>{
        rect(-1180,-790,2320,1570,0,sky)
        rect(-1135,-790,2190,1570,0,blue)
        rect(-1035,-790,2070,1570,0,night)
        brand(-164,0,1.3)
      })
    }
    rect(0,892,1600*(T/duration),8,0,'#69b3ff')
  }
}
