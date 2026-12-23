import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
if(process.argv[2]!=='dist') await import('./build.mjs')
const base = new URL('../dist/',import.meta.url)
const port = Number(process.env.PORT || 3000)
const types = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4'}
createServer(async (req,res)=>{
  try{
    const {pathname} = new URL(req.url,'http://localhost')
    const file = new URL('.'+(pathname==='/'?'/index.html':pathname),base)
    if(!fileURLToPath(file).startsWith(fileURLToPath(base))) throw Error()
    const {size} = await stat(file)
    const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start=Number(range?.[1]||0),end=Math.min(Number(range?.[2]||size-1),size-1)
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
    res.writeHead(range?206:200,{'Content-Type':types[pathname.split('.').pop()]||types.html,'Content-Length':end-start+1,
      'Accept-Ranges':'bytes',...(range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
    if(req.method==='HEAD')return res.end()
    const stream=createReadStream(file,{start,end})
    res.on('close',()=>stream.destroy())
    stream.on('error',()=>res.destroy())
    stream.pipe(res)
  }catch{if(!res.headersSent) res.writeHead(404);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
