# Tinjauan profil Chrome pengujian tahap 2

Tidak ada profil yang dihapus. Jalur relatif terhadap tahap-02. Pemeriksaan proses saat peninjauan menemukan 17 proses Chrome dengan baris perintah terbaca. Tidak ada yang menunjuk ke profil uji tahap 2. Periksa ulang sebelum menghapus. Ukuran adalah ukuran logis, bukan ruang fisik yang dijamin kembali.

Penghapusan sebelumnya selesai sesuai persetujuan untuk 10 file dalam usulan-pembersihan-24.md, total 1.922.131.424 byte. Delapan salinan unik untuk sembilan duplikat lolos verifikasi ulang. Satu berkas kosong.

## A · Kandidat sekali pakai

14 profil, 438,479,696 byte.

Skrip membuat jalur baru berdasarkan waktu setiap kali dijalankan.

| Folder | Byte | Skrip terkait |
|---|---:|---|
| revisi-parsial/profil-ui-1797927436092 | 12545120 | tes-ui.cjs |
| revisi-parsial/profil-ui-1797927492694 | 12615109 | tes-ui.cjs |
| revisi-parsial/profil-ui-1797927515937 | 13165254 | tes-ui.cjs |
| revisi-parsial/tiga/profil-orbit-1797927878967 | 15001578 | ekstensi.cjs |
| revisi-parsial/tiga/profil-ui-1797928228064 | 13255803 | playback.cjs, tes-ui.cjs |
| revisi-parsial/tiga/profil-ui-1797928334887 | 13062042 | playback.cjs, tes-ui.cjs |
| revisi-parsial/tiga/profil-ui-1797928597205 | 60984788 | playback.cjs, tes-ui.cjs |
| revisi-parsial/tiga/kontinu/profil-orbit-1797928762546 | 15974182 | render.cjs |
| revisi-parsial/tiga/kontinu/profil-ui-1797928928100 | 23462323 | tes.cjs |
| validasi-akhir/profil-ui-1797929296968 | 77944726 | chrome.cjs, navigasi.cjs, siap.cjs |
| validasi-akhir/profil-ui-1797929431283 | 77025303 | chrome.cjs, navigasi.cjs, siap.cjs |
| validasi-akhir/profil-ui-1797929571383 | 13177357 | chrome.cjs, navigasi.cjs, siap.cjs |
| validasi-akhir/profil-ui-1797929607638 | 77154678 | chrome.cjs, navigasi.cjs, siap.cjs |
| validasi-akhir/profil-ui-1797929710331 | 13111433 | chrome.cjs, navigasi.cjs, siap.cjs |

## B · Pertahankan sementara

13 profil, 785,265,881 byte.

Skrip memakai kembali jalur tetap. Menghapus profil ini dapat menghilangkan konfigurasi dan cache pengujian lama.

| Folder | Byte | Skrip terkait |
|---|---:|---|
| profil-laju | 62128400 | pasangan.cjs, render-laju.cjs |
| profil-render | 116004017 | render.cjs |
| profil-tinjau | 10783192 | cek-ui.cjs, tes-tampilan.cjs |
| profil-ukur | 21996696 | ukur-alir.cjs, ukur-awal.cjs, ukur-cepat.cjs, ukur-tunggal.cjs |
| uji-kota/profil-kota | 167597811 | tahan.cjs, ukur.cjs |
| uji-kota/profil-monitor | 10449061 | cek-akhir.cjs, lihat.cjs |
| multi-scene/profil-multi | 169183676 | render.cjs |
| multi-scene/profil-ui | 13726257 | ui.cjs |
| transisi/profil-acuan | 9109711 | acuan.cjs |
| transisi/profil-ubah | 88254469 | tambahan.cjs |
| transisi/profil-ui | 13779581 | ui.cjs |
| fondasi-transisi/profil-demo | 89638014 | render-lembut.cjs, tes-v2.cjs, titik.cjs, uji.cjs, warna.cjs |
| fondasi-transisi/profil-ui | 12614996 | ui.cjs |