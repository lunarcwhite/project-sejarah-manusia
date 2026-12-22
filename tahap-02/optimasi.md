# Tahap 2 · Optimasi pengambilan frame

[Perbandingan lokal](optimasi.html) · [MP4 baru](laju.mp4) · [Bukti](perbandingan.json)

## Keputusan

Gunakan render-laju.cjs untuk dua cuplikan bergerak pada timeline uji ini. Simpan render.cjs sebagai pembanding dan cadangan. Sumber asli, hasil awal dan Charon tetap tidak berubah. Pengaturan tetap 1920 × 1080, 30 fps, JPEG 96, H.264 CRF 16, BT.709 dan 4 thread encoder. Tidak ada interpolasi atau pengurangan sampel.

## Hasil

- Pengukuran awal terpisah di [awal.json](ukur/awal.json) menempatkan biaya terbesar pada Page.captureScreenshot. Memperpendek penantian saja tidak cukup.
- [Uji berpasangan](ukur/pasangan.json) menggunakan frame lokal 3, 10, 65, 126, 149 dan 0 pada masing-masing adegan di sesi browser yang sama. Orbit memakai cara lama dahulu dan Ledi-Geraru memakai cara baru dahulu. Waktu mencakup penggambaran, transfer, decode base64, penulisan JPEG dan hash. Tidak termasuk pemuatan halaman dan verifikasi eksternal. Metode lama 13,585 detik, metode baru 0,578 detik. Setelah memasukkan kalibrasi baru 3,130 detik, percepatan pada uji pendek menjadi 3,66×. Ini satu pasangan pengukuran per frame.
- [Hasil lengkap](qc-laju.json) memakai 300 frame baru dan nol pemakaian ulang. Pengambilan dan penulisan bersih 14,43 detik. Kedua loop termasuk kalibrasi dan penghentian aliran 19,58 detik. Persiapan sampai sebelum encoding 36,90 detik termasuk kedua loop. Encoding selesai pada 51,60 detik dan FFprobe selesai pada 54,45 detik sejak awal skrip. Verifikasi eksternal terpisah. Angka 398 detik sebelumnya mencakup jeda dan tidak mencakup encoding. Tidak tersedia rasio menyeluruh yang setara.
- Semua JPEG sama persis, termasuk profil ICC. Hash PNG di lima posisi pengambilan per adegan cocok dengan uji awal, termasuk pengulangan posisi pertama. FFmpeg framemd5 untuk semua 300 frame hasil dekode identik. SHA-256 MP4 juga identik. Dengan demikian teks, foto dan anotasi sama seperti hasil awal. Hal ini tidak menguji akurasi ilmiah.
- Chrome menggunakan Page.startScreencast melalui pipe CDP lokal dengan pengakuan penerimaan frame. Profil ICC disalin dari JPEG acuan di memori sebelum membandingkan hash kalibrasi. Bila kalibrasi berbeda atau tidak ada frame dalam batas waktu, proses berhenti. Mekanisme ini khusus halaman terkendali tanpa animasi mandiri dan belum menjamin urutan untuk HTML dengan video berjalan, elemen berubah sendiri atau frame statis berulang. Belum diuji 4K dan durasi panjang.

## Operasional

Jalankan perintah Node dari folder tahap-02. Gunakan satu proses pada satu waktu. Untuk uji ulang bersih gunakan salinan terpisah dengan sumber relatif yang sama. Simpan hasil pengukuran pertama bersama cache dan jangan timpa saat menguji perubahan.

1. node render-laju.cjs merender ke cache-laju dan laju.mp4. Kunci terpisah dari versi awal. Pengulangan memakai cache valid sehingga waktunya tidak berlaku sebagai pengukuran dari nol.
2. node pasangan.cjs menguji cuplikan yang sama melalui dua metode dengan acuan JPEG lama.
3. node banding.cjs memeriksa hash skrip, sumber, JPEG, PNG, MP4, frame terdekode, dan menghitung durasi. Uji ini mengharuskan laporan proses baru dengan cache kosong dan cache lama masih utuh. Jangan jalankan ulang pada hasil yang telah dilanjutkan dari cache.
4. Versi awal dan versi baru tetap dibatasi kontrak uji 10 detik. Sebelum mengadopsi untuk adegan lain, periksa frame pertama, terakhir, gerakan cepat, teks dan frame diam. Gunakan metode awal di lokasi kerja terpisah jika aliran tidak stabil.

