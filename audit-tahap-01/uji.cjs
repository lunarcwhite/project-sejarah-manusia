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
let names='Jejak-Pertama Orbit-Afrika Turkana-Purba Ledi-Geraru Batu-dan-Serpih Melampaui-Afrika Dunia-Para-Manusia Dunia-Zaman-Es Revolusi-Kognitif Revolusi-Pertanian Lahirnya-Peradaban'.split(' ')
let times=[[10,34,58],[2,14,32],[8,15,23],[10,29,39],[12,26,39],[14,34,47],[19,33,50],[16,25,52],[18,38,53],[11,23,49],[16,37,50]]
let log=[]
for(let [i,n] of names.entries()){err=[]
await call('Page.navigate',{url:pathToFileURL(path.resolve(n+'.html')).href})
await sleep(1200)
for(let j=0;j<18&&!await ev('typeof ready!="undefined"&&ready');j++)await sleep(180)
for(let t of [...times[i],times[i][0]]){
let state=await ev(`(()=>{let el=document.querySelector('input[type=range][min="0"]');el.value=${t};let a=performance.now();el.dispatchEvent(new Event("input"));return [typeof ready!='undefined'&&ready,performance.now()-a,Array.from(document.querySelectorAll("canvas"),c=>[c.width,c.height]),document.body.innerText.slice(0,160)]})()`)
await sleep(550)
let img=(await call('Page.captureScreenshot',{format:'jpeg',quality:86})).data
let file=n+'-'+t+(log.some(x=>x.file==n+'-'+t+'.jpg')?'-ulang':'')+'.jpg'
fs.writeFileSync(path.join(dir,file),Buffer.from(img,'base64'));log.push({file,state,err})
fs.writeFileSync(path.join(dir,'uji.json'),JSON.stringify(log,null,1))}
console.log(n,log.at(-1).state?.[0],err)}
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill()})
