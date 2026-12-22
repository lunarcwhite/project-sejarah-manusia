from integrasi import *
out=Path('film-152553')
def sample(p,start):
    buf=m.ff('-ss',m.tc(start),'-i',p,'-frames:v','14','-vf','scale=160:90:flags=area,format=gray','-f','rawvideo','-')
    return [buf[i:i+14400] for i in range(0,len(buf),14400)]
def dif(a,b):return round(sum(abs(i-j) for i,j in zip(a,b))/14400,2)
for i in [510,599,1668,1968]:
    a=sample(base,i-7)
    b=sample(out/'film.mp4',i-7)
    print(i, 'versus', [dif(x,y) for x,y in zip(a,b)],'gerak',[dif(x,y) for x,y in zip(b,b[1:])])
    print('averages',[(int(sum(x)/14400),int(sum(y)/14400)) for x,y in zip(a,b)])
