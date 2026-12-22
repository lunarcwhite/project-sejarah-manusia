from integrasi import *
def check(p,n):
    data=json.loads(m.run('ffprobe','-v','error','-show_entries','packet=pts_time','-of','json',p))
    pts=sorted(float(k['pts_time']) for k in data['packets'])
    assert len(pts)==n and all(abs(t-i/30)<.000001 for i,t in enumerate(pts))
    raw=m.ff('-i',p,'-vf','scale=64:36:flags=area,format=gray','-fps_mode','passthrough','-f','rawvideo','-')
    frames=[raw[i:i+2304] for i in range(0,len(raw),2304)]
    assert len(frames)==n
    def diff(a,b):return round(sum(abs(x-y) for x,y in zip(a,b))/2304,2)
    l=[round(sum(f)/2304,2) for f in frames]
    d=[0]+[diff(a,b) for a,b in zip(frames,frames[1:])]
    r=[(round(min(d[i],d[i+1])-diff(frames[i-1],frames[i+1]),2),i) for i in range(1,n-1)]
    print(p,n,'peaks',sorted([(v,i) for i,v in enumerate(d)],reverse=True)[:10],'reversals',sorted(r,reverse=True)[:10],flush=True)
    print('dark',[(i,v) for i,v in enumerate(l[1:-1],1) if v<15 and v<=l[i-1] and v<l[i+1]][:20],flush=True)
    print('light spikes',sorted([(round(abs(l[i]-(l[i-1]+l[i+1])/2),2),i) for i in range(1,n-1)],reverse=True)[:10],flush=True)
    m.write(Path('diagnosis')/(p.stem+'.json'),dict(light=l,diff=d,reverse=r))
for p,n in [('film-152845/film.mp4',2580),('film-152845/tiga-transisi.mp4',1350),('../../transisi/sinematik.mp4',2580)]:check(Path(p),n)
