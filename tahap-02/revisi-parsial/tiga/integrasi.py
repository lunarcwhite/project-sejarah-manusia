"""Integrasi 01 dan 03 pada ekspor 02, semua rentang memakai akhir eksklusif."""
from pathlib import Path
import sys,os,json,time,subprocess
sys.path.insert(0,str(Path(__file__).resolve().parent.parent))
import mesin as m
from periksa import hashes
os.chdir(Path(__file__).resolve().parent)
m.film=base=Path('../uji-20261222-151550/sesudah.mp4')
src=Path('../../fondasi-transisi')
orbit,kabut=src/'orbit.mp4',src/'kabut-final.mp4'
read=lambda p:json.loads(p.read_text(encoding='utf-8-sig'))
def timer(fn,*args):
    t=time.perf_counter()
    fn(*args)
    return round(time.perf_counter()-t,4)
def orbit_yuv(folder,p):
    with p.open('xb') as dst:
        for start,n in [(0,105),(105,300),(405,105)]:
            args=['-i',orbit] if start==105 else ['-framerate','30','-start_number',str(start),'-i',folder/'%03d.jpg','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709']
            subprocess.run(['ffmpeg','-nostdin','-v','error','-xerror',*args,'-frames:v',str(n),'-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=dst,check=True)
    assert p.stat().st_size==510*m.size
def kabut_yuv(p):
    # Kamera kota dan peta sudah sejajar. Hanya bobot, warna dan judul yang beralih.
    mask=p.with_suffix('.mask')
    with mask.open('xb') as f:
        for i in range(300):
            u=min(1,i/35,(299-i)/47)
            f.write(bytes([round(255*u*u*(3-2*u))])*6)
    m.ff('-ss','55.6','-i',base,'-i',kabut,'-f','rawvideo','-pix_fmt','yuv420p','-s','2x2','-framerate','30','-i',mask,
         '-filter_complex','[2:v]setparams=colorspace=bt709:range=tv,scale=1920:1080:flags=neighbor,setsar=1[w];[0:v][1:v][w]maskedmerge',
         '-frames:v','300','-pix_fmt','yuv420p','-f','rawvideo',p)
    assert p.stat().st_size==300*m.size
def encode(x,y,parts,paths,p):
    inputs=[]
    for a,b,key in [(x,parts[0][0],None),*parts,(parts[-1][1],y,None)]:
        lo,hi=max(x,a),min(y,b)
        if hi<=lo: continue
        if key:
            inputs+=['-colorspace','bt709','-color_range','tv','-f','rawvideo','-pix_fmt','yuv420p','-s','1920x1080','-framerate','30','-ss',m.tc(lo-a),'-t',m.tc(hi-lo),'-i',paths[key]]
        else: inputs+=['-ss',m.tc(lo),'-t',m.tc(hi-lo),'-i',base]
    n=inputs.count('-i')
    graph=''.join(f'[{i}:v]setpts=N/(30*TB),setsar=1[v{i}];' for i in range(n))
    graph+=''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0'
    m.ff(*inputs,'-filter_complex',graph,'-an','-colorspace','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','15','-pix_fmt','yuv420p','-fps_mode','passthrough',p)
def build(out,folder):
    m.out=out
    m.status('Mencocokkan film, orbit dan kabut',4)
    ids=[m.sha(p) for p in (base,orbit,kabut)]
    ref=read(src/'hasil-akhir.json')['results']
    assert ids==[read(base.with_name('qc.json'))['sha'],ref[0]['sha'],ref[2]['sha']]
    ext=read(folder/'cek.json')
    assert [i for i,h in ext['checks']]==[*range(105),*range(405,510)]
    for i,h in ext['checks']: assert m.sha(folder/f'{i:03}.jpg')==h
    keys=m.probe(base)
    parts=[(0,510,'orbit'),(1668,1968,'kabut')]
    blocks=[]
    for a,b in zip(keys,keys[1:]):
        tag=next((k for x,y,k in parts if a<y and b>x),'salin')
        if blocks and blocks[-1][2]==tag: blocks[-1][1]=b
        else: blocks.append([a,b,tag])
    d=dict(ids=ids,keys=keys,parts=parts,blocks=blocks,webgl=ext['seconds'],render={},encode=[])
    m.write(out/'rencana.json',d)
    paths={k:out/(k+'.yuv') for a,b,k in parts}
    m.status('Menyiapkan orbit dan perpanjangan kamera',12)
    if len(sys.argv)>2:
        existing=Path(sys.argv[2])/'orbit.yuv'
        assert existing.stat().st_size==510*m.size and read(existing.with_name('hasil.json'))['ids']==ids
        paths['orbit']=existing
        d['render']['orbit']=0
        d['cache']=dict(path=str(existing),sha=m.sha(existing))
    else: d['render']['orbit']=timer(orbit_yuv,folder,paths['orbit'])
    m.status('Membaurkan tepi kabut',25)
    d['render']['kabut']=timer(kabut_yuv,paths['kabut'])
    with paths['kabut'].open('rb') as f:
        for i in [0,299]:
            f.seek(i*m.size)
            raw=m.ff('-ss',m.tc(i+1668),'-i',base,'-frames:v','1','-pix_fmt','yuv420p','-f','rawvideo','-')
            assert raw==f.read(m.size),i
    lines=[];params=set()
    for i,(x,y,k) in enumerate(blocks):
        m.status(f'{k} · {x}–{y-1}',35+i*10)
        p=out/f'b{i}.mp4'
        if k=='salin': sec=timer(m.ff,'-ss',m.tc(x),'-i',base,'-frames:v',y-x,'-c','copy',p)
        else: sec=timer(encode,x,y,[r for r in parts if r[2]==k],paths,p)
        params.add(json.loads(m.run('ffprobe','-v','error','-show_entries','stream=extradata_hash','-show_data_hash','sha256','-of','json',p))['streams'][0]['extradata_hash'])
        d['encode'].append(dict(name=k,seconds=sec,sha=m.sha(p)))
        lines.extend([f"file '{p.name}'",'duration '+m.tc(y-x)])
    assert len(params)==1
    (out/'urutan.txt').write_text('\n'.join(lines))
    m.status('Menyambung blok H.264',75)
    final=out/'film.mp4'
    d['join']=timer(m.ff,'-f','concat','-auto_convert','0','-i',out/'urutan.txt','-c','copy','-movflags','+faststart',final)
    d['sha']=m.sha(final)
    m.write(out/'hasil.json',d)
    m.probe(final)
    verify(out)
def verify(out):
    m.out=out
    d=read(out/'hasil.json')
    final=out/'film.mp4'
    assert m.sha(final)==d['sha'] and m.sha(base)==d['ids'][0]
    m.probe(final)
    clean=[i for x,y,k in d['blocks'] if k=='salin' for i in range(x,y)]
    for key,copy in [('paket',True),('piksel',False)]:
        m.status('Validasi SHA-256 '+key,80 if copy else 87)
        a=[r.split(',')[2] for r in base.with_name(key+'.csv').read_text().splitlines()[1:]]
        b=hashes(final,copy)
        assert len(a)==len(b)==2580
        diff=[i for i in clean if a[i]!=b[i]]
        print(key,len(clean),diff[:8],flush=True)
        assert not diff
        d[key]=len(clean)
        (out/(key+'.csv')).write_text('indeks,sebelum,sesudah\n'+'\n'.join(f'{i},{u},{v}' for i,(u,v) in enumerate(zip(a,b))))
    m.write(out/'qc.json',d)
    m.status('Memeriksa gerak dan menyiapkan demo',93)
if __name__=='__main__':
    out=Path('film-'+time.strftime('%H%M%S'))
    out.mkdir()
    build(out,Path(sys.argv[1] if len(sys.argv)>1 else 'kepala'))
