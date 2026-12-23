/* Offline only. Run from the project root after fonts.py. */
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas')
const { spawn }=require('node:child_process')
const { once }=require('node:events')
const fs=require('node:fs')
const film=process.argv[2], sample=process.argv[3]==='sample'
const width=sample?1280:1920, height=width*9/16, fps=30
const seconds={loja:33,lio:25}[film]
if(!seconds)throw Error('Use loja ou lio')
const folder='motion/tmp/'
async function main(){
  for(const n of [500,600,700,800]) GlobalFonts.registerFromPath(folder+'P'+n+'.ttf','P'+n)
  const canvas=createCanvas(width,height), context=canvas.getContext('2d')
  const logo=await loadImage(Buffer.from(fs.readFileSync('assets/sacola.svg','utf8').replace('<svg ','<svg width="512" height="512" ')))
  const skin=await loadImage('assets/lio.webp'),products=await loadImage('assets/pecas.webp')
  const render=(await import('./filmes.mjs')).studio(context,{skin,products,logo},createCanvas(768,768),width)
  if(sample) {
    for(let i=0;i<seconds;i++){render(film,i+.5);fs.writeFileSync(folder+film+String(i).padStart(2,'0')+'.jpg',canvas.toBuffer('image/jpeg',90))}
    return
  }
  const out=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',width+'x'+height,'-r',''+fps,'-i','pipe:0','-i',folder+film+'.wav','-vf','scale=out_color_matrix=bt709:flags=lanczos,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:v','libx264','-crf','16','-preset','veryfast','-threads','4','-c:a','aac','-b:a','192k','-movflags','+faststart',folder+film+'.mp4'],{stdio:['pipe','inherit','inherit']})
  const closed=once(out,'close')
  for(let i=0;i<seconds*fps;i++){
    render(film,i/fps)
    if(!out.stdin.write(Buffer.from(canvas.data())))await once(out.stdin,'drain')
    if(!(i%150))console.log(film,i/fps)
  }
  out.stdin.end()
  if((await closed)[0])throw Error('ffmpeg')
}
main().catch(e=>{console.error(e);process.exit(1)})
