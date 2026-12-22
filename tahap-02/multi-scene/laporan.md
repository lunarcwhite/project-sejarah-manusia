# Pengujian 1 · Integrasi delapan adegan

[Dashboard](index.html) · [MP4](delapan-adegan.mp4) · [Pemantau](progres.html) · [QC](qc.json) · [Perbandingan batas](batas.jpg)

## Hasil

Video uji internal 86 detik, H.264, 1920 × 1080, 30 fps, BT.709 tanpa audio. Blender dan Charon tidak digunakan. Sumber lama dipanggil dari browser lokal. Tidak ada perubahan isi prototipe sumber. Potongan langsung dipilih agar batas mudah diperiksa. Durasi dan cuplikan dipilih untuk memunculkan fitur visual setiap prototipe.

|Scene|Detik keluaran|Detik sumber|Frame|Uji (dtk)|Heap JS sebelum → setelah pelepasan (MiB)|
|---|---:|---:|---:|---:|---:|
|S01 · [Orbit Afrika](S01.mp4)|0–8|0–8|240|32.6|16.7 → 0.6|
|S02 · [Turkana Purba](S02.mp4)|8–17|1–10|270|41.7|13.6 → 0.6|
|S03 · [Ledi-Geraru](S03.mp4)|17–25|23.5–31.5|240|34.6|11.2 → 0.6|
|S04 · [Melampaui Afrika](S04.mp4)|25–36|29–40|330|45.5|15.5 → 0.6|
|S05 · [Dunia Para Manusia](S05.mp4)|36–50|16–30|420|36.4|9.1 → 0.6|
|S06 · [Dunia Zaman Es](S06.mp4)|50–60|55–65|300|47.2|18.5 → 0.6|
|S07 · [Kota di Tepi Sungai V5](S07.mp4)|60–72|0–12|360|65.0|5.5 → 0.7|
|S08 · [Lahirnya Peradaban](S08.mp4)|72–86|37–51|420|44.6|19.2 → 0.7|

Waktu masing-masing adegan mencakup pemuatan, penyiapan acuan, render dan encoding. Akumulasi pengambilan gambar 215.1 detik dan encoding 71.0 detik. Angka tidak memasukkan percobaan gagal dan QC terpisah. Pengukuran heap JavaScript memakai Runtime.getHeapUsage sebelum meninggalkan adegan dan setelah navigasi ke halaman kosong serta permintaan pengumpulan sampah. Ini tidak mengukur seluruh RAM atau VRAM, dan satu lintasan belum cukup untuk memastikan ketiadaan kebocoran memori.

## Pemeriksaan teknis

- Menggunakan Chrome/159.0.8154.108, Node v22.22.0 dan FFmpeg. Jalur halaman lengkap dipakai pada 01–04 dan 06 untuk mempertahankan HTML dan lapisan Canvas. 05 dan 08 diambil dari Canvas 2D. 07 dirender ulang dari kanvas Three.js dan MP4 klip dicek terhadap SHA-256 V5 asli.
- Setiap scene memiliki tiga acuan terpisah. Titik tinjau dipanggil kembali setelah melompat ke awal dan akhir. Hasil pengulangan yang sama persis pada 8/8 adegan. Data acuan tersedia di [log](run.json).
- Dua percobaan berhenti pada pembuka Turkana akibat perbedaan hash. Pemeriksaan kanal RGB pada pengulangan mendapati selisih rata-rata sekitar 0,000055 dan maksimum 2 dari 255. Frame acuan dipakai untuk posisi itu. Hasil akhir identik dengan klip yang telah diperiksa. Tidak ada klaim bahwa semua hasil pengambilan browser identik lintas eksekusi.
- Tujuh sambungan memakai FFmpeg concat tanpa kompresi ulang. PTS seluruh frame sesuai nomor frame dibagi 30, dengan toleransi pembacaan satu mikrodetik. Nilai hash piksel hasil dekode 2580 frame sama dengan urutan klip. Ketujuh batas berpindah ke gambar berbeda.
- 0 pasangan frame berurutan identik. Tidak ditemukan frame dengan 99% piksel atau lebih di bawah ambang luma 22. Pemeriksaan otomatis tidak dapat memastikan benar atau tidaknya setiap unsur ilmiah di dalam gambar.
- SHA-256 MP4 akhir d5a9a750524fcd5a8684e326bd9fdde5df84e322254a7eaea9873efcdd41ccc4.

## Catatan sutradara

- **Orbit Afrika** — Perhatikan tepi globe, cahaya matahari, dan judul saat kamera bergerak mendekat.
- **Turkana Purba** — Judul mulai memudar saat kamera turun. Kontras huruf dengan tanah yang terang perlu ditinjau.
- **Ledi-Geraru** — Periksa urutan lima lingkaran, garis, dan nomor pada foto. Lokasi fosil dan lokasi lanskap sebelumnya perlu dibedakan dalam narasi.
- **Melampaui Afrika** — Perhatikan garis putus-putus menuju Dmanisi. Keterangan kemungkinan rute penting agar jalur tetap terbaca sebagai hipotesis.
- **Dunia Para Manusia** — Perhatikan perubahan dari pohon hubungan menjadi rentang waktu. Beberapa label kecil perlu ditinjau pada layar sempit.
- **Dunia Zaman Es** — Amati perubahan garis pantai Paparan Sunda ketika muka laut naik. Potongan ini mendahulukan perubahan geografis.
- **Kota di Tepi Sungai V5** — Periksa riak sungai dan siluet daun selama kamera bergerak. Versi 5 dipertahankan tanpa perubahan visual.
- **Lahirnya Peradaban** — Perhatikan perubahan dari wilayah Akkad ke jalur niaga dan arah gerak komoditas. Label dan peta berbagi ruang yang padat.

Urutan geografis dan kronologi ini bersifat uji. Pertahankan penjelasan eksplisit untuk perpindahan Danau Turkana ke Ledi-Geraru dan transisi dari Paparan Sunda ke kota kuno. Tinjau bukti, sumber dan atribusi setiap media sebelum publikasi. Rujukan asli tersedia melalui tautan sumber di dashboard. Uji berikutnya dapat memusatkan perhatian pada kesinambungan kamera, keterbacaan, waktu transisi dan warna.

## Berkas operasional

[Daftar masukan](adegan.json), [render](render.cjs), [pemeriksaan](periksa.cjs), [gambar tinjau](pratinjau.jpg). Folder cache dan profil browser lokal tidak ditujukan untuk distribusi. Status akhir diperbarui sesudah verifikasi. Jalankan uji baru di salinan folder terpisah untuk mempertahankan data uji ini.

## Catatan tambahan dari video akhir

Pada 00:43 dua judul bertumpuk ketika pohon berganti menjadi linimasa. Pada 01:14–01:15 kamera peta Akkad berhenti. Ada 30 pengulangan JPEG pada sumber, sesuai jeda gerak di mapScene. Setelah kompresi H.264, piksel hasil dekode tidak identik antarsesama frame diam. Kedua temuan berasal dari prototipe dan perlu ditinjau pada uji transisi.
