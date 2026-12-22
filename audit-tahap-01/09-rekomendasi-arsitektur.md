# 09 · PROPOSED · Arsitektur modular

## Keputusan arsitektur 01 · Satu proyek, beberapa renderer

Status usulan. Pilih alur Studio Terekam sebagai koordinator setelah isolasi konfigurasi. Bukti terkuat adalah hubungan nyata antara plan, stage, visual.render, sound, assemble, package dan verify serta contoh cache. GeoStory sudah diimpor Stage. Menjadikannya pengendali kedua akan menggandakan jam dan pengelolaan aset. Jejak menjadi acuan warna, komposisi, gerak dan label. sejarah-manusia menjadi pemilik konvensi waktu setelah perbaikan kalender. Pertahankan FFmpeg sebagai gerbang encoding.

Evaluasi alternatif memberi dua batas. Browser cocok untuk tampilan Jejak, tetapi audio currentTime serta UI tidak cukup sebagai jam render. Remotion menyediakan useCurrentFrame dan komponen deklaratif, tetapi Root saat ini hanya mendaftarkan SelfTest dan akan menambah rantai instalasi serta persyaratan lisensi. Tunda adopsi sampai uji terkontrol menunjukkan keuntungan. Pilih Python untuk peta dan komposisi yang sudah berfungsi. Gunakan browser terisolasi hanya untuk adegan yang memerlukannya. Pertukaran JSON dan media lossless mencegah konflik paket Python engine.

## Alur persetujuan

1. Arahan bebas dalam bahasa Indonesia diubah menjadi brief, batas ilmiah, tujuan setiap adegan dan daftar pertanyaan. Peneliti mencatat klaim, sumber, kutipan, tingkat kepastian dan pertentangan. Agen memeriksa kecocokan lalu menampilkan pengecualian untuk sutradara.
2. Penulis menyusun narasi Indonesia dan kamus pelafalan. Sutradara menyetujui naskah dan storyboard yang memperlihatkan bukti, ilustrasi dan skala ruang. Revisi terikat ID stabil.
3. Registri aset menyimpan hash asli, turunan, kredit, lisensi, hak tayang, lokasi, tanggal dan catatan penggunaan AI. Blokir produksi final jika syarat sumber belum terpenuhi.
4. Satu profil Charon menghasilkan atau menerima master. Setelah trim yang disetujui, kunci audio 48 kHz. Transkripsi Indonesia dipetakan ke kalimat dan token naskah. Peta pengucapan memisahkan tulisan ilmiah dan bentuk lisan. Ketidaksesuaian dilaporkan sebelum animasi.
5. Pengarah membangun shot dari kata kunci. Kamera, judul, rute dan cue bunyi mengikuti anchor. Jika durasi kurang, kurangi detail atau pecah shot. Jangan mempercepat suara otomatis. Potong gambar mengikuti napas dan batas informasi.
6. Renderer mengembalikan frame, status aset dan kotak informasi. Editor otomatis merakit gambar, menggabungkan musik, ambience dan efek dengan ducking VO. Bangun SRT serta kredit dari sumber yang benar-benar dipakai.
7. Sutradara menerima preview bersuara dengan waktu dan daftar klaim. Setelah revisi, tampilkan sebelum dan sesudah serta bagian terdampak. Kunci versi yang disetujui. Jalankan render final dan QC sebelum menyerahkan MP4, SRT, daftar kredit dan laporan.

## PROPOSED · Struktur satu episode

```text
series/
  shared/{style,fonts,assets,licenses,pronunciation}
  modules/{director,time,atlas,canvas,studio,audio,qc}
  episodes/E01/
    brief.json
    research/{claims.json,sources/}
    script/{narration.id.txt,storyboard.json}
    voice/{master.wav,tokens.json,sentences.json}
    scenes/{S010.json,S020.json}
    timeline.json
    review/{notes.json,approvals.json}
    cache/{frames,shots,stems,receipts}
    delivery/{episode.mp4,episode.id.srt,credits.md,qc.json}
```

## PROPOSED · Contoh kontrak adegan

Angka dan ID berikut ilustratif. Tidak ada file media atau fakta baru yang dihasilkan. Kalender sejarah terpisah dari jam pemutaran. Interval frame relatif ke adegan dan akhir eksklusif.

```json
{
  "id":"E01-S020", "revision":3, "status":"review",
  "renderer":"web-artifact", "style":"jejak-01", "seed":43,
  "format":{"width":1920,"height":1080,"fps":[30,1],"color":"bt709"},
  "voice":{"master":"VO-ID-01","sampleRate":48000,"samples":[480000,864000],"sentence":"N02"},
  "frames":[0,240],
  "claims":["C012"], "evidence":"foto spesimen",
  "assets":[{"id":"LD3501-viewB","rights":"R023","crop":[0,0,1,1]}],
  "camera":[{"frame":0,"scale":1},{"frame":210,"scale":1.08}],
  "layers":["photo","markers","labels","credit"],
  "cues":[{"anchor":"N02.w06.start","offsetSamples":0,"event":"reveal-markers","pointSpace":"image-normalized"}],
  "audio":{"music":"M01","ambience":"A03","fx":[]},
  "transition":{"kind":"cut","frames":0}
}
```

PROPOSED · Tambahan adegan peta menyimpan CRS sumber, koordinat [lon,lat], proyeksi keluaran, arah utara, skala, tanggal diminta dan tanggal representatif. Waktu ilmiah memakai unit, epoch, rentang dan keyakinan. BP 1950, years_ago acuan 2026 dan kalender SM/M tidak boleh bercampur tanpa konversi eksplisit.

## PROPOSED · API internal

|Panggilan usulan|Hasil dan kegagalan yang harus dilaporkan|
|---|---|
|compileBrief(text, sources, style)|Draft, klaim, kebutuhan visual dan klaim tanpa bukti|
|lockVoice(master, script, dictionary)|Hash master, kalimat, token, skor dan konflik kata|
|resolveTimeline(scenes, tokens, fps)|Batas frame absolut, durasi, cue dan konflik anchor|
|renderFrame(scene, localFrame, assets)|RGB/RGBA tanpa UI, kotak teks, jejak kamera atau kegagalan aset|
|renderRange(sceneHash, first, stop)|Berkas bagian dan receipt atau daftar bagian gagal|
|applyReview(version, timecode, note)|Patch JSON, estimasi dampak dan permintaan persetujuan|
|assembleEpisode(manifest, profile)|Preview atau master, SRT, kredit serta laporan QC|

Frame absolut = pembulatan batas sampel absolut × fps / 48000. Durasi adegan adalah selisih kedua batas. Semua renderer menggunakan waktu lokal yang berasal dari frame ini. Pada 30 fps satu frame setara 1.600 sampel. Cache memakai hash spesifikasi terurai, media dan irisannya, font, profil warna, renderer, seed, token relevan, ukuran, fps serta handle transisi. Pisahkan hash gambar dan audio.

## Contoh revisi terlokalisasi

“Detik 00:14, tahan penanda gigi dua detik lebih lama.” Versi timeline mengikat 14 detik ke frame 420, yaitu frame lokal 120 pada S020. Cari 60 frame yang dapat dialihkan dari akhir adegan tanpa menabrak cue narasi. Jika ada ruang, ubah hanya durasi penanda, bangun ulang rentang berubah dan sertakan handle bila menyentuh transisi. Jika tidak, tampilkan pilihan pengurangan gerak atau pergeseran potongan beserta biaya sinkronisasi untuk persetujuan. Jangan mengganti master diam-diam. Periksa hash bagian lain, render preview dengan jam yang sama, lalu mux ulang dan cocokkan keluaran dengan versi yang dikunci.

Preview ukuran kecil mempertahankan rasio, pemenggalan teks dan koordinat dunia yang sama. Untuk teks kritis turunkan skala dari komposisi target. Sutradara cukup memberi catatan dan persetujuan. Agen menangani file, render, pemulihan dan QA.
