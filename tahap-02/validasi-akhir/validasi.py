"""Validasi 2.4. Jalankan di direktori keluaran baru. Media 2.3 hanya dibaca."""
import hashlib,json,subprocess as sp,time
from pathlib import Path
root=Path(__file__).resolve().parent
src=root.parent/'revisi-parsial/tiga/kontinu'
film=src/'film.mp4'
N=2580
def status(s,n):
    print(s,flush=True)
    (root/'live.js').write_text('tampil('+json.dumps(dict(pesan=s,persen=n,folder='Validasi 2.4',waktu=time.time()))+')')
def sha(p):
    with open(p,'rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def ff(*args):
    return sp.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-n',*map(str,args)])
def probe(p):
    info=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,codec_name,pix_fmt,color_space,avg_frame_rate,time_base,duration:packet=pts,dts,duration,flags','-of','json',p]))
    v,=info['streams']
    assert [v[k] for k in ['width','height','codec_name','pix_fmt','color_space','avg_frame_rate','time_base']]==[1920,1080,'h264','yuv420p','bt709','30/1','1/15360']
    assert float(v['duration'])==86
    pk=info['packets']
    assert sorted(r['pts'] for r in pk)==[512*i for i in range(N)]
    assert all(r['dts']==512*(i-2) and r['duration']==512 for i,r in enumerate(pk))
    return v,[r['pts']//512 for r in pk if 'K' in r['flags']]
def expected(name):
    rows=[r.split(',') for r in (src/(name+'.csv')).read_text().splitlines()[1:]]
    assert [int(r[0]) for r in rows]==list(range(N))
    return [r[2] for r in rows]
def packets(p):
    s=ff('-i',p,'-map','0:v','-c:v','copy','-f','framehash','-hash','sha256','-').decode()
    return [r.split(',')[5].strip() for r in s.splitlines() if not r.startswith('#')]
def check():
    status('Memeriksa sumber dan timestamp',22)
    ref=json.loads((src/'qc.json').read_text())
    h=sha(film)
    assert h==ref['sha']=='27c434e63a6b289a11259d245216664c0114c9f30dc50450d1a9e5303457b21c'
    v,keys=probe(film)
    out=Path('rakit.mp4')
    status('Merakit ulang tiga blok dan membandingkan paket',32)
    ff('-f','concat','-auto_convert',0,'-i',src/'list.txt','-c','copy','-movflags','+faststart',out)
    assert probe(out)==(v,keys)
    assert packets(out)==expected('paket')==packets(film)
    h2=sha(out)
    status('Memeriksa SHA-256 piksel setiap frame',45)
    hashes=expected('piksel')
    size=1920*1080*3//2
    with sp.Popen(['ffmpeg','-v','error','-nostdin','-xerror','-i',out,'-fps_mode','passthrough','-pix_fmt','yuv420p','-f','rawvideo','-'],stdout=sp.PIPE) as proc:
        for i,k in enumerate(hashes):
            b=proc.stdout.read(size)
            assert len(b)==size and hashlib.sha256(b).hexdigest()==k,i
            if i%600==599:status(f'Piksel cocok sampai frame {i}',45+int(i/100))
        assert not proc.stdout.read(1) and proc.wait()==0
    data=dict(stream=v,keys=keys,source=h,rebuilt=h2,packets=N,pixels=N,duplicates=[i for i in range(1,N) if hashes[i]==hashes[i-1]])
    Path('identitas.json').write_text(json.dumps(data,indent=2))
    print(data,flush=True)
    status('Memeriksa kontinuitas gambar',72)
if __name__=='__main__':check()
