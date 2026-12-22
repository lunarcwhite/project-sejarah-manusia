const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const groups=[['Orbit-Afrika','Turkana-Purba'],['Ledi-Geraru','Melampaui-Afrika'],['Dunia-Zaman-Es']]
function part(file,num){
 let html=read('../../'+file+'.html')
 let frag=html.match(/<script id=frag[^>]*>([\s\S]*?)<\/script>/)[1],vert=html.match(/<script id=vert[^>]*>([\s\S]*?)<\/script>/)?.[1]
 let js=html.slice(html.indexOf('function smooth('),html.indexOf('window.draw=draw;'))
 js=js.replaceAll('cv.clientWidth*devicePixelRatio','1920')
 let prefix=`async function scene${num}(){
 let t=0,manual=false,cv=canvas(),air=canvas(),range={},layers=Array.from({length:10},()=>({style:{}})),nav=[],gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true})
 const $=s=>s==='#air'?air:s==='#frag'?{textContent:${JSON.stringify(frag)}}:s==='#vert'?{textContent:${JSON.stringify(vert||'')}}:{}
 gl.viewport(0,0,1920,1080)
 `
 let end="return time=>{t=time;draw();return [cv,air]}"
 if(file==='Orbit-Afrika'){
 js=js.slice(0,js.indexOf('function draw()'))
 end=`return (time,cam)=>{gl.uniform2f(loc('res'),1920,1080);gl.uniform2f(loc('center'),cam.x,cam.y);gl.uniform2f(loc('angle'),cam.lon*Math.PI/180,cam.lat*Math.PI/180);gl.uniform1f(loc('roll'),cam.roll);gl.uniform1f(loc('d'),1+cam.dist);gl.uniform1f(loc('t'),time);gl.drawArrays(gl.TRIANGLES,0,3);return [cv]}`
 }
 if(file==='Turkana-Purba'){
 js=js.slice(0,js.indexOf('const air='))
 prefix=prefix.replace('uniform float t;','uniform float t;')
 prefix=prefix.replace('float k=smoothstep(-1.,16.,t);','float k=clamp(t*.115+0.025,0.,1.);').replace('float dist=6.85*exp(-3.24*k);','float dist=6.85*exp(-.59*t+.028*t*t);').replace('1.39*smoothstep(0.,12.,t)','1.17*smoothstep(.25,5.8,t)').replace('smoothstep(5.,14.7,t)','smoothstep(3.4,9.,t)')
 end=`return time=>{gl.uniform2f(loc('res'),1920,1080);gl.uniform1f(loc('t'),time);gl.clear(gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0);return [cv]}`
 }
 if(file==='Ledi-Geraru'){
 prefix=prefix.replace('1.02+.011*(t-22.)','1.02+.011*(t-22.)+1.03*S(26.8,31.)').replace('vec2(310.,185.)','mix(vec2(310.,185.),vec2(300.,168.75)+vec2(47.,-17.)*size,S(26.8,31.))')
 js=js.replace('g.globalAlpha=a*(1-smooth(31,32));','g.globalAlpha=0;')
 }
 if(file==='Melampaui-Afrika'){
 js=js.replace('g.save();g.globalAlpha=opacity;', 'g.save();g.globalAlpha=opacity;')
 js=js.replace('const left=pt(-5.625',`let pos2=16*smooth(22.9,39.5),ii=Math.min(15,Math.floor(pos2)),r2=pos2-ii,tip2=pt(...route[ii]).map((v,j)=>v+(pt(...route[ii+1])[j]-v)*r2)
 let w=1-smooth(28.5,31.8),zoom=1+.78*w
 g.translate(300,168.75);g.scale(zoom,zoom);g.translate(-300-(tip2[0]-300)*w,-168.75-(tip2[1]-168.75)*w)
 const left=pt(-5.625`)
 js=js.replace("g.fillText('Keluar dari Afrika',28,42);","g.globalAlpha*=smooth(30,31);")
 }
 if(file==='Dunia-Zaman-Es')js=js.replace('show(34.5,36,65.2,67)','show(34.5,36,63.9,65.25)')
 return prefix+js+end+'\n}\nreturn init()}'
}
for(let [i,group] of groups.entries()){
 let page='<!doctype html><meta charset=utf-8><body style="margin:0;background:black"><script>'+group.map(part).join('\n')+'\nconst p='+JSON.stringify(require('./kontrak.json')[i])+';\n'+read('visual.js')+'</script>'
 fs.writeFileSync('demo-'+i+'.html',page)
}
