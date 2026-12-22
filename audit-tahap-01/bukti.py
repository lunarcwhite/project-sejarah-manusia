from PIL import Image,ImageDraw,ImageChops
from pathlib import Path as P
import json,subprocess as sp,collections as c
A=P('audit-tahap-01');R=lambda n:json.loads((A/(n+'.json')).read_text('utf8'))
l=R('uji')
out=Image.new('RGB',(900,11*169));d=ImageDraw.Draw(out)
for i,v in enumerate(l):
 im=Image.open(A/v['file'])
 if i%4==3:
  b=ImageChops.difference(im,Image.open(A/l[i-3]['file']));print(v['file'],v['state'][:3],b.getbbox(),sum(1 for p in b.getdata() if any(p)))
 else:out.paste(im.resize((300,169)),(i%4*300,i//4*169))
out.save(A/'kontak.jpg',quality=90)
v={}
for f in R('berkas'):
 if f.endswith(('.mp4','.wav','.mp3')):
  v[f]=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration,nb_frames,sample_rate','-of','json',f]))['streams']
  if f.endswith('.mp4') and 'cache/' not in f:
   print(f,v[f]);sp.run(['ffmpeg','-loglevel','error','-ss',str(float(v[f][0]['duration'])*.43),'-i',f,'-frames:v','1','-vf','scale=640:-2',str(A/('video'+str(len(v))+'.jpg'))])
(A/'probe.json').write_text(json.dumps(v,indent=1),'utf8')
