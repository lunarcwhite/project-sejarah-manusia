import subprocess as sp,json
def run(*args):return sp.check_output(['ffmpeg','-nostdin','-n','-v','error','-xerror',*args])
out={}
for f in ['../film-152845/film.mp4','film.mp4']:
    raw=run('-ss','16','-i',f,'-frames:v','570','-vf','scale=64:36:flags=area,format=gray','-f','rawvideo','-')
    assert len(raw)==570*2304
    v=[raw[i:i+2304] for i in range(0,len(raw),2304)]
    l={i+480:round(sum(x)/2304,2) for i,x in enumerate(v)}
    d={i+481:round(sum(abs(a-b) for a,b in zip(x,y))/2304,2) for i,(x,y) in enumerate(zip(v,v[1:]))}
    out[f]={'luma':l,'diff':d}
    print(f,[(i,l[i],d[i]) for i in [500,510,540,585,600,858,885,930,981]],'max',sorted((x,i) for i,x in d.items())[-6:],flush=True)
json.dump(out,open('ukur.json','w'))
g='[0:v]scale=960:540[l];[1:v]scale=960:540[r];[l][r]hstack,pad=1920:612:0:72:0x09141c'
for title,x in [('Sebelum',40),('Sesudah',1000)]:g+=f",drawtext=fontfile='C\\:/Windows/Fonts/georgia.ttf':text='{title}':fontcolor=0xf8edda:fontsize=30:x={x}:y=18"
run('-ss','17','-i','../film-152845/film.mp4','-ss','17','-i','film.mp4','-filter_complex',g,'-frames:v','540','-c:v','libx264','-preset','veryfast','-crf','14','-threads','4','-colorspace','bt709','-movflags','+faststart','banding.mp4')
run('-i','banding.mp4','-vf',"select='eq(n,90)+eq(n,225)+eq(n,348)+eq(n,471)',scale=900:286,tile=1x4",'-frames:v','1','banding.jpg')
