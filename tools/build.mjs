import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { screens, plans, faq } from './copy.mjs'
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
const screen = ([id,label,ic,title,copy],i) =>
  `<button data-screen="${id}" aria-pressed="${!i}" aria-controls="caption screen-shot" data-title="${escape(title)}" data-copy="${escape(copy)}">${icon(ic)}${label}</button>`
const question = ([title,answer])=>`<details><summary>${title}${icon('Plus')}</summary><p>${answer}</p></details>`
await rm('dist',{recursive:true,force:true})
await mkdir('dist')
const html = (await readFile('index.html','utf8'))
  .replaceAll(/{{ic:(\w+)}}/g, (_,name)=>icon(name))
  .replace('{{screens}}',screens.map(screen).join('\n'))
  .replace('{{plans}}',plans.map(plan).join('\n'))
  .replace('{{faq}}',faq.map(question).join('\n'))
if(html.includes('{{')) throw Error('Conteúdo pendente no HTML')
await writeFile('dist/index.html',html)
for (const file of ['assets','videos','style.css','page.js','lio.js']) await cp(file,'dist/'+file,{recursive:true})
console.log('Lojario · site gerado em dist/')
