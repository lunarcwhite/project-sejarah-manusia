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

const root='../../../fondasi-transisi/'
const src=read(root+'lembut.html')
let html=src.toString().replace('B(28.5+u*.84)','B(28.5+u*(.84+.16*sm(1.55,5.7,u)))')
.replace("g.globalAlpha*=smooth(30,31);","g.globalAlpha*=smooth(31.8,32.85);g.fillText('Keluar dari Afrika',28,42);")
.replace('if(i>0){g.save();g.globalAlpha=i;', 'if(false){g.save();g.globalAlpha=i;')
.replace('label(o,\'LEDI','label(o*sm(-2,25,f),\'LEDI')
.replace('.84*(1-sm(4.15,5.85,t))','.84*sm(-10,18,f)*(1-sm(4.15,5.85,t))')
assert(html.includes('sm(1.55,5.7,u)')&&html.includes("label(o*sm("))
fs.writeFileSync('adegan.local.html',html,{flag:'wx'})
await open('adegan.local.html')
for(let i=0;i<120&&!await ev('!!window.ready');i++)await sleep(150)
assert(await ev('!!window.ready'))
const t=performance.now(),checks=[]
fs.mkdirSync('cache')
for(let f=-45;f<345;f++){
 const cached=f>=30&&f<=196
 let b=cached?read(root+'lembut/'+String(f).padStart(3,'0')+'.jpg'):Buffer.from(await ev('paint('+f+')'),'base64')
 assert(b.length>20000)
 fs.writeFileSync('cache/'+(585+f)+'.jpg',b,{flag:'wx'})
 checks.push([f+585,hash(b),cached])
 if(f%30===0)console.log(f)
}
save('render.json',{seconds:(performance.now()-t)/1000,checks,source:hash(src)})
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
