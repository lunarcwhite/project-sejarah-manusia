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
await call('Page.navigate',{url:pathToFileURL(path.join(dir,'index.html')).href})
await sleep(1250)
let data={};
for(let [key,prog] of Object.entries({
awal:'[document.title,document.querySelectorAll("nav button").length,document.body.scrollWidth,document.images.length]',
engine:'go(1);document.querySelectorAll("details").length',
semua:'go(2);$("res").children.length',
cari:'$("q").value="atlasFrame";filterList();$("count").innerText',
filter:'lookup(0,27);$("act").value="REFACTOR";$("pri").value="P0";filterList();$("count").innerText',
matriks:'go(3,2);[document.querySelectorAll(".mat tr").length,document.querySelectorAll(".mat th").length]',
sel:'document.querySelector(".mat button").click();$("count").innerText',
visual:'go(4,3);[document.images.length,document.body.innerText.includes("Ledi Geraru")]',
laporan:'T.map((t,i)=>{go(8,i);return [t,document.querySelector(".doc").innerText.length]})',
gap:'go(5);document.querySelectorAll("tr").length',
arsitektur:'go(6);document.querySelectorAll("pre").length',
roadmap:'go(7);document.querySelectorAll("tr").length',
indexAll:'go(2);allSymbols();$("term").value="L_marker";browse();$("matches").innerText.slice(0,62)',
reset:'go(0);document.body.innerText.slice(0,120)'}))data[key]=await ev(prog)
for(let width of [1280,390]){
await call('Emulation.setDeviceMetricsOverride',{width,height:width==1280?850:844,deviceScaleFactor:1,mobile:false})
await ev('go(0)');await sleep(430)
let img=(await call('Page.captureScreenshot',{format:'jpeg',quality:86})).data;fs.writeFileSync(path.join(dir,'dashboard-'+width+'.jpg'),Buffer.from(img,'base64'))
data[width]=await ev('Array.from({length:9},(_,i)=>{go(i);return document.documentElement.scrollWidth})')}
data.err=err;console.log(data);fs.writeFileSync(path.join(dir,'panel-test.json'),JSON.stringify(data,null,1))
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill()})
