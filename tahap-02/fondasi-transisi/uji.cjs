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
const log=require('./status.cjs'),plans=json('kontrak.json'),{choices,compile,frameKey}=require('./rencana.cjs')
const film=process.argv.includes('film'),patch=process.argv.includes('revisi')
let data=[]
for(let [i,p] of plans.entries()){
 if(patch&&i!==1)continue
 let file='demo-'+i+'.html',source=hash(read(file))
 await open(file)
 for(let n=0;n<75&&!await ev('!!window.ready')&&!err.length&&!await ev('window.problem');n++)await sleep(150)
 if(!await ev('window.ready'))throw Error(JSON.stringify([await ev('window.problem'),err]))
 let name=p.id
 fs.mkdirSync(name,{recursive:true})
 let tic=performance.now(),checks=[],reused=0
 let revised=patch?compile(choices[i],{frames:36}):p
 async function frame(f){
 let url=i===2&&f>132?read('../multi-scene/cache/S07/'+String(f-132).padStart(3,'0')+'.jpg').toString('base64'):''
 let z=await ev('paint('+f+',"'+url+'",['+revised.first+','+revised.stop+']).catch(e=>"ERR"+e.stack)')
 if(!z||z.startsWith('ERR'))throw Error(z?.slice(0,300)||'frame gagal')
 return Buffer.from(z,'base64')
 }
 let old=patch?json('tanda.json'):null
 for(let f of film||patch?Array.from({length:300},(_,f)=>f):[20,95,132,144,150,156,168,200,270]){
 let k=frameKey(revised,f,source),dest=name+'/'+String(f).padStart(3,'0')+'.jpg'
 if(patch&&k===old.checks[f].k){assert.equal(old.checks[f].sha,hash(read(dest)));reused++;continue}
 let b=await frame(f)
 if(patch)dest='revisi-'+f+'.jpg'
 if(!film&&!patch)dest='cek-'+i+'-'+f+'.jpg'
 fs.writeFileSync(dest,b);checks.push({f,k,sha:hash(b)})
 if(film&&(f%12===0||f===299))log(i,f+1,'Merender '+name)
 }
 let ms=performance.now()-tic
 if(film){
 for(let n of [150,42,273])assert.equal(checks[n].sha,hash(await frame(n)),'seek '+i+'/'+n)
 log(i,300,'Encoding '+name)
 run('ffmpeg',['-v','error','-y','-framerate','30','-i',name+'/%03d.jpg','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-preset','veryfast','-crf','15','-movflags','+faststart',name+'.mp4'])
 save(name+'.json',{source,ms,checks,seek:[150,42,273]})
 }
 if(patch){assert.equal(reused,264);save('revisi.json',{ms,reused,checks,changed:checks.filter(x=>x.sha!==old.checks[x.f].sha).length});log(3,1,'Menguji frame dan sambungan')}
 console.log(name,ms,checks.length,reused,err);assert.deepEqual(err,[])
}
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
