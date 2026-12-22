const fs=require('fs'),{spawn,execFileSync}=require('child_process'),assert=require('assert/strict'),{once}=require('events')
const probe=['-v','error','-select_streams','v','-show_packets','-show_entries','packet=pts,dts,duration,data_hash','-show_data_hash','SHA256','-of','csv=p=0']
const rows=b=>b.toString().trim().split(/\r?\n/).map(s=>s.split(','))
const ref='putaran-pertama.mp4'
const base=rows(execFileSync('ffprobe',[...probe,ref]))
assert.equal(base.length,360)
async function check(n){
 let start=performance.now()
 let mux=spawn('ffmpeg',['-v','error','-stream_loop',String(n-1),'-i',ref,'-an','-c:v','copy','-video_track_timescale','15360','-movflags','+frag_keyframe+empty_moov+default_base_moof','-f','mp4','pipe:1'],{windowsHide:true,stdio:['ignore','pipe','inherit']})
 let verify=spawn('ffprobe',[...probe,'pipe:0'],{windowsHide:true,stdio:['pipe','pipe','inherit']})
 let size=0,out=[]
 mux.stdout.on('data',b=>size+=b.length);mux.stdout.pipe(verify.stdin)
 verify.stdout.on('data',b=>out.push(b))
 let codes=await Promise.all([once(mux,'close'),once(verify,'close')])
 assert(codes.every(a=>a[0]===0))
 let a=rows(Buffer.concat(out)),offset=+a[0][0]
 assert.equal(a.length,360*n)
 let pos=new Set()
 for(let [i,[pts,dts,dur,hash]] of a.entries()){
 let [p,d,t,h]=base[i%360],shift=offset+Math.floor(i/360)*360*512
 assert.equal(+pts,+p+shift);assert.equal(+dts,+d+shift);assert.equal(+dur,512);assert.equal(hash,h);pos.add(+pts-offset)
 }
 assert.equal(pos.size,360*n)
 for(let i=0;i<n*360;i++)assert(pos.has(i*512))
 let r={n,packets:a.length,seconds:a.length/30,offset,bytes:size,ms:performance.now()-start,identical:true}
 console.log(r);fs.writeFileSync('mux-'+n+'.json',JSON.stringify(r,null,2))
}
;(async()=>{for(let n of process.argv.slice(2))await check(+n)})()
