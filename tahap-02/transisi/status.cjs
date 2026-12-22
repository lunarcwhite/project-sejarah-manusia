const fs=require('fs')
let p=fs.existsSync('live.js')?JSON.parse(fs.readFileSync('live.js','utf8').slice(7,-1)):{n:[0,0,0,0,0],total:[156,450,450,2580,3]}
module.exports=(i,count,note)=>{p.n[i]=count;p.note=note;p.at=Date.now();fs.writeFileSync('live.js','update('+JSON.stringify(p)+')')}
