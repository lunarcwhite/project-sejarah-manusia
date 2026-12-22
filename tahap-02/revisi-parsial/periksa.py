import mesin as m
from mesin import Path,ff,probe,json,write,film,sha,sys
def hashes(p,copy):
    if not copy:
        import subprocess,hashlib
        cmd=['ffmpeg','-nostdin','-v','error','-xerror','-i',str(p),'-pix_fmt','yuv420p','-f','rawvideo','-']
        with subprocess.Popen(cmd,stdout=subprocess.PIPE) as proc:
            result=[hashlib.sha256(frame).hexdigest() for frame in iter(lambda:proc.stdout.read(m.size),b'')]
            assert proc.wait()==0
            return result
    args=['-c:v','copy'] if copy else ['-pix_fmt','yuv420p']
    data=ff('-i',p,*args,'-f','framehash','-hash','sha256','-').decode()
    return [s.split(',')[5].strip() for s in data.splitlines() if not s.startswith('#')]
def qc(out):
    m.out=out
    d=json.loads((out/'hasil.json').read_text())
    p=out/'sesudah.mp4'
    assert sha(p)==d['sha'] and sha(film)==d['src'][0]
    probe(p)
    x,y=d['groups'][0][0],d['groups'][-1][1]
    for copy,key,n in [(True,'paket',87),(False,'piksel',90)]:
        m.status('Membandingkan SHA-256 '+key,n)
        a=None
        for log in Path('.').glob('uji-*/qc.json'):
            csv=log.parent/(key+'.csv')
            if csv.exists() and json.loads(log.read_text())['src'][0]==d['src'][0]:
                a=[row.split(',')[1] for row in csv.read_text().splitlines()[1:]]
                break
        a,b=a or hashes(film,copy),hashes(p,copy)
        assert len(a)==len(b)==2580
        diff=[i for i in range(2580) if a[i]!=b[i] and not x<=i<y]
        print(key,len(diff),diff[:12],flush=True)
        (out/(key+'.csv')).write_text('indeks,sebelum,sesudah\n'+'\n'.join(f'{i},{u},{v}' for i,(u,v) in enumerate(zip(a,b))))
        d[key]=2580-y+x-len(diff)
        assert not diff
    m.status('Mengukur perubahan gambar',96)
    start,left=d['parts'][0][:2]
    right,end=d['parts'][2][:2]
    mid=start+150
    d['windows']=[(start-3,left+3),(mid-47,mid+48),(right-3,end+3)]
    for f,k in [(film,'awal'),(p,'akhir')]:
        raw=ff('-ss','18','-i',f,'-frames:v','390','-vf','scale=160:90:flags=area,format=gray','-f','rawvideo','-')
        assert len(raw)==390*14400
        frames=[raw[i:i+14400] for i in range(0,len(raw),14400)]
        dif=[0]+[round(sum(abs(a-b) for a,b in zip(u,v))/14400,3) for u,v in zip(frames,frames[1:])]
        d[k]=[max(dif[a-540:b-540]) for a,b in d['windows']]
        d[k+'Diam']=dif.count(0)-1
    write(out/'qc.json',d)
    Path('data.js').write_text('const data='+json.dumps(dict(d,folder=str(out))))
    m.status('Verifikasi selesai',100)
if __name__=='__main__': qc(Path(sys.argv[1]))
