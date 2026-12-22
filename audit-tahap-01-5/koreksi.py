from pathlib import Path
p=Path('adegan.js')
s=p.read_text()
s=s.replace('s.background=city?0xe8c39a:0x0a171e','s.background=new T.Color(city?0xefc298:0x101f27)').replace('city?.008:.57','city?.0075:.7').replace('city?1.5:.86','city?1.25:1.04').replace('city?3.3:3.6','city?4.3:3.4').replace('[-62,44,-23]:[-1,.9,.5]','[-70,32,-12]:[-1,.74,.15]').replace('0x9bdcff,2.9','0x9bdcff,4.7').replace('0xffcf9d,.72','0xffcf9d,.86').replace('0x887c78','0x605f60').replace('floor.castShadow=false','floor.castShadow=false;key.shadow.radius=5')
s=s.replace('let p=[];for(let i=0;i<480','let p=[];for(let i=0;i<750').replace('size:.0016','size:.002')
s=s.replace('let lots=[],beams=[],doors=[],towers=[]','''let lots=[],beams=[],doors=[],towers=[],para=[],baskets=[]
let roofTex=tex[3].clone();roofTex.repeat.set(1,1);roof.map=roof.bumpMap=roofTex
let mud=mat(1,.02,0xd7b490)
let pots=new T.CylinderGeometry(.18,.29,.58,8)
''')
s=s.replace('lots.push([x,0,z,w,h,d,a,.56+rnd()*.65])','''lots.push([x,0,z,w,h,d,a,.56+rnd()*.65])
const local=(u,v,y,W,H,D)=>[x+Math.cos(a)*u+Math.sin(a)*v,y,z-Math.sin(a)*u+Math.cos(a)*v,W,H,D,a]
if(rnd()>.24){para.push(local(0,-1.63*d,h*2.78+.15,4.24*w,.32,.17),local(-2*w,0,h*2.78+.15,.17,.32,3.3*d))}
if(rnd()<.35)para.push(local(-.9*w,-.55*d,h*2.78+.61,1.65,1.23,1.5))
for(let k=0;k<3;k++)if(rnd()>.43)baskets.push(local(w*1.4,d*(.9-.64*k),h*2.78+.29,1,1,1))
''')
s=s.replace('let steps=[]','''batch(s,cube,mud,para);batch(s,pots,wall,baskets)
let steps=[]
for(let k=0;k<4;k++){
let w=12-2.5*k,d=10-k*2
for(let side of [-1,1]){
for(let i=-w+.38;i<w;i+=1.14)steps.push([i,k*3+1.26,d*side,.38,2.52,.52,0])
for(let i=-d+.38;i<d;i+=1.14)steps.push([w*side,k*3+1.26,i,.52,2.52,.38,0])
steps.push([0,k*3+3.07,d*side,2*w+.25,.15,.34,0],[w*side,k*3+3.07,0,.34,.15,2*d+.25,0])
}}
steps.push([0,16.1,0,6.6,.24,5.6,0])
for(let k=0;k<7;k++)steps.push([k-3,16.45,2.36,.5,.62,.5,0])
add(s,cube,dark,0,13.48,1.53).scale.set(1.96,2.96,.1)
''')
s=s.replace('x=-40','x=-40').replace('new T.PlaneGeometry(24,430)','new T.PlaneGeometry(24,430,12,120)').replace('water.rotation.x=-Math.PI/2;', '''let wp=water.geometry.attributes.position
for(let i=0;i<wp.count;i++)wp.setX(i,wp.getX(i)+1.7*Math.sin(wp.getY(i)*.07));water.rotation.x=-Math.PI/2;''')
s=s.replace('let a=-.85+u*1.24','let a=-.71+u*1.13').replace('38-17*u','43-22*u').replace('r=79-23*u','r=85-27*u')
s=s.replace('t=[4.5,3,4.1]','t=[4.5,3,3.35]').replace('time=[4.5,3,4.1]','time=[4.5,3,3.35]')
s=s.replace('let f=frames[Math.min(480,Math.floor(u*180))]','let f=frames[Math.min(480,Math.floor(u*180))]')
s=s.replace('0xe8bb85:0xc0c9d0','0xffd19a:0xe2e8ff').replace('0xffdfa4','0xffedc0')
p.write_text(s)

