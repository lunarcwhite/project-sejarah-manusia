if(!['lihat','film'].includes(process.argv[2]))throw Error('Pilih lihat atau film')
const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-alam'),'--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{let a=(buf+s).split('\0');buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id)res[m.id](m.result||m.error);if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
const call=(method,params={},sessionId=sid)=>new Promise(r=>{res[++seq]=r;chrome.stdio[3].write(JSON.stringify({method,params,sessionId,id:seq})+'\0')})
const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result?.value
const sleep=t=>new Promise(r=>setTimeout(r,t))
;(async()=>{
let {targetId}=await call('Target.createTarget',{url:'about:blank'})
sid=(await call('Target.attachToTarget',{targetId,flatten:true})).sessionId
await call('Runtime.enable'); await call('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false})
const open=async file=>{await call('Page.navigate',{url:pathToFileURL(path.join(dir,file)).href});await sleep(550)}
const save=(file,x)=>fs.writeFileSync(file,JSON.stringify(x,null,2))
const gpu=await ev(`(()=>{let gl=document.createElement('canvas').getContext('webgl2');if(!gl)return 'tanpa webgl2';let d=gl.getExtension('WEBGL_debug_renderer_info');return [gl.getParameter(d.UNMASKED_RENDERER_WEBGL),gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),navigator.hardwareConcurrency,navigator.userAgent]})()`)
console.log(gpu);
if(process.argv[2]=='geo'){
let data={}
for(let version of [170,186]){
err=[];await open('geo'+version+'.html')
let r=await ev(`(async()=>{try{let t=performance.now(),v=(await runGeo()).views[0];return {ms:performance.now()-t,anchor:v.anchors.pusat,img:v.bg}}catch(e){return {error:String(e)}}})()`)
if(r?.img){fs.writeFileSync('geo'+version+'.png',Buffer.from(r.img.split(',')[1],'base64'));delete r.img}
console.log(version,r,err);data[version]={...r,err};save('geo.json',data)
}}
else if(process.argv[2]=='panel'){
await open('index.html')
for(let width of [1366,390]){
await call('Emulation.setDeviceMetricsOverride',{width,height:width==390?844:870,deviceScaleFactor:1,mobile:false});await sleep(480)
fs.writeFileSync('panel'+width+'.jpg',Buffer.from((await call('Page.captureScreenshot',{format:'jpeg',quality:88})).data,'base64'))
console.log(await ev('[document.title,document.body.scrollWidth,Array.from(document.images).map(i=>i.naturalWidth)]'),err)
}
}else{
await open('demo-v4.html')
for(let i=0;i<90&&!await ev('window.ready');i++)await sleep(250)
console.log('ready',await ev('window.ready'),err)
if(!await ev('window.ready'))throw Error('Demo gagal')
if(process.argv[2]=='lihat'){
for(let f of [12,170,334])fs.writeFileSync('alam'+f+'.jpg',Buffer.from(await ev('ekspor(1,'+f+')'),'base64'))
console.log(await ev('audit'),err)
}else if(process.argv[2]=='film'){
let hasil={}
for(let [i,key] of ['gerabah','kota','batu'].entries()){
if(i!==1)continue;let start=performance.now(),p=spawn('ffmpeg',['-loglevel','error','-n','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','17','-movflags','+faststart',key+'-v4.mp4'],{windowsHide:true,stdio:['pipe','ignore','inherit']})
let closed=new Promise(r=>p.once('close',r)),total=0
for(let f=0;f<360;f++){
let img=await ev('ekspor('+i+','+f+')')
if(!img)throw Error('frame '+f)
let b=Buffer.from(img,'base64');total+=b.length
if(!p.stdin.write(b))await require('events').once(p.stdin,'drain')
}
p.stdin.end();let exit=await closed
hasil[key]={detik:(performance.now()-start)/1000,total,exit,err};console.log(hasil[key]);save('render-lanskap.json',hasil)
}
}else{
let data={}
for(let [i,key] of ['gerabah','kota','batu'].entries()){
let dims=process.argv[2]=='foto'?[960]:[960,1280,1920,3840]
for(let w of dims){
let z=await ev('window.ukur('+i+','+w+','+(w==3840?6:16)+')')
if(!z){console.log(err);throw Error('ukur gagal')}
fs.writeFileSync(key+w+'.jpg',Buffer.from(z.jpg.split(',')[1],'base64'));delete z.jpg;data[key+w]=z
console.log(key,w,z.median,z.ulang,z.calls,z.tri);save(process.argv[2]+'.json',{gpu,data,err})
}}
save('impor.json',await ev('window.audit'))}
}
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill();process.exitCode=1})

