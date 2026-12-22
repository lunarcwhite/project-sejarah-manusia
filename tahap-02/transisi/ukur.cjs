const fs=require('fs'),assert=require('node:assert/strict'),run=require('child_process').execFileSync
const after=process.argv[2]==='baru',stem=after?'baru':'awal',file=after?'sinematik.mp4':'../multi-scene/delapan-adegan.mp4'
const hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const ff=(cmd,args)=>run(cmd,['-v','error',...args],{encoding:'utf8',maxBuffer:8e6})
const probe=JSON.parse(ff('ffprobe',['-show_streams','-of','json',file])).streams
assert.equal(probe.length,1)
let s=probe[0]
assert.equal(s.width,1920);assert.equal(s.height,1080);assert.equal(s.r_frame_rate,'30/1');assert.equal(+s.duration,86)
let pts=ff('ffprobe',['-select_streams','v','-show_entries','packet=pts_time','-of','csv=p=0',file]).trim().split(/\r?\n/).map(Number).sort((a,b)=>a-b)
assert.equal(pts.length,2580);pts.forEach((x,i)=>assert(Math.abs(x-i/30)<.000001))
const digest=hash(file)
if(!after)assert.equal(digest,require('../multi-scene/qc.json').sha256)
ff('ffmpeg',['-xerror','-threads','3','-i',file,'-filter_threads','2','-vf','scale=320:180:flags=area,format=yuv420p,signalstats,metadata=mode=print:file='+stem+'.txt','-an','-f','null','-'])
let raw=fs.readFileSync(stem+'.txt','utf8')
function stat(k){return Array.from(raw.matchAll(new RegExp('lavfi.signalstats.'+k+'=([0-9.]+)','g')),m=>+m[1])}
const diff=stat('YDIF'),luma=stat('YAVG'),yhigh=stat('YHIGH')
assert.equal(diff.length,2580)
const max=(a,b)=>Math.max(...diff.slice(a*30,b*30+1))
let limits=[[8,9],[16,17],[24,25],[35,36],[49,50],[60,61.2],[71,72]]
let peaks=limits.map(([a,b])=>max(a-.1,+(b+.1).toFixed(2)))
let data={file,sha256:digest,frames:diff.length,bytes:fs.statSync(file).size,width:s.width,height:s.height,fps:s.r_frame_rate,duration:+s.duration,peaks,limits,akkad:max(74.1,74.9),black:yhigh.filter(y=>y<=22).length,minLight:Math.min(...luma),diff}
fs.writeFileSync(stem+'.json',JSON.stringify(data));console.log({...data,diff:undefined})
if(after)require('./status.cjs')(4,1,'Membandingkan perubahan gambar di tujuh sambungan')

