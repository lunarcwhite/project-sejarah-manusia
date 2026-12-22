const fs=require('fs'),{execFileSync:run}=require('child_process'),hash=b=>require('crypto').createHash('sha256').update(b).digest('hex'),assert=require('assert/strict')
const filehash=f=>hash(fs.readFileSync(f))
const params=['-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','17','-movflags','+faststart']
const tool=run('ffmpeg',['-version'],{encoding:'utf8'})
function key(frames,fps){return hash(JSON.stringify({tool,frames,fps,params}))}
function encode(dir,frames,fps){
 const start=performance.now(),files=Array.from({length:frames},(_,i)=>dir+'/'+String(i).padStart(3,'0')+'.jpg')
 const inputs=files.map(filehash),k=key(inputs,fps)
 const path='blok/'+k+'.mp4',receipt=path+'.json'
 let hit=false
 if(fs.existsSync(path)&&fs.existsSync(receipt)){
 try{let prev=JSON.parse(fs.readFileSync(receipt));hit=prev.key===k&&prev.hash===filehash(path)}catch{}
 }
 const verify=performance.now()-start
 if(!hit){
 fs.mkdirSync('blok',{recursive:true})
 run('ffmpeg',['-v','error','-y','-framerate',String(fps),'-i',dir+'/%03d.jpg','-frames:v',String(frames),...params,path])
 assert.deepEqual(inputs,files.map(filehash))
 fs.writeFileSync(receipt,JSON.stringify({key:k,hash:filehash(path)}))
 }
 return {hit,k,path,verify,ms:performance.now()-start}
}
if(require.main===module){
 let data=[],ref=filehash('standar.mp4')
 for(let i=0;i<4;i++){
 let r=encode('kanvas',360,30);assert.equal(filehash(r.path),ref);console.log(r.hit,r.ms);data.push(r)
 }
 const h=JSON.parse(fs.readFileSync('profil.json'))[0].checks
 assert.notEqual(key(h,30),key(h,25));assert.notEqual(key(h,30),key([...h].reverse(),30))
 fs.writeFileSync('ulang-'+Date.now()+'.json',JSON.stringify(data,null,2))
}
module.exports={encode}
