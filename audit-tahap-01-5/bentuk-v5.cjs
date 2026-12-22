const fs=require('fs'), read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s)
let l=read('lanskap.js').replace(/function hills[\s\S]*?(?=function height)/,`function hills(x,z){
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
`).replace('544,512','684,648').replace('-.68)/.32,2)*261','-.52)/.48,1.68)*261').replace('sm((shore-3)/48)','sm((shore+4)/55)').replace('0xeac89c,.0061','0xeacba7,.00565').replace('if(h>2)a.lerp(new T.Color(0x91765e),sm((h-2)/12)*.7)',`if(h>2){
 let strata=.5+.5*Math.sin(h*2.6+x*.14+1.5*n)
 let rock=new T.Color(0x78685e).multiplyScalar(.63+.38*strata+.45*n+.34*patch)
 a.lerp(rock,sm((h-2)/7)*.86)
 a.lerp(new T.Color(0x504858),sm((h-9)/25)*.36)
 }`)
l=l.replace('const shader=Reflector',`// Posisi kedua tepi sungai untuk pewarnaan air dangkal.
let edges=new Float32Array(2048*4)
for(let j=0;j<2048;j++){
 let z=(j+.5)*600/2048-300
 edges.set([west(z),east(z),bend(z+.5)-bend(z-.5),0],4*j)
}
let banks=new T.DataTexture(edges,2048,1,T.RGBAFormat,T.FloatType);banks.needsUpdate=true
const shader=Reflector`).replace('768,textureHeight:432','960,textureHeight:540').replace('uniform float clock;',`uniform float clock;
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
`).replace(/ float t=clock;[\s\S]*?(?= gl_FragColor)/,` vec3 bank=texture2D(banks,vec2(p.y/600.+.5,.5)).xyz;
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
 mirror=mirror/(1.+.82*mirror);\n c=mix(c,mirror*vec3(1.,.86,.58),.19+.59*fres)+vec3(1.,.72,.39)*light;
 c=mix(c,vec3(.79,.56,.33),smoothstep(76.,279.,dist)*.8);
`).replace('water.rotation.x','water.material.uniforms.banks={value:banks};water.rotation.x')
l=l.replace(/batch\(s,new T.IcosahedronGeometry.*646f36.*$/m,`// Cabang dan daun kecil pada bidang silang berorientasi radial.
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
info.cabang=shrub.length`)
write('alam-v5.js',l)
let make=read('bikin-lanskap.cjs').replaceAll('v4','v5').replaceAll('lanskap.js','alam-v5.js').replaceAll('lanskap.cjs','uji-v5.cjs').replace('render-lanskap','render-v5').replace("'alam'+f","'v5-'+f").replace('profil-alam','profil-v5')
write('rakitan-v5.cjs',make)
require('./rakitan-v5.cjs')
write('banding-v5.html',read('banding-lanskap.html').replaceAll('v4','v5').replaceAll('v3','v4').replaceAll('V4','V5').replaceAll('V3','V4').replace('sungai, tanah, dan vegetasi','riak air, semak, dan punggung gunung').replace('2.4','4.7').replace('2,4','4,7'))
write('cek-v5.cjs',read('cek-lanskap.cjs').replace('banding-lanskap','banding-v5'))

