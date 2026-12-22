const fs=require('fs'),assert=require('node:assert/strict'),run=require('child_process').execFileSync
const read=f=>fs.readFileSync(f,'utf8').trim(),json=f=>JSON.parse(read(f)),hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const call=(app,args)=>run(app,['-v','error',...args],{encoding:'utf8',maxBuffer:8e6})
const video='delapan-adegan.mp4'
function sums(file){
 return call('ffmpeg',['-xerror','-threads','3','-i',file,'-map','0:v','-fps_mode','passthrough','-f','framemd5','pipe:1']).trim().split(/\r?\n/).filter(l=>!l.startsWith('#')).map(l=>l.split(',').at(-1).trim())
}
let shots=json('run.json').shots,expected=[]
for(let o of shots){
 let f=o.id+'.mp4';assert.equal(hash(f),o.video)
 let a=sums(f);assert.equal(a.length,o.frames);expected.push(...a)
 let orig=read(o.id+'.sha').split('\n')
 assert.equal(orig.length,o.frames)
 for(let [i,digest] of Object.entries(o.refs))assert.equal(orig[i],digest)
 console.log(o.id,a.length)
}
let stream=JSON.parse(call('ffprobe',['-show_streams','-of','json',video])).streams
assert.equal(stream.length,1)
let v=stream[0]
assert.equal(v.r_frame_rate,'30/1');assert.equal(v.width,1920);assert.equal(v.height,1080);assert.equal(+v.duration,86)
const info=run('ffmpeg',['-hide_banner','-nostats','-loglevel','error','-threads','3','-i',video,'-vf','blackframe=amount=99:threshold=22,metadata=mode=print:file=hitam.txt','-an','-f','null','-'])
let dark=read('hitam.txt')
console.log('Gelap',dark.slice(0,320))
const pts=call('ffprobe',['-select_streams','v:0','-show_entries','packet=pts_time','-of','csv=p=0',video]).trim().split(/\r?\n/).map(Number).sort((a,b)=>a-b)
assert.equal(pts.length,2580)
pts.forEach((t,i)=>assert(Math.abs(t-i/30)<.000001))
let got=sums(video);assert.equal(got.length,2580)
let diff=got.map((x,i)=>x===expected[i]?-1:i).filter(i=>i>=0)
console.log('Selisih',diff.length,diff.slice(0,8));assert.equal(diff.length,0)
let repeats=got.map((x,i)=>x===got[i-1]?i:-1).filter(i=>i>=0)
let cuts=shots.slice(1).map(o=>({frame:o.start,sec:o.start/30,changed:got[o.start]!==got[o.start-1]}))
assert(cuts.every(o=>o.changed))
let qc={dark,verified:true,width:v.width,height:v.height,duration:v.duration,frames:got.length,pts:pts.length,compared:expected.length,diff,repeats,cuts,sha256:hash(video),bytes:fs.statSync(video).size}
fs.writeFileSync('qc.json',JSON.stringify(qc,null,2));console.log(qc)
fs.writeFileSync('data.js','show('+JSON.stringify({shots,qc})+')')
