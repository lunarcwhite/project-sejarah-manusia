const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8'),w=fs.writeFileSync
let html=r('demo-1.html')
let start=html.indexOf(' if(f<150)put(A(q))'),end=html.indexOf(' if(i>0)',start)
if(start<0||end<0)throw Error()
html=html.slice(0,start)+`
 m=sm(3.45,6.55,t)
 function focus(arr,a,blur){
 h.globalAlpha=1;h.drawImage(arr[0],0,0);if(arr[1])h.drawImage(arr[1],0,0)
 g.save();g.globalAlpha=a;g.filter='blur('+blur.toFixed(3)+'px)';g.drawImage(layer,0,0);g.restore()
 }
 if(m<1)focus(A(q),1,12*sm(3.55,5.65,t))
 if(m>0)focus(B(28.5+u*.84),m,11*(1-sm(4.25,6.35,t)))
 let shade=.32*sm(3.35,5.9,t)*(1-sm(5.9,8.4,t))
 g.fillStyle='rgba(9,16,22,'+shade+')';g.fillRect(0,0,W,H)
`+html.slice(end)
html=html.replace('q=26+t','q=26+t-.6*Math.pow(Math.max(0,t-3.5),2)/3.6').replace('14+17*sm(3.4,5.08,t),1-sm(5,5.35,t)','14+12*sm(3.2,5.5,t),.84*(1-sm(4.15,5.85,t))').replace('let k=p.correction*4*m*(1-m)','let k=0')
w('lembut.html',html)
let s=r('uji.cjs')
w('render-lembut.cjs',s.slice(0,s.indexOf('const log='))+`
await open('lembut.html')
for(let n=0;n<90&&!await ev('!!window.ready');n++)await sleep(150)
fs.mkdirSync('lembut',{recursive:true})
for(let f=0;f<300;f++){
let jpg=await ev('paint('+f+')')
assert(jpg);fs.writeFileSync('lembut/'+String(f).padStart(3,'0')+'.jpg',Buffer.from(jpg,'base64'))
if(f%50===0)console.log(f)
}
await call('Browser.close')
run('ffmpeg',['-loglevel','error','-y','-framerate','30','-i','lembut/%03d.jpg','-c:v','libx264','-threads','4','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart','tanda-v2.mp4'])
run('ffmpeg',['-loglevel','error','-y','-ss','3','-i','tanda-v2.mp4','-vf','fps=2,scale=384:216,tile=3x3','-frames:v','1','lembut.jpg'])
`+s.slice(s.lastIndexOf('})().catch')))
let c=r('cek-akhir.cjs')
w('ukur-lembut.cjs',c.slice(0,c.indexOf('for(let p of plans)'))+`
let data={}
for(let file of ['tanda-final.mp4','tanda-v2.mp4']){
 let o=measure(file,0);data[file]=o
 console.log(file,o.peak,o.jump,o.stills,o.diff[150],Math.max(...o.diff.slice(90,220)),o.light.filter((_,i)=>i%20===0))
}
fs.writeFileSync('ukur-lembut.json',JSON.stringify(data))
`)

