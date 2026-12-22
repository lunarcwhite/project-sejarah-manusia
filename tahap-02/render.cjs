const fs=require('fs'),{spawn}=require('child_process'),path=require('path'),{pathToFileURL}=require('url')
const dir=__dirname, chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--user-data-dir='+path.join(dir,'profil-render'),'--headless=new','--no-first-run','--disable-background-networking','--remote-debugging-pipe','about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']})
let seq=0,buf='',res={},sid,err=[]
chrome.stdio[4].setEncoding('utf8').on('data',s=>{let a=(buf+s).split('\0');buf=a.pop();for(let x of a){let m=JSON.parse(x);if(m.id)res[m.id](m.result||m.error);if(m.method==='Runtime.exceptionThrown')err.push(m.params.exceptionDetails.exception?.description?.slice(0,200))}})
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
const plan=json('timeline.json'),fps=plan.fps,rate=48000
const boundary=(sample,hz)=>Math.round(sample*hz/rate)
function compile(shots,hz){
 assert([24,25,30,60].includes(hz))
 let end=0,ids=new Set()
 return shots.map(o=>{
 assert(!ids.has(o.id)&&/^[A-Z0-9]+$/.test(o.id));ids.add(o.id)
 assert.equal(o.start,end)
 assert([o.start,o.stop,o.offset].every(x=>Number.isSafeInteger(x)&&x>=0))
 end=o.stop
 let first=boundary(o.start,hz),count=boundary(end,hz)-first
 assert(count>0&&o.offset+count*rate/hz<=o.limit*rate)
 let cues=o.cues.map(x=>{let frame=boundary(x,hz);assert(x>=o.start&&x<end&&frame>=first&&frame<first+count);return {sample:x,frame,delta:frame*rate/hz-x}})
 return {...o,first,count,cues}
 })
}
const tests=[24,25,30,60].map(hz=>{
 let shots=compile(plan.shots,hz),frames=shots.reduce((n,o)=>n+o.count,0)
 assert.equal(frames,10*hz)
 let error=Math.max(...shots.flatMap(o=>o.cues.map(c=>Math.abs(c.delta))))
 assert(error<=rate/hz/2)
 return {hz,frames,error,shots}
})
let shots=compile(plan.shots,fps)
const version=(await call('Browser.getVersion')).product
const env={version,node:process.version,ffmpeg:run('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0],fonts:{},renderer:hash(read(__filename))}
for(let f of ['georgia','georgiai','georgiab','georgiaz','arial','arialbd'])env.fonts[f]=hash(read('C:/Windows/Fonts/'+f+'.ttf'))
let report={env,tests,shots:[],publish:false}
await call('Network.enable');await call('Network.setBlockedURLs',{urls:['http://*','https://*']})
async function loadScene(o){
 await open('../'+o.file)
 for(let j=0;j<120&&!await ev('!!window.draw');j++)await sleep(150)
 assert(await ev('!!window.draw'),'Tidak siap '+o.file)
 let props=await ev(`(async()=>{
 audio.pause();let css=document.createElement('style')
 css.textContent='main,section{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important}header,nav,footer,dialog,#status,button{display:none!important}*{transition:none!important;animation:none!important}'
 document.head.append(css);await document.fonts.ready
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 draw()
 return {w:cv.width,h:cv.height,gpu:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),credit:document.querySelector('dialog').innerText,ui:[...document.querySelectorAll('nav,footer,header,button')].some(e=>e.getClientRects().length)}
 })()`)
 assert(props.w===1920&&props.h===1080&&!props.ui)
 return props
}
async function capture(o,i,png=false){
 let seconds=o.offset/rate+i/fps
 let ok=await ev(`(async()=>{t=${seconds};draw();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return t===${seconds}&&audio.paused&&!gl.isContextLost()&&gl.getError()===0})()`)
 assert(ok,'Waktu atau WebGL gagal')
 let screen=await call('Page.captureScreenshot',png?{format:'png'}:{format:'jpeg',quality:96})
 return Buffer.from(screen.data,'base64')
}
const key=(o,props)=>hash(JSON.stringify([o,props,env,fps,hash(read('../'+o.file))]))
function valid(file){
 return fs.existsSync(file)&&fs.existsSync(file+'.sha')&&read(file+'.sha').toString()===hash(read(file))
}
function put(file,b){fs.writeFileSync(file,b);fs.writeFileSync(file+'.sha',hash(b))}
fs.mkdirSync('cache',{recursive:true})
put('cache/cek.bin',Buffer.from('benar'));assert(valid('cache/cek.bin'));fs.writeFileSync('cache/cek.bin','rusak');assert(!valid('cache/cek.bin'));report.corruptDetected=true
let limit=Number(process.argv[2]||Infinity),made=0,stop=false
process.on('SIGINT',()=>stop=true)
let clips=[]
for(let o of shots){
 let props=await loadScene(o),k=key(o,props),folder='cache/'+k
 let entry={id:o.id,props,key:k,source:hash(read('../'+o.file)),reused:0,made:0,checks:[]}
 report.shots.push(entry)
 fs.mkdirSync(folder,{recursive:true})
 let sample=o.testFrame
 for(let n of [sample,7,o.count-1,Math.floor(o.count/2),sample]){
 let b=await capture(o,n,true)
 entry.checks.push([n,hash(b)])
 if(n===sample)fs.writeFileSync(o.id+'.png',b)
 }
 assert.equal(entry.checks[0][1],entry.checks.at(-1)[1],'Seek tidak konsisten')
 console.log(o.id,'seek OK',props.gpu)
 if(!limit)continue
 for(let i=0;i<o.count;i++){
 let file=folder+'/'+String(i).padStart(4,'0')+'.jpg'
 if(valid(file)){entry.reused++;continue}
 if(stop||made>=limit){save('jeda.json',report);console.log('Jeda',made);await call('Browser.close');return}
 put(file,await capture(o,i));entry.made++;made++
 if(i%50===49)console.log(o.id,i+1)
 }
 clips.push(folder)
}
assert.deepEqual(err,[])
if(limit){
 let args=clips.flatMap(f=>['-framerate',String(fps),'-i',f+'/%04d.jpg'])
 run('ffmpeg',['-loglevel','error','-y',...args,'-filter_complex',clips.map((_,i)=>'['+i+':v]').join('')+'concat=n='+clips.length+':v=1:a=0,scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-threads','4','-crf','16','-movflags','+faststart','uji.mp4'])
 let stream=JSON.parse(run('ffprobe',['-v','error','-count_frames','-show_streams','-of','json','uji.mp4'])).streams[0]
 assert.equal(+stream.nb_read_frames,10*fps);assert.equal(+stream.duration,10);assert.equal(stream.width,1920);assert.equal(stream.height,1080)
 report.video=stream
 console.log('Lulus',stream.nb_read_frames,report.shots.map(o=>o.reused))
}
save(limit?'qc.json':'cek.json',report)
await call('Browser.close')
})().catch(e=>{console.error(e,err);chrome.kill();process.exitCode=1})
