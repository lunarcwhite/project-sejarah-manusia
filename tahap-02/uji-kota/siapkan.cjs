const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync(f,s)
let base=read('../render-laju.cjs')
let setup=base.slice(0,base.indexOf('const read=')).replace('profil-laju','profil-kota')+base.slice(base.indexOf('let icc'),base.indexOf('async function capture'))
setup+=`
await open('../../audit-tahap-01-5/demo-v5.html')
for(let n=0;n<120&&!await ev('!!window.ready');n++)await sleep(200)
assert(await ev('!!window.ready'))
console.log(await ev(\`(()=>{
let cv=document.getElementById('scene'),css=document.createElement('style')
css.textContent='*{margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important}header,footer,nav,article:after,article:before,main>*:not(article),#status{display:none!important}main,article,canvas{position:fixed!important;inset:0!important;width:1920px!important;height:1080px!important;max-width:none!important}'
document.head.append(css)
window.redraw=f=>{cv.toDataURL=()=>',';try{ekspor(1,f)}finally{delete cv.toDataURL}}
redraw(181)
let gl=cv.getContext('webgl2')
return [cv.width,cv.height,cv.getBoundingClientRect().width,gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)]
})()\`))
await sleep(250)
async function shot(i){
 let pending=new Promise((resolve,reject)=>{let h=setTimeout(()=>reject(Error('Frame '+i)),6000);receiver=m=>{clearTimeout(h);resolve(m)}})
 await ev('redraw('+i+')')
 return color(Buffer.from((await pending).data,'base64'))
}
const raw=async i=>Buffer.from(await ev('ekspor(1,'+i+')'),'base64')
const now=()=>performance.now()
`
let end=base.slice(base.lastIndexOf("await call('Browser.close')"))
let test=`
let stats=[]
for(let mode of ['kanvas','alir']){
 fs.mkdirSync(mode,{recursive:true})
 let start=now()
 if(mode==='alir'){await ev('redraw(181)');await sleep(250);await startFeed()}
 let ready=now(),checks=[]
 for(let i=0;i<360;i++){
 let b=mode==='alir'?await shot(i):await raw(i)
 fs.writeFileSync(mode+'/'+String(i).padStart(3,'0')+'.jpg',b);checks.push(hash(b))
 if(i%120===119)console.log(mode,i,now()-ready)
 }
 stats.push({mode,setup:ready-start,ms:now()-ready,checks})
 save('profil.json',stats)
}
await call('Page.stopScreencast')
console.log('JPEG sama',stats[0].checks.filter((h,i)=>h===stats[1].checks[i]).length,err)
`
write('ukur.cjs',setup+test+end)
write('awal.txt',setup);write('akhir.txt',end)
