const run=require('child_process').execFileSync,shots=require('./run.json').shots
function grid(positions,w,cols,file){
run('ffmpeg',['-v','error','-y','-threads','3','-i','delapan-adegan.mp4','-vf',"select='"+positions.map(n=>'eq(n,'+n+')').join('+')+"',scale="+w+":-2,tile="+cols+'x'+Math.ceil(positions.length/cols),'-frames:v','1','-q:v','2',file])
}
grid(shots.map(o=>o.start+o.poster),480,2,'pratinjau.jpg')
grid(shots.slice(1).flatMap(o=>[o.start-1,o.start]),320,2,'batas.jpg')
grid([1290,1430,1810,2200,2270,2440],448,2,'detail.jpg')
