const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-ukur'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
const plan=json('timeline.json'),fps=plan.fps,rate=48000
const boundary=(sample,hz)=>Math.round(sample*hz/rate)
function compile(shots,hz){
 assert([24,25,30,60].includes(hz))
 let end=0,ids=new Set()
 return shots.map(o=>{
 assert(!ids.has(o.id)&&/^[A-Z0-9]+$/.test(o.id));ids.add(o.id)
 assert.equal(o.start,end)
 assert([o.start,o.stop,o.offset].every(x=>Number.isSafeInteger(x)&&x>=0))
 end=o.stop
 let first=boundary(o.start,hz),count=boundary(end,hz)-first
 assert(count>0&&o.offset+count*rate/hz<=o.limit*rate)
 let cues=o.cues.map(x=>{let frame=boundary(x,hz);assert(x>=o.start&&x<end&&frame>=first&&frame<first+count);return {sample:x,frame,delta:frame*rate/hz-x}})
 return {...o,first,count,cues}
 })
}
const tests=[24,25,30,60].map(hz=>{
 let shots=compile(plan.shots,hz),frames=shots.reduce((n,o)=>n+o.count,0)
 assert.equal(frames,10*hz)
 let error=Math.max(...shots.flatMap(o=>o.cues.map(c=>Math.abs(c.delta))))
 assert(error<=rate/hz/2)
 return {hz,frames,error,shots}
})
let shots=compile(plan.shots,fps)
const version=(await call('Browser.getVersion')).product
const env={version,node:process.version,ffmpeg:run('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0],fonts:{},renderer:hash(read(__filename))}
for(let f of ['georgia','georgiai','georgiab','georgiaz','arial','arialbd'])env.fonts[f]=hash(read('C:/Windows/Fonts/'+f+'.ttf'))
let report={env,tests,shots:[],publish:false}
await call('Network.enable');await call('Network.setBlockedURLs',{urls:['http://*','https://*']})
async function loadScene(o){
 await open('../'+o.file)
 for(let j=0;j<120&&!await ev('!!window.draw');j++)await sleep(150)
 assert(await ev('!!window.draw'),'Tidak siap '+o.file)
 let props=await ev(`(async()=>{
 audio.pause();let css=document.createElement('style')
 css.textContent='main,section{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important}header,nav,footer,dialog,#status,button{display:none!important}*{transition:none!important;animation:none!important}'
 document.head.append(css);await document.fonts.ready
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 draw()
 return {w:cv.width,h:cv.height,gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),credit:document.querySelector('dialog').innerText,ui:[...document.querySelectorAll('nav,footer,header,button')].some(e=>e.getClientRects().length)}
 })()`)
 assert(props.w===1920&&props.h===1080&&!props.ui)
 return props
}
async function startFeed(){
 await call('Page.startScreencast',{format:'jpeg',quality:96,maxWidth:1920,maxHeight:1080,everyNthFrame:1})
 await sleep(300)
}
async function capture(o,i,png=false){
 let pending=png?null:new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Tidak ada frame '+i)),3000);receiver=m=>{clearTimeout(h);resolve(m)}})
 let seconds=o.offset/rate+i/fps
 let start=performance.now(),ok=await ev(`(async()=>{t=${seconds};draw();return t===${seconds}&&audio.paused&&!gl.isContextLost()&&gl.getError()===0})()`)
 assert(ok,'Waktu atau WebGL gagal')
 let mid=performance.now(),screen=png?await call('Page.captureScreenshot',{format:'png'}):await pending
 let end=performance.now(),b=Buffer.from(screen.data,'base64');return [b,mid-start,end-mid,performance.now()-end]
}
const key=(o,props)=>hash(JSON.stringify([o,props,env,fps,hash(read('../'+o.file))]))
function valid(file){
 return fs.existsSync(file)&&fs.existsSync(file+'.sha')&&read(file+'.sha').toString()===hash(read(file))
}
function put(file,b){fs.writeFileSync(file,b);fs.writeFileSync(file+'.sha',hash(b))}
const old=json('qc.json'),rows=[]
for(let [j,o] of shots.entries()){
 await loadScene(o);await startFeed()
 for(let i of [3,10,65,126,149,0]){
 let [b,draw,cdp,decode]=await capture(o,i)
 let st=performance.now(),p='ukur/'+process.argv[2]+o.id+i+'.jpg'
 put(p,b)
 let disk=performance.now()-st
 let match=hash(b)===hash(read('cache/'+old.shots[j].key+'/'+String(i).padStart(4,'0')+'.jpg'))
 let row={id:o.id,i,draw,cdp,decode,disk,match}
 rows.push(row);console.log(o.id,i,Math.round(draw),Math.round(cdp),Math.round(disk),match)
 }
await call('Page.stopScreencast')
}
save('ukur/'+process.argv[2]+'.json',rows)
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
