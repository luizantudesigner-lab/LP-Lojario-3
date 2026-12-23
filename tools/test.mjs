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
  const cards=one(/<article id="plano-[a-z]+" class="plan ([\s\S]*?)<\/article>/g)
  assert.equal(cards.length,3)
  const urls=expected.map(([id])=>'https://painel.lojario.com/checkout?plano='+id)
  for(const [i,[id,promo,regular]] of expected.entries()){
    const card=cards[i]
    assert.ok(card.startsWith(id+'"'))
    assert.ok(card.includes('R$</span>'+promo+' <small>no 1º mês'))
    assert.ok(card.includes('R$ '+regular+'/mês'))
    assert.deepEqual(one(/href="([^"]+)"/g,card),[urls[i]])
  }
  assert.deepEqual(one(/href="([^"]*\/checkout[^"]*)"/g),urls)
  assert.match(html,/renovação mensal automática/)
  assert.match(html,/exclusiva do dono/)
  assert.doesNotMatch(script,/\bfetch\s*\(|XMLHttpRequest|localStorage|sendBeacon/)
})

test('As telas ficam em uma única seção opcional, com versão para celular e computador',async()=>{
  assert.equal(one(/(id="tour")/g).length,1)
  assert.match(html,/<div id="tour" class="showcase" hidden>/)
  assert.doesNotMatch(html,/<img[^>]+src="\/assets\/(celular|telas)\//)
  const choices=one(/<option value="([^"]+)"/g)
  assert.equal(new Set(choices).size,24)
  assert.deepEqual(choices,screens.map(e=>e[0]))
  for(const photo of choices){
    for(const folder of ['celular','telas'])assert.ok(await fileSize('assets/'+folder+'/'+photo+'.webp')>1000)
  }
  assert.equal(one(/(<details\b)/g,html.split('id="como-comeca"')[1]).length,9)
})
test('Vídeos integrados à página, sem som no início, com leitura e corte para celular',async()=>{
  assert.deepEqual(one(/data-film="([^"]+)"/g),['loja','lio'])
  assert.equal(one(/(<video autoplay muted playsinline loop controls preload="none")/g).length,2)
  assert.doesNotMatch(html,/<dialog[^>]+id="film"|<video[^>]+ src=/)
  assert.equal(one(/class="(transcript)"/g).length,2)
  const videos=one(/data-(?:wide|phone)="\/([^"]+)"/g)
  assert.equal(new Set(videos).size,4)
  assert.deepEqual(videos,Object.values(films).flatMap(v=>['','-m'].map(s=>'videos/'+v.file+s+'.mp4')))
  for(const video of videos){
    assert.ok(await fileSize(video.replace('videos/','assets/').replace('.mp4','-poster.webp'))>1000)
    const bytes=await readFile('dist/'+video)
    assert.ok(bytes.length>100_000&&bytes.length<16_000_000)
    assert.equal(bytes.toString('ascii',4,8),'ftyp')
    const header=bytes.indexOf('moov')
    assert.ok(header>0&&header<bytes.indexOf('mdat'))
    const offset=bytes.indexOf('mvhd')+4
    assert.equal(bytes[offset],0)
    // AAC padding can extend the container by a fraction of a video frame.
    const duration=bytes.readUInt32BE(offset+16)/bytes.readUInt32BE(offset+12)
    const expected=video.includes('motivo')?56:86
    assert.ok(Math.abs(duration-expected)<1/24,video+' '+duration)
    assert.ok(bytes.includes('avc1')&&bytes.includes('mp4a'))
  }
  assert.deepEqual((await readdir('dist/videos')).sort(),videos.map(p=>p.slice(7)).sort())
})

test('Os filmes usam frases que também podem ser lidas na página',()=>{
  for(const v of Object.values(films)){
    assert.equal(v.story[0][0],0)
    for (const [i,[start,,,phrase]] of v.story.entries()){
      assert.ok((v.story[i+1]?.[0]??v.seconds)-start>=5)
      assert.ok(html.includes(phrase.replaceAll('|',' ')))
      assert.doesNotMatch(phrase,/\d|R\$|%/)
    }
  }
})

test('O visitante conhece os benefícios antes de ver preços ou exemplos de dados',()=>{
  assert.doesNotMatch(html,/<table|data-growth|pergunta\.webp|1\.080|32\.450|8\.620|conversa simulada|Ask Lojario/i)
  assert.doesNotMatch(script,/scenario\(|data-growth|\.q-buttons|\.chapters|\.shift-step/)
  const main=html.split('<main')[1].split('<section class="plans')[0]
  assert.doesNotMatch(main,/R\$|[0-9]+% mais vendas/)
  assert.match(main,/estoque/)
  assert.match(main,/inteligência artificial/)
  assert.match(main,/quem vai abrir a loja/)
  assert.match(html,/contratação abre em breve/i)
  assert.match(html,/limite de 60 pedidos por dia/)
})
test('A publicação inclui apenas a página, seus scripts e os arquivos públicos',async()=>{
  assert.deepEqual((await readdir('dist')).sort(),['assets','index.html','lio.js','page.js','style.css','videos'])
  const paths=one(/(?:href|src)="\/([^"]+)"/g)
  for(const p of [...new Set([...paths,'assets/lojario-capa.jpg','assets/lio.webp','assets/balcao-960.webp'])])assert.ok(await fileSize(p)>0)
  assert.match(await readFile('dist/style.css','utf8'),/prefers-reduced-motion:reduce/)
  assert.match(script,/IntersectionObserver/)
})
