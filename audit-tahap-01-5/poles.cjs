const fs=require('fs')
let s=fs.readFileSync('lanskap.js','utf8').replace('hills(x,z))','hills(x,z)*sm((shore-3)/48))').replace('sm((shore+1.45)/2.1)','sm((shore+1.45)/(2.1+2.6*wilderness))').replace('vec3(.016,.095,.102),vec3(.055,.19,.185)','vec3(.036,.052,.034),vec3(.115,.142,.084)').replace('.18+.58*fres','.29+.55*fres').replace('-.86,.35,-.35','-.23,.47,-.86').replace('175.);','290.);').replace('.008,.019','.012,.026').replace('i<4700','i<6500').replace('let d=distance(x,z),y=height(x,z)',`if(i>=4700){
 let group=i%77
 z=-43-34*(.5+.5*noise(group,32))+rnd()*3
 x=13+noise(group,22)*58+rnd()*4
 near=true
}
let d=distance(x,z),y=height(x,z)`).replace('rnd()<.94','rnd()<.77').replace('near?.48:.16','near?.58:.25').replace('near?.73:.42','near?.84:.54')
fs.writeFileSync('lanskap.js',s)
let b=fs.readFileSync('banding-palem.html','utf8').replaceAll('v3','v4').replaceAll('v2','v3').replaceAll('VEGETASI','LANSKAP').replace('bentuk pohon','sungai, tanah, dan vegetasi').replace('10.8','2.4').replace('10,8','2,4').replace('Sebelum','V3').replace('Sesudah','V4').replaceAll('palem','lanskap')
fs.writeFileSync('banding-lanskap.html',b)
fs.writeFileSync('cek-lanskap.cjs',fs.readFileSync('cek-palem.cjs','utf8').replace('banding-palem','banding-lanskap'))
