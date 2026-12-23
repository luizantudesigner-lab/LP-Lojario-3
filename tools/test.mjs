import {films} from '../motion/story.mjs'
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

test('A galeria e a troca de turno têm capturas próprias para celular e computador',async()=>{
  const tabs=one(/data-screen="([^"]+)"/g)
  assert.equal(new Set(tabs).size,15)
  assert.deepEqual(tabs,screens.map(e=>e[0]))
  const links=one(/data-open="([^"]+)"/g)
  assert.equal(links.length,5)
  for(const v of links)assert.ok(tabs.includes(v))
  assert.equal(one(/class="(shift-step)"/g).length,6)
  for(const photo of one(/data-photo="([^"]+)"/g)){
    for (const folder of ['celular','telas'])assert.ok(await fileSize('assets/'+folder+'/'+photo+'.webp')>1000)
  }
  assert.doesNotMatch(html,/boné|#qty|Ask Lojario|#film\b/i)
})
test('Os dois players são inline, silenciosos, com capítulos, transcrições e dois cortes',async()=>{
  assert.deepEqual(one(/data-film="([^"]+)"/g),['loja','lio'])
  assert.equal(one(/(<video autoplay muted playsinline loop controls preload="none")/g).length,2)
  assert.doesNotMatch(html,/<dialog[^>]+id="film"|<video[^>]+ src=/)
  assert.equal(one(/class="(transcript)"/g).length,2)
  assert.equal(one(/data-seek="(\d+)"/g).length,53)
  const videos=one(/data-(?:wide|phone)="\/([^"]+)"/g)
  assert.equal(new Set(videos).size,4)
  for(const video of videos){
    assert.ok(await fileSize(video.replace('videos/','assets/').replace('.mp4','-poster.webp'))>1000)
    const bytes=await readFile('dist/'+video)
    assert.ok(bytes.length>100_000&&bytes.length<16_000_000)
    assert.equal(bytes.toString('ascii',4,8),'ftyp')
    const header=bytes.indexOf('moov')
    assert.ok(header>0&&header<bytes.indexOf('mdat'))
    const offset=bytes.indexOf('mvhd')+4
    assert.equal(bytes[offset],0)
    assert.equal(bytes.readUInt32BE(offset+16)/bytes.readUInt32BE(offset+12),video.includes('compra')?96:208)
    assert.ok(bytes.includes('avc1')&&bytes.includes('mp4a'))
  }
  for(const v of Object.values(films)) {
    assert.ok(v.chapters.every(([s])=>v.story.some(([start])=>start===s)))
    for (const [i,[t,,,,,photos]] of v.story.entries()) {
      assert.ok((v.story[i+1]?.[0]??v.seconds)-t>=7)
      for(const name of photos?.split('>')??[])assert.ok((await stat('motion/shots/'+name+'.webp')).size>0)
    }
  }
})

test('A simulação é local e separa o dinheiro da compra do lucro',()=>{
  assert.deepEqual(one(/data-growth="(\d+)"/g),['0','20'])
  assert.match(html,/R\$ 480/)
  assert.match(html,/livres no orçamento/)
  assert.match(html,/antes do frete/)
  assert.match(html,/conversa simulada/i)
  assert.match(html,/15 M por R\$ 600/)
  assert.match(html,/R\$ 840/)
  assert.match(html,/R\$ 240/)
})


test('A publicação inclui apenas a página, seus scripts e os arquivos públicos',async()=>{
  assert.deepEqual((await readdir('dist')).sort(),['assets','index.html','lio.js','page.js','style.css','videos'])
  const paths=one(/(?:href|src)="\/([^"]+)"/g)
  for(const p of [...new Set([...paths,'assets/lojario-capa.jpg','assets/lio.webp','assets/balcao-960.webp'])])assert.ok(await fileSize(p)>0)
  assert.match(await readFile('dist/style.css','utf8'),/prefers-reduced-motion:reduce/)
  assert.match(script,/IntersectionObserver/)
})
