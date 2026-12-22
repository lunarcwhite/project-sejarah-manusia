const fs=require('fs'),{execFileSync:run}=require('child_process'),crypto=require('crypto')
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const ref='../../audit-tahap-01-5/kota-v5.mp4',base=hash(ref)
let out=[]
for(let [name,options,extra] of [['standar',[],[]],['hemat',['-threads','2','-filter_threads','2'],[]],['ringan',['-threads','1','-filter_threads','1'],['-x264-params','lookahead-threads=1']]]){
let file=name+'.mp4',start=performance.now()
run('ffmpeg',['-v','error','-n',...options,'-framerate','30','-i','kanvas/%03d.jpg','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','17',...extra,'-movflags','+faststart',file])
let row={name,ms:performance.now()-start,hash:hash(file),base}
console.log(row);out.push(row);fs.writeFileSync('enkode.json',JSON.stringify(out,null,2))
}
