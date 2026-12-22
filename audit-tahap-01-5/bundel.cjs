const fs=require("fs"),es=require("esbuild")
for(let ver of [170,186]){
let src=fs.readFileSync('../geo-story/GeoStory-Pack/engine/env3d/env.js','utf8')
let spec=JSON.parse(fs.readFileSync('../geo-story/GeoStory-Pack/templates/env_outdoor_example/spec.json'))
Object.assign(spec.views[0],{width:640,height:360,anchors:{pusat:[0,3.5,-20]}})
let code=es.buildSync({stdin:{contents:src+'\nwindow.runGeo=()=>renderSpec('+JSON.stringify(spec)+');',resolveDir:__dirname},bundle:true,alias:{three:ver==170?'three170':'three'},write:false,minify:true}).outputFiles[0].text
fs.writeFileSync('geo'+ver+'.html','<!doctype html><style>body{margin:0}</style><script>'+code+'</script>')
}
