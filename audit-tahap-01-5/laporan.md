# Tahap 1.5 · Kelayakan 3D untuk Sejarah Manusia

**Keputusan untuk pilot berikutnya** — gunakan Sculta sebagai pembuat geometri terpisah, GLB sebagai format pertukaran, Three.js WebGL2 untuk mengatur kamera dan gambar, Rapier untuk gerak benda tegar bila diperlukan, dan FFmpeg untuk video. Blender tidak diperlukan pada tiga uji ini. Gunakan 1080p30 sebagai target awal dan 540p atau 720p untuk meninjau gerakan. Pertahankan GeoStory r170 sampai ada uji regresi yang lebih luas.

[Dashboard](index.html) · [Demo WebGL](demo.html) · [MP4 gerabah](gerabah-v2.mp4) · [MP4 kota](kota-v2.mp4) · [MP4 benturan](batu-v2.mp4)

![Sembilan cuplikan hasil ekspor](ringkas.jpg)

Ketiga contoh merupakan ilustrasi teknis tanpa audio. Tidak ada klaim bahwa pola gerabah, denah kota, arsitektur atau cara memukul adalah rekonstruksi dari sebuah situs. Seluruh objek dan tekstur baru dibuat secara prosedural. Demo terpisah dari kode produksi lama. Halaman HTML dapat dibuka dari disk, dan MP4 tersedia sebagai alternatif jika akselerasi browser mati.

## 1 · Perangkat yang diuji

|Komponen|Hasil lokal|
|---|---|
|Sistem|Windows 11 Pro, Node 22.22.0, FFmpeg 8.1.2, Chrome headless 159|
|CPU|AMD Ryzen 5 PRO 5650U, 6 inti dan 12 thread|
|RAM|2 × 8 GiB, 15.681 MiB terlihat oleh Windows. Tersedia 6.848.524 KiB saat pemeriksaan awal, 5.274 MiB pada satu pemeriksaan saat pekerjaan berlangsung. Bukan pengukuran penggunaan eksklusif aplikasi.|
|Grafis|AMD Radeon terintegrasi, driver 31.0.21925.1001. WebGL2 melaporkan ANGLE AMD via D3D11. Batas tekstur dan renderbuffer 16.384 piksel per sisi.|
|Disk D|Sekitar 18,9 GiB kosong saat awal dan 18,74 GiB pada pemeriksaan berikutnya. Hindari menyimpan urutan frame mentah sepanjang episode.|

[Bukti mesin](mesin.json) · [Identitas renderer](gpu.json) · [Dependensi lokal](package-lock.json)

Tidak ditemukan Blender di PATH, direktori instalasi standar yang diperiksa atau entri aplikasi Windows yang diperiksa. Python aktif tidak menemukan bpy. Mengikuti preferensi pemilik proyek, tidak memasang atau menjalankan Blender karena ketiga adegan dan ekspor selesai dengan jalur ringan. **Tidak ada benchmark Blender, Cycles atau Eevee**. Ini tidak menyimpulkan perangkat tidak mampu menjalankannya. Evaluasi ulang hanya jika kebutuhan khusus seperti pembuatan rig, deformasi organik atau simulasi kain gagal dipenuhi dengan aset berizin dan jalur yang ada.

## 2 · Uji pemodelan Sculta

[Sculta](https://github.com/wrong-nebula/sculta) dijalankan melalui API Node paket sculta-3d 0.4.7 WebAssembly. Binary Rust native, Blender bridge dan MCP tidak diperlukan. [Kode uji](model.mjs) menjalankan setiap spesifikasi dalam empat sesi baru dengan strict aktif, mengekspor GLB dan membandingkan SHA-256. Keempat GLB untuk tiap model identik dan semua 12 bagian dinyatakan tertutup, winding konsisten serta tanpa muka degenerat oleh Sculta. Pemeriksaan ini mengukur kesehatan topologi, bukan ketepatan objek sejarah.

|Aset|Bukti|Hasil dan keputusan|
|---|---|---|
|Gerabah|[Profil](gerabah.sculta) · [GLB](gerabah.glb)|Revolve 96 segmen menghasilkan 6.144 segitiga. Pengukuran setelah impor sekitar 0,276 × 0,296 × 0,276 m sesuai pergantian sumbu Z-up ke Y-up. Roughness 0,84 tersimpan.|
|Rumah|[Profil](rumah.sculta) · [GLB](rumah.glb)|Dua bagian dengan pintu dan jendela potong. Lint melaporkan FlushContact pada atap dan dinding. Dua bagian dipakai bersama di 100 lokasi.|
|Bangunan bertingkat|[Profil](ziggurat.sculta) · [GLB](ziggurat.glb)|Lima bagian terbaca dengan batas 24 × 16 × 20 m. Tangga, penopang dan parapet ditambahkan di Three.js.|
|Batu utuh, inti, serpih dan pemukul|[Utuh](batu.glb) · [Inti](inti.glb) · [Serpih](serpih.glb) · [Pemukul](pukul.glb)|Cut dan intersect memakai pemotong sama. Volume utuh 0,004880326 m³, inti 0,004513197 m³, serpih 0,000367129 m³. Selisih konservasi volume di bawah 10⁻¹² m³ untuk geometri contoh.|

[Data topologi dan waktu](model.json) · [Nama bagian, material dan ukuran sesudah GLTFLoader](impor.json)

GLB uji tidak menyertakan koordinat UV. Untuk tampilan, [kode adegan](adegan.js) menghasilkan UV silindris pada gerabah dan proyeksi menurut bidang pada permukaan lain. Tekstur, bump, pewarnaan, variasi kecil permukaan, pencahayaan dan kamera ditambahkan di Three.js. Karena itu GLB mandiri belum memiliki rupa final. Validasi bentuk harus merujuk GLB sebelum penyesuaian artistik. Sculta cocok untuk benda berprofil, komponen bangunan dan bentuk yang membutuhkan operasi geometris. Untuk fosil utamakan pemindaian dengan kredit dan skala.

## 3 · Three.js Skills dan GeoStory

[Revisi panduan yang diambil](https://github.com/CloudAI-X/threejs-skills/tree/208aaaf983468db1eb9d110ad3cb53afbd0039eb) menargetkan r188 di baris 8 ketiga belas file. Referensi awal mencantumkan r186. Uji menyertakan r170.0 dari GeoStory, r186.1 untuk tiga demo dan r188.0 sebagai kandidat. Paket terpisah dipasang hanya di direktori audit, dengan lifecycle scripts npm dinonaktifkan. Tidak ada skill yang dipasang secara global.

[Penggabung potongan uji](banding.cjs) menjalankan potongan dari [fundamentals 15–22](referensi/fundamentals.md), [materials 26–36](referensi/materials.md), [lighting 27–29](referensi/lighting.md), [animation 117–123](referensi/animation.md) dan [geometry 251–271](referensi/geometry.md) bersama kamera dan alat ukur uji. [Hasil](skill.json) menunjukkan ketiga versi membaca GLB yang sama dan menghasilkan rotasi Y 1,570796 radian pada waktu 0,5 detik. Seribu kubus menghasilkan 12.000 segitiga dalam satu draw call dengan instancing dan 1.000 draw call saat dipisah. Ini perbandingan jumlah perintah, bukan percepatan waktu 1.000 kali. Distribusi kubus pada contoh acak, matriks yang sama dipakai di dalam pasangan pengujian.

Panduan loaders, textures dan performance juga diterapkan lewat GLTFLoader, CanvasTexture serta renderer.info. Tidak seluruh contoh 13 skill dijalankan. Belum ada uji React Three Fiber, WebGPU, TSL, seluruh efek pascaproses atau kompresi glTF. 

[Uji kompatibilitas](geo.json) membundel env.js asli tanpa mengubah sumber, memakai template env_outdoor_example dengan satu view 640 × 360 dan satu jangkar di target kamera. [r170](geo170.png), [r186](geo186.png) dan [r188](geo188.png) memproyeksikan posisi ke (320,180), skala 6,5102 piksel/m. Rata-rata selisih absolut antara r170 dan r186 sekitar 4,14 tingkat RGB per kanal, dengan r188 sekitar 5,81 dari 255. Selisih ini mencakup variasi render apa pun, belum mengisolasi penyebab versi. Satu sampel awal per versi tidak mendukung pemeringkatan kecepatan. Rekomendasi integrasi awal memakai r186.1 yang sudah menjalankan demo penuh sambil mempertahankan versi GeoStory sendiri. Uji ulang seluruh scene jika bermigrasi ke r188.

## 4 · Fisika dan rekonstruksi

[Rapier JS](https://rapier.rs/docs/user_guides/javascript/getting_started_js/) 0.21.0 dijalankan sebagai WASM di Node. [Uji](fisika.mjs) memuat vertex GLB dan membangun collider convex hull, gravitasi −9,81 m/s², langkah tetap 1/240 detik, CCD pada benda dinamis. Benda pemukul mendapat kecepatan awal, inti tetap, dan serpih tanpa gravitasi hingga event kontak. Serpih merupakan benda terpisah dari awal. Tidak ada perhitungan gaya patah atau kekuatan batu. Alas kecil tambahan di visual adalah ilustrasi tumpuan inti tetap, bukan collider tersendiri.

|Peristiwa|Langkah|Waktu simulasi|
|---|---:|---:|
|Pemukul terhadap serpih|35|0,146 dtk|
|Pemukul terhadap inti|36|0,150 dtk|
|Serpih terhadap lantai|47|0,196 dtk|
|Pemukul terhadap lantai|62|0,258 dtk|

Dua kali 481 langkah menghasilkan [lintasan](posisi.json) identik setelah pembulatan 7 desimal pada mesin yang sama. [Log kontak](fisika.json). Demo memutar 180 interval pertama, sekitar 0,75 detik fisika dalam 12 detik layar memakai easing, interpolasi posisi dan slerp quaternion. Waktu video berbeda dari waktu fisika. Ini berguna untuk menjelaskan tumbukan. Untuk demonstrasi ilmiah pemecahan alat perlu rujukan eksperimen, kontak tumpuan terukur, gaya dan model retak tervalidasi.

## 5 · Hasil GPU dan ekspor

|Adegan|540p|720p|1080p|4K|Waktu ekspor 1080p30|
|---|---:|---:|---:|---:|---:|
|Gerabah|3,80 ms|5,00 ms|9,05 ms|28,05 ms|12,24 dtk|
|Kota|6,00 ms|7,40 ms|12,35 ms|42,45 ms|17,81 dtk|
|Benturan|3,20 ms|4,95 ms|9,05 ms|28,90 ms|12,28 dtk|

[Pengukuran mentah](ukur.json) berisi 16 sampel waktu per kombinasi di 540p/720p/1080p dan enam pada 4K. Median operasi draw dan readPixels RGBA sinkron setelah satu frame persiapan, tanpa konversi JPEG, encoding, DOM, suara atau waktu menunggu layar. Setiap kombinasi mengulang satu posisi setelah menggambar posisi lain. Ke-12 perbandingan buffer awal dan ulang identik. Batas 33,3 ms pada 30 fps sudah terlampaui untuk kota 4K. Uji gambar 4K belum membuktikan kelayakan film 4K.

[Ekspor revisi](final.json) memakai waktu f/30 untuk 360 bingkai per klip setelah halaman siap. Browser mengirim JPEG sementara berkualitas 0,957 melalui pipe ke FFmpeg. H.264 libx264 veryfast CRF 17, empat thread, yuv420p BT.709. Waktu termasuk transfer dan encode. Ini jalur demo lossy. Untuk master produksi uji jalur RGB langsung atau antara lossless. [Pemeriksaan FFprobe](cek.json) memastikan setiap MP4 revisi kedua terdekode 360 frame, 12 detik, 1920 × 1080. Berkas dengan akhiran -v2 adalah hasil penilaian. Render awal tetap tersimpan untuk pembanding.

Gerabah paling siap untuk belajar pencahayaan objek. Kota masih menunjukkan pengulangan tata letak dan vegetasi geometris. Batu mempertahankan sisi datar yang terlihat jelas. Posisi kamera dan tumpuan diperbaiki setelah memeriksa hasil awal. Bingkai 4K asli tersedia untuk [gerabah](gerabah3840.jpg), [kota](kota3840.jpg) dan [batu](batu3840.jpg). Efek vignette CSS ringan di halaman 3D tidak ikut dalam MP4. Penilaian ekspor merujuk isi kanvas.

## 6 · Batas dan tindak lanjut

1. Gunakan satu pekerja render dahulu. Pada 4K satu buffer RGBA sudah sekitar 31,6 MiB sebelum tekstur, antialias, depth dan shadow map. Simpan video per adegan dengan cache terbatas. Belum diukur puncak RAM/VRAM, suhu, throttling atau degradasi pada beban berkelanjutan.
2. Pada Tahap 2, uji waktu absolut, komposit teks dan penanda, pembatalan serta melanjutkan render. Hindari ketergantungan pada waktu nyata dan jam 60 fps dari Studio lama. Jalankan uji 15 dan 30 menit sebelum menyatakan siap episode.
3. Simpan profil material terpisah dari geometri sumber, hash aset, unit, pivot, orientasi, status bukti dan hak. Gunakan rotasi dan animasi yang dapat dievaluasi dari nomor frame. Pertahankan figur dan artefak berbasis sumber.
4. [Periksa UI](ui.json) dan [integritas](verifikasi.json). Dashboard dan demo memakai berkas lokal. Pengujian mencakup Chrome desktop dan emulasi viewport sempit, bukan ponsel fisik. Jangan memublikasikan seluruh folder uji yang memuat instalasi dependensi dan profil browser sementara.

## Rujukan dan lisensi

Sculta [GPL-3.0-or-later](node_modules/sculta-3d/LICENSE), panduan [Three.js Skills MIT](referensi/LICENSE), [Three.js MIT](node_modules/three/LICENSE), [Rapier Apache-2.0](node_modules/@dimforge/rapier3d-compat/LICENSE). Gunakan kode beserta notice terkait dan tinjau ketentuan distribusi sebelum menyebarkan perangkat lunak. Contoh pelabuhan memakai aset dan kode lokal GeoStory. Audit tidak memberikan izin publikasi aset pihak ketiga.
