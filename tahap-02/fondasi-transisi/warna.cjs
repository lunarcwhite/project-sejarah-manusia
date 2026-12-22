const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-demo'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
const log=require('./status.cjs'),plans=json('kalibrasi.json')
const now=()=>performance.now()
for(let i of [1,2]){
 let p=plans[i],name=p.id,old=json(name+'.json'),clip='warna-'+i+'.html'
 let [lo,hi]=p.gradeHandles
 await open(clip)
 for(let n=0;n<120&&!await ev('!!window.ready')&&!err.length;n++)await sleep(160)
 assert(await ev('!!window.ready'),err.join(','))
 let fd=fs.openSync('pool-'+i+'.mjpg','w'),start=now(),checks=[]
 async function frame(f){
 let url=i===2&&f>132?read('../multi-scene/cache/S07/'+String(f-132).padStart(3,'0')+'.jpg').toString('base64'):''
 let z=await ev('paint('+f+',"'+url+'").catch(e=>"ERR"+e.stack)')
 assert(z&&!z.startsWith('ERR'),String(z).slice(0,100))
 return Buffer.from(z,'base64')
 }
 for(let f=0;f<300;f++){
 let reuse=f<lo||f>=hi
 let b=reuse?read(name+'/'+String(f).padStart(3,'0')+'.jpg'):await frame(f)
 if(reuse)assert.equal(hash(b),old.checks[f].sha)
 if(f===lo-1||f===hi||f===150)assert.equal(hash(b),hash(await frame(f)))
 fs.writeFileSync(fd,b);checks.push({f,reuse,sha:hash(b)})
 if(!reuse&&f%10===0)log(3,1,'Menyesuaikan cahaya '+name+' · '+(f-lo+1)+' dari '+(hi-lo)+' frame')
 }
 fs.closeSync(fd)
 let ms=now()-start
 run('ffmpeg',['-v','error','-y','-f','mjpeg','-framerate','30','-i','pool-'+i+'.mjpg','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-preset','veryfast','-crf','15','-movflags','+faststart',name+'-final.mp4'])
 save(name+'-final.json',{ms,source:hash(read(clip)),checks});console.log(name,ms,p.grade,err)
}
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
