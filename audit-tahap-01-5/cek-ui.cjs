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
const open=async file=>{await call('Page.navigate',{url:pathToFileURL(path.join(dir,file)).href});await sleep(550)}
const save=(file,x)=>fs.writeFileSync(file,JSON.stringify(x,null,2))
let report={video:[],demo:[],panel:[],links:[]}
await open('index.html')
for(let i=0;i<3;i++){
 let v=await ev(`(async()=>{go(1,${i});let v=document.querySelector('video');v.muted=true;await v.play();await new Promise(r=>setTimeout(r,420));v.pause();return [v.videoWidth,v.videoHeight,v.duration,v.currentTime,v.error?.code||0]})()`)
 report.video.push(v)
}
for(let w of [1366,390]){
await call('Emulation.setDeviceMetricsOverride',{width:w,height:850,deviceScaleFactor:1,mobile:false})
for(let [k,j] of [[0,0],[1,0],[1,1],[1,2],[2,4],[2,1],[2,2],[2,3],[3,0],[4,0]]){
let r=await ev(`go(${k},${j});[document.body.scrollWidth,document.querySelector("h1,h2").innerText,Array.from(document.querySelectorAll('a,img,video'),o=>o.getAttribute('href')||o.getAttribute('src'))]`)
report.panel.push([w,k,j,...r.slice(0,2)]);report.links.push(...r[2])
}}
await open('demo.html')
for(let i=0;i<70&&!await ev('window.ready');i++)await sleep(200)
for(let i=0;i<3;i++){
await ev(`document.querySelectorAll('nav button')[${i}].click();document.querySelector('#seek').value=1.25;document.querySelector('#seek').dispatchEvent(new Event('input'));document.getElementById('play').click()`)
await sleep(550)
report.demo.push(await ev(`document.getElementById('play').click();[document.querySelector('#title').innerText,document.querySelector('#seek').value,document.body.scrollWidth]`))}
report.resolusi=await ev(`['960','1280','1920','3840'].map(w=>{let s=document.querySelector('#size');s.value=w;s.dispatchEvent(new Event('change'));return document.querySelector('canvas').width})`)
report.links=[...new Set(report.links)];report.err=err;save('ui.json',report);console.log(report.video,report.demo,report.resolusi,err)
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill()})

