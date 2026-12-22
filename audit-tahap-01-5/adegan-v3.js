import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import frames from './posisi.json'
import assets from './data.json'
const $=id=>document.getElementById(id), C=$('scene'), R=new T.WebGLRenderer({canvas:C,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
R.toneMapping=T.ACESFilmicToneMapping; R.outputColorSpace=T.SRGBColorSpace
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
const loader=new GLTFLoader(),models={},info=window.audit={}
let seed=954,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),tau=Math.PI*2
function canvasTexture(w,h,paint){
let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h)
let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
function grain(type){
return canvasTexture(1024,1024,(g,w,h)=>{
let cols=[[167,89,48],[161,109,72],[80,77,72],[161,124,88],[95,68,45]][type],img=g.createImageData(w,h)
let noise=Array.from({length:65536},()=>rnd()-.5)
function v(x,y,d){let u=x/d,a=y/d,i=u|0,j=a|0,x1=u-i,y1=a-j,f=(m,n)=>noise[(m&255)+256*(n&255)]
return ((1-x1)*f(i,j)+x1*f(i+1,j))*(1-y1)+((1-x1)*f(i,j+1)+x1*f(i+1,j+1))*y1}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let p=(y*w+x)*4,z=v(x,y,64)*45+v(x,y,16)*26+v(x,y,4)*28+(rnd()-.5)*43
if(type==0)z+=Math.sin(y*1.3+Math.sin(x*.014))*3+Math.sin(y*.28)*3
if(type==2)z+=Math.sin((x+y*.35)*.057+3*v(x,y,64))*9
for(let j=0;j<3;j++)img.data[p+j]=cols[j]+z;img.data[p+3]=255}
g.putImageData(img,0,0)
if(type==0){
g.strokeStyle='#472415da'
function path(Y,shift,width,zig=0){g.lineWidth=width;g.beginPath()
for(let i=0;i<=1024;i++)g.lineTo(i,Y+1.7*Math.sin(i*tau/512)+Math.sin(i*tau/128)*.6+shift+zig*(Math.abs((i%32)/16-1)-.5));g.stroke()}
for(let y of [256,693]){for(let k of [-63,-50,50,63])path(y,k,Math.abs(k)==63?6:12);for(let k of [-10,10])path(y,k,4,48)}
path(114,0,23);path(132,0,5);path(419,0,6);path(436,0,13)
for(let i=0;i<20000;i++){g.fillStyle=rnd()<.5?'#dfb07a55':'#40211344';g.fillRect(rnd()*w,rnd()*h,rnd()*2.5,1.5)}}
if(type==1){g.fillStyle='#4e321b45';for(let y=0;y<1024;y+=32){g.fillRect(0,y,1024,2);for(let x=y%64?0:48;x<1024;x+=96)g.fillRect(x,y,2,32)}}
})}
const tex=[0,1,2,3,4].map(grain)
function mat(i,amount=.002,color=0xffffff){return new T.MeshStandardMaterial({color,map:tex[i],roughness:i==2?.68:.89,bumpMap:tex[i],bumpScale:amount})}
function geom(src,kind){
let geo=src.index?src.toNonIndexed():src.clone(),p=geo.attributes.position,uv=[],vec=new T.Vector3(),q=new T.Vector3(),z=new T.Vector3(),norm=new T.Vector3()
for(let i=0;i<p.count;i+=3){
vec.fromBufferAttribute(p,i);q.fromBufferAttribute(p,i+1);z.fromBufferAttribute(p,i+2);norm.crossVectors(q.sub(vec),z.sub(vec)).normalize()
let a=[]
for(let j=i;j<i+3;j++){let x=p.getX(j),y=p.getY(j),b=p.getZ(j),u=Math.atan2(b,x)/tau+.5
if(kind==0){a.push(u);let k=1+.005*Math.sin(6.28*u*5+y*7)+.003*Math.sin(130*y+tau*u*3);p.setXYZ(j,x*k,y,b*k)}
else{let f=kind==1?.18:3.8;uv.push(f*(Math.abs(norm.x)>.7?b:x),f*(Math.abs(norm.y)>.7?b:y))}}
if(kind==0)for(let j=0;j<3;j++){let u=a[j];uv.push(Math.max(...a)-Math.min(...a)>.5&&u<.5?u+1:u,p.getY(i+j)/.296)}
}
geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(kind!=0)geo.computeVertexNormals()
return geo}
function add(s,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;s.add(o);return o}
function studio(city=false){
let s=new T.Scene(),cam=new T.PerspectiveCamera(city?40:32,16/9,city?.3:.008,city?650:7)
s.fog=new T.FogExp2(city?0xe1bc90:0x101f27,city?.0075:.7)
s.background=new T.Color(city?0xefc298:0x101f27)
s.add(new T.HemisphereLight(city?0xc7dbef:0x9bbdd6,0x774930,city?1.25:1.04))
let key=new T.DirectionalLight(0xffce8d,city?4.3:3.4);key.position.set(...(city?[-70,32,-12]:[-1,.74,.15]));key.castShadow=true;s.add(key)
let radius=city?61:.54;Object.assign(key.shadow.camera,{left:-radius,right:radius,bottom:-radius,top:radius,near:.01,far:city?200:4});key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=city?.045:.00065;key.shadow.bias=-.00018
if(!city){
let rim=new T.DirectionalLight(0x9bdcff,4.7);rim.position.set(.6,.5,-.8);s.add(rim)
let fill=new T.DirectionalLight(0xffcf9d,.86);fill.position.set(.3,.2,.7);s.add(fill)
let floor=add(s,new T.PlaneGeometry(8,8),mat(4,.004,0x605f60));floor.rotation.x=-Math.PI/2;floor.castShadow=false;key.shadow.radius=5
for(let i=0;i<floor.geometry.attributes.uv.count;i++)floor.geometry.attributes.uv.setXY(i,8*floor.geometry.attributes.uv.getX(i),8*floor.geometry.attributes.uv.getY(i))
let p=[];for(let i=0;i<750;i++)p.push((rnd()-.5)*1.5,rnd()*.72,(rnd()-.68)*1.4)
let dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)),new T.PointsMaterial({size:.002,color:0xffce89,opacity:.35,transparent:true,depthWrite:false}));s.add(dust);s.userData.dust=dust
}
return {s,cam}}
function rock(s,n){let m=mat(2,.004,n=='serpih'?0xffedc0:n=='pukul'?0xffd19a:0xe2e8ff);return add(s,geom(models[n][0].geometry,2),m)}
function batch(s,g,m,arr){let b=new T.InstancedMesh(g,m,arr.length),o=new T.Object3D();arr.forEach(([x,y,z,w,h,d,a,t=1],i)=>{o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.y=a;o.updateMatrix();b.setMatrixAt(i,o.matrix);b.setColorAt(i,new T.Color(t,t*.97,t*.92))});b.castShadow=b.receiveShadow=true;s.add(b);return b}
function buildTown(){
let {s,cam}=studio(true),wall=mat(1,.052),roof=mat(3,.03,0xd1af8b),ground=mat(3,.12),stone=mat(1,.048,0xd8a477),dark=new T.MeshStandardMaterial({color:0x281a13}),cube=new T.BoxGeometry()
let floor=add(s,new T.PlaneGeometry(580,580),ground,0,-.03,0);floor.rotation.x=-Math.PI/2;floor.castShadow=false;ground.map.repeat.set(24,24)
let lots=[],beams=[],doors=[],towers=[],para=[],baskets=[]
let roofTex=tex[3].clone();roofTex.repeat.set(1,1);roof.map=roof.bumpMap=roofTex
let mud=mat(1,.02,0xd7b490)
let pots=new T.CylinderGeometry(.18,.29,.58,8)

for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++){
 if(Math.abs(i)<=2&&Math.abs(j)<=1||Math.abs(i)<=1&&j>=2&&j<=3)continue
 let x=i*7.4+(rnd()-.5)*1.45,z=j*6.9+(rnd()-.5)*1.6,a=(rnd()-.5)*.33,h=.75+rnd()*.64,w=.87+.35*rnd(),d=.8+.35*rnd()
 lots.push([x,0,z,w,h,d,a,.56+rnd()*.65])
const local=(u,v,y,W,H,D)=>[x+Math.cos(a)*u+Math.sin(a)*v,y,z-Math.sin(a)*u+Math.cos(a)*v,W,H,D,a]
if(rnd()>.24){para.push(local(0,-1.63*d,h*2.78+.15,4.24*w,.32,.17),local(-2*w,0,h*2.78+.15,.17,.32,3.3*d))}
if(rnd()<.35)para.push(local(-.9*w,-.55*d,h*2.78+.61,1.65,1.23,1.5))
for(let k=0;k<3;k++)if(rnd()>.43)baskets.push(local(w*1.4,d*(.9-.64*k),h*2.78+.29,1,1,1))

 for(let k=-2;k<3;k++)beams.push([x+Math.cos(a)*k*w*.74+Math.sin(a)*1.88*d,2.57*h,z-Math.sin(a)*k*w*.74+Math.cos(a)*1.88*d,.15,.15,.53,a])
 doors.push([x+Math.sin(a)*1.42*d,.9*h,z+Math.cos(a)*1.42*d,.9*w,1.8*h,.035,a])
}
info.urutanRumah=lots.length
for(let m of models.rumah)batch(s,geom(m.geometry,1),m.name=='atap'?roof:wall,lots)
batch(s,cube,dark,beams.concat(doors))
for(let m of models.ziggurat)add(s,geom(m.geometry,1),stone)
batch(s,cube,mud,para);batch(s,pots,wall,baskets)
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

for(let i=0;i<54;i++)steps.push([0,(i+1)/9,18-i*.26,3.1,2*(i+1)/9,.31,0])
for(let i=-11;i<=11;i++){steps.push([i,.98,10.1,.25,1.96,.38,0]);steps.push([-12.12,1,i*.83,.36,2,.34,0])}
batch(s,cube,wall,steps)
let water=add(s,new T.PlaneGeometry(24,430,12,120),new T.MeshStandardMaterial({color:0x326a70,roughness:.38}),-54,.02,0);let wp=water.geometry.attributes.position
for(let i=0;i<wp.count;i++)wp.setX(i,wp.getX(i)+1.7*Math.sin(wp.getY(i)*.07));water.rotation.x=-Math.PI/2;water.castShadow=false
for(let i=0;i<160;i++){
 let a=i*tau/160,r=130+rnd()*60;towers.push([Math.sin(a)*r,-1,Math.cos(a)*r,18+rnd()*35,4+rnd()*18,35,a])}
batch(s,new T.ConeGeometry(1,1,8),new T.MeshStandardMaterial({color:0x84674b,flatShading:true}),towers)
// Palem untuk perbandingan kota. Pertahankan urutan acak ladang versi awal.
for(let i=0;i<85;i++){
 let x=i<45?-40-rnd()*1.7:(Math.floor(rnd()*10)-4.5)*7.4,z=(rnd()-.5)*79,h=3+rnd()*3
 if(Math.abs(x)<15&&Math.abs(z)<18)continue
 for(let j=0;j<14;j++)rnd()
}
{
const saved=seed;seed=349912
const frond=canvasTexture(512,1024,(g,w,h)=>{
 function drawLine(x,y,u,v,a,b,base,col){
  g.fillStyle=col;g.beginPath();g.moveTo(x,y-base);g.quadraticCurveTo(u,v-base,a,b);g.quadraticCurveTo(u,v+base,x,y+base);g.fill()
 }
 for(let i=0;i<72;i++)for(let side of [-1,1]){
 let k=(i+rnd()*.76)/72,t=.04+.94*k, y=1020-t*990
 let f=Math.pow(Math.sin(Math.PI*Math.pow(k,.80)),.59)
 let len=(32+197*f)*(.8+rnd()*.2),end=256+side*len,tip=y-len*(.31+.38*rnd()+.26*k)
 let c=.74+rnd()*.38
 drawLine(256,y,256+side*len*.58,y-(y-tip)*.88,end,Math.max(0,tip),5+6*f,'rgb('+Math.floor(184*c)+','+Math.floor(195*c)+','+Math.floor(132*c)+')')
 }
 g.fillStyle='#ded188';g.beginPath();g.moveTo(246,1024);g.lineTo(256,0);g.lineTo(266,1024);g.fill()
})
frond.anisotropy=8
const leafmat=new T.MeshStandardMaterial({map:frond,alphaTest:.33,alphaToCoverage:true,side:T.DoubleSide,roughness:.91,vertexColors:true,emissive:0x101704})
let trunks=[],crowns=[],sites=[]
function geometry(){return {p:[],uv:[],c:[],i:[]}}
let bark=geometry(),leaves=geometry()
function vert(a,x,y,z,u,v,color,shade){
 a.p.push(x,y,z);a.uv.push(u,v);a.c.push(color.r*shade,color.g*shade,color.b*shade)
}
function connect(a,b,n){a.i.push(b,b+n,b+1,b+1,b+n,b+n+1)}
function palm(x,z,h){
 let r=.12+h*.012,theta=rnd()*tau,dx=Math.cos(theta)*h*.078,dz=Math.sin(theta)*h*.078
 const pos=t=>[x+dx*(t+.26*Math.sin(t*3)),z+dz*(t+.26*Math.sin(t*3))]
 let len=Math.round(h*4.6),brown=new T.Color(0x876044)
 for(let j=0;j<=len;j++){
 let t=j/len,[X,Z]=pos(t),w=r*(.92+.43*Math.exp(-t*12)+.36*Math.pow(t,9)+.13*(j%2))
 for(let k=0;k<=8;k++){
 let a=k*tau/8,b=bark.p.length/3
 vert(bark,X+Math.sin(a)*w,t*h-.04,Z+Math.cos(a)*w,k/8,t,brown,(j%2?.74:1.09)*(.81+rnd()*.23))
 if(k<8&&j<len)connect(bark,b,9)
 }}
 let [X,Z]=pos(1),radius=(1.58+h*.156)*(.9+.16*rnd()),count=26+Math.floor(rnd()*9)
 for(let j=0;j<count;j++){
 let k=j/(count-1),a=j*2.39996+theta+rnd()*.29,D=Math.sin(a),E=Math.cos(a)
 let span=radius*(.33+.77*Math.sin(.28+2.49*k))*(.84+rnd()*.28),rise=radius*(1.07-1.68*k+.23*rnd()),arc=radius*(.22+.18*rnd()),width=radius*(.111+rnd()*.06),twist=(rnd()-.5)*1.3
 let color=new T.Color(k>.87?0xa17e47:k<.28?0xbeb775:0x84915c).multiplyScalar(.68+rnd()*.65)
 for(let m=0;m<=8;m++){
 let t=m/8,dist=span*t,top=h+rise*t+arc*4*t*(1-t)-k*.24
 for(let side=-1;side<=1;side++){
 let b=leaves.p.length/3,off=width*side
 vert(leaves,X+D*dist+E*off,top-Math.abs(side)*width*.51+off*twist*t,Z+E*dist-D*off,(side+1)/2,t,color,(.48+.61*t)*(side===0?1.2:.93))
 if(side<1&&m<8)connect(leaves,b,3)
 }}}
}
for(let i=0;i<370&&sites.length<58;i++){
 let river=i<155,z=(rnd()-.5)*87,x=river?-42-1.7*Math.sin(.07*z)+.68+rnd()*1.4:(Math.floor(rnd()*10)-4.5)*7.4+(rnd()-.5)*.95
 if(Math.abs(x)<14&&Math.abs(z)<17||Math.abs(x)<5&&z>0&&z<23||sites.some(([u,v])=>Math.hypot(x-u,z-v)<(river?3.1:4.75)))continue
 if(lots.some(([u,y,v,w,h,d])=>Math.abs(x-u)<w*2.22+.46&&Math.abs(z-v)<d*1.85+.46))continue
 sites.push([x,z]);palm(x,z,(river?2.3:3.3)+rnd()*4.1)
}
function finishPlants(a,material){
 let g=new T.BufferGeometry()
 for(let [name,array,size] of [['position',a.p,3],['color',a.c,3],['uv',a.uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(array,size))
 g.setIndex(a.i);g.computeVertexNormals()
 let ob=add(s,g,material);ob.castShadow=ob.receiveShadow=true
}
finishPlants(bark,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1}))
finishPlants(leaves,leafmat)
info.palem=sites.length;seed=saved
}


let strips=[],hedges=[]
for(let j=0;j<14;j++)for(let i=0;i<15;i++){
let x=-34+8.9*i,z=-93+8.3*j
if(z>-43&&x<45)continue
strips.push([x,.025,z,8.6,.05,7.9,0,.4+.7*rnd()])
for(let k=0;k<6;k++)hedges.push([x-3.7+1.4*k,.16,z,.46,.24,7.72,0,.35+rnd()*.65])}
batch(s,cube,new T.MeshStandardMaterial({color:0xa98653}),strips)
batch(s,cube,new T.MeshStandardMaterial({color:0x9a993c}),hedges)
return {s,cam,pose:u=>{let a=-.71+u*1.13,r=85-27*u;cam.position.set(r*Math.sin(a),43-22*u,r*Math.cos(a));cam.lookAt(0,4,0)}}}
let scenes=[],idx=0,t=0,play=false,raf,base
function prep(){
let a=studio(),pot=add(a.s,geom(models.gerabah[0].geometry,0),mat(0,.0018))
let mixer=new T.AnimationMixer(pot),clip=new T.AnimationClip('putar',12,[new T.NumberKeyframeTrack('.rotation[y]',[0,6,12],[-.55,.12,.97])])
mixer.clipAction(clip).play()
a.pose=u=>{mixer.setTime(u*11.999);let k=-.46+u*.78,r=.742-u*.105;a.cam.position.set(Math.sin(k)*r,.305-u*.096,Math.cos(k)*r);a.cam.lookAt(0,.15,0)}
let b=studio();rock(b.s,'inti');
let rest=new T.MeshStandardMaterial({color:0x684934,roughness:1})
let block=new T.CylinderGeometry(.077,.117,.036,24);let pos=block.attributes.position
for(let j=0;j<pos.count;j++){let x=pos.getX(j),z=pos.getZ(j);pos.setY(j,pos.getY(j)+.006*Math.sin(x*74+z*30)+.004*Math.sin(x*25-z*57))}
block.computeVertexNormals()
add(b.s,block,rest,-.012,-.003,0)
let chips=[]
for(let j=0;j<420;j++){
let x=rnd()*1.25-.63,z=(rnd()-.52)*.66
if((x>0&&z>-.12&&z<.17)||Math.hypot(x,z)<.12)continue
let r=.0007+rnd()**4*.005;chips.push([x,.12*r,z,1.6*r,.65*r,1.3*r,rnd()*6,.5+rnd()*.85])}
batch(b.s,new T.IcosahedronGeometry(1,0),rest,chips)
let tools=['serpih','pukul'].map(n=>rock(b.s,n))
b.pose=u=>{let tick=u*180,k=Math.floor(tick),q=tick-k;tools.forEach((o,i)=>{let n=i?'pukul':'serpih',v=frames[k][n],w=frames[k+1][n];o.position.fromArray(v).lerp(new T.Vector3().fromArray(w),q);o.quaternion.fromArray(v,3).normalize().slerp(new T.Quaternion().fromArray(w,3).normalize(),q)})
b.cam.position.set(.25+.09*u,.312,.91-.3*u);b.cam.lookAt(.035+u*.13,.248-u*.15,0)}
scenes=[a,buildTown(),b]}
function draw(i,time){let x=scenes[i],u=Math.min(1,time/12);x.pose(u*u*(3-2*u));if(x.s.userData.dust)x.s.userData.dust.rotation.y=time*.027;R.render(x.s,x.cam)}
function update(){draw(idx,t);$('seek').value=t;$('time').textContent=t.toFixed(1).replace('.',',')+' / 12 dtk'}
function stop(){play=false;cancelAnimationFrame(raf);$('play').textContent='▶  Putar'}
function run(now){if(!play)return;t=Math.min(12,(now-base)/1000);update();if(t>=12)stop();else raf=requestAnimationFrame(run)}
$('play').onclick=()=>{if(play)return stop();if(t>=12)t=0;play=true;base=performance.now()-t*1000;$('play').textContent='Ⅱ  Jeda';raf=requestAnimationFrame(run)}
$('seek').oninput=e=>{stop();t=+e.target.value;update()}
$('size').onchange=e=>{let w=+e.target.value;R.setSize(w,w*9/16,false);update()}
let titles=['Jejak pada tanah liat','Kota di tepi sungai','Saat batu bertemu'],desc=['Gerabah putar · Profil Sculta setinggi 29,6 cm dengan motif dan permukaan prosedural.','100 rumah · Tata ruang hipotetis dengan bangunan bertingkat dan aliran air.','Gerak lambat · Rapier menghitung benturan pada 240 langkah/detik. Bentuk pecahan sudah ditentukan.']
function choose(i){stop();idx=i;t=[4.5,3,3.35][i];$('title').textContent=titles[i];$('desc').textContent=desc[i];document.querySelectorAll('nav button').forEach((x,j)=>x.classList.toggle('on',i==j));update()}
document.querySelectorAll('nav button').forEach((x,i)=>x.onclick=()=>choose(i))
window.ekspor=(i,f)=>{stop();if(C.width!==1920)R.setSize(1920,1080,false);draw(i,f/30);return C.toDataURL('image/jpeg',.957).split(',')[1]}
window.ukur=(i,w,n)=>{
stop();R.setSize(w,w*9/16,false)
let gl=R.getContext(),a=[],px=new Uint8Array(w*w*9/16*4),read=()=>gl.readPixels(0,0,w,w*9/16,gl.RGBA,gl.UNSIGNED_BYTE,px)
let time=[4.5,3,3.35][i],start=performance.now();draw(i,time);read();let cold=performance.now()-start,first=px.slice()
for(let j=0;j<n;j++){start=performance.now();draw(i,j*10/n);read();a.push(+(performance.now()-start).toFixed(2))}
draw(i,time);read();let diff=0,max=0;for(let j=0;j<px.length;j++)if(px[j]!=first[j]){diff++;max=Math.max(max,Math.abs(px[j]-first[j]))}
let b=a.slice().sort((x,y)=>x-y)
return {w,h:C.height,median:(b[Math.floor((n-1)/2)]+b[Math.floor(n/2)])/2,ms:a,cold,ulang:!diff,diff,max,calls:R.info.render.calls,tri:R.info.render.triangles,mem:{...R.info.memory},error:gl.getError(),jpg:C.toDataURL('image/jpeg',.94)}}
;(async()=>{for(let [n,b] of Object.entries(assets)){
let gltf=await loader.parseAsync(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,'')
let list=models[n]=[];gltf.scene.traverse(o=>{if(o.isMesh)list.push(o)})
info[n]={ukuran:new T.Box3().setFromObject(gltf.scene).getSize(new T.Vector3()).toArray(),objek:list.map(o=>[o.name,o.material.name,o.material.roughness,!!o.geometry.attributes.normal,!!o.geometry.attributes.uv])}}
prep();R.setSize(960,540,false);choose(Math.max(0,['gerabah','kota','batu'].indexOf(location.hash.slice(1))));window.ready=true;$('status').hidden=true})().catch(e=>{$('status').textContent=String(e);throw e})

