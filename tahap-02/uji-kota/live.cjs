const fs=require('fs')
function refresh(){
let rows=fs.readFileSync('daya.jsonl','utf8').trim().split('\n').map(JSON.parse),r=rows.at(-1),recent=rows.slice(-5)
let state={n:r.n,at:r.at,mean:recent.reduce((s,x)=>s+x.ms,0)/recent.length,ok:rows.every(x=>x.match&&!x.bad.length&&!x.gpu&&!x.err.length)}
fs.writeFileSync('live.js','update('+JSON.stringify(state)+')')
if(r.n<150&&Date.now()-Date.parse(r.at)<300000)setTimeout(refresh,7000)
}
refresh()
