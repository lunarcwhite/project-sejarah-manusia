const {spawn}=require('child_process'),fs=require('fs')
const file=process.argv[2]
const p=spawn('ffmpeg',['-v','error','-threads','3','-i',file+'.mp4','-filter_threads','2','-vf','scale=16:1080:flags=area,format=yuv444p','-f','rawvideo','pipe:1'],{stdio:['ignore','pipe','inherit'],windowsHide:true})
const H=1080,W=16,L=W*H,N=3*L
let left=Buffer.alloc(0),rows=[]
p.stdout.on('data',chunk=>{
 let b=Buffer.concat([left,chunk]),k=0
 for(;k+N<=b.length;k+=N){
 let peak=0,where=0,channel=0
 for(let j=0;j<3;j++){
 let start=k+j*L
 for(let y of [270,540,810]){
 for(let line=y-12;line<y+12;line++){
 let sum=0,pos=start+line*W
 for(let x=pos;x<pos+W;x++)sum+=b[x]-(b[x-16*W]+b[x+16*W])*.5
 if(Math.abs(sum)/W>peak){peak=Math.abs(sum)/W;where=line;channel=j}
 }
 }
 }
 rows.push({n:rows.length,peak,where,channel})
 }
 left=b.subarray(k)
})
p.on('close',code=>{
 if(code||rows.length!==2580)throw Error('Proses pemindaian gagal '+rows.length)
 let cuts=[8,16,24,35,49,60,71].map(f=>rows.slice(f*30,f*30+36).sort((a,b)=>b.peak-a.peak)[0])
 console.log(file,cuts)
 fs.writeFileSync(file+'-baris.json',JSON.stringify({cuts,rows}))
})
