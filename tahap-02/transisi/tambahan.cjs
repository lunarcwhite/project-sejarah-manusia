const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-ubah'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
const log=require('./status.cjs')
let done=0
const all=json('../multi-scene/adegan.json')
for(let [i,first,num] of [[1,240,30],[3,-30,30],[4,-30,30],[6,-30,30],[6,300,36],[5,-30,450],[8,-30,450]]){
 let [name,f,start]=all[i-1],file='../../'+f+'.html',page=i!==5&&i!==8
 const id='S0'+i,group=page?0:i===5?1:2
 fs.mkdirSync(id,{recursive:true})
 log(group,page?done:0,'Menyiapkan '+name)
 if(!page){
 let original=read(file).toString()
 let html=original.replaceAll('#edbf7d','#efbf7a').replaceAll('#fff2dc','#f8edda')
 if(i===5)html=html.replace('show(6.7,8,21.5,23.5)','show(15.55,16.36,22,23)').replace('show(22.6,24,37.6,39.5)','show(23,24,29,29.85)').replace("t<29?'Kapan mereka hidup?'","t<30?'Kapan mereka hidup?'")
 else html=html.replace('w=S(29,39),q=S(40,45)','w=S(29,41.3),q=S(39,45)').replace('let era=T<30','layer(S(36.42,37.3)*(1-S(41.45,42)+S(42,42.55)),()=>{let era=T<30').replace("509,11,gold,'sans')","509,11,gold,'sans')})")
 assert(html!==original)
 file=id+'.html';fs.writeFileSync(file,html)
 }
 await open(file)
 for(let n=0;n<100&&!await ev('!!window.draw');n++)await sleep(160)
 assert(await ev('!!window.draw'),name)
 await ev(`(async()=>{audio.pause();let css=document.createElement('style');css.textContent='main,section{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important}header,nav,footer,dialog,#panel,#status,button{display:none!important}*{transition:none!important;animation:none!important}';document.head.append(css);await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));draw()})()`)
 let pre=page?done:0
 if(page){await sleep(250);await startFeed()}
 for(let n=0;n<num;n++){
 let k=first+n,t=start+k/30
 let b
 if(page){
 let wait=new Promise(r=>{let timer=setTimeout(()=>{receiver=null;r(null)},1200);receiver=m=>{clearTimeout(timer);r(m)}})
 let ok=await ev('(()=>{t='+t+';draw();return cv.width===1920&&!gl.isContextLost()})()')
 assert(ok)
 let m=await wait
 b=m?color(Buffer.from(m.data,'base64')):Buffer.from((await call('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64')
 }else b=Buffer.from(await ev('(()=>{t='+t+';draw();return cv.toDataURL("image/jpeg",.96).split(",")[1]})()'),'base64')
 assert(b.length>3000)
 fs.writeFileSync(id+'/'+k+'.jpg',b)
 if(n%12===0||n===num-1)log(group,pre+n+1,'Merender '+name)
 }
 if(page){await call('Page.stopScreencast');done+=num}
 console.log(id,first,num,err);assert.deepEqual(err,[])
 await call('Page.navigate',{url:'about:blank'});await sleep(200)
}
log(3,0,'Menyiapkan komposisi 86 detik')
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
