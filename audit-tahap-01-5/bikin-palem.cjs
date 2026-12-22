const fs=require('fs'),es=require('esbuild')
let read=n=>fs.readFileSync(n,'utf8')
let src=read('adegan.js').replace(/let palms=[\s\S]*?(?=let strips=)/,()=>read('palem.js')+'\n')
fs.writeFileSync('adegan-v3.js',src)
let js=es.buildSync({entryPoints:['adegan-v3.js'],write:false,bundle:true,minify:true,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('demo-v3.html',read('demo.tpl').replace('__JS__',()=>js).replace('01.5','01.5 • Palem'))
let t=read('kota.cjs').replace('demo.html','demo-v3.html').replace('profil-uji','profil-palem').replace("save('gpu.json',gpu)",'').replace("require('./final.json')",'{}').replace("'-v2.mp4'","'-v3.mp4'").replace("save('final.json'","save('render-palem.json'").replace("if(process.argv[2]=='film'){",`if(process.argv[2]=='lihat'){
for(let f of [12,170,334])fs.writeFileSync('palem'+f+'.jpg',Buffer.from(await ev('ekspor(1,'+f+')'),'base64'))
console.log(await ev('audit.palem'),err)
}else if(process.argv[2]=='film'){`)
fs.writeFileSync('palem.cjs',t)
