from laporan import *
def inline(z):
 z=html.escape(z)
 z=re.sub(r'!\[([^]]*)\]\(([^)]+)\)',r'<a href="\2"><img loading="lazy" alt="\1" src="\2"></a>',z)
 z=re.sub(r'\[([^]]*)\]\(([^)]+)\)',r'<a href="\2">\1</a>',z)
 z=re.sub(r'\*\*([^*]+)\*\*',r'<strong>\1</strong>',z)
 return re.sub(r'\x60([^\x60]+)\x60',r'<code>\1</code>',z)
def md(s):
 out=[];t=block=False
 for z in s.splitlines()+['']:
  if z.startswith(chr(96)*3):
   out.append('</pre>' if block else '<pre>');block=not block;continue
  if block:out.append(html.escape(z)+'\n');continue
  if z.startswith('|'):
   if z.startswith('|---'):continue
   tag='td' if t else 'th'
   if not t:out.append('<div class=wrap><table>');t=True
   out.append('<tr>'+''.join('<'+tag+'>'+inline(cell)+'</'+tag+'>' for cell in z.strip('|').split('|'))+'</tr>');continue
  if t:out.append('</table></div>');t=False
  if not z:continue
  tag='h3' if z.startswith('###') else 'h2' if z.startswith('#') else 'p'
  out.append('<'+tag+'>'+inline(z.lstrip('# ').replace('- **','• **'))+'</'+tag+'>')
 return ''.join(out)
T=sorted(p.name for p in A.glob('*.md'))
for x in D:
 if x['kind']=='GLSL':continue
 if x['kind']=='JS/TS' and x['file'].endswith('tsx') and x['args'].startswith('{'):x['dependencies']='React dan Remotion, props komponen'
 if x['file']=='Jejak-Pertama.html' and x['name']=='map':x['example']='111 · let P=map(false,lon,lat,span,-.085*(1-z)+.048*Math.sin(t*.23))'
put('function-catalog.json',json.dumps(D,indent=1,ensure_ascii=False))
payload=dict(I=[[fname(x),x["file"],x["line"],x["scope"],x["action"]] for x in B],E=E,V=V,D=D,C=C,N=names,T=T,M=[md(read(n)) for n in T],G={k:[v[:2] for v in vals] for k,vals in G.items()})
put('index.html',read('panel.tpl').replace('__DATA__',json.dumps(payload,ensure_ascii=False).replace('</','<\\/')))
print(len(T),len(read('index.html')))

