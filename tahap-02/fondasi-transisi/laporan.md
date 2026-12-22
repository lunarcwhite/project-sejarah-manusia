# Tahap 2.2.5 — Fondasi transisi sinematik

[Buka evaluasi](index.html) · [Progres](progres.html) · [Pembanding 86 detik](../transisi/sinematik.mp4)

## Keputusan untuk penyutradaraan

Gunakan gerak kamera berkelanjutan saat lokasi sama, kabut saat suasana mendukung pergantian ruang, dan potongan penanda hanya saat narasi menghubungkan dua gagasan. Kabut satu-satunya contoh yang memperkecil kedua ukuran perubahan gambar. Zoom dan potongan penanda mempertahankan arah perhatian tetapi geraknya lebih tegas. Tinjau pada kecepatan normal sebelum menyetujui gaya.

| Demo baru | Cuplikan lama (detik) | Puncak perubahan terang lama → baru | Puncak perubahan piksel lama → baru |
|---|---|---:|---:|
| [Orbit ke Turkana](orbit.mp4) | 3,5–13,5 | 1,564 → 0,549 | 3,252 → 10,218 |
| [Fosil ke rute hipotesis](tanda-final.mp4) | 19,5–29,5 | 4,393 → 2,472 | 4,645 → 20,628 |
| [Paparan Sunda ke kota ilustratif](kabut-final.mp4) | 55,6–65,6 | 4,521 → 2,838 | 4,629 → 3,356 |

Titik sambungan berada pada detik kelima setiap demo. Pada detik 4–6, setiap frame diubah menjadi gambar abu-abu 160 × 90 dengan perataan area. Kolom terang menghitung selisih absolut rata-rata luminans antarframe, kolom piksel merata-ratakan selisih absolut di setiap posisi. Keduanya mengambil nilai terbesar pada skala 0–255. Kamera, komposisi dan tempo juga berubah sehingga pengaruh efek transisi saja tidak dapat diisolasi. Kedua ukuran ini tidak mengukur kenyamanan penonton.

![Kiri versi 2.2 dan kanan versi 2.2.5](banding.jpg)

Dari atas ke bawah terlihat orbit pada frame 150, fosil dan peta pada frame 149 dan 150, lalu kota pada frame 173. Penomoran mulai dari nol.

## Implementasi dan batas pemakaian

- [Perencana](rencana.cjs) memilih metode dan durasi berdasarkan metadata yang disiapkan per adegan. Durasi dibatasi oleh cadangan frame kedua sisi. Uji mencakup penolakan cadangan yang tidak memadai serta durasi ganjil. Fade 30 frame hanya jalur cadangan perencana, belum diuji sebagai demo keempat.
- [Perakitan](bangun.cjs) memakai sumber Orbit Afrika, Turkana Purba, Ledi-Geraru, Melampaui Afrika, Dunia Zaman Es dan cache S07 Kota V5. [Kompositor](visual.js) memakai WebGL2 dan Canvas. Judul keluar pada frame 60–99 dan masuk pada 204–235. Perlindungan berlaku untuk label templat. Tulisan yang tertanam di sumber tidak dipindai otomatis.
- **Orbit** memadukan bola dan relief 720 × 560 selama 42 frame (129–170). Keduanya berbagi tekstur dan titik acuan 36,2913° BT serta 3,2952° LU. [Perhitungan kamera](kamera.json) memperkirakan skala pusat sekitar 252,26 piksel per derajat Mercator pada sambungan. Pergantian proyeksi masih bisa terlihat di tepi. Belum ada pengukuran kesalahan registrasi per piksel.
- **Penanda** mengarahkan cincin pada gigi ketiga dan ujung rute ke koordinat layar (960, 540). Gerak inti berlangsung 24 frame (138–161) dengan potongan langsung pada frame 150. Titik fokus ditentukan dalam skrip. Hubungan grafis ini tidak membuktikan jalur migrasi fosil.
- **Kabut** memakai derau prosedural enam oktaf dengan gerak angin dan perubahan warna. Jendela inti 36 frame (132–167). Kabut sesaat mengurangi keterbacaan. Kota merupakan ilustrasi terpisah dari lokasi Paparan Sunda. Gunakan penanda waktu dan tempat bila dipakai dalam cerita sejarah.

## Bukti uji lokal

Tiga MP4 H.264 CRF 15 tanpa audio, masing-masing 10 detik, 1920 × 1080, 30 fps. Chrome memakai grafis AMD Radeon terintegrasi. Tidak memakai Blender atau Charon. Video 86 detik tetap utuh. Dashboard membutuhkan folder transisi di sebelah folder ini untuk memutar versi lama.

1. [Uji render](uji.cjs) dan [hasil revisi](revisi.json) menunjukkan perubahan jendela penanda dari 24 menjadi 36 frame pada versi awal. Sebanyak 264 dari 300 frame dipertahankan berdasarkan hash. Render ulang 36 frame (132–167) memakan 3,47 detik di luar pemuatan dan encoding. Sebanyak 34 JPEG berubah. Ekspor MP4 masih mengodekan ulang klip penuh.
2. [Kalibrasi](kalibrasi.json) memperbaiki luminans pada frame 108–203 penanda dan 99–200 kabut. Masing-masing memakai kembali 204 dan 198 frame. Berkas tanda.mp4 dan kabut.mp4 adalah versi awal. Gunakan tautan tabel untuk hasil akhir.
3. [Pemeriksaan akhir](cek-akhir.cjs) dan [data ukur](hasil-akhir.json) mencakup identitas sumber, hash frame sebelum encoding, durasi dan 900 frame keluaran. Tidak ditemukan pasangan frame berurutan identik pada resolusi ukur. Ini belum menguji seluruh episode, 4K atau sinkronisasi suara.
4. [Pengujian dashboard](ui.json) mencakup pemilihan tiga pasangan, posisi pemutaran, sinkronisasi dan tampilan sempit 390 piksel. Hasil berlaku untuk Chrome yang diuji.

## Langkah berikutnya

Uji aturan ini pada satu rangkaian bernarasi saat narasi tersedia. Periksa apakah mata tetap mengikuti Danau Turkana, apakah cincin pada fosil sempat terbaca, dan apakah pergantian lokasi kota cukup jelas. Pertahankan opsi potongan langsung untuk perubahan bab. Jangan menerapkan kabut otomatis pada semua pergantian konteks.
