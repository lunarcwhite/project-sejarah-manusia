const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-uji'),'--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{let a=(buf+s).split('\0');buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id)res[m.id](m.result||m.error);if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
const call=(method,params={},sessionId=sid)=>new Promise(r=>{res[++seq]=r;chrome.stdio[3].write(JSON.stringify({method,params,sessionId,id:seq})+'\0')})
const ev=async expression=>(await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result?.value
const sleep=t=>new Promise(r=>setTimeout(r,t))
;(async()=>{
let {targetId}=await call('Target.createTarget',{url:'about:blank'})
sid=(await call('Target.attachToTarget',{targetId,flatten:true})).sessionId
await call('Runtime.enable'); await call('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false})
await call('Page.navigate',{url:pathToFileURL(path.resolve('Ledi-Geraru.html')).href})
await sleep(1850)
let info=await ev(`(()=>{const i=document.querySelector('input[type=range]');i.value=29;i.dispatchEvent(new Event('input'));return [ready,Array.from(document.querySelectorAll('canvas'),x=>[x.width,x.height]),document.querySelector('section').getBoundingClientRect().toJSON()]})()`)
console.log(info)
await sleep(700)
let {x,y,width,height}=info[2]
for(let [i,sel] of ['none','.layer','.layer,#air'].entries()){
 if(i)await ev("document.querySelectorAll('"+sel+"').forEach(e=>e.style.visibility='hidden')")
 await sleep(300)
 let shot=await call('Page.captureScreenshot',{format:'png',clip:{x,y,width,height,scale:1}})
 fs.writeFileSync(path.join(dir,'lapisan-'+i+'.png'),Buffer.from(shot.data,'base64'))
}
console.log(err);chrome.stdio[3].end();setTimeout(()=>process.exit(),550)})().catch(e=>{console.error(e);chrome.kill()})
