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
const result=await ev(`new Promise(async resolve=>{
let initial=v.getVideoPlaybackQuality(),frames=[],events=[],start=performance.now()
for(let k of ['waiting','stalled','seeking','error','playing','pause','ended'])v.addEventListener(k,()=>events.push([k,v.currentTime]))
function capture(t,m){frames.push([Math.round(m.mediaTime*30),m.presentedFrames,Math.round(t-start)]);v.requestVideoFrameCallback(capture)}
v.requestVideoFrameCallback(capture)
function end(reason){let q=v.getVideoPlaybackQuality();resolve({reason,prior:initial.droppedVideoFrames,total:q.totalVideoFrames-initial.totalVideoFrames,dropped:q.droppedVideoFrames-initial.droppedVideoFrames,seconds:(performance.now()-start)/1000,events,frames})}
v.onended=()=>end('ended');setTimeout(()=>end('timeout'),110000)
await v.play()
})`)
assert(result)
let file='siap-'+Date.now()+'.json'
save(file,result)
console.log(file,JSON.stringify({...result,frames:result.frames.length}),err)
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
