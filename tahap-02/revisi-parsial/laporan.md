# 2.3 · Revisi otomatis dan render parsial

> Catatan uji pertama. Lihat [integrasi tiga transisi](tiga/laporan.md) dan [koreksi akhir yang disetujui](tiga/kontinu/laporan.md). Media tersedia lokal.

[Evaluasi lokal](index.html) · [Demo sinkron 13 detik](banding.mp4) · [Pemantau](progres.html) · [Film 86 detik](uji-20261222-151550/sesudah.mp4) · [Sumber](../transisi/sinematik.mp4)

## Keputusan yang perlu ditinjau

Uji hanya mengintegrasikan [demo 02 V2](../fondasi-transisi/tanda-v2.mp4) ke salinan film. Pusat 00:24,500 sesuai studi lama. Perpindahan fokus dari detik 3,45 sampai 6,55 klip tetap utuh. Cincin pada gigi dan peta menyambung gagasan secara grafis. Gambar tidak menetapkan rute migrasi fosil. Orbit dan kabut tetap terpisah. Belum ada persetujuan artistik untuk dua peredupan baru.

- Pada 19,5–20,5 detik, versi larut memperlihatkan angka lama di dekat label baru. Versi yang ditampilkan meredupkan gambar sebelum judul detail gigi muncul.
- Pada 22,95–26,05 detik, periksa perubahan fokus dan keterbacaan penanda. Puncak selisih piksel turun dari 4,645 ke 2,954.
- Pada 27,7–29,5 detik, peta meredup dan kembali dengan posisi kamera dan judul film lama. Jeda ini terlihat. Puncak perubahan keluar turun dari 6,079 pada peredupan 36 frame menjadi 4,399 pada 54 frame. Film 2.2 di area itu hanya 1,910. Puncak saat masuk naik dari 0,411 ke 2,532. Peredupan menghindari judul bertumpuk tetapi menambah dua jeda.

Ukuran memakai nilai terbesar dari rata-rata selisih absolut antargambar abu-abu 160 × 90 pada skala 0–255. Jendela keluar mengikuti durasi masing-masing efek ditambah tiga frame tiap sisi. Tidak ada pasangan identik pada resolusi ukur dalam 390 frame tinjauan akhir.

## Hasil pengujian lokal

| Perubahan | Render komposisi | Encoding H.264 | Penyambungan dan cek konfigurasi | Paket dan frame identik di luar blok |
|---|---:|---:|---:|---:|
| [Film 2.2 ke redup 36](uji-20261222-151403/qc.json) | 300 f · 33,65 dtk | 500 f · 20,60 dtk | 1,34 dtk | 2.080 / 2.580 |
| [Redup 36 ke redup 54](uji-20261222-151550/qc.json) | 54 f · 24,72 dtk | 250 f · 10,79 dtk | 0,94 dtk | 2.330 / 2.580 |

Waktu komposisi mencakup dekode, konversi warna dan penulisan YUV. Encoding mencakup pembacaan masukan dan pengodean blok. Penyalinan blok, validasi cache, QC, percobaan sebelumnya dan produksi demo berdampingan di luar kedua angka tersebut. Efek peredupan dihitung per piksel dan masih mahal. Satu pengukuran per versi. Tidak ada pembanding render penuh dengan setelan sama.

## Alur otomatis

[Mesin](mesin.py) menerima timestamp MM:SS.mmm, dibulatkan ke frame terdekat. Pengujian dibatasi pada S03 ke S04 di 24–25 detik dengan sumber yang dikunci SHA-256. Masukan memakai film H.264 dan demo jadi, sehingga blok yang dikodekan kembali mengalami kompresi generasi tambahan. Sumber demo rentang penuh BT.601 dikonversi ke rentang video BT.709. Film asli tetap utuh. Tanpa audio, Blender atau Charon.

1. [Arahan pertama](redup.json) memetakan 10 detik ke frame 585–884. [Arahan lanjutan](revisi.json) hanya mengubah durasi keluar. Semua nomor mulai dari nol. Manifest menggunakan batas akhir eksklusif.
2. Film punya 11 kelompok gambar. Komposisi menyentuh dua kelompok pada 481–730 dan 731–980. Sebanyak 200 frame tambahan harus ikut melalui encoder karena dependensi H.264. Engine memeriksa konfigurasi codec sebelum concat tanpa konversi paket otomatis.
3. Kunci cache mempertimbangkan sumber, kode render dan encoder, versi FFmpeg, rentang, gaya serta hash bagian YUV yang dibaca setiap blok. Pada revisi kedua, frame 585–614 dan 615–830 diambil dari cache terverifikasi. Ujung baru 831–884 hanya berdampak pada blok 731–980.
4. [QC](periksa.py) memeriksa 2.580 PTS dan DTS, 1080p30, durasi, SHA-256 [paket dalam urutan dekode](uji-20261222-151550/paket.csv) dan [piksel dalam urutan presentasi](uji-20261222-151550/piksel.csv). CSV membandingkan tiap ekspor terhadap film asli. [Tes silang](tes.py) membandingkan kedua ekspor, memeriksa pemakaian cache serta lima penolakan arahan tidak valid.
5. [Uji Chrome](tes-ui.cjs) memeriksa empat posisi, pemutaran, jeda, langkah, lebar 390 piksel dan pemantau. Dua pemutar dapat bergeser saat perangkat sibuk. Demo satu video menyatukan 390 pasangan frame.

## Reproduksi untuk operator otomatis

Dari direktori ini gunakan Python 3.13 dengan FFmpeg dan FFprobe dalam PATH. Jalankan python mesin.py redup.json kemudian python mesin.py revisi.json. Cache valid dari uji lama akan digunakan jika tersedia, sehingga waktu dapat berubah. Setiap eksekusi membuat folder baru, sedangkan live.js dan data.js menampilkan status dan hasil terakhir. Jalankan satu proses produksi sekaligus. Jalankan python tes.py untuk memeriksa pasangan historis dan node tes-ui.cjs untuk dashboard. Klip perbandingan dan tabel riwayat merujuk uji yang tercatat di sini.

Percobaan terdahulu tetap disimpan lokal, termasuk percobaan yang terhenti akibat ekspresi warna dan spasi akhir keluaran FFprobe. Versi awal dengan CRF 12 mengubah sembilan paket keyframe tanpa perubahan piksel di luar blok. Dua versi terukur di tabel menggunakan CRF 15 dan konfigurasi yang sesuai sumber. Tidak ada penghapusan, pemindahan, pengarsipan, pengunggahan atau pencadangan media. Tahap 2.4 belum dimulai.
