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
for(let i=0;i<50&&!await ev('ready');i++) await sleep(200)
assert(await ev('ready && v.paused && v.currentTime===0'))
await sleep(500)
assert.equal(await ev('v.duration'),86)

const samples=await ev(`(async()=>{
 const rows=[]
 const seek=fn=>new Promise(resolve=>{
   let token=v.requestVideoFrameCallback((t,m)=>resolve(Math.round(m.mediaTime*30)))
   fn()
   setTimeout(()=>{v.cancelVideoFrameCallback(token);resolve(null)},3000)
 })
 const marks=[...document.querySelectorAll('#titik button')]
 for(let i of [8,1,12,4,9,6,2,13,7,10,5,3,11,14,0]){
   const expected=Math.round(30*parseFloat(marks[i].textContent.replace(',','.')))
   const shown=await seek(()=>marks[i].click())
   rows.push([expected,shown])
 }
 for(let f of [500,981,600,858,885,1731,1981,2578]){
    rows.push([f,await seek(()=>go(f))])
    rows.push([f+1,await seek(()=>document.querySelector('#next').click())])
    rows.push([f,await seek(()=>document.querySelector('#prev').click())])
 }
 return rows
})()`)
console.log(JSON.stringify(samples),err)
save('navigasi-'+Date.now()+'.json',samples)
assert(samples.every(([a,b])=>a===b))
await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false})
await sleep(500)
console.log(await ev('document.documentElement.scrollWidth'))
assert(await ev('document.documentElement.scrollWidth<=390'))
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
