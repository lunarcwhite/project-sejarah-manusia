from pathlib import Path as P
import json,re,collections as c,ast,hashlib,difflib
A=P('audit-tahap-01');R=lambda n:json.loads((A/(n+'.json')).read_text('utf8'))
def put(n,s):(A/n).write_text(s,'utf8')
def save(n,v):put(n+'.json',json.dumps(v,ensure_ascii=False,indent=1))
F=R('berkas');B=[x for x in R('simbol') if x['kind']!='JS']+R('js')
names='Jejak-Pertama Orbit-Afrika Turkana-Purba Ledi-Geraru Batu-dan-Serpih Melampaui-Afrika Dunia-Para-Manusia Dunia-Zaman-Es Revolusi-Kognitif Revolusi-Pertanian Lahirnya-Peradaban'.split()
paths=dict(zip('GTNSHVY',['geo-story','terekam-sejarah-studio','nalarka-documentary-style','sejarah-manusia','historical-map-animation','VintageDossier-Pack','youtube-documentary-studio-v3.1']))
paths.update(A='youtube-documentary-studio',B='youtube-documentary-studio-v2',C='youtube-documentary-studio-v3')
cats=['','Kamera sinematik','Globe dan medan 3D','Peta sejarah','Paleogeografi','Migrasi dan rute','Wilayah dan batas','Perdagangan','Perang dan gerak militer','Artefak','Dokumen sejarah','Linimasa','Evolusi dan kekerabatan','Perbandingan dan anotasi','Populasi','Permukiman dan kota','Pertanian dan lahan','Iklim dan lingkungan','Manusia dan hewan','Objek dan fisika','Konsep abstrak','Visualisasi data','Tipografi dan takarir','Transisi','Efek dan pascaproses','Desain suara','Sinkronisasi narasi','Penyuntingan otomatis','Render dan ekspor']
save('kategori',cats)
def file(q):
 if '/' not in q:return names[int(q) if q!='J' else 0]+'.html'
 return next(k for k in F if k.startswith(paths[q[0]]+'/') and k.endswith(q[1:]))
def eng(k):return k.split('/')[0].replace('.html','')
imp=R('impor');reg={};source={};groups=c.defaultdict(list)
for k in set(x['file'] for x in B):
 s=P(k).read_text('utf-8-sig')
 if not k.endswith('.py'):s=re.sub(r'[A-Za-z0-9+/]{1200,}={0,2}',"DATA",s)
 source[k]=s.splitlines()
 if k.endswith('.py'):
  t=ast.parse(s)
  for cls in ast.walk(t):
   if isinstance(cls,ast.ClassDef):
    for v in cls.body:
     if isinstance(v,ast.FunctionDef):reg[k,v.lineno]=cls.name
def ref(b):return b['file']+'#L'+str(b['line'])
for x in B:
 k=x['file'];x['engine']=eng(k);x['class']=reg.get((k,x['line']),'')
 if x['hash']:groups[x['hash']].append(ref(x))
save('salinan-fungsi',[a for a in groups.values() if len(a)>1])
def snippet(k,i):
 z=source[k][i-1].strip()
 return z[:210]
D=[];seen=set()
for row in (A/'pilihan.txt').read_text('utf8').splitlines():
 q,cat,a,p,ns,how,out,limit=row.split('|');k=file(q);e=eng(k)
 for nm in ns.split():
  n,_,ii=nm.partition('@');matches=[x for x in B if x['name']==n and x['file']==k and (not ii or int(ii)==x['line'])]
  if len(matches)!=1:print('CHECK',k,n,len(matches));continue
  x=matches[0];assert id(x) not in seen;seen.add(id(x))
  x.update(action=a,priority='P'+p,category=cats[int(cat)],scope='utama')
  ex=None
  for i,l in enumerate(source[k],1):
   if i!=x['line'] and re.search(r'(?<![\w.])'+re.escape(n)+r'\s*\(',l) and not re.search(r'(def |function )'+n+r'\(',l):
    ex=f'{i} · '+l.strip()[:170];break
  dep=', '.join(imp[k]) if k in imp else 'React, Remotion' if k.endswith('tsx') else 'Three.js' if k.endswith('env.js') else 'WebGL dan JavaScript' if x['kind']=='GLSL' or 'depthshot' in k else 'Browser, Canvas/DOM'+(' dan WebGL' if 'webgl' in '\n'.join(source[k]).lower() else '')
  vis='Lihat sampel 05 · penilaian per adegan' if e in names else 'Uji gambar 1080p dan 4K' if n=='render_frame' and q[0]=='S' else 'Belum dinilai terpisah'
  ex=ex or ('Shader terikat pada draw() dalam demo' if x['kind']=='GLSL' and e in names else 'Pola pemakaian · '+(x['class']+'.' if x['class'] else '')+n+'('+x['args']+')')
  D.append(dict(**x,mechanism=how,output=out,dependencies=dep,example=ex,visual=vis,implementation={'REUSE':'Kontrak cukup terpisah','REFACTOR':'Terikat konteks atau konfigurasi','MERGE':'Tumpang tindih dengan modul lain','IMPROVE':'Berguna dengan batas metode atau tampilan','REBUILD':'Metode tidak cukup untuk target realistis','DEPRECATE':'Hindari pada jalur utama'}[a],limit=limit,definition=snippet(k,x['line'])))
for x in B:
 if id(x) in seen:continue
 k=x['file'];n=x['name'];dups=groups.get(x['hash'],[])
 shadow=k.endswith('geostory/scene.py') and n in ['L_marker','L_measure','L_label','S_text'] and x['line']<190
 copy=len(dups)>1 and any(y.startswith('youtube-documentary-studio-v3.1/') for y in dups) and k.startswith('youtube-documentary-studio') and not k.startswith('youtube-documentary-studio-v3.1/')
 x.update(scope='pendukung',action='DEPRECATE' if shadow or copy else 'MERGE' if len(dups)>1 else 'REFACTOR',reason='Ditimpa definisi berikutnya' if shadow else 'Salinan YDS' if copy else 'Definisi sepadan' if len(dups)>1 else 'Isolasi dan uji sebelum adopsi')
save('indeks-lengkap',B);save('function-catalog',D)
print(len(B),len(D),c.Counter(x['kind'] for x in B),len(groups),len(R('salinan-fungsi')),c.Counter(x['action'] for x in D))
print(c.Counter(x['engine'] for x in D));print('missing',set(cats[1:])-set(x['category'] for x in D))
print([x['file'] for x in D if x['name']=='try_dem'])
print([(n,round(difflib.SequenceMatcher(None,source[file('G/'+n)],source['terekam-sejarah-studio/engine/geostory/'+n]).ratio()*100,1)) for n in ['scene.py','core.py','audio.py','mapfx.py','build.py']])
print([(k,len(v))for k,v in source.items() if k.endswith('audio_engine.py')])


