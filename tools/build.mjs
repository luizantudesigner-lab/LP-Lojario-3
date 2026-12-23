import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { films } from '../motion/story.mjs'
import { screens, plans, faq, shift } from './copy.mjs'
const icons = JSON.parse(await readFile('tools/icons.json','utf8'))
const icon = name => {
  if (!icons[name]) throw Error('Ícone ausente '+name)
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
}
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const plan = p => `<article class="plan ${p.id}">
  <div class="plan-top"><h3>${icon(p.icon)}${p.name}</h3>${p.id==='pro'?'<small>Recomendado</small>':''}</div>
  <p>${p.purpose}</p>
  <div class="amount"><span>R$</span>${p.first} <small>no 1º mês</small></div>
  <p class="renew">Depois, <b>R$ ${p.regular}/mês</b></p>
  <a class="button" href="https://painel.lojario.com/checkout?plano=${p.id}">Escolher ${p.name} ${icon('ArrowUpRight')}</a>
  <ul>${p.items.map(x=>`<li>${icon('Check')}${x}</li>`).join('')}</ul>
</article>`
const screen = ([id,label,ic,title,copy,photo],i) =>
  `<button data-screen="${id}" aria-pressed="${!i}" aria-controls="caption screen-shot" data-title="${escape(title)}" data-copy="${escape(copy)}" data-photo="${photo}">${icon(ic)}${label}</button>`
const time = seconds => Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
const film = key => {
  const {title,seconds,chapters,story}=films[key]
  const name=key==='loja'?'Lojario':'Lojario Intelligence'
  const file=key==='loja'?'da-venda-ao-lucro':'a-compra-certa'
  return `<div class="cinema" data-film="${key}">
    <div class="film-frame">
      <video autoplay muted playsinline loop controls preload="none" aria-label="${name} · ${title} · ${time(seconds)}" aria-describedby="${key}-note"
        data-wide="/videos/${file}.mp4" data-phone="/videos/${file}-m.mp4"
        poster="/assets/${file}-poster.webp" data-cover="/assets/${file}-m-poster.webp"></video>
      <noscript><a href="/videos/${file}.mp4">Assistir ao vídeo de ${time(seconds)}</a></noscript>
      <button class="retry button" hidden>${icon('Play')} Reproduzir vídeo</button>
    </div>
    <div class="chapters" role="group" aria-label="Capítulos de ${title}">
      ${chapters.map(([at,label],i)=>`<button data-seek="${at}" aria-pressed="${!i}"><span>${time(at)}</span>${label}</button>`).join('')}
    </div>
    <div class="below-film">
      <span id="${key}-note">Demonstração com dados fictícios · ${time(seconds)}</span>
      <a href="/videos/${file}.mp4" hidden class="direct">Abrir o vídeo diretamente</a>
    </div>
    <details class="transcript">
      <summary>Ler a demonstração completa ${icon('Plus')}</summary>
      <ol>${story.map(([at,section,title,body])=>`<li><button data-seek="${at}" aria-label="Ver ${section} em ${time(at)}">${time(at)} ${icon('Play')}</button><div><strong>${section}</strong><p>${title.replaceAll('|',' ')} ${body}</p></div></li>`).join('')}</ol>
    </details>
  </div>`
}
const steps = shift.map(([photo,time,title,headline,body,tip],i)=>`<button class="shift-step" data-photo="${photo}" data-head="${escape(headline)}" data-body="${escape(body)}" data-tip="${escape(tip)}" aria-pressed="${!i}" aria-controls="work-text work-photo"><small>${time}</small><span>${title}</span></button>`).join('')
const firstStep = `<h3>${shift[0][3]}</h3><p>${shift[0][4]}</p><p>${shift[0][5]}</p>`

const question = ([title,answer])=>`<details><summary>${title}${icon('Plus')}</summary><p>${answer}</p></details>`
await rm('dist',{recursive:true,force:true})
await mkdir('dist')
const html = (await readFile('index.html','utf8'))
  .replaceAll(/{{ic:(\w+)}}/g, (_,name)=>icon(name))
  .replaceAll(/{{movie:(loja|lio)}}/g,(_,key)=>film(key))
  .replace('{{steps}}',steps)
  .replace('{{firstStep}}',firstStep)
  .replace('{{screenCount}}',String(screens.length))
  .replace('{{initialTitle}}',screens[0][3])
  .replace('{{initialCopy}}',screens[0][4])
  .replace('{{screens}}',screens.map(screen).join('\n'))
  .replace('{{plans}}',plans.map(plan).join('\n'))
  .replace('{{faq}}',faq.map(question).join('\n'))
if(html.includes('{{')) throw Error('Conteúdo pendente no HTML')
await writeFile('dist/index.html',html)
for (const file of ['assets','videos','style.css','page.js','lio.js']) await cp(file,'dist/'+file,{recursive:true})
await mkdir('dist/assets/telas')
for(const photo of new Set([...html.matchAll(/data-photo="([a-z]+)"/g)].map(m=>m[1]))){
  await cp('motion/shots/'+photo+'.webp','dist/assets/telas/'+photo+'.webp')
}
console.log('Lojario · site gerado em dist/')
