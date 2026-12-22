const fs=require('fs'),assert=require('node:assert/strict'),hash=f=>require('crypto').createHash('sha256').update(fs.readFileSync(f)).digest('hex')
require('./hasil-aktif.cjs')
let d=JSON.parse(fs.readFileSync('ringkas.js','utf8').slice(5,-1)),[a,b]=d.periods,[s,t]=d.sessions
const dur=x=>Math.floor(Math.round(x)/60)+' menit '+Math.round(x)%60+' detik',num=x=>x.toLocaleString('id-ID',{maximumFractionDigits:2})
assert(d.completed===150&&b.frames===54000&&s.last===115&&t.first===116)
for(let f of ['putaran-pertama.mp4','putaran-aktif.mp4','../../audit-tahap-01-5/kota-v5.mp4'])assert.equal(hash(f),d.baseline)
for(let z of [a,b])assert(z.mux.packets===z.frames&&z.mux.identical)
const report=`# Ketahanan render Kota di Tepi Sungai V5

[Dashboard](index.html) · [MP4 uji](putaran-pertama.mp4) · [Data akhir](hasil-150.json)

## Keputusan

Gunakan ekspor kanvas langsung untuk Kota V5. Pertahankan pengambilan halaman untuk Orbit dan Ledi-Geraru yang memerlukan lapisan teks di luar kanvas. Verifikasi setiap jenis adegan baru terhadap gambar acuannya sebelum memilih metode tercepat. Tanpa Blender dan Charon.

## Hasil render ulang nyata

|Durasi video kumulatif|Frame diverifikasi|Waktu aktif|Rata-rata per 12 detik|Puncak RAM teramati|
|---|---:|---:|---:|---:|
${d.periods.map(x=>'|'+x.seconds/60+' menit|'+num(x.frames)+'|'+dur(x.wall)+'|'+num(x.secPerShot.mean)+' dtk|'+num(x.workingSetMiB.max/1024)+' GiB|').join('\n')}

Seluruh 150 putaran menggambar ulang dan mengodekan masing-masing 360 frame 1920 × 1080 pada 30 fps. Waktu aktif dihitung dari awal putaran pertama sampai pemeriksaan terakhir pada setiap sesi, termasuk pergantian encoder. Tidak mencakup inisialisasi browser, masa jeda, dan uji perakitan terpisah. Titik 15 menit masuk dalam total 30 menit.

- Sesi pertama mencakup putaran 1–115 atau 23 menit video dalam ${dur(s.seconds)}.
- Jeda antarsesi ${dur(d.pauseSeconds)}. Checkpoint dan SHA-256 klip diperiksa sebelum melanjutkan.
- Sesi kedua mencakup putaran 116–150 atau 7 menit dalam ${dur(t.seconds)}.
- Rata-rata tiga menit video pertama ${num(d.windows[0].seconds)} detik per putaran dan tiga menit terakhir ${num(d.windows.at(-1).seconds)} detik. Gunakan biaya berkelanjutan untuk memperkirakan waktu, dengan mempertimbangkan aktivitas lain di komputer.

[Log render](daya.jsonl) memuat jumlah ketidakcocokan hash JPEG setiap putaran, status konteks WebGL dan hash MP4. Semua frame cocok dengan 360 JPEG acuan yang diambil langsung dari kanvas. Seluruh 150 hasil MP4 identik dengan V5 asli, termasuk sesudah jeda. SHA-256 acuan ${d.baseline}. Hanya klip pertama dan terakhir yang disimpan dari uji ketahanan untuk menghemat ruang.

## Memori

[Log Windows](memori.jsonl) mencakup ${b.samples} pengukuran sampai akhir render, kira-kira sekali setiap 30 detik. Total working set proses Node, Chrome, anak langsung dan FFmpeg bisa menghitung ulang halaman bersama. Puncak sesaat bisa terlewat. RAM bebas terendah yang diamati ${num(b.minFreeGiB)} GiB. Median memori privat sesi pertama ${num(s.privateMiB.p50)} MiB dan sesi kedua ${num(t.privateMiB.p50)} MiB. Memori proses GPU bukan ukuran VRAM. Suhu dan frekuensi perangkat tidak diukur.

## Perbandingan metode dan encoding

- [Pengambilan gambar](profil.json) memerlukan 21,12 detik lewat kanvas dan 21,43 detik lewat aliran halaman ditambah 2,81 detik kalibrasi untuk 360 frame. Tidak ada JPEG aliran yang identik. [Perbandingan piksel](psnr.log) memberi PSNR rata-rata 47,59 dB. Perbedaan tampak di sekitar dedaunan pada gambar selisih. Penyebab pastinya belum diisolasi.
- [Uji encoder](enkode.json) memakai H.264 libx264 veryfast CRF 17, 4 thread encoder, BT.709, yuv420p. Pengaturan standar 5,71 detik. Dua variasi thread 5,83 dan 5,88 detik, semua identik. Satu percobaan per pengaturan belum cukup untuk menyimpulkan selisih kecil itu konsisten.
- [Cache klip](blok.cjs) memeriksa urutan hash input, fps, versi alat, parameter dan hash hasil. [Tiga penggunaan ulang](ulang-1797901933388.json) memerlukan 0,33–0,35 detik setelah pengisian pertama 8,51 detik. Penghematan ini hanya berlaku ketika input klip tidak berubah. Uji ketahanan tidak memakai cache klip.

## Perakitan dan batas kesimpulan

[Perakitan 15 menit](mux-75.json) dan [30 menit](mux-150.json) mengalirkan fragmented MP4 langsung ke FFprobe dengan menyalin klip pertama berulang. Semua paket H.264, selang dan urutan PTS serta DTS cocok setelah memperhitungkan offset awal 1.024 tick pada skala 15.360 tick per detik. Berkas panjang tidak disimpan. [Kode pemeriksaan](rakit.cjs).

Komputer ini berhasil memproses total 30 menit visual berulang dalam dua sesi. Uji tidak membuktikan render kontinu 30 menit dalam satu sesi, pergantian banyak aset, encoding tunggal sepanjang episode, sinkronisasi audio atau kinerja 4K. Berikutnya uji pergantian adegan yang menggabungkan WebGL, foto dan lapisan HTML dengan pemeriksaan penggunaan memori setelah pelepasan aset.
`
fs.writeFileSync('laporan.md',report)

