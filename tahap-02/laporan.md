# Tahap 2 · Fondasi waktu dan render

[Meja tinjau](index.html) · [Cuplikan internal](uji.mp4) · [Pemeriksaan video](bukti.json) · [Lingkungan, waktu dan hash](qc.json)

Keputusan kreatif terakhir memakai Kota di Tepi Sungai V5 sebagai batas iterasi sekarang. Detail relief geologi dan vegetasi jarak dekat masuk daftar pekerjaan berikutnya saat diperlukan. Tahap ini tidak menggunakan Blender.

## Batas pekerjaan

Ini uji integrasi 10 detik dari bahan lama. Potongan langsung antarcuplikan menguji batas waktu dan lapisan gambar. Urutan ini belum dipilih sebagai narasi pilot. MP4 sengaja senyap. Dua teks dalam [SRT](teks-uji.srt) mengikuti judul untuk menguji format dan interval, belum berasal dari transkripsi. Jangan menerbitkan bahan uji.

|Bagian|Waktu hasil|Waktu asli|Yang diperiksa|
|---|---|---|---|
|S010 · Orbit Afrika|0 sampai sebelum 5 dtk|1 sampai sebelum 6 dtk|Judul DOM, globe WebGL dan cahaya|
|S020 · Ledi-Geraru|5 sampai sebelum 10 dtk|25,5 sampai sebelum 30,5 dtk|Foto, judul, debu dan garis Canvas 2D|

## Cara kerja

[Kontrak uji](timeline.json) menetapkan awal dan akhir dalam sampel 48 kHz. Pembulatan batas absolut dilakukan sebelum menghitung selisih frame. Akhir interval eksklusif. Angka cue digunakan untuk uji aritmetika. Gerakan dan kemunculan tiap penanda masih mengikuti waktu asli prototipe. Adaptor ini khusus dua HTML lokal yang dipercaya dan memakai variabel t serta draw. Tidak mengubah berkas sumber. Komposisi memakai tangkapan halaman Chrome melalui CDP dengan antarmuka disembunyikan, CSS animation dihentikan dan audio dijeda. Pekerja menunggu dua siklus tampilan setiap frame. Durasi gambar ditentukan nomor frame.

|fps|Frame selama 10 dtk|Galat cue maksimum dalam sampel|Jenis uji|
|---|---|---|---|
|24|240|891|Jam|
|25|250|960|Jam|
|30|300|491|Jam dan video|
|60|600|389|Jam|

Uji seek membandingkan hash PNG pada satu waktu per adegan sebelum dan sesudah tiga lompatan. Pengujian ulang sesi Chrome membandingkan lima tangkapan Orbit. Ini belum menjamin kesamaan antarmesin. Cache memakai JPEG kualitas 96 per frame beserta hash SHA-256 terpisah. Perubahan parameter adegan membatalkan cache satu adegan. Hash juga mencakup HTML, versi alat, beberapa font sistem, GPU dan adaptor. Daftar ini belum mengunci driver dan seluruh lingkungan. Jangan mengganti versi alat selama render. Gambar perantara masih lossy.

[Catatan jeda](jeda.json) berasal dari penghentian terencana setelah 35 frame. Proses diluncurkan kembali untuk menyelesaikan sisanya. Pemeriksaan integritas mengubah isi berkas kecil khusus uji dan memastikan hash lama ditolak. Belum ada simulasi listrik terputus. Uji [catatan revisi](catatan.json) memetakan detik 9 ke S020 frame lokal 120 pada 30 fps. Perubahan isi berdasarkan bahasa natural masih dikerjakan melalui Codex.

## Audio

[Uji empat jalur](uji-audio.cjs) memakai nada dan derau buatan dalam memori untuk mewakili suara, musik, lingkungan dan efek. Percobaan awal menghasilkan 478.208 sampel. Setelah memperpanjang sinyal pengendali dengan hening dan menyelaraskan durasi jalur efek, jalur musik dan campuran masing-masing tepat 480.000 sampel. Musik turun sekitar 15 dB dan kembali ke tingkat awal. Filter loudnorm dijalankan, namun tingkat kenyaringan terpadu hasil akhir belum diukur. [Hasil pengukuran](audio.json). Nilai untuk sinyal uji ini tidak menetapkan setelan akhir Charon.

## Sumber dan keputusan tayang

[Daftar aset](aset.json) mencatat empat JPEG Orbit dan tiga gambar Ledi-Geraru termasuk satu PNG. Daftar ini mencakup gambar tertanam meskipun tidak semuanya terlihat dalam rentang uji. Informasi asal mengikuti catatan HTML terdahulu. Lakukan verifikasi mandiri sebelum publikasi.

- [Orbit](../Orbit-Afrika.html) menggunakan tekstur [Solar System Scope](https://www.solarsystemscope.com/textures/) dan [elevasi Mapzen](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Orientasi memakai geografi modern dengan cahaya dan relief artistik.
- [Ledi-Geraru](../Ledi-Geraru.html) mencantumkan [foto Brian Villmoare](https://commons.wikimedia.org/wiki/File:LD_350-1_mandible.jpg) dengan [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Foto dipotong, diberi pencahayaan dan anotasi. Tinjau lokasi penanda terhadap sumber. Deteksi piksel garis di MP4 hanya memeriksa komposisi. Rujukan awal dari prototipe tersedia pada [Villmoare dkk.](https://pubmed.ncbi.nlm.nih.gov/25739410/) dan [DiMaggio dkk.](https://pubmed.ncbi.nlm.nih.gov/25739409/).
- Status publikasi tertahan dalam laporan. Belum ada gerbang distribusi otomatis, pemeriksaan lengkap klaim pilot atau persetujuan naskah.

## Operasional untuk Codex

Jalankan dari folder tahap-02 pada Windows dengan Node 22, Chrome pada lokasi yang tercantum dalam render.cjs, FFmpeg dan FFprobe di PATH. Tidak ada paket baru. Gunakan satu proses render pada satu waktu. Simpan profil browser dan cache hanya secara lokal.

1. node pengarah.cjs mencatat aset, menguji interval dan menghasilkan SRT contoh.
2. node render.cjs 35 pada cache kosong menghentikan proses setelah 35 frame baru. node render.cjs melanjutkan atau memeriksa kembali cache. Jangan menimpa catatan jeda dengan uji baru di folder bukti. Untuk uji baru gunakan folder kerja terpisah dengan struktur relatif yang sama.
3. node verifikasi.cjs memeriksa hasil dan mengisi dashboard. node uji-audio.cjs menguji sinyal secara terpisah.
4. Untuk pilot berikutnya, siapkan sumber dan naskah Indonesia, susun storyboard untuk persetujuan, lalu kunci master Charon dan penanda kata. Uji ketahanan 15 dan 30 menit dilakukan terpisah setelah pilot. Belum ada pengukuran kelayakan episode panjang atau 4K.


## Bukti hasil aktual

FFprobe membaca 300 frame H.264, 1920 × 1080, 30 fps dan durasi tepat 10 detik. Proses kedua memakai kembali 35 frame pertama. Rentang waktu penulisan JPEG pertama sampai terakhir sekitar 398 detik, termasuk jeda dan peluncuran ulang, di luar pengodean akhir. Angka ini tidak mengukur waktu GPU murni. Prioritaskan profil waktu readback, tangkapan CDP dan penulisan cache sebelum uji lebih panjang.

Pada detik 2 dan 9, rata-rata selisih absolut kanal RGB MP4 dibandingkan PNG adalah 2,894 dan 3,059 dari 255. Pada detik 9 ditemukan warna garis di lima koridor penanda sepanjang segmen yang diperiksa. [Uji dashboard](ui.json) membaca durasi 10 detik, melompat ke frame 270 lalu 271 dan tidak menemukan luapan horizontal pada emulasi lebar 390 piksel.
