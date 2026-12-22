# Tahap 2 · Pengujian 2 · Transisi dan konsistensi sinematik

[Dashboard perbandingan](index.html) · [Video revisi](sinematik.mp4) · [Video pembanding](../multi-scene/delapan-adegan.mp4) · [Acuan](../../Jejak-Pertama.html)

## Bahan dan keputusan

Pengujian menggunakan delapan adegan yang sama pada 1920 × 1080, 30 fps, H.264 BT.709 tanpa suara. MP4 pembanding diverifikasi terhadap hash pada QC sebelumnya. Komposisi menggunakan JPEG sumber dari cache yang hash-nya diperiksa, ditambah 156 frame tambahan dan 900 frame dari dua adegan yang digambar ulang, termasuk bagian peralihan. Ada total 2.796 gambar masukan. Tujuh tumpang tindih mengurangi 216 frame, sehingga durasi tetap 2.580 frame atau 86 detik. Setiap gambar hanya dikodekan ke H.264 pada komposisi akhir dari urutan JPEG. Tidak ada pengeditan pada sumber asli, integrasi Charon atau Blender.

Pada Jejak Pertama, fungsi scene menggunakan kurva smoothstep untuk pergantian sekitar satu detik. Judul memakai serif dan aksen krem #f8edda serta emas #efbf7a. [Gambar acuan](acuan.jpg) berasal dari waktu 10, 18, 33 dan 58 detik. Revisi memakai kurva serupa untuk lima perpaduan serta bagian peredupan. Vignette dan koreksi kontras ringan diterapkan pada Turkana dan Kota. Saturasi pada Turkana, migrasi dan kota dikurangi 5–6%. Dua adegan yang digambar ulang menggunakan warna teks acuan. Gambar asli tetap memiliki perbedaan gaya dan tingkat detail.

## Bukti kuantitatif

Puncak perubahan luma antargambar dari FFmpeg signalstats.YDIF, dihitung setelah gambar diperkecil menjadi 320 × 180. Rentang ukur mencakup masing-masing sambungan serta tiga frame di kedua sisinya. Angka ini membantu menemukan potongan mendadak. Peningkatan kualitas artistik tetap memerlukan penilaian manusia.

|Sambungan|Detik|Awal|Revisi|
|---|---:|---:|---:|
|Orbit → Turkana|8–9|54,65|3,70|
|Turkana → Ledi-Geraru|16–17|77,29|3,10|
|Fosil → Migrasi|24–25|43,79|4,16|
|Migrasi → Pohon|35–36|39,09|7,83|
|Linimasa → Sunda|49–50|24,95|1,37|
|Sunda → Kota|60–61.2|68,10|4,04|
|Kota → Akkad|71–72|50,47|2,46|

[Perbandingan tujuh sambungan](sambungan.jpg) dan [detail ritme](ritme.jpg) menempatkan video awal di kiri dan revisi di kanan. Jumlah frame dengan persentil ke-90 luma ≤22 pada video revisi adalah 0. Seluruh 2.580 waktu presentasi sesuai nomor frame dibagi 30 dalam toleransi satu mikrodetik. Profil encoder memakai x264 veryfast CRF 15. Revisi berukuran 172,31 MB dibanding 137,23 MB. Perubahan warna, isi dan kompresi membuat piksel kedua video berbeda.

## Temuan dan perbaikan

- Pada 42–44 detik, judul pohon memudar sepenuhnya sebelum linimasa muncul. Latar gelap berpartikel sengaja terlihat pada detik 43. Judul tidak bertumpuk.
- Kamera Akkad tidak berhenti pada detik 74–75. Puncak YDIF pada rentang 74,1–74,9 naik dari 0.025 ke 2.145. Judul periode berubah dengan fade di sekitar detik 77.
- Peredupan percobaan pertama menunjukkan garis horizontal. Render final menghindari register ekspresi bersama dan menggunakan fade terpisah untuk fosil serta campuran warna langsung untuk Sunda. Pemeriksaan lokal di sekitar baris 270, 540 dan 810 membandingkan rata-rata kanal per baris dengan dua baris berjarak 16 piksel. Pada sambungan ketiga puncak berubah dari 112,72 menjadi 3,03. Pada sambungan keenam berubah dari 114,91 menjadi 5,47. Ini diagnostik khusus lokasi masalah, bukan pemeriksaan seluruh jenis cacat. File transisi.mp4 adalah percobaan awal yang ditolak. Gunakan sinematik.mp4.
- Peralihan globe ke Turkana memakai dua bidikan berbeda. Perpindahan geografis antara Turkana dan Ledi-Geraru serta antara Sunda dan kota perlu konteks narasi. Urutan ini masih uji internal, bukan rekonstruksi perjalanan tunggal atau kronologi final.

## Reproduksi dan batas

Lihat [filter akhir](graf.txt), [pengukuran](metrik.json), [cek baris](garis.cjs) dan [uji pemutar](ui.json). Gunakan pemutar dalam keadaan jeda untuk membandingkan satu frame. Pada perangkat yang sibuk dua video dapat bergeser saat diputar bersamaan. Pemantau menunjukkan tahapan pekerjaan terakhir. Pengujian tidak menilai musik, narasi, hak publikasi atau validitas ilmiah klaim dalam prototipe.
