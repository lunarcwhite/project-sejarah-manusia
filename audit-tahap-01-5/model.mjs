import{loadSculta}from'sculta-3d'
import fs from 'node:fs'
import{createHash}from'node:crypto'
const engine=await loadSculta(),stats={}
const mat=' | mat("tanah", color=(0.68,0.34,0.15), metallic=0, roughness=0.84)'
const stone='icosphere(0.116, subdiv=1) | scale(1.17,0.83,0.88) | rot(11,15,20) | move(0,0,0.105)'
const blade='box(0.4,0.4,0.36) | rot(0,-22,0) | move(0.275,0,0.164)'
let profile=[[0.074,0],[.079,.004],[.077,.012],[.081,.02],[.093,.037],[.111,.064],[.125,.094],[.135,.122],[.138,.15],[.136,.17],[.131,.19],[.119,.21],[.098,.231],[.079,.246],[.07,.258],[.069,.269],[.073,.278],[.084,.283],[.086,.288],[.085,.292],[.078,.296],[.069,.294],[.062,.288],[.058,.273],[.059,.252],[.069,.239],[.105,.21],[.119,.189],[.125,.155],[.122,.122],[.103,.072],[.07,.022]]
let specs={gerabah:'wadah = revolve(['+profile.map(p=>'('+p.join(',')+')').join(',')+'], segs=96)'+mat,
rumah:'dinding = box(4.2,3.4,2.6) | bevel(vertical,0.09,segs=2) | move(0,0,1.3) | cut(box(0.88,0.55,1.89), at=[(0,-1.68,0.92)]) | cut(box(0.46,0.56,0.51), at=[(1.25,-1.68,1.6)])'+mat+'\natap = box(4.45,3.64,0.18) | move(0,0,2.69)',
ziggurat:Array.from({length:4},(_,i)=>'tingkat'+i+' = box('+(24-i*5)+','+(20-i*4)+',3) | bevel(vertical,0.12) | move(0,0,'+(1.5+i*3)+')').join('\n')+'\npuncak = box(6,5,4) | move(0,0,14) | cut(box(2,2,3.1), at=[(0,-2.45,13.5)])',
batu:'batu = '+stone,inti:'inti = '+stone+' | cut('+blade+')',serpih:'serpih = '+stone+' | intersect('+blade+')',pukul:'pukul = icosphere(0.071, subdiv=2) | scale(1.06,0.94,1.14)'}
for(let [n,code] of Object.entries(specs)){
 fs.writeFileSync(n+'.sculta',code)
 let times=[],hashes=[]
 for(let i=0;i<4;i++){
 let s=engine.createSession()
 try{
 let t=performance.now(),r=s.eval(code,{strict:true})
 if(!r.ok)throw Error(r.text)
 let glb=s.exportSceneBytes('glb')
 times.push(+(performance.now()-t).toFixed(2));hashes.push(createHash('sha256').update(glb).digest('hex'))
 if(!i){fs.writeFileSync(n+'.glb',glb)
 stats[n]={parts:r.parts,warnings:r.warnings,approx:r.boolean_approximate,bytes:glb.length,contacts:s.lint().contacts}
 let j=JSON.parse(Buffer.from(glb).subarray(20,20+Buffer.from(glb).readUInt32LE(12)).toString());console.log(n,glb.length,j.nodes.map(x=>x.name),j.materials?.length)
 }}catch(e){console.log(n,e.message.slice(0,240));break}finally{s.free()}
 }
 if(stats[n])Object.assign(stats[n],{times,identik:new Set(hashes).size==1,sha256:hashes[0]})
}
fs.writeFileSync('model.json',JSON.stringify(stats,null,2))
