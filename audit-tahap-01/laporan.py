from pathlib import Path as P
import json,collections as c,statistics,re,html
A=P('audit-tahap-01')
def read(n):return (A/n).read_text('utf8')
def R(n):return json.loads(read(n+'.json'))
def rows(n):return [x.split('|') for x in read(n+'.txt').splitlines() if x]
def put(n,s):(A/n).write_text(s,'utf8')
def table(h,v):return '\n|'+h+'|\n|'+'---|'*(h.count('|')+1)+'\n'+''.join('|'+ '|'.join(str(z).replace('|','&#124;').replace('\n',' ') for z in a)+'|\n' for a in v)+'\n'
E=rows('engine');V=rows('visual');D=R('function-catalog');F=R('berkas');B=R('indeks-lengkap');C=R('kategori')[1:];L=R('uji');G=R('galeri')
names=[x['file'].rsplit('-',1)[0] for x in L[::4]]
def fname(x):return (x['class']+'.' if x['class'] else '')+x['name']
def link(x):return '['+x['file']+':'+str(x['line'])+'](../'+x['file']+'#L'+str(x['line'])+')'
def code(s):return '`'+s.replace('`','′').replace('\n',' ')+'`'
s='# 01 · Apa yang tersedia\n\nInventaris rekursif sebelum audit mencakup 143 direktori dan 811 berkas, 563.902.901 byte. [Daftar file, ukuran, SHA-256](berkas.json) · [Direktori](folder.json) · [Indeks teks dan heading](teks.json) · [Impor Python](impor.json) · [Kelas](kelas.json) · [Dimensi gambar dan struktur data](metadata-aset.json) · [Verifikasi akhir](verifikasi.json). Hash meliputi biner, termasuk 43 berkas pyc yang tidak dihitung sebagai sumber. Pemeriksaan semantik dipusatkan pada jalur produksi. Tidak setiap aset ditonton penuh.\n\n'
s+=table('Lokasi|Berkas|MiB|Definisi terindeks|Fungsi utama',[[k,sum(f.startswith(k+'/') for f in F),round(sum(v[0] for f,v in F.items() if f.startswith(k+'/'))/1048576,2),sum(x['engine']==k for x in B),sum(x['engine']==k for x in D)] for k in [e[0] for e in E]+['hasil']])
for k,n,r,stack,io,cam,a,src in E:
 s+=f'## {n} · {r}\n\n[{k}](../{k}/) · [Sumber kunci](../{k}/{src})\n\n{stack}\n\n{io}\n\n{cam}\n\n{a}\n\n'
s+='''## Sebelas film web mandiri

Masing-masing menerima waktu lokal dalam detik, aset base64, kontrol seek dan musik MPEG. Hasil langsung adalah tampilan browser. Jejak memakai currentTime audio dari objek JS. Sepuluh lainnya memakai audio dan tick. Tidak ada penghasil MP4 dalam film. Lihat [katalog](02-katalog-fungsi-animasi.md), [visual](05-evaluasi-kualitas-visual.md), [catatan sumber asli](catatan.json) dan [sematan](sematan.json). Evaluasi-10-Prototipe.html adalah galeri lama, terpisah dari uji baru.
'''
s+=table('Demo|Detik|Renderer|Kamera dan fungsi|Keputusan',[[f'[{n}](../{n}.html)',[72,34,38,46,54,58,72,72,72,72,72][i],'WebGL2 + DOM'+(' + air' if i!=1 else '') if i in [1,2,3,4,5,7] else 'Canvas 2D + UI HTML',['Mercator dan potret','Ray-sphere dan orbit','Mesh miring dan sabana','Foto dua arah dan pin','Model batu berpose','Mercator dan lintasan','Diagram serta profil','Globe dan ambang laut','Gelombang dan sungai','Desa dan populasi','Kota, wilayah dan niaga'][i],V[i][4]] for i,n in enumerate(names)])
s+='''## Skill, contoh dan bukti keluaran

Tiga belas SKILL.md mengatur prosedur kerja. Pada empat versi YouTube, arahan pemilihan shot dan penguncian bab memerlukan agen yang menjalankannya. Lima skill Dossier membagi penulisan, aturan visual, toolkit, persiapan suara dan pipeline. GeoStory memakai master prompt dan docs/SPEC.md. Hanya kode, komponen dan CLI yang mendapat status implementasi. Kemampuan meriset, mengarang naskah atau memilih shot otomatis dari brief bebas tidak terbukti hanya dari instruksi tersebut.
'''
s+=table('Panduan|Peran yang dapat ditelusuri',[[f'[{k}](../{k})',next((e[2] for e in E if e[0]==k.split('/')[0]),'') if '.claude' not in k else {'dossier-script':'Tahapan ide hingga shot list, editorial','dossier-style':'Aturan rupa, lihat tokens.ts','dossier-pipeline':'Build dan QA, lihat tools/render_long.sh','dossier-voice-sync':'Trim dan alignment, lihat tools/voice','dossier-creative-toolkit':'Resep props, lihat kit.tsx'}[k.split('/')[-2]]] for k in F if k.endswith('SKILL.md')])
s+='\nEmpat galeri menyimpan 232 pilihan dan contoh spec dalam [galeri.json](galeri.json). Pemutar menampilkan klip yang telah dirender. Beberapa sematan melayani satu contoh. Jumlah pilihan tidak dihitung sebagai fungsi. Folder hasil berisi 355 artefak seperti contoh Kabel Atlantik, proyek Sawit, laporan QA dan kredit audio. Tiga Markdown root memuat ide dan catatan keterbatasan, bukan renderer. Tidak ditemukan izin umum yang jelas untuk membagikan seluruh kode atau aset. Periksa per komponen di [07](07-audit-dataset-dan-lisensi.md).\n'
put('01-inventaris-engine.md',s)
s='''# 02 · Katalog fungsi animasi dan produksi

230 definisi pilihan di 28 kategori memiliki rekomendasi teknis. [JSON utama](function-catalog.json) · [Indeks lebih luas](indeks-lengkap.json) · [Contoh konfigurasi demo](galeri.json). Keterangan mekanisme dan keluaran bersama berlaku untuk satu keluarga fungsi. Satu entri berarti deklarasi pada lokasi tertentu. Salinan di file lain tetap dihitung sebagai deklarasi. Fungsi internal perlu konteks modulnya. Contoh dengan nomor baris adalah petikan lokasi pemakaian di file yang sama, bisa terpotong. Pola pemakaian menjelaskan tanda tangan dan belum tentu dapat dipanggil dari luar. Parameter shader juga berasal dari uniform dan sampler. Dependensi Python mencakup impor file, termasuk bawaan dan impor lokal.

Lingkup lebih luas berisi 1.389 def Python dari AST, 556 fungsi atau metode bernama JS/TS dari Babel dan 74 kandidat shader dari pola deklarasi GLSL. Konten base64 panjang disingkat dalam memori sebelum parsing JS. Import map page.html berupa JSON. Indeks mencakup alat, UI, tes, fungsi bersarang dan salinan. Callback anonim, isi string selain pola shader, perintah shell dan skrip top-level tidak dihitung sebagai fungsi terpisah. Angka 2.019 tidak menunjukkan jumlah efek unik. [Kelas](kelas.json) dan [potongan panggilan Python](panggilan.json) membantu penelusuran.
'''
for i,cat in enumerate(C,1):
 s+=f'\n## {i:02} · {cat}\n'
 for x in D:
  if x['category']!=cat:continue
  s+='\n### '+code(fname(x)+'('+x['args']+')')+' · '+x['action']+' '+x['priority']+'\n\n'+link(x)+' · '+x['engine']+' · '+x['kind']+'\n\n'+x['mechanism']+'. Keluaran modul — '+x['output']+'. '+x['implementation']+'. '+x['limit']+'.\n\nDependensi modul — '+x['dependencies']+'. Visual — '+x['visual']+'.\n\nContoh — '+code(x['example'])+'\n'
put('02-katalog-fungsi-animasi.md',s)
acts='REUSE MERGE REFACTOR IMPROVE REBUILD DEPRECATE'.split()
s='# 03 · Keputusan per fungsi\n\nREUSE berarti adaptasi ringan, MERGE menyatukan implementasi, REFACTOR memisahkan konteks, IMPROVE menaikkan mutu, REBUILD mengganti metode dan DEPRECATE menghentikan pemilihan untuk produksi baru. CREATE hanya untuk [kesenjangan PROPOSED](08-gap-analysis.md). Tidak ada penghapusan.\n\n'
s+=table('Kategori|'+'|'.join(acts),[[cat,*[sum(x['action']==a and (cat=='Total' or x['category']==cat) for x in D) for a in acts]] for cat in C+['Total']])
s+='Untuk 1.789 simbol di luar seleksi, [indeks](indeks-lengkap.json) memberi triase mekanis terpisah. Definisi tertimpa atau salinan YDS lama mendapat DEPRECATE, kemiripan definisi mendapat MERGE, sisanya REFACTOR untuk isolasi jika dibutuhkan. Ini petunjuk penelusuran, bukan persetujuan mengganti fungsi, khususnya tes dan helper.\n'
for a in acts:s+='\n## '+a+'\n'+table('Definisi|Prioritas|Lokasi|Alasan atau syarat',[[fname(x),x['priority'],link(x),x['limit']] for x in D if x['action']==a])
put('03-matriks-reuse-merge-refactor.md',s)
s='''# 05 · Penilaian visual independen

Chrome headless, 1280 × 720, DPR 1, pembukaan lokal. Penggeser waktu menerima event input pada tiga detik pilihan evaluasi lama, lalu posisi pertama diulang. Tangkapan baru JPEG kualitas 86 memuat UI agar batas komposit terlihat. [Log ukuran, respons dan kesalahan](uji.json). Semua 44 sampel melaporkan ready, tanpa exception yang terekam. Sepuluh perbandingan awal dan ulang identik setelah dekode JPEG. Jejak berbeda 49 piksel dalam kotak 8 × 8. Ini belum membuktikan determinisme buffer mentah. Respons yang diukur hanya dispatch sinkron, tanpa menunggu GPU atau encoder.

![Perbandingan baru, acuan lalu 01–10](kontak.jpg)

Skala ordinal 1–5 untuk sutradara. Nilai 5 mendekati atau menyamai acuan dalam aspek terkait, 3 dapat dipahami dengan revisi, 1 menghambat pemakaian. Gerak dinilai dari rumus dan perubahan antarposisi. Sains menilai kejujuran penyajian dan catatan, bukan verifikasi setiap klaim. Durasi event pertama pada tiga posisi diringkas dengan median dalam ms, bukan fps.
'''
s+=table('Film|Sinematik|Komposisi|Kamera|Kedalaman|Cahaya|Tekstur|Gerak|Informasi|Sains|Konsistensi|Pakai ulang|ms',[[n,*V[i][2][:11],round(statistics.median(x['state'][1] for x in L[i*4:i*4+3]),2)] for i,n in enumerate(names)])
s+='''## Mengapa Jejak bekerja

Canvas internal 1920 × 1080. Warna dasar teks #f8edda dan aksen #efbf7a. caption pada baris 45 menempatkan 39 px di y 935 di atas gradasi. air memakai 240 partikel dengan seed tetap, kecepatan berbeda dan komposit screen. Grain dari prep bergerak diskret dengan alpha 0,038. Potret dan cabang bertumpang tindih pada 5,9–6,9 detik. Pada 28–29 dan 50–51 detik, peta baru mengambil alih. Gerak mengikuti perubahan skala informasi. Latar AI pada awal dan akhir perlu dibatasi. Ketika fokus bergeser ke bukti, gunakan foto bersumber. Musik instrumental tertanam. Tidak ada stem terpisah yang terbukti dalam pemutar.

Perbedaan dengan evaluasi awal terutama pada batas modul. 05 memperlihatkan rute dengan baik tetapi kamera tidak mengikuti panjang jalur. 06 layak untuk perbandingan, pohonnya perlu revisi. 07 siap sebagai demonstrasi ambang air. 04 tetap berguna sebagai diagram. Keputusan visual tidak meluluskan lisensi atau ekspor.
'''
for i,n in enumerate(names):
 level,t,_,a,b=V[i];s+=f'\n## {i:02} · [{n}](../{n}.html) · {level}\n\n{a}\n\n{b}\n\n'+ ' · '.join(f'[{u} dtk]({n}-{u}.jpg)' for u in t.split(','))+'\n'
s+='''
## Uji isolasi gambar 03 di detik 29

![Atas lengkap, tengah tanpa DOM, bawah hanya WebGL](lapisan.jpg)

Tangkapan area film pada posisi identik. [Utuh](lapisan-0.png) memuat judul dan lima indikator. Saat .layer disembunyikan sementara di browser, [judul menghilang](lapisan-1.png). Saat #air juga disembunyikan, [semua penanda ikut hilang](lapisan-2.png). Ini uji isolasi lapisan di memori, tanpa menulis ulang HTML atau mengenkode film. Bandingkan dengan sumber Ledi-Geraru.html:6 dan 81–103.

## Pembanding lain

![Galeri dan render Python](lain.jpg)

Baris 1–4 memuat klip pertama, tengah dan terakhir dari GeoStory, Historical Map, Nalarka dan Terekam pada 1,5 detik. GeoStory menonjolkan kontras pulau dan pendar tetapi warna jenuh. Historical Map mengandalkan figur kartun vertikal yang jauh dari target. Tekstur kertas Nalarka kuat, sementara mobil tampil datar. Terekam memperlihatkan ragam gaya dari diagram terang hingga relief gelap. Adopsi infrastrukturnya perlu profil visual baru.

Baris 5 memuat demo MP4 root dan dua video sejarah-manusia pada 43% durasi. Baris 6 memperlihatkan Kabel Atlantik V3 dan hasil uji Python 4K yang diperkecil. Linimasa serta situs terbaca sebagai sisipan informatif, dengan ruang untuk perbaikan hierarki dan detail medan. Dossier dan empat versi YouTube belum mendapat uji render langsung. Penilaian estetika audio, kestabilan pemutaran kontinu dan performa GPU lintas perangkat masih terbuka.
'''
put('05-evaluasi-kualitas-visual.md',s)
