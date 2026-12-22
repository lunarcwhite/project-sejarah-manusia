# Tahap 2.3 · Koreksi akhir yang disetujui

[Roadmap](../../../../ROADMAP.md) · [Percobaan awal](../../laporan.md) · [Integrasi tiga klip](../laporan.md) · [Validasi 2.4](../../../validasi-akhir/laporan.md)

Sutradara menyetujui versi ini sesudah koreksi kedipan. Film acuan lokal adalah `film.mp4` di folder ini. Orbit dan kabut tetap mengikuti versi integrasi. Perpindahan fokus fosil ke peta berlangsung 3,1 detik. Film berdurasi 86 detik, 2.580 frame, 1920 × 1080, 30 fps, tanpa audio.

## Masalah dan perbaikan

Kedipan pada detik 20 dan 28,6 berasal dari dua peredupan tambahan. Revisi ini mengubah pergantian judul agar fosil dan peta tetap tampak. Kamera peta kembali ke posisi film sebelumnya secara bertahap. Komposisi memakai BT.709 dengan rentang video. Demo membandingkan detik 17–35 dalam satu video sinkron agar dua pemutar tidak bergeser.

| Waktu film | Frame | Ukuran pada gambar abu-abu 64 × 36 | Sebelum | Sesudah |
|---|---:|---|---:|---:|
| 20,0 | 600 | Rata-rata terang | 11,63 | 31,09 |
| 28,6 | 858 | Rata-rata terang | 12,10 | 79,81 |
| 29,5 | 885 | Perubahan piksel dari frame sebelumnya | 2,63 | 1,15 |
| 32,7 | 981 | Perubahan piksel dari frame sebelumnya | 3,88 | 1,57 |

[Pengukuran](ukur.json) memakai skala 0–255. Perubahan piksel merupakan rata-rata selisih absolut. Resolusi ukur 2.4 berbeda. Angka ini membantu melokalisasi gejala, sedangkan persetujuan artistik mengacu pada film.

## Render parsial dan bukti

- [Render dari sumber](render.cjs) menyiapkan 390 gambar pada frame 540–929, termasuk 167 JPEG yang dipakai kembali. [Catatan render](render.json) mencatat 20,20 detik termasuk pembacaan cache.
- [Komposisi dan perakitan](susun.py) memerlukan 8,63 detik untuk komposisi dan 16,73 detik untuk encoding blok 500–980. Angka tersebut tidak mencakup semua langkah validasi.
- [Hasil pemeriksaan](qc.json) mencatat 2.099 paket dan gambar identik di luar blok terhadap versi sebelumnya. [Paket](paket.csv) mengikuti urutan dekode dan [piksel](piksel.csv) mengikuti urutan tampilan. Nomor dimulai dari nol.
- [Uji perbandingan](uji.py) dan [uji Chrome](tes.cjs) melengkapi [hasil pemutar](ui.json). Lihat tahap 2.4 untuk pemutaran penuh dan hasil perakitan ulang.

## Batas reproduksi

Buka `index.html` dari workspace asli untuk memutar film dan `banding.mp4`. GitHub menyimpan kode dan bukti numerik. Render memerlukan HTML sumber lokal, cache JPEG, film 2.2 dan hasil integrasi terdahulu. Validasi perakitan memakai [daftar blok](list.txt) beserta tiga MP4 lokal. Skrip memiliki jalur relatif dan sebagian menulis nama tetap. Gunakan salinan kerja terpisah untuk uji ulang agar hasil yang disetujui tetap utuh.
