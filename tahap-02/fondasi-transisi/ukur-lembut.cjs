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

let data={}
for(let file of ['tanda-final.mp4','tanda-v2.mp4']){
 let o=measure(file,0);data[file]=o
 console.log(file,o.peak,o.jump,o.stills,o.diff[150],Math.max(...o.diff.slice(90,220)),o.light.filter((_,i)=>i%20===0))
}
fs.writeFileSync('ukur-lembut.json',JSON.stringify(data))
