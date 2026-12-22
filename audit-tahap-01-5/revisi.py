from pathlib import Path
p=Path('adegan.js')
s=p.read_text().replace('r=.742-u*.17','r=.742-u*.105').replace('a.cam.lookAt(0,.143,0)','a.cam.lookAt(0,.15,0)')
s=s.replace("let b=studio();rock(b.s,'inti');","""let b=studio();rock(b.s,'inti');
let rest=new T.MeshStandardMaterial({color:0x684934,roughness:1})
let block=new T.CylinderGeometry(.116,.17,.036,24);let pos=block.attributes.position
for(let j=0;j<pos.count;j++){let x=pos.getX(j),z=pos.getZ(j);pos.setY(j,pos.getY(j)+.006*Math.sin(x*74+z*30)+.004*Math.sin(x*25-z*57))}
block.computeVertexNormals()
add(b.s,block,rest,-.012,-.003,0)
let chips=[]
for(let j=0;j<420;j++){
let x=rnd()*1.25-.63,z=(rnd()-.52)*.66
if((x>0&&z>-.12&&z<.17)||Math.hypot(x,z)<.12)continue
let r=.0007+rnd()**4*.005;chips.push([x,.12*r,z,1.6*r,.65*r,1.3*r,rnd()*6,.5+rnd()*.85])}
batch(b.s,new T.IcosahedronGeometry(1,0),rest,chips)
""")
s=s.replace('.295,.77-.17*u','.312,.91-.3*u')
s=s.replace('.21-u*.111','.248-u*.15')
s=s.replace('new T.CylinderGeometry(.116,.17,.036,24)','new T.CylinderGeometry(.077,.117,.036,24)')
p.write_text(s)
s=Path('uji.cjs').read_text().replace("key+'.mp4'","key+'-v2.mp4'").replace("let hasil={}","let hasil={kota:require('./film.json').kota}").replace("let start=performance.now(),p=spawn","if(i===1)continue;let start=performance.now(),p=spawn").replace("save('film.json',hasil)","save('final.json',hasil)")
Path('ulang.cjs').write_text(s)
s=Path('cek.py').read_text().replace("p=Path(k+'.mp4')","p=Path(k+('.mp4' if i==1 else '-v2.mp4'))")
Path('cek-final.py').write_text(s)

