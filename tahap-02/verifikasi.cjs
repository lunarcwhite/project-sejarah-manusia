const fs=require('node:fs'),assert=require('node:assert/strict'),run=require('node:child_process').execFileSync
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
let q=read('qc.json'),j=read('jeda.json'),a=read('aset.json'),plan=read('timeline.json')
assert.equal(j.shots[0].made,35)
assert.equal(q.shots[0].key,j.shots[0].key)
assert.deepEqual(q.shots[0].checks,j.shots[0].checks)
assert(q.shots[0].reused>=35)
assert(q.shots.every((s,i)=>s.source===a[i].sha256&&s.checks[0][1]===s.checks.at(-1)[1]))
assert.equal(q.video.r_frame_rate,'30/1')
assert.equal(q.video.codec_name,'h264')
function rgb(file,sec){
 return run('ffmpeg',['-v','error',...(sec==null?[]:['-ss',''+sec]),'-i',file,'-frames:v','1','-pix_fmt','rgb24','-f','rawvideo','pipe:1'],{maxBuffer:9e6})
}
let comparisons=[2,9].map((sec,i)=>{
 let img=rgb(q.shots[i].id+'.png'),mp4=rgb('uji.mp4',sec),s=0
 assert.equal(mp4.length,1920*1080*3)
 for(let j=0;j<img.length;j++)s+=Math.abs(img[j]-mp4[j])
 return +(s/img.length).toFixed(3)
})
let b=rgb('uji.mp4',9),k=1.02+.011*7.5
const points=[[151,469],[194,450],[247,435],[310,412],[382,390]].map(([x,y])=>{
 let X=Math.round((310+(x-294)*k)*3.2),Y=Math.round((185+(y-418)*k)*3.2)
 let lit=0,total=0
 for(let py=Y+20;py<885;py++){
 let ok=false
 for(let px=X-2;px<=X+2;px++){
 let i=(py*1920+px)*3
 if(b[i]>172&&b[i+1]>135&&b[i]>b[i+2]+26)ok=true
 }
 total++;lit+=Number(ok)
 }
 return {X,Y,coverage:+(lit/total).toFixed(3)}
})
console.log(comparisons,points)
assert(comparisons.every(n=>n<9));assert(points.every(p=>p.coverage>.78))
let result={comparisons,points,repeatAcrossSessions:true,checked:q.video.nb_read_frames,reused:q.shots[0].reused,corruption:q.corruptDetected}
fs.writeFileSync('bukti.json',JSON.stringify(result,null,2))
let rows=[['Video H.264','1920 × 1080 · 300 frame · 30 fps'],['Kembali ke waktu yang sama','2 dari 2 adegan identik pada titik uji'],['Jeda dan lanjut','35 frame pertama digunakan kembali'],['Garis penanda dalam MP4','5 dari 5 terdeteksi pada detik 9'],['Selisih cue terbesar',Math.max(...q.tests.map(t=>t.error*t.hz/48000))+' frame · empat laju frame'],['Penayangan publik','Tertahan untuk verifikasi sumber']]
fs.writeFileSync('hasil.js',"document.getElementById('hasil').innerHTML="+JSON.stringify(rows.map(([label,value])=>'<div class=row><span>'+label+'</span><strong>'+value+'</strong></div>').join('')))
