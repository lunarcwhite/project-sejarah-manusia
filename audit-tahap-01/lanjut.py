import json,base64,re,hashlib,io,subprocess,sys,time,statistics,collections as c
from pathlib import Path as P
from PIL import Image
A=P('audit-tahap-01');F=json.loads((A/'berkas.json').read_text('utf8'))
def save(n,d): (A/(n+'.json')).write_text(json.dumps(d,indent=1,ensure_ascii=False),'utf8')
d={};m={};h=c.defaultdict(list);notes={}
for k in F:
 if not k.endswith('.html'):continue
 s=P(k).read_text('utf8')
 notes[k]=[re.sub('<[^>]+>',' ',z)[:1800] for z in re.findall('<dialog.*?</dialog>',s,re.S)]
 if 'Demo.html' in k:
  x=json.JSONDecoder().raw_decode(s.split('const data=',1)[1])[0];print(k,len(x),[str(a)[:35] for a in x[0]])
  d[k]=[row[:4] for row in x]
 for i,z in enumerate(re.finditer(r'[A-Za-z0-9+/]{1200,}={0,2}',s)):
  b=base64.b64decode(z[0]+'===');key=k+'#'+str(i)
  try:im=Image.open(io.BytesIO(b));info=[im.format,*im.size]
  except:info=[b[:10].hex()]
  token=hashlib.sha256(b).hexdigest();m[key]=[len(b),token,info];h[token].append(key)
save('sematan',m);save('catatan',notes);save('galeri',d);save('sematan-sama',[a for a in h.values() if len(a)>1])
print(len(m),[a for a in h.values() if len(a)>1][:13])
sys.path.insert(0,'sejarah-manusia')
from engine import sites,deep_time,style
bench=[]
for module,f in [(sites,'contoh-situs-afrika'),(deep_time,'contoh-homo')]:
 p=P('sejarah-manusia/references');spec=json.loads((p/(f+'.json')).read_text('utf8'))
 for w in [1920,3840]:
  times=[];hashes=[]
  for t in [2,4,2]:
   start=time.perf_counter();im=module.render_frame(spec,t,w,**({'base_dir':p} if module==sites else {}));times.append(round((time.perf_counter()-start)*1000,2));hashes.append(hashlib.sha256(im.tobytes()).hexdigest())
  im.resize((800,450)).save(A/(f+str(w)+'.jpg'));bench.append([f,im.size,times,hashes[0]==hashes[2]])
  print(bench[-1]);save('bench',bench)

