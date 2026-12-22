from validasi import *
status('Menyiapkan tinjauan sambungan dan navigasi',94)
marks=[255,495,600,735,858,885,981,1065,1485,1818,2145]
for n,group in enumerate([marks[:6],marks[6:]]):
    select='+'.join(f'eq(n,{i+j})' for i in group for j in (-4,0,4))
    ff('-i',film,'-vf',f"select='{select}',scale=288:162,tile=3x{len(group)}",'-frames:v',1,'-q:v',2,f'tinjau{n}.jpg')
