const fs=require('fs'),{spawn,execFileSync:run}=require('child_process'),hash=b=>require('crypto').createHash('sha256').update(b).digest('hex'),assert=require('assert/strict')
const log=require('./status.cjs');log(4,0,'Memperbaiki peredupan');log(3,0,'Mengodekan ulang tanpa register bersama')
const {shots}=require('../multi-scene/run.json'),names=[],graph=[],counts=[]
let args=['-v','error','-y','-filter_complex_threads','4','-progress','pipe:1','-nostats']
const fast=process.argv.includes('preview')
const ranges=[[0,270],[0,270],[-30,240],[-30,330],[-30,420],[-30,336],[0,360],[-30,420]]
for(let [j,o] of shots.entries()){
 let file=o.id+'.mjpg', [start,end]=ranges[j]
 let original=fs.readFileSync('../multi-scene/'+o.id+'.sha','utf8').trim().split('\n')
 let fd=null
 for(let i=start;i<end;i++){
 let old=i>=0&&i<o.frames&&j!==4&&j!==7
 let b=fs.readFileSync(old?'../multi-scene/cache/'+o.id+'/'+String(i).padStart(3,'0')+'.jpg':o.id+'/'+i+'.jpg')
 if(old)assert.equal(hash(b),original[i])
 
 }
 assert(fs.statSync(file).size>1000)
 counts.push(end-start)
 args.push('-threads','1','-f','mjpeg','-framerate','30','-i',file)
 let fades=['','','fade=out:start_frame=240:nb_frames=16:color=0x112127,','fade=in:start_frame=14:nb_frames=16:color=0x112127,fade=out:start_frame=330:nb_frames=18:color=0x0b171e,','fade=out:start_frame=412:nb_frames=19:color=0x0b171e,','','',''][j]
 let tone=['','vignette=angle=PI/7:dither=0,eq=contrast=1.035:saturation=0.95,','','eq=saturation=0.94,','','','vignette=angle=PI/7:dither=0,eq=contrast=1.04:saturation=0.94,',''][j]
 graph.push('['+j+':v]scale='+(fast?'640:360':'1920:1080')+':in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv444p,'+tone+fades+'settb=1/30,setpts=N[v'+j+']')
}
let before='v0'
const bounds=[8,16,24,35,49,60,71]
for(let [i,t] of bounds.entries()){
 let out='z'+i
 let w='P*P*(3-2*P)',b='(1-'+w+')',ink='if(eq(PLANE,0),23,if(eq(PLANE,1),131,125))'
 let expr='B+(A-B)*'+w
 if(i===5)expr='A*P*P+B*(1-P)*(1-P)+2*P*(1-P)*if(eq(PLANE,0),28,if(eq(PLANE,1),132,124))'
 graph.push('['+before+'][v'+(i+1)+"]xfade=transition=custom:duration="+(i===5?1.2:1)+":offset="+t+":expr='"+expr+"'["+out+"]")
 before=out
}
graph.push('['+before+']format=yuv420p[v]')
fs.writeFileSync('graf.txt',graph.join(';\n'))
args.push('-filter_complex',graph.join(';'),'-map','[v]','-an','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-preset','veryfast','-crf','15','-threads','4','-movflags','+faststart',fast?'kecil.mp4':'sinematik.mp4')
let start=performance.now(),p=spawn('ffmpeg',args,{windowsHide:true,stdio:['ignore','pipe','inherit']})
let prev=0
p.stdout.on('data',s=>{let m=/frame=(\d+)/.exec(s.toString());if(m){let n=+m[1];log(3,n,'Menggabungkan dan mengodekan delapan adegan');if(n-prev>=300){console.log(n);prev=n}}})
p.on('close',code=>{if(code){log(3,prev,'Pemeriksaan encoding');process.exitCode=code;return}
 fs.writeFileSync('komposisi.json',JSON.stringify({counts,bounds,ms:performance.now()-start},null,2));log(3,2580,'Memeriksa hasil video')})
