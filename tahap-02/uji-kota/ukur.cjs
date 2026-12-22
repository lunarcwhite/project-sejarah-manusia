const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-kota'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
let icc,active=false
function profile(b){
 let i=b.indexOf(Buffer.from('ICC_PROFILE\0'))
 if(i<4||b[i-4]!==255||b[i-3]!==226)return null
 return b.subarray(i-4,i-2+b.readUInt16BE(i-2))
}
function color(b){
 if(profile(b)||!icc)return b
 assert(b.readUInt16BE(2)===0xffe0)
 let j=4+b.readUInt16BE(4)
 return Buffer.concat([b.subarray(0,j),icc,b.subarray(j)])
}
async function startFeed(){
 let ref=Buffer.from((await call('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64')
 icc=profile(ref);assert(icc,'Profil ICC hilang')
 let initial=new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Kalibrasi gagal')),5000);receiver=m=>{clearTimeout(h);resolve(m)}})
 await call('Page.startScreencast',{format:'jpeg',quality:96,maxWidth:1920,maxHeight:1080,everyNthFrame:1})
 let first=color(Buffer.from((await initial).data,'base64'))
 assert.equal(hash(first),hash(ref),'Kalibrasi warna tidak cocok')
 active=true
}

await open('../../audit-tahap-01-5/demo-v5.html')
for(let n=0;n<120&&!await ev('!!window.ready');n++)await sleep(200)
assert(await ev('!!window.ready'))
console.log(await ev(`(()=>{
let cv=document.getElementById('scene'),css=document.createElement('style')
css.textContent='*{margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important}header,footer,nav,article:after,article:before,main>*:not(article),#status{display:none!important}main,article,canvas{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important;max-width:none!important}'
document.head.append(css)
window.redraw=f=>{cv.toDataURL=()=>',';try{ekspor(1,f)}finally{delete cv.toDataURL}}
redraw(181)
let gl=cv.getContext('webgl2')
return [cv.width,cv.height,cv.getBoundingClientRect().width,gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)]
})()`))
await sleep(250)
async function shot(i){
 let pending=new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Frame '+i)),6000);receiver=m=>{clearTimeout(h);resolve(m)}})
 await ev('redraw('+i+')')
 return color(Buffer.from((await pending).data,'base64'))
}
const raw=async i=>Buffer.from(await ev('ekspor(1,'+i+')'),'base64')
const now=()=>performance.now()

let stats=[]
for(let mode of ['kanvas','alir']){
 fs.mkdirSync(mode,{recursive:true})
 let start=now()
 if(mode==='alir'){await ev('redraw(181)');await sleep(250);await startFeed()}
 let ready=now(),checks=[]
 for(let i=0;i<360;i++){
 let b=mode==='alir'?await shot(i):await raw(i)
 fs.writeFileSync(mode+'/'+String(i).padStart(3,'0')+'.jpg',b);checks.push(hash(b))
 if(i%120===119)console.log(mode,i,now()-ready)
 }
 stats.push({mode,setup:ready-start,ms:now()-ready,checks})
 save('profil.json',stats)
}
await call('Page.stopScreencast')
console.log('JPEG sama',stats[0].checks.filter((h,i)=>h===stats[1].checks[i]).length,err)
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
