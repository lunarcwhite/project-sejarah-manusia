const fs=require("fs")
fs.writeFileSync("data.json",JSON.stringify(Object.fromEntries(fs.readdirSync(".").filter(x=>x.endsWith(".glb")).map(x=>[x.slice(0,-4),fs.readFileSync(x).toString("base64")]))))
let js=require("esbuild").buildSync({entryPoints:["adegan.js"],write:false,bundle:true,minify:true,legalComments:'inline'}).outputFiles[0].text
fs.writeFileSync("demo.html",fs.readFileSync("demo.tpl","utf8").replace("__JS__",()=>js))
