from pathlib import Path as P
import json,re
A=P('audit-tahap-01')
def edit(f,old,new):
 p=A/f;s=p.read_text('utf8')
 if old not in s:print('skip',f,old[:55]);return
 p.write_text(s.replace(old,new),'utf8')
edit('panel.tpl',"#081013 1%,#081013f0 24%,#08101300 80%),url('Orbit-Afrika-2.jpg') 79% 48% / cover","#081013 0%,#081013fa 41%,#0810134d 67%,#08101300 85%),url('Orbit-Afrika-14.jpg') 0% 45% / cover")
edit('panel.tpl',"#07131988,#071319f7),url('Orbit-Afrika-2.jpg')","#071319a6,#071319f7),url('Orbit-Afrika-14.jpg')")
edit('panel.tpl','nav{flex-wrap:nowrap;overflow:auto}nav button{white-space:nowrap}',"nav{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}nav button{font-size:12px;padding:7px 3px;background:#142127}")
edit('panel.tpl',"if(i==1)s=head", """if(i==0)s+='<section class=card style="margin-top:24px"><small>Uji isolasi · Ledi-Geraru · 29 dtk</small><h3>Apa yang hilang saat hanya satu kanvas direkam?</h3><p>Judul berada di HTML. Lima penanda gigi ada di kanvas kedua. Klik gambar untuk melihat ukuran asli.</p><div class=shots>'+['Komposisi utuh','Tanpa lapisan HTML','Hanya kanvas utama'].map((v,k)=>'<figure><a href="lapisan-'+k+'.png"><img src="lapisan-'+k+'.png" alt="'+v+'"></a><figcaption>'+v+'</figcaption></figure>').join('')+'</div></section>'
if(i==1)s=head""")
edit('panel.tpl','{E,V,D,C,N,T,M,G}', '{E,V,D,C,N,T,M,G,I}')
edit('panel.tpl',"+btn('Lihat kebutuhan CREATE','go(5)')","""+btn('Lihat kebutuhan CREATE','go(5)')+' '+btn('Telusuri seluruh indeks','allSymbols()')""")
edit('panel.tpl','function lookup(k,c=-1)',"""function allSymbols(){
$('page').innerHTML=btn('← Kembali ke katalog','go(2)')+head('Indeks 2.019 deklarasi dan kandidat','Termasuk UI, tes, fungsi bersarang dan salinan. Triase simbol pendukung bersifat mekanis. Tampilkan 120 hasil pertama per halaman.')+'<input id=term type=search placeholder="Cari nama atau path" oninput="browse()"><div id=matches></div>';browse();window.scrollTo(0,0)}
function browse(start=0){let q=$('term').value.toLowerCase(),v=I.filter(x=>x.join(' ').toLowerCase().includes(q));$('matches').innerHTML='<p>'+v.length+' hasil</p>'+(start?btn('Sebelumnya','browse('+(start-120)+')'):'')+(v.length>start+120?btn('Berikutnya','browse('+(start+120)+')'):'')+'<div class=wrap><table><tr><th>Nama</th><th>Sumber</th><th>Kelompok</th><th>Tindakan</th></tr>'+v.slice(start,start+120).map(([n,f,l,k,a])=>'<tr><td>'+esc(n)+'</td><td><a href="../'+f+'#L'+l+'">'+esc(f)+' · '+l+'</a></td><td>'+k+'</td><td>'+a+'</td></tr>').join('')+'</table></div>'}
function lookup(k,c=-1)""")
edit('panel.tpl','<div class=filters>',"""<div class=rail>'+btn('Telusuri 2.019 simbol','allSymbols()')+btn('Kebutuhan CREATE','go(5)')+'</div><div class=filters>""")
edit('dashboard.py','payload=dict(E=E','payload=dict(I=[[fname(x),x["file"],x["line"],x["scope"],x["action"]] for x in B],E=E')
edit('laporan.py','## Pembanding lain','''## Uji isolasi gambar 03 di detik 29

![Atas lengkap, tengah tanpa DOM, bawah hanya WebGL](lapisan.jpg)

Tangkapan area film pada posisi identik. [Utuh](lapisan-0.png) memuat judul dan lima indikator. Saat .layer disembunyikan sementara di browser, [judul menghilang](lapisan-1.png). Saat #air juga disembunyikan, [semua penanda ikut hilang](lapisan-2.png). Ini uji isolasi lapisan di memori, tanpa menulis ulang HTML atau mengenkode film. Bandingkan dengan sumber Ledi-Geraru.html:6 dan 81–103.

## Pembanding lain''')
edit('06-audit-kesiapan-produksi.md','1. Untuk Jejak','[Uji isolasi aktual](lapisan.jpg) di detik 29 Ledi-Geraru menunjukkan judul hilang tanpa DOM dan kelima penanda hilang tanpa air. Komposisi penuh menjadi referensi ekspor.\\n\\n1. Untuk Jejak'.replace('\\n','\n'))
edit('00-ringkasan-eksekutif.md','Ekspor satu kanvas bisa kehilangan teks.','[Uji lapisan](lapisan.jpg) memperlihatkan bahwa kanvas utama saja kehilangan judul dan kelima penanda gigi.')
edit('cek-panel.cjs',"let img=(await call","let img=(await call")
edit('cek-panel.cjs',"await sleep(350)","await ev('go(0)');await sleep(430)")
edit('cek-panel.cjs',"reset:'go(0)", """indexAll:'go(2);allSymbols();$("term").value="L_marker";browse();$("matches").innerText.slice(0,62)',
reset:'go(0)""")
edit('uji.cjs',"await call('Browser.close',{},null)","chrome.stdio[3].end();setTimeout(()=>process.exit(),600)")
edit('laporan.py','Hasil dalam kelompok fungsi ini berupa ','Keluaran modul — ')
edit('laporan.py','Satu entri berarti','Keterangan mekanisme dan keluaran bersama berlaku untuk satu keluarga fungsi. Satu entri berarti')
edit('laporan.py','Batang sejaman','Batang sezaman')
edit('visual.txt','Batang sejaman','Batang sezaman')
edit('visual.txt','ruang label','ruang label')
edit('engine.txt','Tersedia SSAA','Tersedia SSAA')
edit('panel.tpl','Katalog fungsi','Katalog fungsi')

edit('js.cjs',"let raw=fs.readFileSync(file,'utf8').replace(/[A-Za-z0-9+/]{1200,}={0,2}/g,\"DATA\")","let raw=fs.readFileSync(file,'utf8').replace(/[A-Za-z0-9+/]+/g,t=>t.length>=1200?'DATA':t)")



