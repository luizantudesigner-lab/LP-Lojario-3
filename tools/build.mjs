import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { films } from '../motion/story.mjs'
import { screens, groups, plans, faq } from './copy.mjs'
const icons = JSON.parse(await readFile('tools/icons.json','utf8'))
const icon = name => {
  if (!icons[name]) throw Error('Ícone ausente '+name)
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
}
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const plan = p => `<article id="plano-${p.id}" class="plan ${p.id}">
  <div class="plan-top"><h3>${icon(p.icon)}${p.name}</h3>${p.id==='pro'?'<small>Recomendado</small>':''}</div>
  <p>${p.purpose}</p>
  <div class="amount"><span>R$</span>${p.first} <small>no 1º mês</small></div>
  <p class="renew">Depois, <b>R$ ${p.regular}/mês</b></p>
  <a class="button" href="https://painel.lojario.com/checkout?plano=${p.id}">Escolher ${p.name} ${icon('ArrowUpRight')}</a>
  <ul>${p.items.map(x=>`<li>${icon('Check')}${x}</li>`).join('')}</ul>
</article>`
const screen = ([photo,label,copy]) =>
  `<option value="${photo}" data-copy="${escape(copy)}">${label}</option>`
const options = screens.map((entry,index)=>{
  const group=groups[entry[0]]
  if(!group)return screen(entry)
  return (index?'</optgroup>':'')+'<optgroup label="'+escape(group)+'">'+screen(entry)
}).join('\n')+'</optgroup>'
const film = key => {
  const {title,file,story}=films[key]
  const name=key==='loja'?'Lojario':'Lojario Intelligence'
  const lines=story.map(scene=>scene[3].replaceAll('|',' '))
  const blocks=[]
  for(let n=0;n<lines.length;n+=3)blocks.push(lines.slice(n,n+3).join(' '))
  return `<div class="cinema" data-film="${key}">
    <div class="film-frame">
      <video autoplay muted playsinline loop controls preload="none" aria-label="${name} · ${title}" aria-describedby="${key}-note"
        data-wide="/videos/${file}.mp4" data-phone="/videos/${file}-m.mp4"
        poster="/assets/${file}-poster.webp" data-cover="/assets/${file}-m-poster.webp"></video>
      <noscript><a href="/videos/${file}.mp4">Assistir ao vídeo</a></noscript>
      <button class="retry button" hidden>${icon('Play')} Reproduzir vídeo</button>
    </div>
    <a href="/videos/${file}.mp4" hidden class="direct">Abrir o vídeo diretamente</a>
    <details class="transcript">
      <summary>Prefere ler? ${icon('Plus')}</summary>
      <div id="${key}-note">${blocks.map(copy=>`<p>${copy}</p>`).join('')}</div>
    </details>
  </div>`
}
const question = ([title,answer,id])=>`<details${id?' id="'+id+'"':''}><summary>${title}${icon('Plus')}</summary><p>${answer}</p></details>`
await rm('dist',{recursive:true,force:true})
await mkdir('dist')
const html = (await readFile('index.html','utf8'))
  .replaceAll(/{{ic:(\w+)}}/g, (_,name)=>icon(name))
  .replaceAll(/{{movie:(loja|lio)}}/g,(_,key)=>film(key))
  .replace('{{initialCopy}}',screens[0][2])
  .replace('{{screens}}',options)
  .replace('{{plans}}',plans.map(plan).join('\n'))
  .replace('{{faq}}',faq.map(question).join('\n'))
if(html.includes('{{')) throw Error('Conteúdo pendente no HTML')
await writeFile('dist/index.html',html)
for (const file of ['assets','videos','style.css','page.js','lio.js']) await cp(file,'dist/'+file,{recursive:true})
await mkdir('dist/assets/telas')
for(const [photo] of screens){
  await cp('motion/shots/'+photo+'.webp','dist/assets/telas/'+photo+'.webp')
}
console.log('Lojario · site gerado em dist/')
