const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8'),w=(f,s)=>fs.writeFileSync(f,s)
const raw=require('./hasil.json'),plans=require('./kontrak.json')
const clip=(x,a,b)=>Math.min(b,Math.max(a,x))
const avg=(series,a,b)=>series.slice(a,b).reduce((s,v)=>s+v,0)/(b-a)
for(let i of [1,2]){
 let p=plans[i],l=raw.results[i].after.light
 let x=avg(l,90,104),y=avg(l,191,201)
 let low=avg(l,145,151),high=avg(l,147,154)
 let grade={x,y,low,high,fall:clip((x-33)/(x-15),.2,.72),rise:clip((y-33)/(y-15),.4,.94),fogIn:clip((x+18)/high,.3,1),fogOut:clip((y+6)/high,.5,1)}
 p.grade=grade;p.gradeHandles=i===1?[108,204]:[99,201]
 let html=r('demo-'+i+'.html')
 if(i===1)html=html.replace('let dip=(f<150?sm(range[0],150,f):1-sm(150,range[1],f))','let dip=(f<150?sm(108,150,f)*grade.fall:(1-sm(150,204,f))*grade.rise)')
 else html=html.replace('col=vec4(rgb,alpha);','rgb*=mix('+grade.fogIn.toFixed(5)+','+grade.fogOut.toFixed(5)+',smoothstep(.23,.70,t));col=vec4(rgb,alpha);')
 let k=html.indexOf('const W=1920,H=1080')
 w('warna-'+i+'.html',html.slice(0,k)+'const grade='+JSON.stringify(grade)+';\n'+html.slice(k))
}
w('kalibrasi.json',JSON.stringify(plans,null,2))
