# Tahap 2.3 · Tiga transisi dalam satu film

> Versi integrasi antara. Lihat [koreksi akhir yang disetujui](kontinu/laporan.md) dan [validasi 2.4](../../validasi-akhir/laporan.md). Tautan media di bawah merujuk ke workspace lokal.

[Dashboard](index.html) · [Video 86 detik](film-152845/film.mp4) · [Perbandingan 45 detik](film-152845/tiga-transisi.mp4) · [Pemantau](progres.html) · [Data](film-152845/evaluasi.json)

## Arahan visual

- **01 · 00:08,500**. Kamera pembuka dirender dari sumber WebGL orbit dengan gerak yang berlanjut ke klip yang disetujui. Judul pembuka mengikuti demo “Afrika”. Seluruh 300 frame demo menempati 3,5–13,5 detik. Ekstensi 105 frame di setiap ujung menggantikan pembuka lama dan mencegah lompatan balik ke kamera Turkana lama. Gerak melambat, judul menghilang dan gambar membaur ke Ledi-Geraru pada 16–17 detik.
- **02 · 00:24,500**. Versi fokus 3,1 detik dari [film 2.3 sebelumnya](../uji-20261222-151550/sesudah.mp4) tetap utuh. Bagian awal peredupan masuk pada frame 585–598 ikut dikodekan ulang karena berbagi blok. Fokus inti berada pada blok yang disalin identik.
- **03 · 01:00,600**. Kabut final berada pada 55,6–65,6 detik. Peta dan kota memiliki waktu sumber yang sama. Kurva smoothstep membaurkan 36 frame pertama dan 48 terakhir agar warna dan judul kota masuk dan keluar bertahap. Latar kota bersifat ilustratif.

## Bukti render parsial

Film H.264 1920 × 1080, 30 fps, tanpa audio. PTS dan DTS 2.580 frame diperiksa. Blok 0–598 dan 1.481–1.980 dikodekan kembali. Sebanyak 1.481 paket dan frame pada 599–1.480 dan 1.981–2.579 cocok dengan versi sebelumnya berdasarkan SHA-256 [paket](film-152845/paket.csv) dan [piksel](film-152845/piksel.csv). Klip terkompresi mengalami encoding tambahan di kedua blok. Tidak ada klaim identitas piksel untuk blok tersebut.

| Pekerjaan | Detik |
|---|---:|
| Pengambilan 210 frame WebGL | 17,96 |
| Penyiapan orbit, dipakai ulang dari uji pertama | 5,90 |
| Komposisi kabut final dan cek kedua tepi | 3,62 |
| Encoding kedua blok | 33,64 |
| Penyalinan dua blok lain | 0,42 |
| Penyambungan | 0,82 |

Angka diukur per operasi, di luar pemuatan WebGL, percobaan awal, validasi penuh dan pembuatan demo. Dashboard membandingkan visual dengan film 2.2 asli. Puncak selisih absolut rata-rata antargambar pada 160 × 90 meningkat dari 3,252 ke 10,210 saat zoom orbit, sejalan dengan demo orbit yang disetujui (10,218). Pada fokus turun dari 4,645 ke 2,954 dan kabut dari 4,629 ke 3,326. Rentang pengukuran ±1 detik untuk orbit dan kabut serta ±47 frame untuk fokus. Tidak ditemukan frame berurutan identik pada resolusi ukur.

Pada uji pertama konversi warna otomatis mengubah nilai mask dan menyisakan judul kota. Pemberian metadata BT.709 sebelum pembesaran mask dan pada input YUV mengatasi masalah. Kedua ujung kabut cocok persis dengan frame sumber sebelum encoding. Selisih gerak di frame 1.968 turun dari 7,508 menjadi 2,563. Pada frame 599 turun dari 3,521 menjadi 0,445. Demo percobaan awal memiliki kesalahan filter fade. Gunakan tautan perbandingan di atas.

## Berkas teknis

[Ekstensi kamera](ekstensi.cjs), [komposisi dan verifikasi](integrasi.py), [pengukuran dan demo](evaluasi.py), [tes dashboard](tes-ui.cjs). Folder keluaran final film-152845 menggunakan cache orbit film-152553. Sumber dan hasil lama dipertahankan. Perbandingan memperlihatkan detik 0–31 dan 54–68 dengan satu peredupan antarcuplikan. Pengujian hanya mencakup tahap 2.3.
