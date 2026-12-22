const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-uji'),'--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
console.log(gpu);save('gpu.json',gpu)

let results={}
for(let v of [170,186,188]){
err=[];await open('skill'+v+'.html')
let z=await ev('window.hasil')
results[v]={...z,err};console.log(results[v])
}
save('skill.json',results)
await open('geo188.html')
let geo=await ev("(async()=>{try{let t=performance.now(),v=(await runGeo()).views[0];return {ms:performance.now()-t,anchor:v.anchors.pusat,img:v.bg}}catch(e){return {error:String(e)}}})()")
if(geo?.img){fs.writeFileSync('geo188.png',Buffer.from(geo.img.split(',')[1],'base64'));delete geo.img}
console.log(geo);save('geo.json',{...require('./geo.json'),188:geo})
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill()})