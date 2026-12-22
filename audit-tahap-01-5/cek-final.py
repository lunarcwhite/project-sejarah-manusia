from pathlib import Path
import json,subprocess as sp,hashlib,statistics
from PIL import Image,ImageChops,ImageStat
R=lambda n:json.loads(Path(n+'.json').read_text('utf8'))
stats={}
out=Image.new('RGB',(960,540))
for i,k in enumerate(['gerabah','kota','batu']):
 p=Path(k+('.mp4' if i==1 else '-v2.mp4'))
 v=json.loads(sp.check_output(['ffprobe','-v','error','-count_frames','-show_entries','stream=codec_name,width,height,duration,nb_read_frames,r_frame_rate,pix_fmt,color_space','-of','json',str(p)]))['streams'][0]
 v['bytes']=p.stat().st_size
 assert int(v['nb_read_frames'])==360 and v['width']==1920 and v['height']==1080
 stats[k]=v
 for j,t in enumerate([.15,6,11.8] if i!=2 else [2.6,4.5,10]):
  img=k+'-s'+str(j)+'.jpg'
  sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(t),'-i',str(p),'-frames:v','1','-vf','scale=800:450','-q:v','2',img],check=True)
  out.paste(Image.open(img).resize((320,180)),(320*j,180*i))
out.save('ringkas.jpg',quality=93)
for v in [186,188]:
 d=ImageChops.difference(Image.open('geo170.png').convert('RGB'),Image.open('geo%d.png'%v).convert('RGB'))
 stats[str(v)]=ImageStat.Stat(d).mean
print(stats)
Path('cek.json').write_text(json.dumps(stats,indent=1))

