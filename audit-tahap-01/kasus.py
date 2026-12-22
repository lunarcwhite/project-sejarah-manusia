import sys,ast,json
from pathlib import Path
sys.path.insert(0,'sejarah-manusia')
from engine.data import from_cliopatria,SnapshotPicker
from engine.style import years_ago_from_calendar_year as ya
tree=ast.parse(Path('terekam-sejarah-studio/pipeline/atlas.py').read_text('utf8'))
node=next(x for x in tree.body if isinstance(x,ast.FunctionDef) and x.name=='active')
exec(compile(ast.Module(body=[node],type_ignores=[]),'atlas.py','exec'))
p={'Name':'Test','FromYear':100,'ToYear':200}
rec=from_cliopatria({'properties':p,'geometry':{'type':'Polygon','coordinates':[[[0,0],[2,0],[2,2],[0,0]],[[1,.2],[1.5,.2],[1.5,.5],[1,.2]]]}})
print(json.dumps(rec))
print('active(rec,2026)',active(rec,2026),'active(start/end,2026)',active({'start':100,'end':200},2026))
print('year 0 and 1',ya(0),ya(1))
print('pick(9000) for 3000,2000:', SnapshotPicker([3000,2000]).pick(9000))
try:
 print(from_cliopatria({'properties':{'Name':'Test UC','Year':100}}))
except ValueError as e:print('UC Year only:',e)
