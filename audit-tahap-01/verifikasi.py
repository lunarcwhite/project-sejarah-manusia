from pathlib import Path as P
import re,json,collections as c,hashlib,io,zipfile,xml.etree.ElementTree as ET
from PIL import Image
A=P('audit-tahap-01')
R=lambda n:json.loads((A/(n+'.json')).read_text('utf8'))
F=R('berkas');D=R('function-catalog'); B=R('indeks-lengkap')
err=[];meta={};l={}
for k,(size,h) in F.items():
 p=P(k)
 if not p.is_file():err.append(('hilang',k));continue
 with p.open('rb') as f:
  if hashlib.file_digest(f,'sha256').hexdigest()!=h:err.append(('berubah',k))
 if p.suffix in ('.png','.jpg'):
  try:
   with Image.open(p) as im:meta[k]=[im.format,im.size,im.mode];im.verify()
  except Exception as e:err.append([k,str(e)])
 if p.suffix in ('.geojson','.json'):
  try:
   j=json.loads(p.read_text('utf-8-sig'));meta[k]=[type(j).__name__,len(j) if isinstance(j,(list,dict)) else None,list(j.keys())[:14] if isinstance(j,dict) else []]
   if p.suffix=='.geojson':meta[k].extend([j.get('type'),len(j.get('features',[]))])
  except Exception as e:err.append([k,str(e)])
 if p.suffix=='.docx':
  with zipfile.ZipFile(p) as z:
   t=ET.fromstring(z.read('word/document.xml'));v=' '.join(i.text or '' for i in t.iter() if i.tag.endswith('}t'));meta[k]=[len(v),v[:130]];print(meta[k])
 if p.suffix in ('.html','.py','.js','.tsx','.ts'):
  s=p.read_text('utf-8-sig');l[k]=re.sub(r'[a-zA-Z0-9+/]{1200,}={0,2}','DATA',s).splitlines()
new=[p.as_posix() for p in P().rglob('*') if p.parts[0]!=A.name and p.is_file() and p.as_posix() not in F]
for x in B:
 if x['name'] not in l[x['file']][x['line']-1]:err.append((x['file'],x['line'],x['name']))
links=0
for p in A.glob('*.md'):
 for s in re.findall(r'\]\(([^)]+)\)',p.read_text('utf8')):
  if s.startswith('http'):continue
  links+=1
  if not (A/s.split('#')[0]).exists():err.append([p.name,s])
for p in A.glob('*.json'):json.loads(p.read_text('utf-8-sig'))
for p in list(A.glob('*.jpg'))+list(A.glob('*.png')):
 with Image.open(p) as im:im.verify()
assert len(D)==230 and len(set(x['category'] for x in D))==28 and len(B)==2019
assert all(v['state'][0] and not v['err'] for v in R('uji'))
result=dict(berkas_awal=len(F),tambahan_di_luar_audit=new,tautan_lokal=links,deklarasi=len(B),utama=len(D),kategori=len(R('kategori'))-1,laporan=len(list(A.glob('*.md'))),masalah=err,galat_panel=R('panel-test')['err'])
print(str(result)[:950])
for n,d in [('verifikasi',result),('metadata-aset',meta)]:(A/(n+'.json')).write_text(json.dumps(d,ensure_ascii=False,indent=1),'utf8')

