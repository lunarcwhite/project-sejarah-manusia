"""Cari perubahan sesaat yang kembali ke keadaan sebelumnya, termasuk per area."""
from validasi import *
def series(w,h):
    buf=ff('-i',film,'-vf',f'scale={w}:{h}:flags=area,format=gray','-fps_mode','passthrough','-f','rawvideo','-')
    n=w*h
    assert len(buf)==N*n
    return [buf[i:i+n] for i in range(0,len(buf),n)]
def delta(x,y):return sum(map(abs,map(int.__sub__,x,y)))/len(x)
def detect(fr):
    light=[sum(a)/len(a) for a in fr]
    change=[0]+[delta(a,b) for a,b in zip(fr,fr[1:])]
    rows=[]
    for i in range(1,len(fr)-3):
        for length in (1,2,3):
            j=i+length
            a,b,c=light[i-1],light[i],light[j]
            # Selisih yang tidak dapat dijelaskan oleh perubahan monoton antara dua tetangga
            flash=max(0,b-max(a,c),min(a,c)-b)
            reverse=min(change[i],change[j])-delta(fr[i-1],fr[j])
            peak=max(min(x-y,x-z) if x>y else min(y-x,z-x) for x,y,z in zip(fr[i],fr[i-1],fr[j]))
            if flash>=6 or reverse>=4 or (peak>=45 and length==1):
                rows.append([i,length,round(flash,2),round(reverse,2),peak])
    return light,change,rows
def check():
    status('Menguji kilatan lokal dan perubahan terang',85)
    low=series(16,9)
    light,change,flags=detect(low)
    print('flags',len(flags),flags[:15],flush=True)
    for length in (1,2,3):
        test=low[850:870]
        test[5:5+length]=[bytes(144)]*length
        assert any(x[:2]==[5,length] for x in detect(test)[2])
    test=low[850:870]
    test[5]=bytes([255])+test[5][1:]
    assert any(x[0]==5 and x[4]>=45 for x in detect(test)[2])
    status('Membandingkan seluruh pasangan frame',90)
    high=series(160,90)
    l=[round(sum(a)/14400,3) for a in high]
    d=[0]+[round(delta(x,y),3) for x,y in zip(high,high[1:])]
    back=[0]+[round(min(d[i],d[i+1])-delta(high[i-1],high[i+1]),3) for i in range(1,N-1)]+[0]
    edges=[500,510,540,585,600,735,858,885,930,981,1050,1290,1481,1668,1818,1968,1981,2145]
    details={i:[l[i],d[i],back[i]] for i in edges}
    print('edges',details,'top',sorted((x,i) for i,x in enumerate(back))[-8:],flush=True)
    data=dict(flags=flags,edges=details,light=l,diff=d,rebound=back,stills=[i for i in range(1,N) if d[i]==0],black=[i for i,f in enumerate(high) if f.count(0)>14256],maxstep=max(abs(a-b) for a,b in zip(l,l[1:])),maxdiff=max(d))
    Path('gerak.json').write_text(json.dumps(data))
    print({k:data[k] for k in ['stills','black','maxstep','maxdiff']})
if __name__=='__main__':check()
