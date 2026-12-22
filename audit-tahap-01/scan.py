from pathlib import Path as P
import re,json,hashlib,collections as c,base64
A=P('audit-tahap-01')
def save(n,x): (A/n).write_text(json.dumps(x,ensure_ascii=False,indent=1),'utf8')
def sha(b):return hashlib.sha256(b).hexdigest()
files={};media={};dirs=[];docs={}
for p in P().rglob('*'):
 if p.parts[0]==A.name:continue
 k=p.as_posix()
 if p.is_dir():dirs.append(k);continue
 with p.open('rb') as f:files[k]=[p.stat().st_size,hashlib.file_digest(f,'sha256').hexdigest()]
 if p.suffix.lower() in ['.html','.md','.py','.js','.mjs','.jsx','.ts','.tsx','.css','.txt','.json','.ps1','.sh']:
  s=p.read_text('utf8',errors='replace')
  if p.suffix=='.html':
   for i,x in enumerate(re.finditer(r'data:([^;,]{1,60});base64,([a-zA-Z0-9+/=]+)',s)):
    b=base64.b64decode(x[2]+'===');media[f'{k}#{i}']=[len(b),sha(b),x[1]]
  docs[k]=[len(s),[l[:110] for l in s.splitlines() if l.startswith(('# ','## ','### '))][:40]]
save('berkas.json',files);save('folder.json',dirs);save('media.json',media);save('teks.json',docs)
print(len(files),sum(v[0] for v in files.values()),len(media),c.Counter(P(k).suffix for k in files))
for d in sorted(set(str(P(k).parent) for k in docs)):
 print(d, ' '.join(P(k).name for k in docs if str(P(k).parent)==d and P(k).suffix not in ('.md','.json','.txt'))[:600])
