// Hanya sinyal matematis untuk pengukuran, tidak dimasukkan ke video.
const ff=(args)=>require('child_process').execFileSync('ffmpeg',['-v','error',...args],{maxBuffer:8e6})
const assert=require('node:assert/strict')
const inputs=[['sine=frequency=700:sample_rate=48000:duration=10,volume=3:enable=between(t\\,2\\,6),volume=0:enable=not(between(t\\,2\\,6))'],['sine=frequency=220:sample_rate=48000:duration=10'],['anoisesrc=color=pink:amplitude=0.012:duration=10:sample_rate=48000:seed=81'],['sine=frequency=1500:sample_rate=48000:duration=0.18,adelay=8000,apad=whole_len=480000']].flatMap(([v])=>['-f','lavfi','-i',v])
const duck='[0:a]asplit=2[vo][raw];[raw]apad=pad_len=4096[control];[1:a][control]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=250:link=average[bed];'
const mix='[bed][vo][2:a][3:a]amix=inputs=4:duration=longest:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[out]'
function signal(graph){
 let b=ff([...inputs,'-filter_complex',duck+graph,'-map','[out]','-ac','1','-ar','48000','-f','f32le','pipe:1'])
 return new Float32Array(b.buffer,b.byteOffset,b.length/4)
}
let music=signal('[vo]anullsink;[bed]anull[out]'),master=signal(mix)
let rms=t=>Math.sqrt(music.subarray(48000*t,48000*(t+1)).reduce((s,v)=>s+v*v,0)/48000)
let drop=20*Math.log10(rms(4)/rms(1)),recovery=20*Math.log10(rms(8)/rms(1))
let peak=master.reduce((m,x)=>Math.max(m,Math.abs(x)),0)
console.log(music.length,master.length,drop,recovery,peak);assert.equal(music.length,480000);assert.equal(master.length,480000);assert(peak>0&&peak<1&&drop< -6&&Math.abs(recovery)<.5)
let result={mode:'Sinyal sintetis mono. Tanpa Charon.',rate:48000,samples:master.length,dropDb:drop,recoveryDb:recovery,samplePeakDb:20*Math.log10(peak)}
console.log(result);require('fs').writeFileSync('audio.json',JSON.stringify(result,null,2))


