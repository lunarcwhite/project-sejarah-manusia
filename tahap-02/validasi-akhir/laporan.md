# Tahap 2.4 · Validasi akhir pipeline visual

**Disetujui sutradara.** Acuan validasi adalah [hasil akhir 2.3](../revisi-parsial/tiga/kontinu/laporan.md). [Roadmap](../../ROADMAP.md) memuat batas uji dan pekerjaan tersisa. Tautan gambar dan video memerlukan workspace lokal.

[Dashboard lokal](index.html) · [Film 2.3 yang disetujui](../revisi-parsial/tiga/kontinu/film.mp4) · [Pemantau](progres.html)

## Integritas dan sinkronisasi

Film 86 detik, 1920 × 1080, H.264 YUV 4:2:0 BT.709, 30 fps. Satu stream video. Tidak ada suara untuk diuji. Blender dan Charon tidak digunakan.

[Validasi](validasi.py) merakit ulang blok awal, tengah, dan akhir dari folder kontinu. Pengujian dimulai dari blok yang telah dirender pada tahap 2.3. Seluruh 2.580 paket H.264 dan 2.580 frame YUV hasil dekode cocok dengan catatan SHA-256 versi yang disetujui. Tidak ada dua frame berurutan identik. Hasil remux dan file yang disetujui memiliki [hash yang sama](identitas.json).

SHA-256 kedua MP4 adalah 27c434e63a6b289a11259d245216664c0114c9f30dc50450d1a9e5303457b21c.

Waktu presentasi dalam urutan tampilan meliputi 0 sampai 2.579/30 detik, setiap frame berdurasi 512 satuan pada basis waktu 1/15.360. DTS bertambah tepat 512 satuan, dimulai dua frame lebih awal karena pengurutan dekode. Pemeriksaan ini mencakup batas blok 500 dan 981. Reproduksi ini belum menguji render dari nol semua aset browser.

## Kedipan

[Analisis temporal](gerak.py) memeriksa seluruh pasangan frame pada 160 × 90. Tidak ada frame dengan lebih dari 99% piksel bernilai nol atau pasangan identik pada resolusi ukur. Perubahan terbesar rata-rata terang antargambar 4,315 dari 255. Selisih absolut rata-rata piksel tertinggi 10,210 saat gerak orbit. Nilai ini mencakup perpindahan objek.

Untuk kejadian singkat, gambar juga dirata-ratakan menjadi 16 × 9 area. Pemeriksaan mencari perubahan yang kembali mendekati kondisi semula setelah satu sampai tiga frame. Ambang diagnostik dalam skala abu-abu 0–255 meliputi penyimpangan terang global minimal 6 dari kedua sisi, kenaikan selisih gambar minimal 4 terhadap perubahan antartetangga, atau lonjakan lokal satu frame minimal 45. Tidak ditemukan kandidat. Kontrol dengan sisipan gelap sepanjang satu, dua dan tiga frame serta satu kilatan lokal terang terdeteksi dalam memori. Tidak ada perubahan pada file video. Gangguan kecil di bawah resolusi atau ambang tersebut masih mungkin luput.

| Detik | Frame | Terang rata-rata | Selisih antargambar |
|---|---:|---:|---:|
| 20,0 | 600 | 32,586 | 0,455 |
| 28,6 | 858 | 81,220 | 2,071 |
| 29,5 | 885 | 82,274 | 2,104 |
| 32,7 | 981 | 78,394 | 3,236 |

Nilai menggunakan 160 × 90, berbeda dari uji perbaikan 64 × 36. Lihat [hasil per frame](gerak.json) dan [kontak pertama](tinjau0.jpg) serta [kedua](tinjau1.jpg). Ketujuh peralihan dan empat titik perbaikan diperiksa pada posisi tengah dan empat frame di kedua sisinya. Peredupan bertahap sekitar 35,5 detik serta kabut di 60,6 detik tetap dipertahankan.

## Pemutaran dan navigasi

[Uji awal](chrome-1797929385709.json) memakai Chrome headless lokal. Chrome melaporkan lima frame terlewat. Dua lompatan catatan tampilan terjadi pada awal pemutaran dan ada satu kejadian menunggu pada detik 0,429. Dashboard kini menyiapkan dekoder secara tersembunyi dengan video dibisukan, menjeda dan kembali ke nol sebelum kontrol ditampilkan. Penghitungan pemutaran dimulai setelah persiapan.

[Uji lengkap pertama](siap-1797929520598.json) selesai dalam 86,012 detik, tanpa kejadian menunggu atau frame terlewat menurut Chrome. Frame nol sudah dijeda di awal, kemudian callback tampilan mencatat frame 1 hingga 2.579 berurutan. Selisih penghitung total dekoder lintas seek tidak dipakai sebagai jumlah frame file. [Uji navigasi](navigasi-1797929582225.json) menggunakan waktu media dari callback gambar yang ditampilkan. Sebanyak 15 posisi diakses di luar urutan, ditambah delapan rangkaian lompat, maju satu, dan mundur satu. Semua 39 posisi sesuai, termasuk frame terakhir. Tampilan 390 piksel tidak meluap.

Bukti pemutaran berlaku pada mesin ini. Kinerja perangkat lain, pengaruh beban kerja bersamaan, dan sinkronisasi audio tidak dinilai. Film asli dan semua iterasi sebelumnya dipertahankan.

[Uji ulang dengan dashboard lengkap](siap-1797929696969.json) selesai dalam 86,006 detik. Urutan callback 1 sampai 2.579 lengkap, tanpa frame terlewat atau kejadian menunggu selama pemutaran.
