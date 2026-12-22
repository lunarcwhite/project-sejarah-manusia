const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-ui-'+Date.now()),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let receiver,seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{if(!s.includes('\0')){buf+=s;return}let a=s.split('\0');a[0]=buf+a[0];buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id){res[m.id](m.result||m.error);delete res[m.id]}if(m.method==='Page.screencastFrame'){call('Page.screencastFrameAck',{sessionId:m.params.sessionId});if(receiver){let f=receiver;receiver=null;f(m.params)}}if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
const call=(method,params={},sessionId=sid)=>new Promise(r=>{res[++seq]=r;chrome.stdio[3].write(JSON.stringify({method,params,sessionId,id:seq})+'\0')})
const ev=async expression=>(await call('Runtime.evaluate',{expression,userGesture:true,returnByValue:true,awaitPromise:true})).result?.value
const sleep=t=>new Promise(r=>setTimeout(r,t))
;(async()=>{
let {targetId}=await call('Target.createTarget',{url:'about:blank'})
sid=(await call('Target.attachToTarget',{targetId,flatten:true})).sessionId
await call('Runtime.enable'); await call('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false})
const open=async file=>{await call('Page.navigate',{url:pathToFileURL(path.join(dir,file)).href});await sleep(550)}
const save=(file,x)=>fs.writeFileSync(file,JSON.stringify(x,null,2))
const assert=require('node:assert/strict'),hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex'),{execFileSync:run}=require('child_process')
const read=f=>fs.readFileSync(f),json=f=>JSON.parse(read(f).toString().replace(/^\uFEFF/,''))

await open('index.html')
await sleep(1200)
const results=[]
for(let i=0;i<4;i++){
 await ev("document.querySelectorAll('[data-f]')["+i+"].click()")
 await sleep(600)
 const row=await ev('[A.videoWidth,B.videoWidth,A.currentTime,B.currentTime,A.duration,B.duration]')
 assert.equal(await ev('stop'),[540,930,2040,2580][i])
 assert(await ev("$('demo').duration===45 && $('demo').videoWidth===1920"))
 results.push(row)
 assert(row[0]===1920&&row[1]===1920&&row[4]===86&&row[5]===86&&Math.abs(row[2]-row[3])<.01)
}
await ev("document.querySelectorAll('[data-f]')[1].click();$('play').click()")
await sleep(2600)
const check=await ev('[A.currentTime,B.currentTime]')
console.log(check);assert(check[0]>18.6&&Math.abs(check[0]-check[1])<.2)
await ev("$('play').click();$('next').click()")
await sleep(700)
assert(await ev('A.paused&&B.paused&&Math.abs(A.currentTime-B.currentTime)<.01'))
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false})
await sleep(400)
let width=await ev('document.documentElement.scrollWidth')
assert(width<=390)
await open('progres.html')
let status=await ev('document.querySelector("#msg").textContent')
assert(status&&!status.includes('Memuat')&&!err.length)
save('ui-'+Date.now()+'.json',{results,check,width,status,err})
console.log(results,check,width,status)
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
