import R from '@dimforge/rapier3d-compat'
import fs from 'node:fs'
await R.init()
function points(n){
 let b=fs.readFileSync(n+'.glb'),l=b.readUInt32LE(12),j=JSON.parse(b.toString('utf8',20,20+l)),a=j.accessors[j.meshes[0].primitives[0].attributes.POSITION]
 return new Float32Array(b.buffer,b.byteOffset+28+l+j.bufferViews[a.bufferView].byteOffset+(a.byteOffset||0),3*a.count)
}
const dt=1/240
function sim(){
 let w=new R.World({x:0,y:-9.81,z:0}); w.timestep=dt;w.lengthUnit=.15
 let q=new R.EventQueue(true)
 w.createCollider(R.ColliderDesc.cuboid(3,.05,3).setTranslation(0,-.05,0))
 let objs={}
 for(let n of ['inti','serpih','pukul']){
 let b=w.createRigidBody(n=='inti'?R.RigidBodyDesc.fixed():R.RigidBodyDesc.dynamic().setCcdEnabled(true))
 if(n=='pukul'){b.setTranslation({x:.093,y:.59,z:.005},true);b.setLinvel({x:.09,y:-1.7,z:0},true)}
 if(n=='serpih')b.setGravityScale(0,true)
 let co=w.createCollider(R.ColliderDesc.convexHull(points(n)).setDensity(2450).setFriction(.67).setRestitution(.18).setActiveEvents(R.ActiveEvents.COLLISION_EVENTS),b)
 objs[n]={b,co}
 }
 let events=[],frames=[],start=performance.now(),unlocked=false
 let name=h=>Object.keys(objs).find(k=>objs[k].co.handle===h)||'lantai'
 for(let i=0;i<481;i++){
 let f={}
 for(let n of ['serpih','pukul']){
 let b=objs[n].b,p=b.translation(),r=b.rotation()
 f[n]=[p.x,p.y,p.z,r.x,r.y,r.z,r.w].map(x=>+x.toFixed(7))}
 frames.push(f);w.step(q)
 q.drainCollisionEvents((a,b,on)=>{if(!on)return; let pair=[name(a),name(b)];events.push([i+1,...pair])
 if(!unlocked&&pair.includes('pukul')&&pair.includes('serpih')){unlocked=true;objs.serpih.b.setGravityScale(1,true)}})
 }
 let ms=performance.now()-start;w.free();q.free();return {events,frames,ms}
}
let a=sim(),b=sim()
console.log(a.events.slice(0,12),a.frames.at(-1),a.ms,b.ms)
let stats={version:R.version(),dt,langkah:481,ms:[a.ms,b.ms],identik:JSON.stringify(a.frames)==JSON.stringify(b.frames),events:a.events.slice(0,35)}
fs.writeFileSync('fisika.json',JSON.stringify(stats,null,2));fs.writeFileSync('posisi.json',JSON.stringify(a.frames))
