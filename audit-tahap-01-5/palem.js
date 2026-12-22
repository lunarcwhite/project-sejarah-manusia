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

