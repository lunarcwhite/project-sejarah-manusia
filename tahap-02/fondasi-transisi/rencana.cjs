const fs=require('fs'),assert=require('assert/strict'),crypto=require('crypto')
const hash=s=>crypto.createHash('sha256').update(JSON.stringify(s)).digest('hex')
const choices=[
 {id:'orbit',from:'globe',to:'terrain',common:'Turkana',v:0.59,tail:36,head:36,direction:[0,1],luma:[.41,.43],at:8.5},
 {id:'tanda',from:'artifact',to:'atlas',symbol:'ring',tail:25,head:26,direction:[0,-1],luma:[.24,.34],at:24.5},
 {id:'kabut',from:'atlas',to:'city',separate:true,tail:18,head:18,direction:[-1,0],luma:[.22,.58],at:60.6}
]
function compile(pair,override={}){
 let kind=pair.common&&pair.from==='globe'&&pair.to==='terrain'?'geo':pair.symbol==='ring'?'match':pair.separate?'haze':'fade'
 let wanted=override.frames??({geo:42,match:24,haze:36,fade:30})[kind]
 assert(Number.isInteger(wanted)&&wanted>=6&&wanted%2===0)
 let frames=Math.min(wanted,2*pair.head,2*pair.tail)
 assert(frames>=6)
 let half=frames/2,first=150-half,stop=150+half
 let titleOut=[60,Math.min(first-3,99)],titleIn=[Math.max(stop+5,204),235]
 assert(titleOut[1]<=first&&titleIn[0]>=stop&&titleOut[0]<titleOut[1]&&titleIn[0]<titleIn[1])
 let norm=Math.hypot(...pair.direction);assert(norm>0)
 let correction=Math.min(.09,Math.abs(pair.luma[1]-pair.luma[0])*.28)
 return {...pair,kind,frames,first,stop,titleOut,titleIn,axis:pair.direction.map(x=>x/norm),correction,style:{ink:'#09141c',gold:'#efbf7a',cream:'#f8edda'},fps:30}
}
function frameKey(p,f,source){
 let {frames,first,stop,...base}=p
 return hash([source,base,f,f>=first&&f<stop?[first,stop]:null])
}
if(require.main===module){
 const plans=choices.map(x=>compile(x))
 assert.equal(compile(choices[2],{frames:60}).frames,36)
 assert.throws(()=>compile({...choices[1],head:2}))
 assert.throws(()=>compile(choices[0],{frames:17}))
 fs.writeFileSync('kontrak.json',JSON.stringify(plans,null,2))
}
module.exports={choices,compile,frameKey}
