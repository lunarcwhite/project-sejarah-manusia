import sys,os
from pathlib import Path
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent))
from integrasi import *
os.chdir(here)
old=Path('../film-152845/film.mp4')
orig=Path('../../../transisi/sinematik.mp4')
m.out=here.name
d=read(Path('render.json'))
assert m.sha(old)==read(old.with_name('hasil.json'))['sha']
assert len(d['checks'])==390 and all(m.sha(Path(f'cache/{i}.jpg'))==h for i,h,c in d['checks'])
m.status('Menggabungkan lapisan tanpa kedip',32)
with open('w.mask','xb') as mask:
    for i in range(390):
        w=min(1,i/42,(389-i)/40)
        mask.write(bytes([round(255*w*w*(3-2*w))])*6)
graph="""[0:v]trim=end_frame=40,setpts=PTS-STARTPTS[a];
[1:v]split=2[l][r];
[l]trim=end_frame=390,setpts=PTS-STARTPTS[b];
[r]trim=start_frame=390:end_frame=441,setpts=PTS-STARTPTS[c];
[2:v]scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setsar=1[j];
[3:v]setparams=colorspace=bt709:range=tv,scale=1920:1080:flags=neighbor,setsar=1[w];
[b][j][w]maskedmerge[o];[a][o][c]concat=n=3:v=1:a=0"""
d['komposisi']=timer(m.ff,'-ss',m.tc(500),'-i',old,'-ss',18,'-i',orig,'-framerate',30,'-start_number',540,'-i','cache/%d.jpg','-f','rawvideo','-s','2x2','-pix_fmt','yuv420p','-framerate',30,'-i','w.mask','-filter_complex',graph,'-r',30,'-pix_fmt','yuv420p','-f','rawvideo','blok.yuv')
assert Path('blok.yuv').stat().st_size==481*m.size
m.status('Encoding frame 500 sampai 980',50)
d['encoding']=timer(encode,500,981,[(500,981,'f')],{'f':'blok.yuv'},'tengah.mp4')
m.ff('-i',old,'-frames:v',500,'-c','copy','awal.mp4')
m.ff('-ss',m.tc(981),'-i',old,'-c','copy','akhir.mp4')
files=['awal.mp4','tengah.mp4','akhir.mp4']
assert len({json.loads(m.run('ffprobe','-v','error','-show_entries','stream=extradata_hash','-show_data_hash','sha256','-of','json',p))['streams'][0]['extradata_hash'] for p in files})==1
Path('list.txt').write_text(''.join("file '"+p+"'\nduration "+m.tc(n)+"\n" for p,n in zip(files,[500,481,1599])))
m.ff('-f','concat','-auto_convert',0,'-i','list.txt','-c','copy','-movflags','+faststart','film.mp4')
m.probe('film.mp4')
d.pop('checks')
d['sha']=m.sha(Path('film.mp4'))
m.write(Path('hasil.json'),d)
for name,copy in [('paket',True),('piksel',False)]:
    m.status('Memeriksa '+name,70 if copy else 80)
    a=[r.split(',')[2] for r in old.with_name(name+'.csv').read_text().splitlines()[1:]]
    b=hashes('film.mp4',copy)
    assert len(a)==len(b)==2580 and a[:500]==b[:500] and a[981:]==b[981:]
    d[name]=2099
    Path(name+'.csv').write_text('i,awal,baru\n'+'\n'.join(f'{i},{x},{y}' for i,(x,y) in enumerate(zip(a,b))))
m.write(Path('qc.json'),d)
print(d)
