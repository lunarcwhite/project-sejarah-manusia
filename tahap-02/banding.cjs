const fs=require('fs'),assert=require('node:assert/strict'),run=require('child_process').execFileSync
const read=f=>fs.readFileSync(f),json=f=>JSON.parse(read(f)),hash=f=>require('crypto').createHash('sha256').update(read(f)).digest('hex')
const old=json('qc.json'),now=json('qc-laju.json'),pairs=json('ukur/pasangan.json')
assert.deepEqual(now.env.fonts,old.env.fonts)
assert.equal(now.env.version,old.env.version)
assert.equal(now.env.renderer,hash('render-laju.cjs'))
const sum=xs=>xs.reduce((a,b)=>a+b,0)
let shots=now.shots.map((s,j)=>{
 let prev=old.shots[j]
 assert.equal(prev.source,s.source);assert.deepEqual(prev.checks,s.checks);assert.equal(s.reused,0)
 let stamps=[[],[]]
 for(let i=0;i<150;i++){
 let name='/'+String(i).padStart(4,'0')+'.jpg',a='cache/'+prev.key+name,b='cache-laju/'+s.key+name
 assert.equal(hash(a),hash(b),name)
 for(let [k,f] of [a,b].entries())stamps[k].push(fs.statSync(f).mtimeMs)
 }
 let durations=stamps.map(t=>t[149]-t[50])
 let sample=['awal','baru'].map(v=>pairs.filter(p=>p.id===s.id&&p.variant===v))
 assert.deepEqual(sample[0].map(p=>p.i),sample[1].map(p=>p.i))
 assert.equal(sample[1].length,6);assert(sample.flat().every(p=>p.match))
 return {id:s.id,frames:150,interval99:durations,paired:sample.map(xs=>sum(xs.map(x=>x.ms))),calibration:sum(sample[1].map(x=>x.setup)),capture:sum(s.ms),loop:s.loop}
})
let a=hash('uji.mp4'),b=hash('laju.mp4');assert.equal(a,b)
let [x,y]=['uji.mp4','laju.mp4'].map(f=>run('ffmpeg',['-v','error','-i',f,'-map','0:v','-f','framemd5','pipe:1'],{encoding:'utf8'}).trim().split(/\r?\n/).filter(l=>!l.startsWith('#')))
assert.equal(x.length,300);assert.deepEqual(x,y)
let paired=[0,1].map(k=>sum(shots.map(s=>s.paired[k]))),interval=[0,1].map(k=>sum(shots.map(s=>s.interval99[k])))
let result={shots,paired,interval,calibration:sum(shots.map(s=>s.calibration)),timing:now.timing,sha256:[a,b],identicalJpeg:300,identicalDecoded:300}
console.log(result)
fs.writeFileSync('perbandingan.json',JSON.stringify(result,null,2))
