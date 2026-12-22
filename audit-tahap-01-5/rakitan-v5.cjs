const fs=require('fs'),es=require('esbuild'),read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'')
let src="import {Reflector} from 'three/addons/objects/Reflector.js'\n"+read('adegan-v3.js').replace(/let floor=add\(s,new T\.PlaneGeometry\(580[^\n]+/,'').replace(/let water=add\(s,[\s\S]*?(?=\/\/ Palem)/,'for(let i=0;i<320;i++)rnd()\n').replace(/let strips=\[\][\s\S]*?(?=return \{s,cam,pose:u=>)/,()=>read('alam-v5.js')+'\n').replace('x.pose(u*u*(3-2*u));','$&if(x.s.userData.aliran)x.s.userData.aliran.value=time;').replace('indexOf(location.hash.slice(1))',"indexOf(location.hash.slice(1)||'kota')")
fs.writeFileSync('adegan-v5.js',src)
let js=es.buildSync({entryPoints:['adegan-v5.js'],write:false,bundle:true,minify:true,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('demo-v5.html',read('demo.tpl').replace('__JS__',()=>js).replace('01.5','01.5 • Lanskap'))
let t="if(!['lihat','film'].includes(process.argv[2]))throw Error('Pilih lihat atau film')\n"+read('palem.cjs').replaceAll('demo-v3','demo-v5').replaceAll('-v3.mp4','-v5.mp4').replaceAll('render-palem','render-v5').replace("'palem'+f","'v5-'+f").replace("await ev('audit.palem')","await ev('audit')").replaceAll('profil-palem','profil-v5')
fs.writeFileSync('uji-v5.cjs',t)

