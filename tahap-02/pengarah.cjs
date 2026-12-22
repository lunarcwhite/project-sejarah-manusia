// Jam VO dan catatan tinjauan. Semua interval [awal, akhir) memakai sampel 48 kHz.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
const write=(f,x)=>fs.writeFileSync(f,JSON.stringify(x,null,2))
const hash=x=>crypto.createHash('sha256').update(x).digest('hex')
const ms=s=>Math.round(s/48)
function time(sample){
 let n=ms(sample)
 return [Math.floor(n/3600000),Math.floor(n/60000)%60,Math.floor(n/1000)%60].map(v=>String(v).padStart(2,'0')).join(':')+','+String(n%1000).padStart(3,'0')
}
function captions(lines,end){
 let last=0
 return lines.map(({start,stop,text},i)=>{
 assert(Number.isSafeInteger(start)&&Number.isSafeInteger(stop)&&start>=last&&stop<=end&&ms(stop)>ms(start))
 assert(text.trim()&&!/[\r\n]/.test(text));last=stop
 return [i+1,time(start)+' --> '+time(stop),text].join('\n')
 }).join('\n\n')+'\n'
}
function review(plan,seconds,note){
 let sample=Math.round(seconds*48000),s=plan.shots.find(x=>x.start<=sample&&sample<x.stop)
 if(!s)throw Error('Catatan di luar durasi')
 let frame=Math.floor(sample*plan.fps/48000)
 return {note,seconds,id:s.id,frame,local:frame-Math.round(s.start*plan.fps/48000),original:(sample-s.start+s.offset)/48000}
}
function registry(plan){
 return plan.shots.map(o=>{
 let html=fs.readFileSync('../'+o.file,'utf8')
 let embedded=Array.from(html.matchAll(/'((?:\/9j\/|iVBOR)[A-Za-z0-9+/=]+)'/g),m=>({type:m[1].startsWith("iVBOR")?"image/png":"image/jpeg",sha256:hash(Buffer.from(m[1],"base64"))}));assert(embedded.length>0)
 return {id:o.id,file:o.file,sha256:hash(html),embedded,links:html.match(/https?:[^\s<>"']+/g),rights:'Tertahan untuk publikasi',evidence:o.id==='S010'?'Orientasi visual. Solar System Scope dan Mapzen. Periksa atribusi tiap sumber elevasi.':'Foto LD 350-1, Brian Villmoare. Periksa versi, kredit, pemotongan dan validitas posisi lima penanda.',reviewed:false}
 })
}
if(require.main===module){
 let plan=json('timeline.json'),lines=json('teks-uji.json'),end=plan.shots.at(-1).stop
 let assets=registry(plan);write('aset.json',assets)
 let out=captions(lines,end);fs.writeFileSync('teks-uji.srt',out)
 assert.throws(()=>captions([...lines,...lines],end))
 assert.throws(()=>review(plan,10,'di luar'))
 assert.equal(review(plan,5,'batas').id,'S020')
 let note=review(plan,9,'Periksa keterbacaan lima nomor pada foto.')
 assert.equal(note.local,120)
 write('catatan.json',note)
 console.log(note,assets.map(o=>o.embedded.length))
}
module.exports={captions,review,registry}


