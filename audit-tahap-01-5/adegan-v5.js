import {Reflector} from 'three/addons/objects/Reflector.js'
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
for(let i=0;i<320;i++)rnd()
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


// Lanskap kota. Semua koordinat geometri dalam meter.
seed=471131
const mix=(a,b,k)=>a+(b-a)*k,cl=x=>Math.min(1,Math.max(0,x)),sm=x=>(x=cl(x),x*x*(3-2*x))
const grid=Float32Array.from({length:65536},()=>rnd()*2-1)
function noise(x,z){
 let i=Math.floor(x),j=Math.floor(z),a=sm(x-i),b=sm(z-j),v=(u,w)=>grid[(u&255)+((w&255)<<8)]
 return mix(mix(v(i,j),v(i+1,j),a),mix(v(i,j+1),v(i+1,j+1),a),b)
}
function f(x,z){return noise(x,z)*.59+noise(x*2.1+3,z*2.1)*.26+noise(x*5.6,z*5.6)*.15}
const bend=z=>sm((Math.abs(z)-39)/67)*(21*Math.sin(z*.047)+7*Math.cos(z*.092))
const east=z=>-42-1.7*Math.sin(z*.07)+bend(z)+.47*f(23,z*.42)
const west=z=>east(z)-22+4*Math.cos(z*.096)+3*f(z*.19,5)
function distance(x,z){return Math.max(x-east(z),west(z)-x)}
function hills(x,z){
 // Lipatan batuan, kipas erosi, dan beberapa punggung yang saling tumpang tindih
 let u=x+10*f(x*.037,z*.023),v=z+12*f(x*.026+8,z*.04)
 let r=Math.hypot(x,z),d=r+11*f(u*.024,v*.03)
 let fan=1-Math.abs(noise(.115*u+.04*v,.032*v))
 let crag=1-Math.abs(noise(.27*u,.1*v))
 let ridge=(a,w)=>Math.pow(Math.max(0,1-Math.abs(d-a)/w),1.55)
 let mass=cl(.55+.85*f(u*.016,v*.024))
 return sm((r-88)/52)*(3+4*f(u*.042,v*.042)+
 (ridge(132,44)*5+ridge(188,63)*15+ridge(264,78)*29+ridge(326,74)*39)*(.38+mass)*(.74+.32*fan+.13*crag)
 +sm((d-120)/140)*15+fan*1.4+crag*.65)
}
function height(x,z){
 let shore=distance(x,z),wilderness=sm((Math.max(Math.abs(x),Math.abs(z))-40)/28)
 let h=-.026+.021*f(x*.8,z*.8)+wilderness*(.65+1.2*f(x*.092,z*.092)+hills(x,z)*sm((shore+4)/55))
 return mix(-.96+.13*f(x,z),h,sm((shore+1.45)/(2.1+2.6*wilderness)))
}
const earth=canvasTexture(1024,1024,(g,w,h)=>{
 let img=g.createImageData(w,h)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let n=0
 for(let k of [8,16,32,64,128,256])n+=noise(x*k/w,y*k/h)*16
 let c=196+n+(rnd()-.5)*72,ix=(y*w+x)*4
 img.data[ix]=c;img.data[ix+1]=c;img.data[ix+2]=c;img.data[ix+3]=255}
 g.putImageData(img,0,0)
 for(let j=0;j<5600;j++){
 let x=rnd()*w,y=rnd()*w,r=.45+rnd()**4*3.2
 g.fillStyle='#4a392c78';g.fillRect(x,y,r*1.45,r);g.fillStyle='#fff6d691';g.fillRect(x-.8,y-.7,r*1.24,r*.55)}
 for(let j=0;j<75;j++){
 let x=rnd()*w,y=rnd()*w,a=rnd()*tau;g.strokeStyle='#31251345';g.lineWidth=.5+rnd();g.beginPath();g.moveTo(x,y)
 for(let k=0;k<6;k++){a+=rnd()*1.7-.85;x+=Math.cos(a)*7;y+=Math.sin(a)*7;g.lineTo(x,y)}
 g.stroke()}
})
const ao=(x,z)=>{
 let d=Math.max(Math.abs(x)-12,Math.abs(z)-10)
 if(Math.abs(z-14)<4.1)d=Math.min(d,Math.abs(x)-1.5)
 for(let [a,,b,w,,q,r] of lots){
 if(Math.abs(x-a)>5.5||Math.abs(z-b)>5)continue
 let dx=x-a,dz=z-b
 d=Math.min(d,Math.max(Math.abs(dx*Math.cos(r)-dz*Math.sin(r))-2.12*w,Math.abs(dz*Math.cos(r)+dx*Math.sin(r))-1.7*q))}
 return .5+.5*sm((d+.18)/1.55)
}
let base=new T.Color(0xc49364),dusty=new T.Color(0xf2c79a),green=new T.Color(0x748047),wet=new T.Color(0x4c4a32)
let land=new T.PlaneGeometry(1,1,684,648);land.rotateX(-Math.PI/2)
let at=land.attributes.position,colors=[]
const spread=t=>t+Math.sign(t)*Math.pow(Math.max(0,Math.abs(t)-.52)/.48,1.68)*261
for(let i=0;i<at.count;i++){
 let u=at.getX(i)*2,v=at.getZ(i)*2,x=spread(u)+u*94-8,z=spread(v)+v*91
 let h=height(x,z),d=distance(x,z),n=f(x*.19,z*.19),patch=f(x*.06,z*.06),out=sm((Math.max(Math.abs(x),Math.abs(z))-39)/9)
 at.setXYZ(i,x,h,z);land.attributes.uv.setXY(i,x/11,z/11)
 let a=base.clone().multiplyScalar(1.05+n*.32+patch*.24+.1*noise(x*1.8,z*1.8))
 let walk=Math.min(Math.abs(x-1.1*Math.sin(z*.19)),Math.abs(z-14.6-.8*Math.sin(x*.21)),Math.abs(z+13+Math.sin(x*.21)))
 a.lerp(dusty,(1-sm((walk-.25)/1.58))*.62*(1-out))
 a.lerp(green,cl(.48+patch+n*.4)*Math.max(out*.56,1-sm(d/6))*(1-sm((h-2)/6)))
 a.lerp(wet,1-sm((d+.3)/1.5))
 if((z< -41||x>43||x< -70)&&Math.abs(z)<93&&Math.abs(x)<100&&d>2){
 let U=x+1.9*Math.sin(z*.11)+.14*z,V=z+.8*Math.cos(x*.16)-.12*x
 let I=Math.floor(U/12),J=Math.floor(V/9),c=noise(I+110,J+5)
 let edge=Math.min(Math.abs(U-12*I-6),6),gutter=Math.min(6-edge,4.5-Math.abs(V-9*J-4.5))
 let field=new T.Color(c<-.32?0xc29453:c<.19?0x9e9d4b:c<.65?0x6c8447:0x525f32)
 field.multiplyScalar(1+.27*n+.18*Math.sin((J%2?U:V)*5))
 a.lerp(field,sm(gutter*2.7)*sm((d-2)/4)*.94*sm((95-Math.abs(z))/8))
 }
 if(Math.abs(x)<44&&Math.abs(z)<42)a.multiplyScalar(ao(x,z))
 if(h>2){
 let strata=.5+.5*Math.sin(h*2.6+x*.14+1.5*n)
 let rock=new T.Color(0x78685e).multiplyScalar(.63+.38*strata+.45*n+.34*patch)
 a.lerp(rock,sm((h-2)/7)*.86)
 a.lerp(new T.Color(0x504858),sm((h-9)/25)*.36)
 }
 colors.push(a.r,a.g,a.b)
}
land.setAttribute('color',new T.Float32BufferAttribute(colors,3));land.computeVertexNormals()
let grd=add(s,land,new T.MeshStandardMaterial({map:earth,vertexColors:true,bumpMap:earth,bumpScale:.035,roughness:1}));grd.castShadow=false
s.fog=new T.FogExp2(0xeacba7,.00565)
let key=s.children.find(o=>o.isDirectionalLight)
key.position.set(-68,29,-24);key.intensity=4.65;key.color.set(0xffce93)
s.children.find(o=>o.isHemisphereLight).color.set(0xb1cce3)
let sky=add(s,new T.SphereGeometry(415,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:`
varying vec3 ray;
void main(){ray=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 ray;
void main(){vec3 d=normalize(ray);float a=smoothstep(-.06,.27,d.y);vec3 col=mix(vec3(.99,.69,.41),vec3(.16,.35,.48),a);col+=vec3(1.,.55,.21)*pow(max(dot(d,normalize(vec3(-.74,.15,-.65))),0.),16.)*.72;gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
sky.castShadow=sky.receiveShadow=false
// Posisi kedua tepi sungai untuk pewarnaan air dangkal.
let edges=new Float32Array(2048*4)
for(let j=0;j<2048;j++){
 let z=(j+.5)*600/2048-300
 edges.set([west(z),east(z),bend(z+.5)-bend(z-.5),0],4*j)
}
let banks=new T.DataTexture(edges,2048,1,T.RGBAFormat,T.FloatType);banks.needsUpdate=true
const shader=Reflector.ReflectorShader
let water=new Reflector(new T.PlaneGeometry(98,600),{textureWidth:960,textureHeight:540,multisample:0,clipBias:.002,shader:{uniforms:{...shader.uniforms,clock:{value:0}},vertexShader:'varying vec3 world;\n'+shader.vertexShader.replace('vUv =','world=(modelMatrix*vec4(position,1.)).xyz;vUv ='),fragmentShader:`
uniform sampler2D tDiffuse;
uniform float clock;
uniform sampler2D banks;
float hash2(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float ripple(vec2 p){
 vec2 i=floor(p),g=fract(p);g=g*g*(3.-2.*g);
 return mix(mix(hash2(i),hash2(i+vec2(1,0)),g.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),g.x),g.y)-.5;
}

varying vec3 world;
varying vec4 vUv;
void main(){
 vec2 p=world.xz;
 vec3 bank=texture2D(banks,vec2(p.y/600.+.5,.5)).xyz;
 float depth=smoothstep(.1,4.8,min(p.x-bank.x,bank.y-p.x));
 float t=clock*(.58+.055*depth);
 vec2 q=p-vec2(.045,1.)*t;
 float flow=ripple(q*vec2(.45,.23));
 float dist=length(cameraPosition-world);
 float fade=1.-smoothstep(56.,165.,dist);
 vec2 w=q+flow*.57;
 float a=ripple(w*vec2(1.5,3.7)+t*.24)+.55*ripple(w*vec2(3.,8.)-t*.36)*fade;
 float b=ripple(w*vec2(1.25,5.2)-t*.26)+.52*ripple(w*vec2(2.6,9.)+t*.61)*fade;
 vec2 slope=(vec2(a,b)+vec2(flow,.35*flow))*(.115+.12*fade)*(.45+.55*depth);
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec3 V=normalize(cameraPosition-world);
 float fres=pow(1.-clamp(dot(n,V),0.,1.),4.);
 vec3 mirror=texture2D(tDiffuse,clamp(vUv.xy/vUv.w+slope*vec2(.085,.19),.002,.998)).rgb;
 vec3 c=mix(vec3(.132,.091,.039),vec3(.032,.064,.047),depth)*(.93+.31*flow+.19*ripple(q*.17));
 float spec=max(0.,dot(reflect(-V,n),normalize(vec3(-.28,.44,-.85))));
 float light=pow(spec,460.)*.93+pow(spec,47.)*.074;
 mirror=mirror/(1.+.82*mirror);
 c=mix(c,mirror*vec3(1.,.86,.58),.19+.59*fres)+vec3(1.,.72,.39)*light;
 c=mix(c,vec3(.79,.56,.33),smoothstep(76.,279.,dist)*.8);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`}})
water.material.uniforms.banks={value:banks};water.rotation.x=-Math.PI/2;water.position.set(-55,-.37,0);s.add(water);s.userData.aliran=water.material.uniforms.clock
// Semak, buluh, rerumputan dan pecahan batu di tepi jalan.
let gravel=[],grass=[],shrub=[]
for(let i=0;i<6500;i++){
 let near=i<1860,z=(rnd()-.5)*(near?165:121),x=near?(rnd()<.63?east(z)+rnd()*2.3:west(z)-rnd()*3.6):(rnd()-.5)*151
 if(i>=4700){
 let group=i%77
 z=-43-34*(.5+.5*noise(group,32))+rnd()*3
 x=13+noise(group,22)*58+rnd()*4
 near=true
}
let d=distance(x,z),y=height(x,z)
 if(y<-.39||Math.abs(x)<13&&Math.abs(z)<11||Math.abs(x)<2.6&&z>0&&z<22)continue
 let contact=ao(x,z)
 if(contact<.52)continue
 let r=.032+rnd()**3*(near?.29:.13)
 if(rnd()<.53)gravel.push([x,y,z,r*1.4,r*.73,r,rnd()*6,.5+.8*rnd()])
 if(!near&&contact>.93&&Math.abs(x)<40&&Math.abs(z)<37&&rnd()<.77)continue
 if(f(x*.35,z*.35)<-.23)continue
 let size=(near?.58:.25)+rnd()*(near?.84:.54)
 if(i%4==0)for(let j=0;j<6;j++){
 let w=size*(.25+.28*rnd());shrub.push([x+size*(rnd()-.5),y+w*.43,z+size*(rnd()-.5),w,w*rnd()+w*.24,w*.87,rnd()*6,.52+rnd()*.7])}
 for(let j=0;j<4;j++)grass.push([x+size*(rnd()-.5),y-.025,z+size*(rnd()-.5),size*.76,size*(.37+.64*rnd()),size*.76,rnd()*6,.52+.86*rnd()])
}
batch(s,new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xa08969}),gravel)
// Cabang dan daun kecil pada bidang silang berorientasi radial.
const leafy=canvasTexture(256,256,(g)=>{
 for(let j=0;j<19;j++){
 let bx=128+rnd()*18-9,tx=20+rnd()*216,ty=20+Math.pow(Math.abs(tx-128)/110,2)*95+rnd()*53
 let cx=128+(tx-128)*.42+rnd()*36-18
 g.strokeStyle='#644126';g.lineWidth=2.6;g.beginPath();g.moveTo(bx,256);g.quadraticCurveTo(cx,ty+36,tx,ty);g.stroke()
 for(let k=0;k<30;k++){
 let t=.24+.76*rnd(),x=(1-t)**2*bx+2*t*(1-t)*cx+t*t*tx,y=(1-t)**2*256+2*t*(1-t)*(ty+36)+t*t*ty
 let a=(k%2?1:-1)*(.4+rnd())-1.57+(tx-128)*.006
 g.fillStyle=['#576029','#787c33','#9b9947','#c4b45c','#495327'][Math.floor(rnd()*5)]
 g.beginPath();g.ellipse(x+8*Math.cos(a),y+8*Math.sin(a),6+rnd()*9,2+rnd()*4,a,0,tau);g.fill()
 }
 }
})
let bush=new T.BufferGeometry(),verts=[],uv=[]
for(let j=0;j<4;j++){
 let a=j*Math.PI/2+.26*j,c=Math.cos(a),sn=Math.sin(a)
 for(let k of [0,1,2,2,1,3]){
 let x=(k%2-.5)*2.15,h=k>1?1:0,d=h*.81
 verts.push(x*c-d*sn,h*1.95,x*sn+d*c);uv.push(k%2,h)
 }
}
bush.setAttribute('position',new T.Float32BufferAttribute(verts,3));bush.setAttribute('uv',new T.Float32BufferAttribute(uv,2));bush.computeVertexNormals()
for(let o of shrub){
 o[1]=height(o[0],o[2])-.035
 o[4]=o[3]*(.84+rnd()*.71)
}
batch(s,bush,new T.MeshStandardMaterial({map:leafy,alphaTest:.39,alphaToCoverage:true,roughness:1,side:T.DoubleSide}),shrub)
info.cabang=shrub.length
let stalk=[],tints=[]
for(let i=0;i<12;i++){
 let a=rnd()*tau,w=.019+rnd()*.027,h=.38+rnd()*.54,u=Math.sin(a),v=Math.cos(a),x=u*.085,z=v*.085
 stalk.push(x-w*v,0,z+w*u,x+w*v,0,z-w*u,x+u*.27,h,z+v*.27)
 tints.push(.12,.16,.046,.18,.2,.06,.79,.67,.22)
}
let tuft=new T.BufferGeometry();tuft.setAttribute('position',new T.Float32BufferAttribute(stalk,3));tuft.setAttribute('color',new T.Float32BufferAttribute(tints,3));tuft.computeVertexNormals()
batch(s,tuft,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true}),grass)
info.tanaman=grass.length;info.kerikil=gravel.length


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
function draw(i,time){let x=scenes[i],u=Math.min(1,time/12);x.pose(u*u*(3-2*u));if(x.s.userData.aliran)x.s.userData.aliran.value=time;if(x.s.userData.dust)x.s.userData.dust.rotation.y=time*.027;R.render(x.s,x.cam)}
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
prep();R.setSize(960,540,false);choose(Math.max(0,['gerabah','kota','batu'].indexOf(location.hash.slice(1)||'kota')));window.ready=true;$('status').hidden=true})().catch(e=>{$('status').textContent=String(e);throw e})

