const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-tinjau'),'--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{let a=(buf+s).split('\0');buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id)res[m.id](m.result||m.error);if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
const call=(method,params={},sessionId=sid)=>new Promise(r=>{res[++seq]=r;chrome.stdio[3].write(JSON.stringify({method,params,sessionId,id:seq})+'\0')})
const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result?.value
const sleep=t=>new Promise(r=>setTimeout(r,t))
;(async()=>{
let {targetId}=await call('Target.createTarget',{url:'about:blank'})
sid=(await call('Target.attachToTarget',{targetId,flatten:true})).sessionId
await call('Runtime.enable'); await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false})
const open=async file=>{await call('Page.navigate',{url:pathToFileURL(path.join(dir,file)).href});await sleep(550)}
const save=(file,x)=>fs.writeFileSync(file,JSON.stringify(x,null,2))
await open('optimasi.html');await sleep(500)
await ev("document.querySelector('#gigi').click()");await sleep(350)
for(let i of [0,1]){
 await ev("buttons["+i+"].click()");await sleep(550)
 console.log(await ev("[video.currentTime,video.duration,video.videoWidth,video.getAttribute('src')]"))
}
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true})
await sleep(250);console.log(await ev('document.documentElement.scrollWidth'),err)
await call('Browser.close')
})().catch(e=>{console.error(e);chrome.kill();process.exitCode=1})
