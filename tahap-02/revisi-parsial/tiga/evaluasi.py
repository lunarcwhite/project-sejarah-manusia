from integrasi import *
out=Path(sys.argv[1])
m.out=out
film=out/'film.mp4'
original=Path('../../transisi/sinematik.mp4')
def demo():
    graph=[]
    for i in [0,1]:
        graph.append(f"[{i}:v]scale=960:540,split=2[a{i}][b{i}];[a{i}]trim=end_frame=930,setpts=PTS-STARTPTS,fade=out:s=915:n=15[l{i}];[b{i}]trim=start_frame=1620:end_frame=2040,setpts=PTS-STARTPTS,fade=in:s=0:n=15[r{i}];[l{i}][r{i}]concat=n=2:v=1:a=0[v{i}]")
    g='[v0][v1]hstack,pad=1920:612:0:72:0x09141c'
    for text,x,color in [('Sebelum   /   2.2',40,'f8edda'),('Sesudah   /   2.3',1000,'efbf7a')]:
        g+=f",drawtext=fontfile='C\\:/Windows/Fonts/georgia.ttf':text='{text}':fontcolor=0x{color}:fontsize=30:x={x}:y=18"
    graph.append(g)
    m.ff('-t','68','-i',original,'-t','68','-i',film,'-filter_complex',';'.join(graph),'-r','30','-an','-c:v','libx264','-preset','veryfast','-threads','4','-crf','14','-colorspace','bt709','-pix_fmt','yuv420p','-movflags','+faststart',out/'tiga-transisi.mp4')
def measure(p):
    raw=m.ff('-i',p,'-vf','scale=160:90:flags=area,format=gray','-f','rawvideo','-')
    assert len(raw)==2580*14400
    def frame(i):return raw[i*14400:(i+1)*14400]
    def diff(i):return round(sum(abs(x-y) for x,y in zip(frame(i-1),frame(i)))/14400,3)
    peaks=[]
    for a,b in [(225,286),(688,783),(1788,1849)]:
        peaks.append(max(diff(i) for i in range(a,b)))
    return dict(peaks=peaks,edges={i:diff(i) for i in [104,105,106,404,405,406,480,509,510,511,598,599,1481,1668,1669,1703,1920,1967,1968,1981]},still=[i for i in range(1,2580) if frame(i)==frame(i-1)])
if sys.argv[-1]=='demo':
    demo()
else:
    d=read(out/'qc.json')
    d.update(folder=str(out),before=measure(original),after=measure(film))
    print(d['before'],d['after'])
    m.write(out/'evaluasi.json',d)
    Path('data.js').write_text('const data='+json.dumps(d))
