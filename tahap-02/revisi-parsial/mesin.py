"""Uji komposisi parsial pada film 2.2. Semua keluaran per eksekusi terpisah."""
from pathlib import Path
import json, hashlib, subprocess as sp, time, sys, re, os
os.chdir(Path(__file__).resolve().parent)
film=Path('../transisi/sinematik.mp4')
demo=Path('../fondasi-transisi/tanda-v2.mp4')
size=1920*1080*3//2
clock=time.perf_counter
def sha(p):
    with open(p,'rb') as f: return hashlib.file_digest(f,'sha256').hexdigest()
def write(p,obj):
    Path(p).write_text(json.dumps(obj,indent=2),encoding='utf8')
def run(*args):
    return sp.check_output(list(map(str,args)))
def ff(*args):
    return run('ffmpeg','-nostdin','-n','-v','error','-xerror',*args)
def probe(p):
    d=json.loads(run('ffprobe','-v','error','-show_entries','stream=width,height,time_base,avg_frame_rate,nb_frames,color_space,duration:packet=pts,dts,flags','-of','json',p))
    v,=d['streams']
    assert (v['width'],v['height'],v['avg_frame_rate'],v['color_space'],v['time_base'],float(v['duration']))==(1920,1080,'30/1','bt709','1/15360',86)
    packets=d['packets']
    assert sorted(x['pts'] for x in packets)==[i*512 for i in range(2580)]
    assert all(x['dts']==(i-2)*512 for i,x in enumerate(packets))
    return [x['pts']//512 for x in packets if 'K' in x['flags']]+[2580]
def plan(q,keys):
    m=re.fullmatch(r'(\d{2}):([0-5]\d)\.(\d{3})',q['pusat'])
    if not m or q['sumber']!='tanda-v2': raise ValueError('Format atau sumber')
    a,b,c=map(int,m.groups())
    mid=((a*60000+b*1000+c)*30+500)//1000
    left,right=q['masuk'],q['keluar']
    if not (720<=mid<750 and type(left)==type(right)==int and 12<=left<=90 and 16<=right<=90 and right%2==0):
        raise ValueError('Di luar sambungan S03/S04 atau mengganggu fokus')
    start,end=mid-150,mid+150
    parts=[(start,start+left,'masuk'),(start+left,end-right,'fokus'),(end-right,end,'keluar')]
    groups=[(x,y) for x,y in zip(keys,keys[1:]) if x<end and y>start]
    return parts,groups
def status(msg,n):
    print(msg,flush=True)
    Path('live.js').write_text('tampil('+json.dumps(dict(pesan=msg,persen=n,folder=str(out),waktu=time.time()))+')',encoding='utf8')
def tc(n): return '%.9f'%(n/30)
def render(a,b,name,start,p,style):
    k=a-start
    length=b-a
    convert='scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p'
    args=['-ss',tc(k),'-i',demo]
    if name=='fokus':
        args+=['-vf',convert]
    else:
        args+=['-ss',tc(a),'-i',film]
        if name=='masuk' and style=='larut':
            t=f'((N-1)/{length-1})'
            w=f'{t}*{t}*(3-2*{t})'
            expr=f'B+(A-B)*{w}'
        else:
            t=f'(abs(2*(N-1)/{length-1}-1))'
            ink='if(eq(PLANE,0),31,if(eq(PLANE,1),132,124))'
            expr=f'{ink}+(if(lte(N,{length//2}),A,B)-{ink})*{t}*{t}*(3-2*{t})'
        if name=='masuk' and style=='redup':
            expr=expr.replace(',A,B)',',B,A)')
        blend=':'.join(f"c{i}_expr='{expr.replace(ink,str(v))}'" for i,v in enumerate([31,132,124])) if name=='keluar' or style=='redup' else f"all_expr='{expr}'"
        args+=['-filter_complex_threads','6','-filter_complex',f"[0:v]{convert}[v];[v][1:v]blend={blend}"]
    ff(*args,'-frames:v',length,'-pix_fmt','yuv420p','-f','rawvideo',p)
    assert p.stat().st_size==size*length
def encode(x,y,parts,paths,p):
    inputs=[]
    for a,b,key in [(x,parts[0][0],None),*parts,(parts[-1][1],y,None)]:
        lo,hi=max(x,a),min(y,b)
        if hi<=lo: continue
        if key:
            inputs+=['-f','rawvideo','-pix_fmt','yuv420p','-s','1920x1080','-framerate','30','-ss',tc(lo-a),'-t',tc(hi-lo),'-i',paths[key]]
        else: inputs+=['-ss',tc(lo),'-t',tc(hi-lo),'-i',film]
    n=inputs.count('-i')
    graph=''.join(f'[{i}:v]setpts=N/(30*TB),setsar=1[v{i}];' for i in range(n))
    graph+=''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1:a=0'
    ff(*inputs,'-filter_complex',graph,'-an','-colorspace','bt709','-c:v','libx264','-preset','veryfast','-threads','4','-crf','15','-pix_fmt','yuv420p','-fps_mode','passthrough',p)
def build(q):
    status('Memeriksa identitas kedua sumber',3)
    src=[sha(film),sha(demo)]
    assert src==[json.loads(Path('../transisi/baru.json').read_text())['sha256'],'481d2ee19e55651d1625f64802fe1bded76ad3ed75e5db9740cc20b38c54662b']
    keys=probe(film)
    parts,groups=plan(q,keys)
    info=dict(q=q,src=src,keys=keys,parts=parts,groups=groups,render=[],encode=[])
    write(out/'rencana.json',info)
    paths={}
    import inspect
    version=hashlib.sha256((inspect.getsource(render)+inspect.getsource(encode)+run('ffmpeg','-version').decode()).encode()).hexdigest()
    cache={}
    for manifest in sorted(Path('.').glob('uji-*/hasil.json')):
        old=json.loads(manifest.read_text())
        for item in old['render']+old['encode']:
            if item.get('key'): cache[item['key']]=item
    def reuse(key):
        item=cache.get(key)
        if item:
            f=Path(item['path'])
            if f.is_file() and sha(f)==item['sha']: return f
    style=q.get('gaya','larut')
    if style not in ('redup','larut'): raise ValueError('Gaya masuk')

    for i,(a,b,name) in enumerate(parts):
        status('Merender '+name+' '+str(a)+'–'+str(b-1),10+i*12)
        p=out/(name+'.yuv')
        key=json.dumps([version,src,a,b,name,parts[0][0],style if name=='masuk' else None])
        hit=reuse(key)
        t=clock()
        if not hit and name=='fokus':
            # Bagian awal klip tetap sama bila hanya ekor peredupan diperpanjang.
            for oldkey in cache:
                fields=json.loads(oldkey)
                if len(fields)==7 and fields[2]==a and fields[3]>b and fields[4]=='fokus' and fields[5]==parts[0][0] and fields[:2]==[version,src]:
                    hit=reuse(oldkey)
                    if hit: break
        if hit:
            p=hit
            status('Cache terverifikasi · '+name,10+i*12)
        else: render(a,b,name,parts[0][0],p,style)
        info['render'].append(dict(name=name,seconds=0 if hit else clock()-t,sha=sha(p),key=key,path=p.as_posix(),reuse=bool(hit)))
        paths[name]=p
    lines=[]
    for i,(x,y,dirty) in enumerate([(0,groups[0][0],False)]+[(x,y,True) for x,y in groups]+[(groups[-1][1],2580,False)]):
        p=out/f'blok{i}.mp4'
        status(('Encoding ' if dirty else 'Menyalin ')+str(x)+'–'+str(y-1),48+8*i)
        h=hashlib.sha256()
        for a,b,name in parts:
            lo,hi=max(a,x),min(b,y)
            if lo>=hi: continue
            h.update(f'{lo}-{hi}'.encode())
            with paths[name].open('rb') as f:
                f.seek((lo-a)*size)
                for _ in range(hi-lo): h.update(f.read(size))
        key=json.dumps([version,src[0],x,y,h.hexdigest()])
        hit=reuse(key)
        t=clock()
        if hit:
            p=hit
            status('Blok terverifikasi '+str(x)+'–'+str(y-1),48+8*i)
        elif dirty: encode(x,y,parts,paths,p)
        else: ff('-ss',tc(x),'-i',film,'-frames:v',y-x,'-c','copy',p)
        info['encode'].append(dict(start=x,end=y,dirty=dirty,seconds=0 if hit else clock()-t,sha=sha(p),path=p.as_posix(),key=key,reuse=bool(hit)))
        lines+=["file '"+'../'+p.as_posix()+"'",'duration '+tc(y-x)]
    (out/'list.txt').write_text('\n'.join(lines))
    status('Menyambung tanpa encoding tambahan',82)
    t=clock()
    final=out/'sesudah.mp4'
    extra={run('ffprobe','-v','error','-show_entries','stream=extradata_hash','-show_data_hash','sha256','-of','csv',e['path']).split(b',')[1].strip() for e in info['encode']}
    assert len(extra)==1 and next(iter(extra)).startswith(b'SHA256:'),extra
    ff('-f','concat','-auto_convert','0','-safe','0','-i',out/'list.txt','-c','copy','-movflags','+faststart',final)
    info.update(join=clock()-t,sha=sha(final))
    write(out/'hasil.json',info)
    probe(final)
    status('Video siap untuk pemeriksaan piksel',85)
if __name__=='__main__':
    out=Path('uji-'+time.strftime('%Y%m%d-%H%M%S'))
    out.mkdir()
    try:
        build(json.loads(Path(sys.argv[1] if len(sys.argv)>1 else 'revisi.json').read_text()))
        import periksa
        periksa.qc(out)
    except Exception:
        status('Terhenti. Lihat log pengujian',0)
        raise
