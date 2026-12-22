const W=1920,H=1080,canvas=()=>Object.assign(document.createElement('canvas'),{width:W,height:H})
const out=canvas(),g=out.getContext('2d',{alpha:false}),layer=canvas(),h=layer.getContext('2d')
document.body.append(out);out.style.width='100vw'
const sm=(a,b,t)=>{let v=Math.min(1,Math.max(0,(t-a)/(b-a)));return v*v*(3-2*v)}
function put(arr,m=1){
 if(m<=0)return
 h.globalAlpha=1;h.drawImage(arr[0],0,0)
 if(arr[1])h.drawImage(arr[1],0,0)
 g.globalAlpha=m;g.drawImage(layer,0,0);g.globalAlpha=1
}
function clouds(){
 let c=canvas();c.width=960;c.height=540
 let gl=c.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true})
 let pg=gl.createProgram()
 function sh(type,src){let a=gl.createShader(type);gl.shaderSource(a,'#version 300 es\n'+src);gl.compileShader(a);if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));gl.attachShader(pg,a)}
 sh(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}')
 sh(gl.FRAGMENT_SHADER,`precision highp float;
 uniform float t;uniform vec2 axis;out vec4 col;
 float hash(vec2 v){vec3 p=fract(v.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 v){float a=.51,z=0.;for(int i=0;i<6;i++){z+=a*noise(v);v=mat2(1.63,1.22,-1.22,1.63)*v+2.1;a*=.5;}return z;}
 void main(){
 vec2 p=gl_FragCoord.xy/vec2(960.,540.)-.5;
 float v=t-.5;
 vec2 q=p*vec2(3.8,2.2)*exp(-.61*v)-axis*v*1.8;
 float n=fbm(q+vec2(.08*t,2.5)),d=fbm(q*2.3+2.*n-axis*v*1.6);
 float light=clamp(.28+n*.68+(d-.5)*.4-p.y*.14-p.x*.36,0.,1.);
 vec3 tint=mix(vec3(.27,.40,.45),vec3(.68,.51,.32),smoothstep(.13,.95,t));
 vec3 rgb=mix(tint*.56,vec3(1.,.88,.69),light*.88);
 float alpha=smoothstep(.05,.92,1.40-abs(v*4.6-dot(p,axis)*.7+(n-.5)*1.15+(d-.5)*.44));
 col=vec4(rgb,alpha);
 }`)
 gl.linkProgram(pg);gl.useProgram(pg);gl.uniform2fv(gl.getUniformLocation(pg,'axis'),p.axis)
 return t=>{gl.uniform1f(gl.getUniformLocation(pg,'t'),t);gl.drawArrays(gl.TRIANGLES,0,3);return c}
}
function label(a,k,title){
 if(a<=0)return;g.save();g.globalAlpha=a
 let v=g.createLinearGradient(0,840,915,475);v.addColorStop(0,'#031017ef');v.addColorStop(1,'#04111700');g.fillStyle=v;g.fillRect(0,0,W,H)
 g.translate(132,780+14*(1-a));g.fillStyle=p.style.gold;g.fillRect(0,-9,66,2)
 g.font='bold 23px Arial';g.letterSpacing='4px';g.fillText(k,87,0)
 g.fillStyle=p.style.cream;g.font='italic 86px Georgia';g.letterSpacing='0px';g.fillText(title,0,102);g.restore()
}
function marker(x,y,r,a){
 g.save();g.globalAlpha=a;g.strokeStyle=p.style.gold;g.shadowColor='#ffa839';g.shadowBlur=12;g.lineWidth=2.3
 g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.fillStyle='#fff2cb';g.beginPath();g.arc(x,y,5,0,7);g.fill();g.restore()
}
async function setup(){
 const A=await scene0(),B=typeof scene1==='undefined'?null:await scene1(),mist=p.kind==='haze'?clouds():null
 window.paint=async function(f,data,range=[p.first,p.stop]){
 let t=f/30,u=t-5,m=sm(...range,f),o=1-sm(...p.titleOut,f),i=sm(...p.titleIn,f)
 g.fillStyle=p.style.ink;g.fillRect(0,0,W,H)
 if(p.kind==='geo'){
 let z=6.85*Math.exp(-p.v*u+(u>0?.028*u*u:.013*u*u))
 let north=.4824+.125*Math.max(0,.025+.115*u)/7.734375
 let east=.4735-.415*Math.max(0,.025+.115*u)/9.84375
 let lat=Math.atan(Math.sinh(Math.PI*(1-2*(246+north*11)/512)))*180/Math.PI
 let lon=(301+14*east)*360/512-180
 let k=sm(0,4.2,t),cam={lon:26+(lon-26)*k,lat:13+(lat-13)*k,roll:-.115*(1-k),x:.14*(1-k),y:0,dist:z*Math.PI/180*Math.cos(lat*Math.PI/180)}
 if(m<1)put(A(7+25*sm(0,4.75,t),cam))
 if(m>0)put(B(u),m)
 label(o,'ORIENTASI','Afrika');label(i,'AFRIKA TIMUR','Danau Turkana')
 }else if(p.kind==='match'){
 let q=26+t,scale=1.02+.011*(q-22)+1.03*sm(26.8,31,q),v=sm(26.8,31,q)
 let X=3.2*(310+(300-310)*v-47*scale*(1-v)),Y=3.2*(185+(168.75-185)*v+17*scale*(1-v))
 if(f<150)put(A(q))
 if(f>=150)put(B(28.5+u))
 let dip=(f<150?sm(range[0],150,f):1-sm(150,range[1],f))
 let rim=g.createRadialGradient(960,540,20,960,540,720)
 rim.addColorStop(0,'rgba(242,193,95,.24)');rim.addColorStop(.22,'rgba(10,19,23,.65)');rim.addColorStop(1,'rgba(4,10,15,.96)')
 g.globalAlpha=dip;g.fillStyle=rim;g.fillRect(0,0,W,H);g.globalAlpha=1
 if(i>0){g.save();g.globalAlpha=i;g.fillStyle='#07121de6';g.fillRect(77,78,630,125);g.fillStyle=p.style.gold;g.font='bold 21px Arial';g.letterSpacing='4px';g.fillText('RUTE HIPOTESIS',115,120);g.letterSpacing='0px';g.fillStyle=p.style.cream;g.font='italic 54px Georgia';g.fillText('Keluar dari Afrika',112,177);g.restore()}
 marker(X,Y,14+17*sm(3.4,5.08,t),1-sm(5,5.35,t))
 label(o,'LEDI-GERARU     /     LD 350-1','Detail gigi')
 }else{
 if(m<1)put(A(60.6+t))
 if(m>0){let im=new Image();im.src='data:image/jpeg;base64,'+data;await im.decode();put([im],m)}
 if(t>3.3&&t<6.7)g.drawImage(mist((t-3.3)/3.4),0,0,W,H)
 label(i,'REKONSTRUKSI ILUSTRATIF','Kota di tepi sungai')
 }
 let k=p.correction*4*m*(1-m)
 g.fillStyle='rgba(12,27,34,'+k+')';g.fillRect(0,0,W,H)
 return out.toDataURL('image/jpeg',.96).split(',')[1]
 }
 window.ready=true
}
setup().catch(e=>window.problem=e.stack)
