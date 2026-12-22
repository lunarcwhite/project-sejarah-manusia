const fs=require('fs'),es=require('esbuild'),read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'')
let src="import {Reflector} from 'three/addons/objects/Reflector.js'\n"+read('adegan-v3.js').replace(/let floor=add\(s,new T\.PlaneGeometry\(580[^\n]+/,'').replace(/let water=add\(s,[\s\S]*?(?=\/\/ Palem)/,'for(let i=0;i<320;i++)rnd()\n').replace(/let strips=\[\][\s\S]*?(?=return \{s,cam,pose:u=>)/,()=>read('lanskap.js')+'\n').replace('x.pose(u*u*(3-2*u));','$&if(x.s.userData.aliran)x.s.userData.aliran.value=time;').replace('indexOf(location.hash.slice(1))',"indexOf(location.hash.slice(1)||'kota')")
fs.writeFileSync('adegan-v4.js',src)
let js=es.buildSync({entryPoints:['adegan-v4.js'],write:false,bundle:true,minify:true,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync('demo-v4.html',read('demo.tpl').replace('__JS__',()=>js).replace('01.5','01.5 • Lanskap'))
let t="if(!['lihat','film'].includes(process.argv[2]))throw Error('Pilih lihat atau film')\n"+read('palem.cjs').replaceAll('demo-v3','demo-v4').replaceAll('-v3.mp4','-v4.mp4').replaceAll('render-palem','render-lanskap').replace("'palem'+f","'alam'+f").replace("await ev('audit.palem')","await ev('audit')").replaceAll('profil-palem','profil-alam')
fs.writeFileSync('lanskap.cjs',t)

