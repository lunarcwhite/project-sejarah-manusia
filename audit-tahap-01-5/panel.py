import json
from pathlib import Path
data={n:json.loads(Path(n+'.json').read_text('utf-8-sig')) for n in ('ukur','final','mesin','model','cek','gpu')}
data['rev']=Path('revision.txt').read_text('utf8').strip()
Path('index.html').write_text(Path('dashboard.tpl').read_text('utf8').replace('__DATA__',json.dumps(data)),'utf8')

