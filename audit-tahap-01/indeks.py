from pathlib import Path as P
import ast,re,json,collections as c,hashlib
A=P('audit-tahap-01')
read=lambda n:json.loads((A/n).read_text('utf8'))
save=lambda n,x:(A/n).write_text(json.dumps(x,ensure_ascii=False,indent=1),'utf8')
F=read('berkas.json');M=read('media.json')
def dup(f):
 g=c.defaultdict(list)
 for k,v in f.items():g[v[1]].append(k)
 return [v for v in g.values() if len(v)>1]
D=dup(F);save('duplikat.json',D);save('duplikat-media.json',dup(M))
for v in D:
 if v[0].endswith(('.py','.js','.md')):print(len(v),v[0])
print(dup(M))
B=[];imports={};calls={};classes={}
for k in F:
 p=P(k)
 if p.suffix not in ['.py','.js','.html','.tsx','.ts','.sh']:continue
 s=p.read_text('utf-8-sig');l=s.splitlines()
 def add(n,i,a,end=None,kind='def',h=None):
  B.append(dict(file=k,line=i,name=n,args=a,kind=kind,end=end,hash=h))
 if p.suffix=='.py':
  t=ast.parse(s); imports[k]=sorted(set((x.module or '.') if isinstance(x,ast.ImportFrom) else y.name for x in ast.walk(t) if isinstance(x,(ast.Import,ast.ImportFrom)) for y in x.names))
  classes[k]=[x.name for x in ast.walk(t) if isinstance(x,ast.ClassDef)]
  for x in ast.walk(t):
   if isinstance(x,(ast.FunctionDef,ast.AsyncFunctionDef)):
    h=hashlib.sha256(ast.dump(x).encode()).hexdigest()
    add(x.name,x.lineno,ast.unparse(x.args),x.end_lineno,'def',h)
   if isinstance(x,ast.Call):
    n=ast.unparse(x.func).split('.')[-1]
    if len(n)<55:calls.setdefault(n,[]).append([k,x.lineno,l[x.lineno-1].strip()[:200]])
 else:
  for i,z in enumerate(l,1):
   z=re.sub(r'[a-zA-Z0-9+/=]{400,}','…',z)
   for x in re.finditer(r'\b(?:function\s+|(?:const|let|var)\s+)(\w+)\s*(?:=\s*(?:async\s*)?)?\(([^()]{0,200})\)\s*(?:=>|\{)|\b(?:float|vec[234]|mat[234]|void)\s+(\w+)\(([^)]*)\)\s*\{',z):
    add(x[1] or x[3],i,x[2] if x[1] else x[4],kind='GLSL' if x[3] else 'JS')
save('simbol.json',B);save('impor.json',imports);save('kelas.json',classes);save('panggilan.json',{n:v[:10] for n,v in calls.items() if n in {b['name'] for b in B}})
print(len(B))
for k in dict.fromkeys(x['file'] for x in B):
 if any(t in k for t in ['tests/','-v2/','-v3/','examples/','Demo.html','terekam-sejarah-studio/engine/']):continue
 print(P(k).name,*classes.get(k,[]),' '.join(x['name'] for x in B if x['file']==k and x['name']!='__init__'))
