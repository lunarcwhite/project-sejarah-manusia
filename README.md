# Sejarah manusia

Proyek dokumenter sejarah berbahasa Indonesia. Dokumentasi teknis dan skrip untuk alur kerja lokal dengan keputusan kreatif oleh sutradara.

## Mulai dari sini

**[ROADMAP.md](ROADMAP.md) versi 1.0 adalah acuan tetap yang disetujui sutradara.** Baca [serah terima lintas sesi](ROADMAP.md#lanjut) untuk mengetahui posisi terakhir dan batas pekerjaan. Petunjuk Codex ada di [AGENTS.md](AGENTS.md).

## Riwayat
- [Audit awal](audit-tahap-01/00-ringkasan-eksekutif.md) dan [prioritas teknis P0–P3 dari audit](audit-tahap-01/10-roadmap-pengembangan.md)
- [Uji 3D](audit-tahap-01-5/index.html) dengan Kota di Tepi Sungai V5
- [Fondasi render](tahap-02/laporan.md) dan [optimasi](tahap-02/optimasi.md)
- [Integrasi delapan adegan](tahap-02/multi-scene/laporan.md), [transisi 86 detik](tahap-02/transisi/laporan.md) dan [tiga studi transisi](tahap-02/fondasi-transisi/laporan.md)

## Hasil yang disetujui pada akhir tahap 2

| Tahap | Bukti | Hasil |
|---|---|---|
| 2.3 | [Revisi parsial](tahap-02/revisi-parsial/laporan.md) · [Integrasi](tahap-02/revisi-parsial/tiga/laporan.md) · [Koreksi akhir](tahap-02/revisi-parsial/tiga/kontinu/laporan.md) | Orbit, fokus 3,1 detik dan kabut terintegrasi. Perbaikan terakhir mengodekan 481 frame. Sebanyak 2.099 frame di luar blok tetap identik. |
| 2.4 | [Laporan validasi](tahap-02/validasi-akhir/laporan.md) · [Identitas file](tahap-02/validasi-akhir/identitas.json) | Hasil rakit ulang identik dengan film acuan. Dua pemutaran penuh setelah persiapan dekoder tanpa frame terlewat, 39/39 posisi navigasi tepat. |

Film uji berdurasi 86 detik dengan delapan adegan pada 1080p30 tanpa suara. Pilot 90 detik dengan narasi berada di tahap 5. Untuk menonton di workspace asli, buka `tahap-02/validasi-akhir/index.html` di Chrome. Film yang digunakan adalah `tahap-02/revisi-parsial/tiga/kontinu/film.mp4`.

Hasil lama tetap tersedia untuk menelusuri perubahan. Sebagian cache dan profil pengujian telah dihapus atas persetujuan pengguna. Lihat [catatan cache](tahap-02/tinjauan-cache-render.md) dan [riwayat pemeliharaan](ROADMAP.md#lanjut).

## Batas repositori
Arsip kode, laporan dan data evaluasi. Aset sumber dengan hak distribusi yang perlu ditinjau, demo HTML berisi aset, paket referensi, dependensi, profil peramban, cache dan video tetap lokal. Klon saja belum bisa merender ulang atau memutar semua demo. Buka dashboard dari workspace asli menggunakan Chrome. Alat uji mencakup Node.js, Python, FFmpeg dan FFprobe di Windows. Periksa jalur lokal sebelum menjalankan skrip.
