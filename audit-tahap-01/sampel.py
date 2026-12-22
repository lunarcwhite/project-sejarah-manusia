from pathlib import Path as P
from PIL import Image
import json,subprocess as sp,io,re,base64
A=P('audit-tahap-01');G=json.loads((A/'galeri.json').read_text('utf8'))
out=Image.new('RGB',(960,6*180));items=[]
for i,(k,x) in enumerate(G.items()):
 s=P(k).read_text('utf8');l=[a[0] for a in re.finditer(r'[A-Za-z0-9+/]{1200,}={0,2}',s) if a[0].startswith('AAAA')];print(len(l),len(x))
 for j,n in enumerate([0,len(l)//2,len(l)-1]):
  b=base64.b64decode(l[n]);a=sp.run(['ffmpeg','-loglevel','error','-i','pipe:0','-ss','1.5','-frames:v','1','-vf','scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2','-f','image2pipe','-vcodec','png','-'],input=b,stdout=sp.PIPE)
  if a.stdout:
   im=Image.open(io.BytesIO(a.stdout));im.save(A/f'demo{i}-{j}.jpg');out.paste(im.resize((320,180)),(320*j,180*i));items.append([k,n,x[n][1] if n<len(x) else None])
for n,k in enumerate(['video1','video4','video5','video23','contoh-homo3840','contoh-situs-afrika3840']):out.paste(Image.open(A/(k+'.jpg')).resize((320,180)),(320*(n%3),180*(4+n//3)))
print(items);out.save(A/'lain.jpg',quality=90)
