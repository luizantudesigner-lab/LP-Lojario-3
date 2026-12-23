// Build samples or original masters. These dependencies are not used on the public site.
const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const fs=require('node:fs')
const film=process.argv[2],portrait=process.argv.includes('phone'),sample=process.argv.includes('sample')
const width=portrait?960:sample?1120:1920,height=width*(portrait?1.25:9/16),fps=24
const folder='motion/tmp/',id=film+(portrait?'-m':'')
async function render(){
 fs.mkdirSync(folder,{recursive:true})
 const {films}=await import('./story.mjs')
 const {story,seconds}=films[film]
 for(const n of [500,600,700,800]) GlobalFonts.registerFromPath(folder+'P'+n+'.ttf','P'+n)
 const canvas=createCanvas(width,height),cx=canvas.getContext('2d')
 const images={make:createCanvas,skin:await loadImage('assets/lio.webp'),balcao:await loadImage('assets/balcao-1672.webp'),
  logo:await loadImage(Buffer.from(fs.readFileSync('assets/sacola.svg','utf8').replace('<svg ','<svg width="512" height="512" ')))}
 for(const key of new Set(story.flatMap(s=>s[5]?.split('>')||[])))images[key]=await loadImage('motion/shots/'+key+'.webp')
 const draw=(await import('./filmes.mjs')).studio(cx,images,film,portrait,width)
 if(sample){
  for(const [start] of story){
    for(const wait of [1.8,5.6]){
     draw(start+wait)
     fs.writeFileSync(folder+id+'-'+String(start).padStart(3,'0')+'-'+Math.floor(wait)+'.jpg',canvas.toBuffer('image/jpeg',92))
    }
  }
  return
 }
 const out=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',width+'x'+height,'-r',''+fps,'-i','pipe:0','-i',folder+film+'.wav','-vf','scale=out_color_matrix=bt709:flags=lanczos,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:v','libx264','-crf','16','-preset','veryfast','-threads','3','-g','96','-c:a','aac','-b:a','192k','-movflags','+faststart',folder+id+'.mp4'],{stdio:['pipe','inherit','inherit']})
 const closed=once(out,'close')
 for(let i=0;i<seconds*fps;i++){
   draw(i/fps)
   if(!out.stdin.write(Buffer.from(canvas.data())))await once(out.stdin,'drain')
   if(!(i%(fps*10)))console.log(id,Math.round(i/fps),new Date().toISOString())
 }
 out.stdin.end()
 if((await closed)[0])throw Error('FFmpeg não concluiu')
}
render().catch(e=>{console.error(e);process.exit(1)})
