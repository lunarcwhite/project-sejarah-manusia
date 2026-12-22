const fs=require('fs'),es=require('esbuild')
let env=fs.readFileSync('bundel.cjs','utf8').replace('[170,186]','[188]').replace("ver==170?'three170':'three'","'three188'")
fs.writeFileSync('geo188.cjs',env);require('./geo188.cjs')
function lines(n,a,b){return fs.readFileSync('referensi/'+n+'.md','utf8').split('\n').slice(a-1,b).join('\n')}
let src=`import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
${lines('fundamentals',15,22)}
renderer.setSize(640,360)
const camera=new THREE.PerspectiveCamera(50,16/9,.01,150);camera.position.z=4
${lines('materials',26,36)}
${lines('lighting',27,29)}
${lines('animation',117,123)}
mixer.setTime(.5);renderer.render(scene,camera)
let hasil={versi:THREE.REVISION,rotasi:mesh.rotation.y,jenis:material.type,cahaya:dirLight.intensity,segitiga:renderer.info.render.triangles}
scene.clear();camera.position.z=45
{
${lines('geometry',251,271)}
renderer.render(scene,camera)
hasil.instansi=[instancedMesh.count,renderer.info.render.calls,renderer.info.render.triangles]
scene.clear()
for(let i=0;i<count;i++){let m=new THREE.Mesh(geometry,material);instancedMesh.getMatrixAt(i,m.matrix);m.matrixAutoUpdate=false;scene.add(m)}
renderer.render(scene,camera)
hasil.biasa=[count,renderer.info.render.calls,renderer.info.render.triangles]
}
new GLTFLoader().parse(Uint8Array.from(atob('${fs.readFileSync('gerabah.glb').toString('base64')}'),c=>c.charCodeAt(0)).buffer,'',a=>{hasil.dimensi=new THREE.Box3().setFromObject(a.scene).getSize(new THREE.Vector3()).toArray();window.hasil=hasil})`
fs.writeFileSync('petikan.js',src.replace(/atob\('.+?'\)/,"atob('GLB')"))
for(let v of [170,186,188]){
let code=es.buildSync({stdin:{contents:src,resolveDir:__dirname},bundle:true,alias:{three:v==186?'three':'three'+v},write:false,minify:true}).outputFiles[0].text
fs.writeFileSync('skill'+v+'.html','<!doctype html><body><script>'+code+'</script>')
}
let driver=fs.readFileSync('uji.cjs','utf8').split("if(process.argv[2]=='geo')")[0]+ `
let results={}
for(let v of [170,186,188]){
err=[];await open('skill'+v+'.html')
let z=await ev('window.hasil')
results[v]={...z,err};console.log(results[v])
}
save('skill.json',results)
await open('geo188.html')
let geo=await ev("(async()=>{try{let t=performance.now(),v=(await runGeo()).views[0];return {ms:performance.now()-t,anchor:v.anchors.pusat,img:v.bg}}catch(e){return {error:String(e)}}})()")
if(geo?.img){fs.writeFileSync('geo188.png',Buffer.from(geo.img.split(',')[1],'base64'));delete geo.img}
console.log(geo);save('geo.json',{...require('./geo.json'),188:geo})
chrome.stdio[3].end();setTimeout(()=>process.exit(),600)})().catch(e=>{console.error(e);chrome.kill()})`
fs.writeFileSync('versi.cjs',driver)

