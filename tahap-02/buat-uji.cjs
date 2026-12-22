const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),write=(f,x)=>fs.writeFileSync(f,x)
let base=read('render.cjs').replace('profil-render','profil-ukur')
function optimize(src){
 return src.replace("'--headless=new'","'--headless=new','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','--disable-frame-rate-limit'").replace(/let a=\(buf\+s\).*?for\(let x of a\)/,"if(!s.includes('\\0')){buf+=s;return}let a=s.split('\\0');a[0]=buf+a[0];buf=a.pop();for(let x of a)").replace('if(m.id)res[m.id](m.result||m.error);','if(m.id){res[m.id](m.result||m.error);delete res[m.id]}').replace('draw();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return','draw();return')
}
let bench=base.slice(0,base.indexOf("fs.mkdirSync('cache")).replace('let ok=await ev','let start=performance.now(),ok=await ev').replace('let screen=await','let mid=performance.now(),screen=await').replace("return Buffer.from(screen.data,'base64')","let end=performance.now(),b=Buffer.from(screen.data,'base64');return [b,mid-start,end-mid,performance.now()-end]")
bench+=`const old=json('qc.json'),rows=[]
for(let [j,o] of shots.entries()){
 await loadScene(o)
 for(let i of [3,10,65,126,149,0]){
 let [b,draw,cdp,decode]=await capture(o,i)
 let st=performance.now(),p='ukur/'+process.argv[2]+o.id+i+'.jpg'
 put(p,b)
 let disk=performance.now()-st
 let match=hash(b)===hash(read('cache/'+old.shots[j].key+'/'+String(i).padStart(4,'0')+'.jpg'))
 let row={id:o.id,i,draw,cdp,decode,disk,match}
 rows.push(row);console.log(o.id,i,Math.round(draw),Math.round(cdp),Math.round(disk),match)
 }
}
save('ukur/'+process.argv[2]+'.json',rows)
`+base.slice(base.lastIndexOf("await call('Browser.close')"))
fs.mkdirSync('ukur',{recursive:true})
write('ukur-awal.cjs',bench)
write('ukur-cepat.cjs',optimize(bench))
function single(src){return src.replace("let {targetId}=await call('Target.createTarget',{url:'about:blank'})","let {targetId}=(await call('Target.getTargets')).targetInfos.find(t=>t.type==='page')||await call('Target.createTarget',{url:'about:blank'})").replace("await call('Runtime.enable')","await call('Page.bringToFront');await call('Runtime.enable')").replace(",'--disable-frame-rate-limit' ", " ").replace(",'--disable-frame-rate-limit'",",'--run-all-compositor-stages-before-draw'")}
write('ukur-tunggal.cjs',single(optimize(bench)).replace('await loadScene(o)',`await loadScene(o)
 for(let x of ['document.visibilityState','"x".repeat(900000)','(draw(),gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4)),1)']){
 let st=performance.now(),r=await ev(x); console.log(x.slice(0,12),performance.now()-st, String(r).slice(0,8))
 }`))
function cast(src){
 return optimize(src).replace(",'--disable-frame-rate-limit'","").replace('if(m.method===\'Runtime.exceptionThrown\')',`if(m.method==='Page.screencastFrame'){call('Page.screencastFrameAck',{sessionId:m.params.sessionId});if(receiver){let f=receiver;receiver=null;f(m.params)}}if(m.method==='Runtime.exceptionThrown')`).replace('let seq=0', 'let receiver,seq=0').replace("screen=await call('Page.captureScreenshot',png?{format:'png'}:{format:'jpeg',quality:96})",`screen=png?await call('Page.captureScreenshot',{format:'png'}):await pending`).replace('let seconds=o.offset',`let pending=png?null:new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Tidak ada frame '+i)),3000);receiver=m=>{clearTimeout(h);resolve(m)}})
 let seconds=o.offset`).replace('async function capture',`async function startFeed(){
 await call('Page.startScreencast',{format:'jpeg',quality:96,maxWidth:1920,maxHeight:1080,everyNthFrame:1})
 await sleep(300)
}
async function capture`)
}
write('ukur-alir.cjs',cast(bench).replace('await loadScene(o)','await loadScene(o);await startFeed()').replace('rows.push(row)', 'rows.push(row)').replace("}\nsave('ukur/", "await call('Page.stopScreencast')\n}\nsave('ukur/"))
let fast=cast(base).replace('profil-ukur','profil-laju').replace("const dir=__dirname","const began=performance.now(),dir=__dirname")
.replace("async function startFeed(){",`let icc,active=false
function profile(b){
 let i=b.indexOf(Buffer.from('ICC_PROFILE\\0'))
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
 let initial=new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Kalibrasi gagal')),5000);receiver=m=>{clearTimeout(h);resolve(m)}})`)
.replace('await sleep(300)',`let first=color(Buffer.from((await initial).data,'base64'))
 assert.equal(hash(first),hash(ref),'Kalibrasi warna tidak cocok')
 active=true`)
.replace("return Buffer.from(screen.data,'base64')","let b=Buffer.from(screen.data,'base64');return png?b:color(b)")
.replace("let report={","let report={timing:{},")
.replace("fs.mkdirSync('cache'", "fs.mkdirSync('cache-laju'")
.replaceAll("cache/","cache-laju/")
.replace("let sample=o.testFrame","let sample=o.testFrame")
.replace("fs.writeFileSync(o.id+'.png'","fs.writeFileSync('laju-'+o.id+'.png'")
.replace("if(!limit)continue","if(!limit)continue;let start=performance.now();entry.ms=[]")
.replace("put(file,await capture(o,i));",`if(!active)await startFeed()
 let tick=performance.now()
 put(file,await capture(o,i));entry.ms.push(performance.now()-tick);`)
.replace('clips.push(folder)',`if(active){await call('Page.stopScreencast');active=false}
 entry.loop=performance.now()-start;clips.push(folder)`)
.replace("let args=clips","report.timing.beforeEncode=performance.now()-began;let args=clips")
.replace("let stream=JSON","report.timing.throughEncode=performance.now()-began;let stream=JSON")
.replaceAll('uji.mp4','laju.mp4').replace('jeda.json','jeda-laju.json').replace("save(limit?'qc.json':'cek.json'","report.timing.total=performance.now()-began;save(limit?'qc-laju.json':'cek-laju.json'")
write('render-laju.cjs',fast)
let paired=fast.slice(0,fast.indexOf("fs.mkdirSync('cache-laju"))+`
const rows=[],old=json('qc.json')
for(let [j,o] of shots.entries()){
 await loadScene(o)
 let indices=[3,10,65,126,149,0]
 for(let variant of j?['baru','awal']:['awal','baru']){
 let setup=performance.now()
 if(variant==='baru')await startFeed()
 let ready=performance.now()
 for(let i of indices){
 let tick=performance.now()
 let b
 if(variant==='baru')b=await capture(o,i)
 else {
 `+base.slice(base.indexOf('let seconds=o.offset'),base.indexOf('const key=')).replace("return Buffer.from(screen.data,'base64')","b=Buffer.from(screen.data,'base64')").replace("png?{format:'png'}:","").trim().slice(0,-1)+`
 }
 put('ukur/'+variant+'-'+o.id+'-'+i+'.jpg',b)
 let ms=performance.now()-tick,expected=read('cache/'+old.shots[j].key+'/'+String(i).padStart(4,'0')+'.jpg')
 assert(b.equals(expected))
 rows.push({id:o.id,i,variant,ms,setup:i===3?ready-setup:0,match:true})
 }
 if(variant==='baru')await call('Page.stopScreencast')
 console.log(o.id,variant,performance.now()-ready)
 }
}
save('ukur/pasangan.json',rows)
`+base.slice(base.lastIndexOf("await call('Browser.close')"))
write('pasangan.cjs',paired)
