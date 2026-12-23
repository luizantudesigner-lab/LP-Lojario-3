import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import './build.mjs'
import { screens } from './copy.mjs'

const html=await readFile('dist/index.html','utf8')
const script=await readFile('dist/page.js','utf8')
const one=(pattern,s=html)=>Array.from(s.matchAll(pattern),m=>m[1])
const fileSize=async path => (await stat('dist/'+path)).size

test('O HTML contém conteúdo, acesso ao painel e caminhos internos válidos',()=>{
  assert.equal(one(/(<h1\b)/g).length,1)
  assert.ok(html.includes('https://painel.lojario.com/'))
  assert.doesNotMatch(html,/\{\{|<iframe|<form|Vimeo|vimeo\.com/i)
  const ids=one(/\bid="([^"]+)"/g)
  assert.equal(ids.length,new Set(ids).size)
  for(const name of [...one(/href="#([^"]+)"/g),...one(/aria-(?:labelledby|controls|describedby)="([^"]+)"/g).flatMap(s=>s.split(' '))]){
    assert.ok(ids.includes(name),'Seção ausente '+name)
  }
})

test('O preço inicial, a renovação e o destino de cada assinatura ficam juntos',()=>{
  const expected=[
    ['essencial','49,90','89,90'],['pro','79,90','149,90'],['intelligence','189,90','299,90']
  ]
  const cards=one(/<article class="plan ([\s\S]*?)<\/article>/g)
  assert.equal(cards.length,3)
  const urls=expected.map(([id])=>'https://painel.lojario.com/checkout?plano='+id)
  for(const [i,[id,promo,regular]] of expected.entries()){
    const card=cards[i]
    assert.ok(card.startsWith(id+'"'))
    assert.ok(card.includes('R$</span>'+promo+' <small>no 1º mês'))
    assert.ok(card.includes('R$ '+regular+'/mês'))
    assert.deepEqual(one(/href="([^"]+)"/g,card),[urls[i]])
  }
  assert.deepEqual(one(/href="([^"]*\/checkout[^"]*)"/g),[urls[2],...urls])
  assert.match(html,/renovação automática/)
  assert.match(html,/exclusiva da conta do dono/)
  assert.doesNotMatch(script,/\bfetch\s*\(|XMLHttpRequest|localStorage|sendBeacon/)
})

test('As oito telas e os seis atalhos têm imagens para celular e computador',async()=>{
  const tabs=one(/data-screen="([^"]+)"/g)
  assert.equal(new Set(tabs).size,8)
  assert.deepEqual(tabs,screens.map(e=>e[0]))
  const links=one(/data-open="([^"]+)"/g)
  assert.equal(links.length,7) // Seis atalhos e um link na seção Equipe
  for(const v of links)assert.ok(tabs.includes(v))
  for(const tab of tabs)for(const suffix of ['','-m'])assert.ok(await fileSize('assets/telas/'+tab+suffix+'.webp')>1000)
})

test('Os filmes só entram no player após o clique e podem começar sem baixar o arquivo inteiro',async()=>{
  assert.deepEqual(one(/data-film="([^"]+)"/g),['loja','lio'])
  assert.match(html,/<video controls playsinline preload="none" [^>]*><\/video>/)
  assert.doesNotMatch(html,/<(?:link|video|source)[^>]+\.mp4/)
  for(const key of ['lio','loja']){
    assert.ok(html.includes('href="/videos/'+key+'.mp4"'))
    assert.ok(await fileSize('assets/'+key+'-poster.webp')>1000)
    const bytes=await readFile('dist/videos/'+key+'.mp4')
    assert.ok(bytes.length>100_000 && bytes.length<4_000_000)
    assert.equal(bytes.toString('ascii',4,8),'ftyp')
    const header=bytes.indexOf('moov')
    assert.ok(header>0 && header<bytes.indexOf('mdat'))
  }
})

test('A publicação inclui apenas a página, seus scripts e os arquivos públicos',async()=>{
  assert.deepEqual((await readdir('dist')).sort(),['assets','index.html','lio.js','page.js','style.css','videos'])
  const paths=one(/(?:href|src)="\/([^"]+)"/g)
  for(const p of [...new Set([...paths,'assets/lojario-capa.jpg','assets/lio.webp','assets/balcao-960.webp'])])assert.ok(await fileSize(p)>0)
  assert.match(await readFile('dist/style.css','utf8'),/prefers-reduced-motion:reduce/)
  assert.match(script,/video\.removeAttribute\('src'\)/)
})
