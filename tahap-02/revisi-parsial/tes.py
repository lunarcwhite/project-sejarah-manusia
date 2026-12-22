import json
from pathlib import Path
from mesin import plan,sha,film,demo
a,b=map(Path,['uji-20261222-151403','uji-20261222-151550'])
old,new=[json.loads((p/'qc.json').read_text()) for p in [a,b]]
assert old['src']==new['src']==[sha(film),sha(demo)]
for d,p in [(old,a),(new,b)]:
    assert sha(p/'sesudah.mp4')==d['sha']
    assert d['paket']==d['piksel']==2080
    assert d['akhirDiam']==0
    assert plan(d['q'],d['keys'])[1]==[(481,731),(731,981)]
for bad in [dict(pusat='00:25.000'),dict(pusat='00:61.000'),dict(masuk=105),dict(keluar=19),dict(sumber='tanda-final')]:
    try: plan(new['q']|bad,new['keys'])
    except ValueError: continue
    raise AssertionError(bad)
assert [r['reuse'] for r in new['render']]==[True,True,False]
assert [r['reuse'] for r in new['encode']]==[True,True,False,True]
for kind in ['paket','piksel']:
    def get(p): return [row.split(',')[2] for row in (p/(kind+'.csv')).read_text().splitlines()[1:]]
    u,v=get(a),get(b)
    assert len(u)==len(v)==2580 and u[:731]==v[:731] and u[981:]==v[981:]
    print(kind,'identik di luar revisi kedua',len(u)-250)
print('OK')
