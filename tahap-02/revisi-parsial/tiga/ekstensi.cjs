const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-orbit-'+Date.now()),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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


const root='../../fondasi-transisi/'
const src=read(root+'demo-0.html')
assert.equal(hash(src),json(root+'orbit.json').source)
const folder=process.argv[2]
fs.mkdirSync(folder)
let html=src.toString().replace('let z=6.85',`
// Turunan waktu bertemu klip persis pada kedua ujung.
if(f<0){u=-5+t+.105*t*t;o*=sm(-96,-51,f)}
if(f>=300){let dt=t-10;u=5+dt/(1+.32*dt);i*=1-sm(304,357,f)}
let z=6.85`).replace("label(i,'AFRIKA TIMUR','Danau Turkana')",`
label(i,'AFRIKA TIMUR','Danau Turkana')
if(f>=375){
 let im=new Image();im.src='data:image/jpeg;base64,'+data;await im.decode()
 g.globalAlpha=sm(375,405,f);g.drawImage(im,0,0,W,H);g.globalAlpha=1
}`)
fs.writeFileSync(folder+'/orbit.local.html',html,{flag:'wx'})
await open(folder+'/orbit.local.html')
for(let i=0;i<120&&!await ev('!!window.ready');i++)await sleep(160)
assert(await ev('!!window.ready'),await ev('window.problem'))
const t=performance.now(),checks=[]
for(let f=-105;f<405;f++){
 if(f>=0&&f<300)continue
 const data=f>=375?read('../../transisi/S03/'+(f-405)+'.jpg').toString('base64'):''
 const jpg=await ev('paint('+f+',"'+data+'")')
 assert(jpg)
 let b=Buffer.from(jpg,'base64')
 fs.writeFileSync(folder+'/'+String(f+105).padStart(3,'0')+'.jpg',b,{flag:'wx'})
 checks.push([f+105,hash(b)])
 if(f%30===0)console.log(f)
}
save(folder+'/cek.json',{seconds:(performance.now()-t)/1000,checks,source:hash(src)})
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
