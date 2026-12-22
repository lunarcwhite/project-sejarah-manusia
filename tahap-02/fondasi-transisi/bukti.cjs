const {execFileSync:run}=require('child_process'),fs=require('fs')
const x=require('./hasil-akhir.json')
const call=args=>run('ffmpeg',['-v','error','-y',...args])
let i=0
for(let [j,f] of [[0,150],[1,149],[1,150],[2,173]]){
 let d=x.results[j]
 for(let [file,start] of [['../transisi/sinematik.mp4',d.p.at-5],[d.file,0]]){
 call(['-ss',String(start+f/30),'-i',file,'-frames:v','1','-vf','scale=480:270','-q:v','2','banding-'+(++i)+'.jpg'])
 }
}
call(['-i','banding-%d.jpg','-vf','tile=2x4','-frames:v','1','-q:v','2','banding.jpg'])
let n=x.results[0].p,at=(u)=>{
 let k=Math.max(0,.025+.115*u)
 let y=.4824+.125*k/7.734375,x=.4735-.415*k/9.84375
 let lat=Math.atan(Math.sinh(Math.PI*(1-2*(246+y*11)/512)))*180/Math.PI
 let lon=(301+14*x)*360/512-180,dist=6.85*Math.exp(-n.v*u+(u>0?.028*u*u:.013*u*u))
 return {lat,lon,dist,globeScale:1.6*1080*Math.PI/180*Math.cos(lat*Math.PI/180)/(dist*Math.PI/180*Math.cos(lat*Math.PI/180)),terrainScale:1.6*1080/dist}
}
let a=at(-1/30),b=at(0),c=at(1/30)
let q={before:a,center:b,after:c,relativeScaleError:Math.abs(b.terrainScale/b.globeScale-1),marker:[960,540]}
console.log(q);fs.writeFileSync('kamera.json',JSON.stringify(q,null,2))
