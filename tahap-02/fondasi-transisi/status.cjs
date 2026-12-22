const fs=require('fs')
module.exports=(i,n,msg)=>{
 let p=fs.existsSync('live.js')?JSON.parse(fs.readFileSync('live.js','utf8').slice(5,-1)):{n:[0,0,0,0],total:[300,300,300,3]}
 p.n[i]=n;p.at=Date.now();p.msg=msg;fs.writeFileSync('live.js','show('+JSON.stringify(p)+')')
}
