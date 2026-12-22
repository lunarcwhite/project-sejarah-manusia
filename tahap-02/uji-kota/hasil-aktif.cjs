const fs=require('fs'),assert=require('assert/strict')
const read=f=>fs.readFileSync(f,'utf8').trim().replace(/^\uFEFF/,'')
const rows=f=>read(f+'.jsonl').split(/\r?\n/).map(JSON.parse)
const r=rows('daya'),m=rows('memori'),sum=a=>a.reduce((t,x)=>t+x,0)
const json=f=>JSON.parse(read(f))
const baseline=json('enkode.json')[0].base
assert(r.every((x,i)=>x.n===i+1&&x.sha===baseline&&x.match&&!x.gpu&&!x.bad.length&&!x.err.length))
const stats=a=>{let b=a.slice().sort((x,y)=>x-y);return {min:b[0],mean:sum(a)/a.length,p50:b[Math.floor(b.length/2)],p95:b[Math.ceil(b.length*.95)-1],max:b.at(-1)}}
const from=Date.parse(r[0].at)-r[0].ms
const split=json('jeda.json').n
const resume=Date.parse(r[split].at)-r[split].ms
const pause=resume-Date.parse(r[split-1].at)
assert(split===115&&pause>0)
const sessions=[[0,split],[split,r.length]].map(([i,j])=>{
 let start=Date.parse(r[i].at)-r[i].ms,end=Date.parse(r[j-1].at)
 let points=m.filter(x=>Date.parse(x.utc)>=start&&Date.parse(x.utc)<=end)
 return {first:i+1,last:j,start:new Date(start),end:new Date(end),seconds:(end-start)/1000,frames:(j-i)*360,privateMiB:stats(points.map(v=>v.privateBytes/1048576)),workingSetMiB:stats(points.map(v=>v.ram/1048576))}
})
let periods=[75,150].filter(n=>n<=r.length).map(n=>{
 let end=Date.parse(r[n-1].at),s=r.slice(0,n),p=m.filter(x=>Date.parse(x.utc)<=end)
 return {n,seconds:n*12,frames:n*360,elapsed:(end-from)/1000,wall:(end-from-(n>split?pause:0))/1000,render:sum(s.map(x=>x.ms))/1000,secPerShot:stats(s.map(x=>x.ms/1000)),samples:p.length,workingSetMiB:stats(p.map(x=>x.ram/1048576)),privateMiB:stats(p.map(x=>x.privateBytes/1048576)),minFreeGiB:Math.min(...p.map(x=>x.freeRamKB/1048576)),mux:json('mux-'+n+'.json')}
})
let windows=[]
for(let i=0;i+15<=r.length;i+=15){
 let x=r.slice(i,i+15),p=m.filter(v=>Date.parse(v.utc)>Date.parse(x[0].at)-x[0].ms&&Date.parse(v.utc)<=Date.parse(x.at(-1).at))
 windows.push({video:(i+15)/5,seconds:sum(x.map(t=>t.ms))/15000,privateMiB:p.length?sum(p.map(t=>t.privateBytes))/p.length/1048576:null})
}
let summary={pauseSeconds:pause/1000,sessions,periods,windows,completed:r.length,baseline}
fs.writeFileSync('hasil-'+r.length+'.json',JSON.stringify(summary,null,2))
fs.writeFileSync('ringkas.js','show('+JSON.stringify(summary)+')');console.log(r.length,sessions.map(x=>x.seconds),pause)
