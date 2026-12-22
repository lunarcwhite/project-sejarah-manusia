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
await open('progres.html');await sleep(400)
let progress=await ev('[document.querySelector("#statusline").innerText,document.querySelectorAll("progress").length]')
console.log(progress,err)
if(process.argv[2]==='akhir'){
 await open('index.html');await sleep(650)
 const state=()=>ev('[a.videoWidth,b.videoWidth,a.currentTime,b.currentTime,b.paused,b.style.clipPath,document.querySelector("#title").innerText]')
 let initial=await state()
 await ev("document.querySelectorAll('[data-pos]')[2].click();document.querySelectorAll('#tabs button')[7].click()")
 await sleep(1150);let middle=await state()
 await sleep(5800);let last=await state()
 await ev("document.querySelector('#prev').click();document.querySelector('#split').value=33;document.querySelector('#split').oninput()");await sleep(380);let split=await state()
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await sleep(350)
 let width=await ev('document.documentElement.scrollWidth')
 console.log({initial,middle,last,split,width,err})
 save('ui.json',{initial,middle,last,split,width,err})
}
await call('Browser.close')
})().catch(e=>{console.error(e);chrome.kill();process.exitCode=1})

