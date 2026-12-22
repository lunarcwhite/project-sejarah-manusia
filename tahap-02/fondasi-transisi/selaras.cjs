const fs=require('fs'),p=require('./kalibrasi.json'),a=require('./hasil-akhir.json').results[1].after.light
let g=p[1].grade,original=JSON.stringify(g)
g.rise=Math.min(1,g.rise+(a[150]-a[149])/(125-a[150])*g.rise)
fs.writeFileSync('warna-1.html',fs.readFileSync('warna-1.html','utf8').replace(original,JSON.stringify(g)))
fs.writeFileSync('kalibrasi.json',JSON.stringify(p,null,2))
fs.writeFileSync('titik.cjs',fs.readFileSync('warna.cjs','utf8').replace('for(let i of [1,2])','for(let i of [1])'))
