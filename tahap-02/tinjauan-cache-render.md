# Tinjauan cache render tahap 2

Hanya 14 profil sekali pakai pada bagian A [daftar profil](tinjauan-profil-chrome.md) yang dihapus pada putaran ini. Ukuran logis 438.479.696 byte. Pemeriksaan ulang memastikan 13 profil tetap masih ada. Total dua putaran 2.360.611.120 byte. Tidak ada cache render yang dihapus.

Film yang disetujui dan hasil rakit ulang 2.4 masih cocok dengan SHA-256 catatan validasi. Kedua berkas ada di drive yang sama.

## A · Usulan pertama

Dua file YUV duplikat pada versi awal yang tidak memiliki kunci cache dalam hasil.json. Mesin revisi membaca cache berdasarkan kunci. File yang dipertahankan dipakai uji berikutnya. Total 839.808.000 byte.

| Kandidat | Byte | Simpan | SHA-256 |
|---|---:|---|---|
| revisi-parsial/uji-20261222-151005/fokus.yuv | 727833600 | revisi-parsial/uji-20261222-151403/fokus.yuv | 900b0348ebff58028f6d5699823cdd090adbf5c8376f0e3260a1e89942989abe |
| revisi-parsial/uji-20261222-151005/keluar.yuv | 111974400 | revisi-parsial/uji-20261222-151403/keluar.yuv | 8d08856b59838ca66073604f95c30624d139f80616888092cf5074c4b2a59128 |

## B · Opsional, perlu persetujuan terpisah

revisi-parsial/tiga/film-152553/kabut.yuv (933,120,000 byte). Versi mask keliru, tidak ada duplikat identik yang diverifikasi. Skrip integrasi menghasilkan ulang kabut dengan koreksi warna. Menghapusnya menghilangkan hasil mentah percobaan lama. MP4 diagnosis tetap tersedia. SHA-256 e69a3387e999242cac820b8e8b89800bc1ea0bed2deff48bfe7e207bef31a69e.

## C · Tetap simpan

- orbit.yuv pada film-152553 masih dirujuk oleh film-152845/hasil.json dan hash-nya terverifikasi. Pertahankan kabut.yuv versi 152845, blok.yuv final, JPEG, dan seluruh blok MP4.
- transisi/S01.mjpg sampai S08.mjpg dibaca ulang.cjs. Dua pool MJPEG di fondasi-transisi diperlukan untuk cek-akhir.cjs.
- Cache uji kecepatan dan kota memiliki gambar identik, tetapi skrip masih membutuhkan jalur spesifik. banding.cjs juga membaca waktu modifikasi. Pertahankan keduanya.

| Cache | Pembanding | JPEG identik | Byte |
|---|---|---:|---:|
| uji-kota/kanvas | multi-scene/cache/S07 | 360 | 298259721 |
| cache-laju/b7253bbabdb536464b98ebbc474674dbe8000b2b20baf2de6ced8c4a4d33dbb2 | cache/e5b84176782011c83f72e5ae107af425f0e831038dfc299995567d4880908e8a | 150 | 80327524 |
| cache-laju/114e0d36efbdd9b83bf7ef85ded79a8a8cfd46c90ed3608b1f44a82be1e76a19 | cache/a5946af640225ff778425799a917931746756ba18449a98b44cd26f5462345ea | 150 | 99628360 |

Tinjauan mencakup jalur render tahap 2 dan referensi skrip lokal. Folder audio-sinkron tidak diperiksa. Verifikasi ulang pasangan file sebelum penghapusan.