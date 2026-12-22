const fs=require('fs'),ff=require('child_process').execFileSync,old=require('./awal.json'),fresh=require('./baru.json')
let data={limits:old.limits,awal:old.peaks,baru:fresh.peaks,akkad:[old.akkad,fresh.akkad],frames:fresh.frames,black:fresh.black}
console.log(data);fs.writeFileSync('metrik.json',JSON.stringify(data,null,2));fs.writeFileSync('data.js','init('+JSON.stringify(data)+')')
let times=[246,257,490,499,733,742,1061,1071,1276,1290,1304,1480,1490,1811,1821,2141,2152,2221,2249,2310]
for(let item of [old,fresh]){
let dir=item===old?'a':'b'
fs.mkdirSync(dir,{recursive:true})
ff('ffmpeg',['-v','error','-y','-threads','3','-i',item.file,'-vf',"select='"+times.map(i=>'eq(n,'+i+')').join('+')+"',scale=640:360",'-fps_mode','passthrough','-q:v','2',dir+'/%02d.jpg'])
}
function grid(indices,name,w){
let dir='cuplikan';fs.mkdirSync(dir,{recursive:true})
let n=0
for(let i of indices)for(let d of ['a','b'])fs.copyFileSync(d+'/'+String(i).padStart(2,'0')+'.jpg',dir+'/'+String(++n).padStart(2,'0')+'.jpg')
ff('ffmpeg',['-v','error','-y','-i',dir+'/%02d.jpg','-vf','scale='+w+':-2,tile=2x'+indices.length,'-frames:v','1','-q:v','2',name])
}
grid([2,4,6,8,13,15,17],'sambungan.jpg',480)
grid([9,10,11,18,19,20],'ritme.jpg',480)
require('./status.cjs')(4,2,'Pemeriksaan tampilan perbandingan')
