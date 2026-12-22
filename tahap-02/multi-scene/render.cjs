const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const began=performance.now(),dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-multi'),'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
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
const shots=json('adegan.json').map(([name,file,offset,d,mode,poster],j)=>({name,file:'../../'+file+'.html',offset,frames:d*30,mode,poster:Math.round(poster*30),id:'S0'+(j+1),count:0}))
const env={chrome:(await call('Browser.getVersion')).product,node:process.version,engine:hash(read(__filename)),ffmpeg:run('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0]}
const now=()=>performance.now(),memory=async()=>({rss:process.memoryUsage().rss,heap:(await call('Runtime.getHeapUsage')).usedSize})
function publish(state){
 fs.writeFileSync('live.js','show('+JSON.stringify({state,at:Date.now(),done:shots.reduce((a,b)=>a+b.count,0),scenes:shots})+')')
}
const screen=async()=>Buffer.from((await call('Page.captureScreenshot',{format:'jpeg',quality:96})).data,'base64')
async function paint(o,i){
 let t=o.offset+i/30
 if(o.mode==='city')return Buffer.from(await ev('ekspor(1,'+i+')'),'base64')
 if(o.mode==='canvas')return Buffer.from(await ev('(()=>{t='+t+';draw();return cv.toDataURL("image/jpeg",.96).split(",")[1]})()'),'base64')
 assert(await ev('(()=>{t='+t+';draw();return !gl.isContextLost() && gl.getError()===0 && audio.paused})()'))
}
async function get(o,i){
 if(o.mode!=='page')return paint(o,i)
 let pending=new Promise((resolve)=>{let timer=setTimeout(()=>{receiver=null;resolve(null)},1600);receiver=m=>{clearTimeout(timer);resolve(m)}})
 await paint(o,i)
 let shot=await pending
 if(!shot){o.fallback++;return screen()}
 return color(Buffer.from(shot.data,'base64'))
}
let begin=0
for(let o of shots){
 o.start=begin;begin+=o.frames
 let id=o.id,video=id+'.mp4',manifest=id+'.json',folder='cache/'+id
 let key=hash(JSON.stringify([env,o,hash(read(o.file))]))
 if(fs.existsSync(manifest)&&fs.existsSync(video)){
 let past=json(manifest)
 if((past.key===key||past.key===hash(JSON.stringify([{...env,engine:json("renderer-v2.json").hash},o,hash(read(o.file))])))&&past.video===hash(read(video))){Object.assign(o,past);publish('Memakai '+o.name);continue}
 }
 let ts=now()
 publish('Memuat '+o.name);console.log(id,o.name)
 await call('Network.enable');await call('Network.setBlockedURLs',{urls:['http://*','https://*']})
 await open(o.file)
 let test=o.mode==='city'?'!!window.ready':'!!window.draw'
 for(let n=0;n<120&&!await ev(test);n++)await sleep(180)
 assert(await ev(test),'Halaman gagal dimuat')
 if(o.mode!=='city'){
 o.layout=await ev(`(async()=>{
 audio.pause();let css=document.createElement('style')
 css.textContent='main,section{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important}header,nav,footer,dialog,#panel,#status,button{display:none!important}*{transition:none!important;animation:none!important}'
 document.head.append(css);await document.fonts.ready
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 draw()
 return [cv.width,cv.height,document.querySelector('section').offsetWidth,document.querySelector('section').offsetHeight]
 })()`)
 assert.deepEqual(o.layout,[1920,1080,1920,1080])
 }
 o.key=key;o.fallback=0;o.before=await memory()
 fs.mkdirSync(folder,{recursive:true})
 let refs={}
 for(let i of [o.poster,0,o.frames-1,o.poster]){
 let b=await paint(o,i)
 if(!b){await ev("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))");await sleep(130);b=await screen()}
 if(refs[i]){o.sameSeek=hash(b)===refs[i];if(!o.sameSeek)console.log('seek bervariasi',id)}
 refs[i]=hash(b);fs.writeFileSync(id+"-ref-"+i+".jpg",b)
 if(i===o.poster)fs.writeFileSync(id+'.jpg',b)
 }
 o.refs=refs
 if(o.mode==='page'){await sleep(200);await startFeed()}
 let digests=[],tic=now()
 for(let i=0;i<o.frames;i++){
 let b=await get(o,i)
 if(o.mode==='page'&&refs[i]&&hash(b)!==refs[i]){
  await sleep(150)
  fs.writeFileSync(id+'-diagnosis-'+i+'.jpg',b)
  b=await screen();o.fallback++
 }
 if(refs[i]&&hash(b)!==refs[i]){
   fs.writeFileSync(id+'-cek-'+i+'.jpg',b)
   const raw=f=>run('ffmpeg',['-v','error','-i',f,'-pix_fmt','rgb24','-f','rawvideo','pipe:1'],{maxBuffer:8e6})
   let a=raw(id+'-ref-'+i+'.jpg'),c=raw(id+'-cek-'+i+'.jpg'),delta=0,peak=0
   for(let z=0;z<a.length;z++){let d=Math.abs(a[z]-c[z]);delta+=d;peak=Math.max(peak,d)}
   console.log('Selisih',id,i,delta/a.length,peak)
   assert(delta/a.length<0.25,'Selisih besar '+id)
   ;(o.compare??=[]).push({i,mae:delta/a.length,peak})
   b=read(id+'-ref-'+i+'.jpg')
 }
 assert(b.length>4000)
 digests.push(hash(b));fs.writeFileSync(folder+'/'+String(i).padStart(3,'0')+'.jpg',b)
 o.count=i+1
 if(i%12===0)publish('Merender '+o.name)
 }
 if(active){await call('Page.stopScreencast');active=false}
 o.captureMs=now()-tic;o.after=await memory()
 fs.writeFileSync(id+'.sha',digests.join('\n'))
 o.unique=new Set(digests).size
 assert.deepEqual(err,[])
 await call('Page.navigate',{url:'about:blank'});await sleep(200);await call('HeapProfiler.collectGarbage')
 o.release=await memory()
 publish('Encoding '+o.name);tic=now()
 run('ffmpeg',['-v','error','-y','-framerate','30','-i',folder+'/%03d.jpg','-frames:v',String(o.frames),'-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf',o.mode==='city'?'17':'16','-movflags','+faststart',video])
 o.encodeMs=now()-tic;o.video=hash(read(video))
 if(o.mode==='city')assert.equal(o.video,hash(read('../../audit-tahap-01-5/kota-v5.mp4')))
 o.pass=true;o.totalMs=now()-ts
 save(manifest,o);publish('Selesai '+o.name);console.log(id,o.unique,o.fallback,o.totalMs)
}
save('run.json',{env,shots})
publish('Menggabungkan delapan adegan')
fs.writeFileSync('daftar.txt',shots.map(o=>"file '"+o.id+".mp4'").join('\n'))
run('ffmpeg',['-v','error','-y','-f','concat','-safe','1','-i','daftar.txt','-c:v','copy','-movflags','+faststart','delapan-adegan.mp4'])
publish('Menunggu verifikasi video')
await call('Browser.close')
})().catch(e=>{console.error(e,err);let p=fs.readFileSync('live.js','utf8');let v=JSON.parse(p.slice(5,-1));v.state='Memeriksa kendala teknis';fs.writeFileSync('live.js','show('+JSON.stringify(v)+')');chrome.kill();process.exitCode=1})
