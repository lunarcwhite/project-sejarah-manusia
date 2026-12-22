from pathlib import Path as P
import json,re
A=P('audit-tahap-01')
def edit(f,old,new):
 p=A/f;s=p.read_text('utf8');p.write_text(s.replace(old,new),'utf8')
for f in ('js.cjs','parser.cjs'):
 edit(f,'line:offset+n.loc.start.line','line:offset+id.loc.start.line')
 edit(f,'try{\nlet t=parser.parse',"if(src.trim().startsWith('{\"imports\"'))continue;\ntry{\nlet t=parser.parse")
for f in ('js.json','function-catalog.json','indeks-lengkap.json'):
 data=json.loads((A/f).read_text('utf8'))
 for x in data:
  if x['file'].endswith('kit.tsx') and x['name']=='Print':
   x['line']=76
   if 'definition' in x:x['definition']=P(x['file']).read_text('utf8').splitlines()[75]
  if f!='function-catalog.json':continue
  n=x['name'];k=x['file'];i=x['line']
  if k.endswith('html') and '/' not in k:
   x['visual']={'Jejak-Pertama':'Acuan komposisi dan hierarki','Orbit-Afrika':'Setara pada orbit, buffer bergantung ukuran layar','Turkana-Purba':'Mendekati, kabut terlalu dominan','Batu-dan-Serpih':'Jauh untuk kontak realistis','Ledi-Geraru':'Setara untuk anotasi, penemuan perlu bayangan lebih baik','Melampaui-Afrika':'Setara pada relief, gerak kamera perlu diikat ke rute','Dunia-Para-Manusia':'Mendekati, label pohon tipis','Dunia-Zaman-Es':'Setara pada Sunda, masker es ilustratif','Revolusi-Kognitif':'Mendekati hanya sebagai diagram','Revolusi-Pertanian':'Gerak hidup masih jauh dari acuan','Lahirnya-Peradaban':'Mendekati pada rute niaga'}[k[:-5]]+' · penilaian tingkat adegan'
   if x['kind']=='GLSL':
    l=P(k).read_text('utf8').splitlines()
    x['dependencies']='WebGL2 · '+', '.join(z.strip()[:100] for z in l[:i] if z.strip().startswith('uniform '))
    x['example']='Shader main dipanggil GPU melalui '+next((str(j)+' · '+z.strip()[:190] for j,z in enumerate(l,1) if 'gl.drawArrays' in z),'draw')
  if x['name']=='sample' and k.endswith('board_map_motion.py'):x['output']='Pasangan koordinat terinterpolasi dan indeks ruas'
  if k.endswith('data.py') and n.startswith('from_'):x['output']='Record nama, rentang umur, cincin luar, presisi, sumber, lisensi, jenis dan catatan'
  if n=='pick':x['output']='Umur snapshot dalam tahun relatif'
  if k.endswith('visual.py') and n=='render':x['output']='Path MP4 dalam cache adegan'
  if k.endswith('visual.py') and n=='frame_source':x['output']='Fungsi lokal draw_frame(t) beserta close dan sampel kamera'
  if n=='render_clip':x['output']='MP4 H.264 bisu melalui pipa FFmpeg'
  if n=='render_frame':x['output']='Gambar PIL RGB berasio 16:9'
  if n=='view_at':x['output']='Dua batas jendela waktu relatif'
  if n=='apply_25d_camera':x['limit']='Ukuran default 720 × 1280. Ubah ke lanskap dan hindari tepi kosong'
  if 'fetch_historical_map.py' in k and n=='select_snapshot':x['output']='Tahun dan nama berkas yang lolos validasi'
  if n=='normalize' and k.endswith('package.py'):x['output']='Rantai filter loudnorm lintasan kedua, atau anull jika senyap'
  if n=='prepare' and k.endswith('sound.py'):x['output']='Daftar masalah serta perubahan token adegan'
  if n=='frame_at':x['limit']='FPS diimpor ke scene.py. Pastikan jam worker ikut berubah ketika format diubah'
  if n=='configure' and k.endswith('stage.py'):x['limit']='Nilai 60 tertanam. Jadikan fps input eksplisit dan kosongkan cache terkait'
  if n=='main' and k.endswith('render_env3d.py'):x['limit']='Jangan jalankan apa adanya. launch_cdp baris 64 menghentikan semua proses chromium pada sistem yang mendukung pkill'
 (A/f).write_text(json.dumps(data,indent=1,ensure_ascii=False),'utf8')
edit('dashboard.py',"if x['kind']=='GLSL':x['example']='Shader GLSL dijalankan oleh pipeline WebGL. Lihat inisialisasi dan draw pada file yang sama.'","if x['kind']=='GLSL':continue")
edit('laporan.py','[Kelas](kelas.json). Hash','[Kelas](kelas.json) · [Dimensi gambar dan struktur data](metadata-aset.json) · [Verifikasi akhir](verifikasi.json). Hash')
edit('laporan.py','|Dalam|','|Kedalaman|')
edit('panel.tpl',"74% center/cover","65% center/auto 142%")
edit('panel.tpl',"0% 45% / cover","24% 45% / 124% auto")
edit('panel.tpl',"@media(max-width:920px){","@media(max-width:920px){.hero{background-size:cover}")
edit('panel.tpl'," · Bukti kode dan sampel visual"," · <a href='verifikasi.json'>Verifikasi</a> · Bukti kode dan sampel visual")
edit('panel.tpl',"Audit lokal · <a href='verifikasi.json'>Verifikasi</a>","Audit lokal · <a href='verifikasi.json'>Verifikasi</a>")
edit('00-ringkasan-eksekutif.md','Batas verifikasi mencakup','[Log integritas dan tautan](verifikasi.json) · [Uji dashboard](panel-test.json) · [Tampilan desktop](dashboard-1280.jpg) · [Tampilan ponsel](dashboard-390.jpg)\\n\\nBatas verifikasi mencakup'.replace('\\n','\n'))

