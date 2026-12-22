from pathlib import Path
p=Path('adegan.js');s=p.read_text()
s=s.replace('18-i*.28,3.1','18-i*.26,3.1')
s=s.replace('return {s,cam,pose:u=>','''let strips=[],hedges=[]
for(let j=0;j<14;j++)for(let i=0;i<15;i++){
let x=-34+8.9*i,z=-93+8.3*j
if(z>-43&&x<45)continue
strips.push([x,.025,z,8.6,.05,7.9,0,.4+.7*rnd()])
for(let k=0;k<6;k++)hedges.push([x-3.7+1.4*k,.16,z,.46,.24,7.72,0,.35+rnd()*.65])}
batch(s,cube,new T.MeshStandardMaterial({color:0xa98653}),strips)
batch(s,cube,new T.MeshStandardMaterial({color:0x9a993c}),hedges)
return {s,cam,pose:u=>''')
s=s.replace('let f=frames[Math.min(480,Math.floor(u*180))];tools.forEach((o,i)=>{let v=f[i?\'pukul\':\'serpih\'];o.position.fromArray(v);o.quaternion.fromArray(v,3)})', '''let tick=u*180,k=Math.floor(tick),q=tick-k;tools.forEach((o,i)=>{let n=i?'pukul':'serpih',v=frames[k][n],w=frames[k+1][n];o.position.fromArray(v).lerp(new T.Vector3().fromArray(w),q);o.quaternion.fromArray(v,3).normalize().slerp(new T.Quaternion().fromArray(w,3).normalize(),q)})''')
s=s.replace('.035+u*.19','.035+u*.13').replace('.194-u*.092','.21-u*.111')
s=s.replace('window.ukur=', '''window.ekspor=(i,f)=>{stop();if(C.width!==1920)R.setSize(1920,1080,false);draw(i,f/30);return C.toDataURL('image/jpeg',.957).split(',')[1]}
window.ukur=''')
p.write_text(s)
p=Path('uji.cjs');s=p.read_text()
s=s.replace("let dims=process.argv[2]=='foto'?[960]:[960,1920,3840]","let dims=process.argv[2]=='foto'?[960]:[960,1280,1920,3840]").replace("w==3840?3:8","w==3840?6:16")
s=s.replace("console.log(await ev('window.audit'),err);","")
s=s.replace("let data={}\nfor(let [i,key]", """if(process.argv[2]=='film'){
let hasil={}
for(let [i,key] of ['gerabah','kota','batu'].entries()){
let start=performance.now(),p=spawn('ffmpeg',['-loglevel','error','-n','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','17','-movflags','+faststart',key+'.mp4'],{windowsHide:true,stdio:['pipe','ignore','inherit']})
let closed=new Promise(r=>p.once('close',r)),total=0
for(let f=0;f<360;f++){
let img=await ev('ekspor('+i+','+f+')')
if(!img)throw Error('frame '+f)
let b=Buffer.from(img,'base64');total+=b.length
if(!p.stdin.write(b))await require('events').once(p.stdin,'drain')
}
p.stdin.end();let exit=await closed
hasil[key]={detik:(performance.now()-start)/1000,total,exit,err};console.log(hasil[key]);save('film.json',hasil)
}
}else{
let data={}
for(let [i,key]""").replace("save('impor.json',await ev('window.audit'))","save('impor.json',await ev('window.audit'))}")
p.write_text(s)

