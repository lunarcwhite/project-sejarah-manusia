import json,hashlib,re
from pathlib import Path
from PIL import Image
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def get(n):return json.loads(Path(n+'.json').read_text('utf-8-sig'))
ui=get('ui');v={}
v['masalah_asli']=[k for k,(size,h) in get('../audit-tahap-01/berkas').items() if not Path('..',k).is_file() or sha(Path('..',k))!=h]
v['links']=sorted(set([x.split('#')[0] for x in ui['links']+re.findall(r'\]\(([^)]+)\)',Path('laporan.md').read_text('utf8')) if not x.startswith('http')]))
v['hilang']=[k for k in v['links'] if not Path(k).exists() and k!='verifikasi.json']
v['panel_meluber']=[x for x in ui['panel'] if x[2]>=0 and x[3]>x[0]]
v['vid']=all(x[:3]==[1920,1080,12] and x[3]>0 and not x[4] for x in ui['video'])
v['demo']=len(set(i[0] for i in ui['demo']))==3 and all(float(i[1])>1.25 for i in ui['demo'])
v['ui_errors']=ui['err']
v['hasil']=all(a['exit']==0 and not a['err'] for a in get('final').values())
v['ulang']=sum(z['ulang'] and z['error']==0 for z in get('ukur')['data'].values())
v['hash']={k.name:sha(k)for k in Path('.').iterdir() if k.is_file() and k.suffix in ('.glb','.md','.html','.mp4') }
for p in Path('.').glob('*.jpg'):
 im=Image.open(p)
 if '3840' in p.name:assert im.size==(3840,2160)
 im.verify()
print({k:a for k,a in v.items() if k not in ('links','hash')},len(v['links']))
Path('verifikasi.json').write_text(json.dumps(v,indent=1),'utf8')

