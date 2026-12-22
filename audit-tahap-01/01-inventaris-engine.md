# 01 · Apa yang tersedia

Inventaris rekursif sebelum audit mencakup 143 direktori dan 811 berkas, 563.902.901 byte. [Daftar file, ukuran, SHA-256](berkas.json) · [Direktori](folder.json) · [Indeks teks dan heading](teks.json) · [Impor Python](impor.json) · [Kelas](kelas.json) · [Dimensi gambar dan struktur data](metadata-aset.json) · [Verifikasi akhir](verifikasi.json). Hash meliputi biner, termasuk 43 berkas pyc yang tidak dihitung sebagai sumber. Pemeriksaan semantik dipusatkan pada jalur produksi. Tidak setiap aset ditonton penuh.


|Lokasi|Berkas|MiB|Definisi terindeks|Fungsi utama|
|---|---|---|---|---|
|terekam-sejarah-studio|161|45.31|634|57|
|geo-story|122|62.47|294|47|
|sejarah-manusia|28|0.63|54|11|
|historical-map-animation|9|14.98|35|6|
|nalarka-documentary-style|18|27.46|95|13|
|VintageDossier-Pack|37|0.11|62|13|
|youtube-documentary-studio|7|0.06|70|2|
|youtube-documentary-studio-v2|19|0.26|164|2|
|youtube-documentary-studio-v3|19|0.26|166|1|
|youtube-documentary-studio-v3.1|19|0.26|166|20|
|hasil|355|229.08|0|0|

## Terekam Sejarah · Fondasi produksi

[terekam-sejarah-studio](../terekam-sejarah-studio/) · [Sumber kunci](../terekam-sejarah-studio/studio.py)

Python, NumPy, SciPy, Pillow, OpenCV, Rasterio, GeoPandas, SoundFile, librosa, num2words, FontTools dan FFmpeg. studio.py:139 memanggil pipeline sesuai perintah.

Proyek JSON, naskah, ledger dan media → plan, cache adegan, MP4, SRT dan QA. Contoh templates/dossier-cable dan hasil/Contoh_Kabel_Atlantik_V3.

director.plan membulatkan ke frame. camera.py, world.py dan stage.py menggerakkan still, aktor dan peta. stage mengimpor salinan GeoStory. config/channel.json menetapkan 60 fps, chunk 300 frame. Tersedia SSAA, cue kamera, papan bukti, dokumen dan efek film.

Master lokal, trim, Whisper opsional, token, ducking, arsip, loudnorm dan concat. resume serta verify tersedia. Cache dan peninjauan paling lengkap. Risiko jam 60 tetap, model Inggris, konsumsi RAM dan validasi cache dangkal. Gunakan salinan kerja terisolasi pada tahap berikutnya. LICENSE.basemap.txt hanya untuk komponen terkait.

## GeoStory · Peta dan efek

[geo-story](../geo-story/) · [Sumber kunci](../geo-story/GeoStory-Pack/engine/geostory/scene.py)

Python, NumPy, SciPy, OpenCV, Pillow, SoundFile, PocketSphinx, FFmpeg. Setup Node menetapkan three 0.170.0, playwright 1.49.1, world-atlas 2.0.2 dan topojson-client 3.1.0.

GeoStory-Pack/engine memisahkan geo, geostory, env3d, characters. Spec JSON, plates, sprites, font dan VO → JPG per frame, audio dan MP4. Lihat examples/falklands-war, poland, rockall serta templates.

Cam homografi, Mercator, view_km, lapisan peta, lalu lintas, aktor dan FX. env.js membangun ruang Three.js, view, geometri dan pencahayaan. scene.py mengompositkan hasil dengan karakter. build.py memakai Pool, default 30 fps.

audio.py menyintesis efek 44,1 kHz dan mengatur VO. Resume melewati JPG yang ada. Risiko frame lama dan glob FFmpeg Windows. Pilih layer serta kamera, ganti karakter kartun. Periksa LICENSE-* Cormorant, Inter dan Quicksand serta sumber plate.

## Sejarah Manusia · Waktu ilmiah

[sejarah-manusia](../sejarah-manusia/) · [Sumber kunci](../sejarah-manusia/engine/deep_time.py)

Python, Pillow dan FFmpeg. engine memisahkan style, data, hud, sites dan deep_time.

references/contoh-homo.json dan contoh-situs-afrika.json → gambar RGB atau MP4 bisu. Aset berupa baris bersumber, situs, geometri dan font sistem.

view_at dan bbox berubah terhadap detik. HUD logaritmik, relasi parent, maksimal 12 baris. i/fps, default 30. sites memakai equirectangular. scripts/linimasa.py merupakan pendahulu.

Tidak ada mix internal. Bisa dipanggil per bingkai. 11 tes lulus. Adaptor hanya normalisasi, lubang poligon hilang. Layout dan proyeksi perlu diselaraskan. Periksa hak per data dan font.

## Historical Map Animation · Sprite dan foley

[historical-map-animation](../historical-map-animation/) · [Sumber kunci](../historical-map-animation/scripts/engine_25d.py)

Python, NumPy, Pillow, OpenCV dan SciPy untuk filter audio. Dua pustaka terpisah engine_25d.py dan foley_mixer.py.

Gambar, bbox ternormalisasi, transformasi dan cue → sprite, latar, komposit RGBA atau sinyal. references memuat resep gaya. Demo 25 pilihan.

Pan dan crop, tilt, spring, blur transisi, balon teks. Target skill vertikal 9:16 pada 30 fps. Pemanggil mengatur waktu.

Foley sintetis kapal, pedang, langkah dan lonceng. Tidak ditemukan orchestrator episode dalam dua skrip. Ambil ekstraksi dan suara. Ubah rasio dan karakter. Kredit gambar input tetap terpisah.

## Nalarka · Arsip dan papan

[nalarka-documentary-style](../nalarka-documentary-style/) · [Sumber kunci](../nalarka-documentary-style/scripts/board_engine.py)

Python, Pillow, NumPy, OpenCV, shell dan FFmpeg. board_engine, silent_film, vintage_engine, sound_bed dan skrip mux.

Foto, overlay papan, naskah, JSON film bisu dan cue → klip, WAV dan mux. Contoh rengasdengklok-1945 dan sarajevo-1914.

Transformasi dunia dan kartu, stempel, gambar tangan, iris dan mobil. Target 30 fps. Beberapa skrip bekerja saat dimuat. Hindari import langsung tanpa pemeriksaan.

align_timing memakai hitung vokal dan silencedetect. sound_bed 48 kHz, mix_and_mux dan verify memerlukan shell. Cocok sisipan arsip, gerak manusia ilustratif. Validasi lisensi foto dan font.

## Vintage Dossier · Kit arsip alternatif

[VintageDossier-Pack](../VintageDossier-Pack/) · [Sumber kunci](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx)

TypeScript/TSX, Remotion dan CLI 4.0.250, React 18.3.1, TypeScript 5.5.4, Fontsource, Python dan Bash.

Props dan aset staticFile → komposisi React, segmen dan MP4. 00-setup/engine/src/Root.tsx hanya mendaftarkan SelfTest 120 frame. Contoh World.tsx WW2 terpisah.

WorldCam, Cam, lapisan film, arsip cetak, garis, ikon militer. useCurrentFrame dan spring memberi jam frame. render_long.sh memakai 30 fps, rentang inklusif, 60 detik default per bagian.

tools/voice, mix.py mono, tekstur, SFX dan concat. Perlu npx, nproc, realpath. Port ide kamera dan papan jika bernilai. Audit syarat Remotion dan font sebelum adopsi. Contoh belum terdaftar sebagai film.

## YouTube Studio awal · Perangkat per bab

[youtube-documentary-studio](../youtube-documentary-studio/) · [Sumber kunci](../youtube-documentary-studio/scripts/map_engine.py)

Python, SciPy, OpenCV, NumPy, Pillow, JS WebGL dan FFmpeg. Empat skrip dan depthshot.js.

Koordinat, raster, kedalaman, segmen dan VO → peta, lapisan, mix serta hasil finishing. File mandiri, arahan bab dalam SKILL.md.

SplineCamera PCHIP, skala log, relief sintetis, kartu serta parallax. Target 1080p60 pada panduan.

audio_engine, finish dan flash_check tersedia. Serah terima per bab memerlukan pengendali. Pertahankan referensi, satukan salinan. Audit lisensi audio pustaka yang dipilih.

## YouTube Studio v2 · Perluasan 3D

[youtube-documentary-studio-v2](../youtube-documentary-studio-v2/) · [Sumber kunci](../youtube-documentary-studio-v2/scripts/render_env3d.py)

Basis awal ditambah JS Three.js, websocket Python, Chromium, alat shell eksternal dan FFmpeg.

Spec view dan jalur JSON → gambar, jangkar serta dolly MP4. anchor_math untuk kartu, silent_film untuk reka adegan, verify_master untuk QC.

Kamera pos/look/FOV, terrain sintetis dan jangkar. render_env3d default 60 fps. Beberapa metode lain punya jam sendiri.

J/L cut, futz dan audit pitch. Tambahan skrip nyata, Smart Auto-Director adalah arahan skill. Ketergantungan Linux dan proses browser menghalangi penggunaan langsung. Verifikasi sumber eksternal.

## YouTube Studio v3 · Audio dan QA

[youtube-documentary-studio-v3](../youtube-documentary-studio-v3/) · [Sumber kunci](../youtube-documentary-studio-v3/scripts/audio_engine.py)

Python, JS dan stack 3D yang sama dengan v2. Delapan skrip dan dua JS.

Input media, VO dan metadata → campuran, render komponen dan laporan. Aset dan referensi mengikuti struktur v2.

Peta, depthshot, jangkar dan env3d sama dengan v2. Target 60 fps. Belum ada bukti renderer episode terpadu dalam folder.

audio_engine menambahkan apply_vocal_pocket_eq dibanding v2. Pakai satu salinan dengan v3.1. Periksa kredit audio, font dan sumber gambar per proyek.

## YouTube Studio v3.1 · Referensi konsolidasi

[youtube-documentary-studio-v3.1](../youtube-documentary-studio-v3.1/) · [Sumber kunci](../youtube-documentary-studio-v3.1/scripts/verify_master.py)

Python, JS, Three.js, Chromium, OpenCV, SciPy, NumPy, FFmpeg. Implementasi executable sama dengan v3.

Keluaran per komponen, termasuk contact sheet dan pemeriksaan master. Perubahan panduan pengemasan tidak menambah renderer.

PCHIP, dolly, parallax dan kamera kartu. 60 fps pada resep utama. Sumber relief prosedural tidak menggantikan DEM.

J/L cut, EQ, audit gerak dan suara. Ambil utilitas yang lolos uji terisolasi. Jangan jalankan peluncur Chromium apa adanya. Lisensi aset serta sumber unduhan tetap perlu diperiksa.

## Sebelas film web mandiri

Masing-masing menerima waktu lokal dalam detik, aset base64, kontrol seek dan musik MPEG. Hasil langsung adalah tampilan browser. Jejak memakai currentTime audio dari objek JS. Sepuluh lainnya memakai audio dan tick. Tidak ada penghasil MP4 dalam film. Lihat [katalog](02-katalog-fungsi-animasi.md), [visual](05-evaluasi-kualitas-visual.md), [catatan sumber asli](catatan.json) dan [sematan](sematan.json). Evaluasi-10-Prototipe.html adalah galeri lama, terpisah dari uji baru.

|Demo|Detik|Renderer|Kamera dan fungsi|Keputusan|
|---|---|---|---|---|
|[Jejak-Pertama](../Jejak-Pertama.html)|72|Canvas 2D + UI HTML|Mercator dan potret|Pertahankan hierarki dan jeda. Ubah posisi label secara responsif. Potret dan fosil pembuka merupakan ilustrasi AI menurut catatan film.|
|[Orbit-Afrika](../Orbit-Afrika.html)|34|WebGL2 + DOM|Ray-sphere dan orbit|Ekstrak shader dan kamera. Kunci ukuran, peta akhir dan garis utara. Belum ada jaminan sambungan ke 02.|
|[Turkana-Purba](../Turkana-Purba.html)|38|WebGL2 + DOM + air|Mesh miring dan sabana|Kurangi puncak kabut pada shader baris 68–73. Pertahankan satu tepi danau. Nyatakan sabana sebagai rekonstruksi regional, bedakan Turkana dan Ledi-Geraru.|
|[Ledi-Geraru](../Ledi-Geraru.html)|46|WebGL2 + DOM + air|Foto dua arah dan pin|Ekstrak draw bagian anotasi. Pindah titik piksel ke koordinat foto ternormalisasi. Pertahankan kredit dan bedakan adegan penemuan dari dokumentasi.|
|[Batu-dan-Serpih](../Batu-dan-Serpih.html)|54|WebGL2 + DOM + air|Model batu berpose|Bangun ulang kontak dan bidang pecah untuk realisme. Pertahankan pengaturan urutan dan diagram. Jangan tetapkan spesies pembuat alat dari kedekatan lokasi.|
|[Melampaui-Afrika](../Melampaui-Afrika.html)|58|WebGL2 + DOM + air|Mercator dan lintasan|Gabungkan atlasFrame dengan sampel panjang lintasan Terekam. Bedakan umur lapisan dari fosil dan pisahkan potret ilustratif.|
|[Dunia-Para-Manusia](../Dunia-Para-Manusia.html)|72|Canvas 2D + UI HTML|Diagram serta profil|Ekstrak pair dan timeline. Revisi pohon sebelum digunakan. Beri indikator ketidakpastian dan skala foto. Jangan baca cabang skematis sebagai nenek moyang pasti.|
|[Dunia-Zaman-Es](../Dunia-Zaman-Es.html)|72|WebGL2 + DOM + air|Globe dan ambang laut|Ekstrak kontrol dan genangan. Pertumbuhan es dari masker maksimum hanya ilustrasi. Untuk kronologi perlu raster antarwaktu.|
|[Revolusi-Kognitif](../Revolusi-Kognitif.html)|72|Canvas 2D + UI HTML|Gelombang dan sungai|Gunakan data audio untuk bentuk sinyal dan foto untuk bukti. Simbol boleh dipakai untuk konsep, hindari klaim rekonstruksi percakapan.|
|[Revolusi-Pertanian](../Revolusi-Pertanian.html)|72|Canvas 2D + UI HTML|Desa dan populasi|Pertahankan hitungan sebagai skenario. Tambahkan variasi lahan dan pertumbuhan. Bangun ulang gerak biologis jika dimaksudkan realistis.|
|[Lahirnya-Peradaban](../Lahirnya-Peradaban.html)|72|Canvas 2D + UI HTML|Kota, wilayah dan niaga|Ambil simbol niaga, gunakan dua snapshot atau arsiran area pengaruh. Uji hunian terhadap kanal. Nyatakan sungai modern dan batas skematis.|

## Skill, contoh dan bukti keluaran

Tiga belas SKILL.md mengatur prosedur kerja. Pada empat versi YouTube, arahan pemilihan shot dan penguncian bab memerlukan agen yang menjalankannya. Lima skill Dossier membagi penulisan, aturan visual, toolkit, persiapan suara dan pipeline. GeoStory memakai master prompt dan docs/SPEC.md. Hanya kode, komponen dan CLI yang mendapat status implementasi. Kemampuan meriset, mengarang naskah atau memilih shot otomatis dari brief bebas tidak terbukti hanya dari instruksi tersebut.

|Panduan|Peran yang dapat ditelusuri|
|---|---|
|[historical-map-animation/SKILL.md](../historical-map-animation/SKILL.md)|Sprite dan foley|
|[nalarka-documentary-style/SKILL.md](../nalarka-documentary-style/SKILL.md)|Arsip dan papan|
|[sejarah-manusia/SKILL.md](../sejarah-manusia/SKILL.md)|Waktu ilmiah|
|[terekam-sejarah-studio/SKILL.md](../terekam-sejarah-studio/SKILL.md)|Fondasi produksi|
|[youtube-documentary-studio/SKILL.md](../youtube-documentary-studio/SKILL.md)|Perangkat per bab|
|[youtube-documentary-studio-v2/SKILL.md](../youtube-documentary-studio-v2/SKILL.md)|Perluasan 3D|
|[youtube-documentary-studio-v3/SKILL.md](../youtube-documentary-studio-v3/SKILL.md)|Audio dan QA|
|[youtube-documentary-studio-v3.1/SKILL.md](../youtube-documentary-studio-v3.1/SKILL.md)|Referensi konsolidasi|
|[VintageDossier-Pack/.claude/skills/dossier-creative-toolkit/SKILL.md](../VintageDossier-Pack/.claude/skills/dossier-creative-toolkit/SKILL.md)|Resep props, lihat kit.tsx|
|[VintageDossier-Pack/.claude/skills/dossier-pipeline/SKILL.md](../VintageDossier-Pack/.claude/skills/dossier-pipeline/SKILL.md)|Build dan QA, lihat tools/render_long.sh|
|[VintageDossier-Pack/.claude/skills/dossier-script/SKILL.md](../VintageDossier-Pack/.claude/skills/dossier-script/SKILL.md)|Tahapan ide hingga shot list, editorial|
|[VintageDossier-Pack/.claude/skills/dossier-style/SKILL.md](../VintageDossier-Pack/.claude/skills/dossier-style/SKILL.md)|Aturan rupa, lihat tokens.ts|
|[VintageDossier-Pack/.claude/skills/dossier-voice-sync/SKILL.md](../VintageDossier-Pack/.claude/skills/dossier-voice-sync/SKILL.md)|Trim dan alignment, lihat tools/voice|


Empat galeri menyimpan 232 pilihan dan contoh spec dalam [galeri.json](galeri.json). Pemutar menampilkan klip yang telah dirender. Beberapa sematan melayani satu contoh. Jumlah pilihan tidak dihitung sebagai fungsi. Folder hasil berisi 355 artefak seperti contoh Kabel Atlantik, proyek Sawit, laporan QA dan kredit audio. Tiga Markdown root memuat ide dan catatan keterbatasan, bukan renderer. Tidak ditemukan izin umum yang jelas untuk membagikan seluruh kode atau aset. Periksa per komponen di [07](07-audit-dataset-dan-lisensi.md).
