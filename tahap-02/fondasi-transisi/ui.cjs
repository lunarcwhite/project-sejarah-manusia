const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-ui'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let receiver,seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{if(!s.includes('\0')){buf+=s;return}let a=s.split('\0');a[0]=buf+a[0];buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id){res[m.id](m.result||m.error);delete res[m.id]}if(m.method==='Page.screencastFrame'){call('Page.screencastFrameAck',{sessionId:m.params.sessionId});if(receiver){let f=receiver;receiver=null;f(m.params)}}if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
const call=(method,params={},sessionId=sid)=>new Promise(r=>{res[++seq]=r;chrome.stdio[3].write(JSON.stringify({method,params,sessionId,id:seq})+'\0')})
const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result?.value
const sleep=t=>new Promise(r=>setTimeout(r,t))
;(async()=>{
let {targetId}=await call('Target.createTarget',{url:'about:blank'})
sid=(await call('Target.attachToTarget',{targetId,flatten:true})).sessionId
await call('Runtime.enable'); await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false})
const open=async file=>{await call('Page.navigate',{url:pathToFileURL(path.join(dir,file)).href});await sleep(550)}
const save=(file,x)=>fs.writeFileSync(file,JSON.stringify(x,null,2))
const assert=require('node:assert/strict'),hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex'),{execFileSync:run}=require('child_process')
const read=f=>fs.readFileSync(f),json=f=>JSON.parse(read(f).toString().replace(/^\uFEFF/,''))
await open('index.html');await sleep(750)
let states=[]
for(let i=0;i<3;i++){
 await ev("document.querySelectorAll('#tabs button')["+i+"].click()");await sleep(450)
 await ev("document.getElementById('point').click()");await sleep(550)
 let r=await ev("[a.videoWidth,b.videoWidth,a.currentTime,b.currentTime,b.duration]")
 console.log(r);states.push(r)
}
await ev("document.getElementById('split').value=38;document.getElementById('split').oninput({target:document.getElementById('split')});document.getElementById('play').click()");await sleep(850)
let test=await ev("[a.currentTime,b.currentTime,b.style.clipPath,b.paused]")
await ev("document.getElementById('play').click()")
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true})
await sleep(250)
let width=await ev('document.documentElement.scrollWidth')
await open('progres.html');await sleep(500);let note=await ev("document.getElementById('note').innerText")
console.log({test,width,note,err})
save('ui.json',{states,test,width,note,err})
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
