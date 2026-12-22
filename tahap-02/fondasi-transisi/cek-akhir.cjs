const fs=require('fs'),run=require('child_process').execFileSync,assert=require('assert/strict'),hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const plans=require('./kalibrasi.json'),results=[]
const old='../transisi/sinematik.mp4'
assert.equal(hash(old),require('../transisi/baru.json').sha256)
function measure(file,start){
 const w=160,h=90,u=w*h
 let s=run('ffmpeg',['-loglevel','error','-xerror','-threads','3','-ss',String(start),'-i',file,'-frames:v','300','-filter_threads','2','-vf','scale=160:90:flags=area,format=gray','-f','rawvideo','pipe:1'],{maxBuffer:6e6})
 assert.equal(s.length,u*300)
 let diff=[],light=[]
 for(let i=0;i<300;i++){
 let sum=0,d=0
 for(let j=i*u;j<(i+1)*u;j++){sum+=s[j];if(i)d+=Math.abs(s[j]-s[j-u])}
 light.push(+(sum/u).toFixed(3));diff.push(+(d/u).toFixed(3))
 }
 return {light,diff,peak:Math.max(...diff.slice(120,181)),jump:Math.max(...light.slice(120,181).map((v,i)=>Math.abs(v-light[i+119]))),min:Math.min(...light),stills:diff.slice(1).filter(x=>x===0).length}
}
for(let p of plans){
 let i=plans.indexOf(p),key=p.id+(i?'-final':''),file=key+'.mp4',r=require('./'+key+'.json')
 assert.equal(r.source,hash((i?'warna-':'demo-')+i+'.html'))
 assert.equal(r.checks.length,300)
 if(i){let b=fs.readFileSync('pool-'+i+'.mjpg'),j=0;for(let row of r.checks){let end=b.indexOf(Buffer.from([255,217]),j)+2;assert(end>j);assert.equal(require('crypto').createHash('sha256').update(b.subarray(j,end)).digest('hex'),row.sha);j=end}assert.equal(j,b.length)}else for(let row of r.checks)assert.equal(row.sha,hash(p.id+'/'+String(row.f).padStart(3,'0')+'.jpg'))
 const {streams,packets}=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=width,height,duration,r_frame_rate:packet=pts_time','-of','json',file]))
 assert.equal(streams.length,1);let v=streams[0]
 assert(v.width===1920&&v.height===1080&&v.r_frame_rate==='30/1'&&+v.duration===10)
 assert.equal(packets.length,300)
 packets.map(x=>+x.pts_time).sort((a,b)=>a-b).forEach((t,i)=>assert(Math.abs(t-i/30)<.000001))
 let before=measure(old,p.at-5),after=measure(file,0)
 results.push({p,file,reused:r.checks.filter(x=>x.reuse).length,ms:r.ms,sha:hash(file),before,after})
 console.log(p.id,before.peak,after.peak,before.jump,after.jump,after.min,after.stills)
}
let patch=require('./revisi.json')
assert.equal(patch.reused,264);assert.equal(patch.checks.length,36)
const summary={results,patch:{reused:patch.reused,changed:patch.changed,count:patch.checks.length,ms:patch.ms}}
fs.writeFileSync('hasil-akhir.json',JSON.stringify(summary,null,2))
fs.writeFileSync('data.js','init('+JSON.stringify(summary)+')')
require('./status.cjs')(3,2,'Memeriksa dashboard dan keselarasan video')
