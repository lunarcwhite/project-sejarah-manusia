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

