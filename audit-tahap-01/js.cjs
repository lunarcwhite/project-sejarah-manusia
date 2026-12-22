const parser=require("C:/laragon/bin/nodejs/node-v22/node_modules/omniroute/node_modules/@babel/parser"),fs=require('fs'),crypto=require('crypto')
let out=[]
for (let file of Object.keys(require('./berkas.json')).filter(f=>/\.(html|tsx?|js)$/.test(f))){
let raw=fs.readFileSync(file,'utf8').replace(/[A-Za-z0-9+/]+/g,t=>t.length>=1200?'DATA':t)
for(let [src,offset] of file.endsWith('html')?[...raw.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].filter(m=>!m[1].includes('gl_Position')&&!m[1].includes('#version 300')||m[1].includes('function ')).map(m=>[m[1],raw.slice(0,m.index).split('\n').length-1]):[[raw,0]]){
if(src.trim().startsWith('{"imports"'))continue;
try{
let t=parser.parse(src,{sourceType:'unambiguous',plugins:['typescript','jsx']})
function visit(n,p){
if(!n||typeof n!='object')return;
if(['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression','ObjectMethod','ClassMethod'].includes(n.type)){
let id=n.id||n.key||(p.type=='VariableDeclarator'?p.id:null)
if(id?.type==='Identifier') out.push({file,line:offset+id.loc.start.line,end:offset+n.loc.end.line,name:id.name,args:n.params.map(a=>src.slice(a.start,a.end)).join(', '),kind:'JS/TS',hash:crypto.createHash('sha256').update(src.slice(n.start,n.end)).digest('hex')})}
for(let k of Object.keys(n))if(k!='loc')visit(n[k],n)}
visit(t,null)
}catch(e){console.log(file,offset,e.message,src.slice(0,56))}}}
fs.writeFileSync(__dirname+'/js.json',JSON.stringify(out,null,1));console.log(out.length)
