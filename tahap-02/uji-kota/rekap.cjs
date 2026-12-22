const fs=require('fs')
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const src=read('hasil.cjs').replace('let periods=',`const split=json('jeda.json').n
const resume=Date.parse(r[split].at)-r[split].ms
const pause=resume-Date.parse(r[split-1].at)
assert(split===115&&pause>0)
const sessions=[[0,split],[split,r.length]].map(([i,j])=>{
 let start=Date.parse(r[i].at)-r[i].ms,end=Date.parse(r[j-1].at)
 let points=m.filter(x=>Date.parse(x.utc)>=start&&Date.parse(x.utc)<=end)
 return {first:i+1,last:j,start:new Date(start),end:new Date(end),seconds:(end-start)/1000,frames:(j-i)*360,privateMiB:stats(points.map(v=>v.privateBytes/1048576)),workingSetMiB:stats(points.map(v=>v.ram/1048576))}
})
let periods=`).replace('wall:(end-from)/1000','elapsed:(end-from)/1000,wall:(end-from-(n>split?pause:0))/1000').replace('summary={periods','summary={pauseSeconds:pause/1000,sessions,periods').replace("console.log(r.length,windows,periods.map(x=>[x.wall,x.workingSetMiB.max]))","fs.writeFileSync('ringkas.js','show('+JSON.stringify(summary)+')');console.log(r.length,sessions.map(x=>x.seconds),pause)")
fs.writeFileSync('hasil-aktif.cjs',src)
let html=read('index.html').replace('Uji 15 menit merupakan titik tengah pengujian 30 menit.', 'Pengujian mencapai 23 menit sebelum dijeda dan dilanjutkan dari putaran 116 dalam sesi baru. Tabel menunjukkan waktu aktif.').replace('Waktu</th>','Waktu aktif</th>').replace('Math.floor(t/60)', 'Math.floor(Math.round(t)/60)').replace('Math.round(t%60)','Math.round(t)%60').replace('<h2>Waktu per putaran','<p id="lanjut"></p><h2>Waktu per putaran').replace('let top=',"document.querySelector('#lanjut').textContent='Terverifikasi hingga putaran '+data.completed+' dari 150. Waktu jeda '+duration(data.pauseSeconds)+'.';let top=")
fs.writeFileSync('index.html',html)
require('./hasil-aktif.cjs')
