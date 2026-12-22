# 03 · Keputusan per fungsi

REUSE berarti adaptasi ringan, MERGE menyatukan implementasi, REFACTOR memisahkan konteks, IMPROVE menaikkan mutu, REBUILD mengganti metode dan DEPRECATE menghentikan pemilihan untuk produksi baru. CREATE hanya untuk [kesenjangan PROPOSED](08-gap-analysis.md). Tidak ada penghapusan.


|Kategori|REUSE|MERGE|REFACTOR|IMPROVE|REBUILD|DEPRECATE|
|---|---|---|---|---|---|---|
|Kamera sinematik|0|3|10|3|0|0|
|Globe dan medan 3D|0|0|6|1|0|0|
|Peta sejarah|1|0|12|4|0|1|
|Paleogeografi|0|2|3|0|0|0|
|Migrasi dan rute|2|4|0|2|0|0|
|Wilayah dan batas|4|0|0|2|1|0|
|Perdagangan|0|2|0|1|0|0|
|Perang dan gerak militer|0|0|0|9|0|0|
|Artefak|0|0|1|4|0|0|
|Dokumen sejarah|1|12|2|0|0|0|
|Linimasa|4|2|0|0|0|1|
|Evolusi dan kekerabatan|0|0|0|3|0|0|
|Perbandingan dan anotasi|0|4|3|0|0|0|
|Populasi|0|0|1|0|0|0|
|Permukiman dan kota|0|2|0|3|0|0|
|Pertanian dan lahan|0|0|0|4|0|0|
|Iklim dan lingkungan|0|0|3|3|0|0|
|Manusia dan hewan|0|0|2|6|1|0|
|Objek dan fisika|0|0|0|2|2|0|
|Konsep abstrak|0|0|0|7|0|0|
|Visualisasi data|0|0|4|3|0|0|
|Tipografi dan takarir|3|0|1|0|0|0|
|Transisi|4|3|2|0|0|0|
|Efek dan pascaproses|3|6|1|0|0|0|
|Desain suara|2|14|6|0|0|1|
|Sinkronisasi narasi|3|0|3|3|0|0|
|Penyuntingan otomatis|1|0|6|0|0|0|
|Render dan ekspor|4|3|5|3|0|0|
|Total|32|57|71|63|4|3|

Untuk 1.789 simbol di luar seleksi, [indeks](indeks-lengkap.json) memberi triase mekanis terpisah. Definisi tertimpa atau salinan YDS lama mendapat DEPRECATE, kemiripan definisi mendapat MERGE, sisanya REFACTOR untuk isolasi jika dibutuhkan. Ini petunjuk penelusuran, bukan persetujuan mengganti fungsi, khususnya tes dan helper.

## REUSE

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|text|P0|[Jejak-Pertama.html:28](../Jejak-Pertama.html#L28)|Tetapkan font lokal dan ukur lebar bahasa Indonesia|
|caption|P0|[Jejak-Pertama.html:45](../Jejak-Pertama.html#L45)|Tetapkan font lokal dan ukur lebar bahasa Indonesia|
|card|P0|[Jejak-Pertama.html:37](../Jejak-Pertama.html#L37)|Tetapkan font lokal dan ukur lebar bahasa Indonesia|
|air|P0|[Jejak-Pertama.html:40](../Jejak-Pertama.html#L40)|Cek banding dan moiré setelah kompresi|
|glow|P0|[Jejak-Pertama.html:33](../Jejak-Pertama.html#L33)|Cek banding dan moiré setelah kompresi|
|vignette|P0|[Jejak-Pertama.html:44](../Jejak-Pertama.html#L44)|Cek banding dan moiré setelah kompresi|
|dated_features|P2|[terekam-sejarah-studio/pipeline/board_map.py:65](../terekam-sejarah-studio/pipeline/board_map.py#L65)|Wajib terjemahkan start dan end|
|Route.sample|P1|[terekam-sejarah-studio/pipeline/board_map_motion.py:168](../terekam-sejarah-studio/pipeline/board_map_motion.py#L168)|Jarak layar berbeda dari jarak geodesik|
|Route.draw|P1|[terekam-sejarah-studio/pipeline/board_map_motion.py:174](../terekam-sejarah-studio/pipeline/board_map_motion.py#L174)|Jarak layar berbeda dari jarak geodesik|
|Page.draw|P2|[terekam-sejarah-studio/pipeline/paper_document.py:117](../terekam-sejarah-studio/pipeline/paper_document.py#L117)|Bedakan reproduksi dari arsip asli|
|film_burn|P2|[terekam-sejarah-studio/pipeline/board_film.py:169](../terekam-sejarah-studio/pipeline/board_film.py#L169)|Hindari kilatan bertumpuk|
|planned_shutters|P2|[terekam-sejarah-studio/pipeline/board_film.py:70](../terekam-sejarah-studio/pipeline/board_film.py#L70)|Hindari kilatan bertumpuk|
|prepare|P0|[terekam-sejarah-studio/pipeline/sound.py:57](../terekam-sejarah-studio/pipeline/sound.py#L57)|Butuh audio yang sudah tersedia|
|audit|P0|[terekam-sejarah-studio/pipeline/research.py:10](../terekam-sejarah-studio/pipeline/research.py#L10)|Kebenaran ilmiah perlu peninjauan|
|normalize|P0|[terekam-sejarah-studio/pipeline/package.py:54](../terekam-sejarah-studio/pipeline/package.py#L54)|Uji offset AAC dan perubahan durasi|
|assemble|P0|[terekam-sejarah-studio/pipeline/package.py:83](../terekam-sejarah-studio/pipeline/package.py#L83)|Uji offset AAC dan perubahan durasi|
|check_clock|P0|[terekam-sejarah-studio/pipeline/tracking.py:189](../terekam-sejarah-studio/pipeline/tracking.py#L189)|Perlu trace yang juga berasal dari browser|
|check_motion|P0|[terekam-sejarah-studio/pipeline/tracking.py:10](../terekam-sejarah-studio/pipeline/tracking.py#L10)|Perlu trace yang juga berasal dari browser|
|view_at|P1|[sejarah-manusia/engine/deep_time.py:63](../sejarah-manusia/engine/deep_time.py#L63)|Maksimal 12 baris. Tata ulang label pendek|
|render_frame|P1|[sejarah-manusia/engine/deep_time.py:71](../sejarah-manusia/engine/deep_time.py#L71)|Maksimal 12 baris. Tata ulang label pendek|
|render_clip|P1|[sejarah-manusia/engine/deep_time.py:184](../sejarah-manusia/engine/deep_time.py#L184)|Maksimal 12 baris. Tata ulang label pendek|
|draw_hud|P1|[sejarah-manusia/engine/hud.py:23](../sejarah-manusia/engine/hud.py#L23)|Uji tumpang tindih takarir|
|iris|P2|[nalarka-documentary-style/scripts/silent_film.py:551](../nalarka-documentary-style/scripts/silent_film.py#L551)|Batasi pada segmen arsip|
|transition|P2|[nalarka-documentary-style/scripts/silent_film.py:556](../nalarka-documentary-style/scripts/silent_film.py#L556)|Batasi pada segmen arsip|
|HQ.render|P1|[terekam-sejarah-studio/pipeline/hq_render.py:39](../terekam-sejarah-studio/pipeline/hq_render.py#L39)|Uji memori untuk SSAA 2|
|select_snapshot|P2|[terekam-sejarah-studio/scripts/fetch_historical_map.py:27](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L27)|Terapkan pemeriksaan hak sebelum persetujuan|
|prepare|P2|[terekam-sejarah-studio/scripts/fetch_historical_map.py:57](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L57)|Terapkan pemeriksaan hak sebelum persetujuan|
|fetch|P2|[terekam-sejarah-studio/scripts/fetch_historical_map.py:89](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L89)|Terapkan pemeriksaan hak sebelum persetujuan|
|mix_span|P2|[terekam-sejarah-studio/pipeline/archive_audio.py:90](../terekam-sejarah-studio/pipeline/archive_audio.py#L90)|Pisahkan lisensi suara dan gambar|
|blend_beds|P0|[terekam-sejarah-studio/pipeline/music_transitions.py:18](../terekam-sejarah-studio/pipeline/music_transitions.py#L18)|Uji fase pada dua klip serupa|
|plan_cuts|P0|[terekam-sejarah-studio/pipeline/voice_trim.py:39](../terekam-sejarah-studio/pipeline/voice_trim.py#L39)|Kunci master sebelum alignment dan simpan asli|
|write_master|P0|[terekam-sejarah-studio/pipeline/voice_trim.py:60](../terekam-sejarah-studio/pipeline/voice_trim.py#L60)|Kunci master sebelum alignment dan simpan asli|


## MERGE

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|ray|P1|[Jejak-Pertama.html:97](../Jejak-Pertama.html#L97)|Cepat pada ruas panjang. Gunakan jarak kumulatif Route.sample|
|atlasFrame|P1|[Melampaui-Afrika.html:132](../Melampaui-Afrika.html#L132)|Kamera memiliki rumus sendiri. Ikat pada posisi lintasan dengan jeda|
|timeline|P1|[Dunia-Para-Manusia.html:65](../Dunia-Para-Manusia.html#L65)|Ambil data tervalidasi deep_time|
|draw|P1|[Dunia-Zaman-Es.html:116](../Dunia-Zaman-Es.html#L116)|Satukan dengan fillSea dan cek tanda kedalaman|
|mode|P1|[Dunia-Zaman-Es.html:161](../Dunia-Zaman-Es.html#L161)|Satukan dengan fillSea dan cek tanda kedalaman|
|village|P2|[Revolusi-Pertanian.html:102](../Revolusi-Pertanian.html#L102)|Satukan tata letak dengan 10 dan lindungi jalan|
|dwelling|P2|[Revolusi-Pertanian.html:88](../Revolusi-Pertanian.html#L88)|Satukan tata letak dengan 10 dan lindungi jalan|
|route|P2|[Lahirnya-Peradaban.html:97](../Lahirnya-Peradaban.html#L97)|Laju per ruas. Pisahkan barang, arah dan bukti transaksi|
|pin|P2|[Lahirnya-Peradaban.html:112](../Lahirnya-Peradaban.html#L112)|Laju per ruas. Pisahkan barang, arah dan bukti transaksi|
|cam_at|P0|[geo-story/GeoStory-Pack/engine/geostory/scene.py:38](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L38)|Samakan satuan pandangan km dengan FOV dan span|
|cam3d|P0|[geo-story/GeoStory-Pack/engine/geostory/scene.py:446](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L446)|Samakan satuan pandangan km dengan FOV dan span|
|project3d|P0|[geo-story/GeoStory-Pack/engine/geostory/scene.py:450](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L450)|Samakan satuan pandangan km dengan FOV dan span|
|L_route|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:94](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L94)|Pisahkan arah dari kepastian hipotesis|
|L_arrow|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:105](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L105)|Pisahkan arah dari kepastian hipotesis|
|S_timeline|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:373](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L373)|Sinkronkan dengan HUD|
|motion_blur|P1|[geo-story/GeoStory-Pack/engine/geostory/core.py:136](../geo-story/GeoStory-Pack/engine/geostory/core.py#L136)|Jangan gandakan grain dengan finishing master|
|zoom_blur|P1|[geo-story/GeoStory-Pack/engine/geostory/core.py:141](../geo-story/GeoStory-Pack/engine/geostory/core.py#L141)|Jangan gandakan grain dengan finishing master|
|bloom|P1|[geo-story/GeoStory-Pack/engine/geostory/core.py:213](../geo-story/GeoStory-Pack/engine/geostory/core.py#L213)|Jangan gandakan grain dengan finishing master|
|grade|P1|[geo-story/GeoStory-Pack/engine/geostory/core.py:163](../geo-story/GeoStory-Pack/engine/geostory/core.py#L163)|Jangan gandakan grain dengan finishing master|
|finish|P1|[geo-story/GeoStory-Pack/engine/geostory/core.py:169](../geo-story/GeoStory-Pack/engine/geostory/core.py#L169)|Jangan gandakan grain dengan finishing master|
|make_card|P2|[nalarka-documentary-style/scripts/board_engine.py:69](../nalarka-documentary-style/scripts/board_engine.py#L69)|Satukan dengan board Terekam|
|make_paper|P2|[nalarka-documentary-style/scripts/board_engine.py:92](../nalarka-documentary-style/scripts/board_engine.py#L92)|Satukan dengan board Terekam|
|card_anchor|P2|[nalarka-documentary-style/scripts/board_engine.py:122](../nalarka-documentary-style/scripts/board_engine.py#L122)|Satukan dengan board Terekam|
|make_paper_tracked|P2|[nalarka-documentary-style/scripts/board_engine.py:129](../nalarka-documentary-style/scripts/board_engine.py#L129)|Satukan dengan board Terekam|
|scene_document|P2|[nalarka-documentary-style/scripts/silent_film.py:192](../nalarka-documentary-style/scripts/silent_film.py#L192)|Tandai teks rekaan|
|scene_newspaper|P2|[nalarka-documentary-style/scripts/silent_film.py:246](../nalarka-documentary-style/scripts/silent_film.py#L246)|Tandai teks rekaan|
|foley_sword_clash|P2|[historical-map-animation/scripts/foley_mixer.py:79](../historical-map-animation/scripts/foley_mixer.py#L79)|Samakan laju sampel dan seed|
|foley_ocean_and_ship|P2|[historical-map-animation/scripts/foley_mixer.py:103](../historical-map-animation/scripts/foley_mixer.py#L103)|Samakan laju sampel dan seed|
|foley_desert_march|P2|[historical-map-animation/scripts/foley_mixer.py:142](../historical-map-animation/scripts/foley_mixer.py#L142)|Samakan laju sampel dan seed|
|Print|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:76](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L76)|Perlu aset staticFile dan gaya bersama|
|PenPath|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:120](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L120)|Perlu aset staticFile dan gaya bersama|
|Stamp|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:146](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L146)|Perlu aset staticFile dan gaya bersama|
|StringLine|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:136](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L136)|Perlu aset staticFile dan gaya bersama|
|Scene|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:58](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L58)|Cek batas kilatan|
|Shutter|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:73](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L73)|Cek batas kilatan|
|BurnFlash|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:69](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L69)|Cek batas kilatan|
|build_jl_cut_music_bed|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:241](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L241)|Jaga master Charon tetap bersih|
|apply_vocal_pocket_eq|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:153](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L153)|Jaga master Charon tetap bersih|
|apply_futz_archival|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:176](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L176)|Jaga master Charon tetap bersih|
|apply_silence_drops|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:294](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L294)|Jaga master Charon tetap bersih|
|shot_filters|P1|[youtube-documentary-studio-v3.1/scripts/finish.py:33](../youtube-documentary-studio-v3.1/scripts/finish.py#L33)|Hindari koreksi dua kali|
|check_bitstream|P0|[youtube-documentary-studio-v3.1/scripts/verify_master.py:61](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L61)|Bandingkan dengan aturan Terekam dan periksa positif palsu|
|analyze_luma_and_motion|P0|[youtube-documentary-studio-v3.1/scripts/verify_master.py:67](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L67)|Bandingkan dengan aturan Terekam dan periksa positif palsu|
|check_audio_metrics|P0|[youtube-documentary-studio-v3.1/scripts/verify_master.py:100](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L100)|Bandingkan dengan aturan Terekam dan periksa positif palsu|
|draw_pen|P1|[terekam-sejarah-studio/pipeline/board_effects.py:173](../terekam-sejarah-studio/pipeline/board_effects.py#L173)|Satukan dengan koordinat foto 03|
|lettering|P1|[terekam-sejarah-studio/pipeline/board_effects.py:219](../terekam-sejarah-studio/pipeline/board_effects.py#L219)|Satukan dengan koordinat foto 03|
|mix|P1|[geo-story/GeoStory-Pack/engine/geostory/audio.py:129](../geo-story/GeoStory-Pack/engine/geostory/audio.py#L129)|Sesuaikan dengan bus Studio|
|whoosh|P1|[geo-story/GeoStory-Pack/engine/geostory/audio.py:15](../geo-story/GeoStory-Pack/engine/geostory/audio.py#L15)|Sesuaikan dengan bus Studio|
|whoosh|P2|[nalarka-documentary-style/scripts/sound_bed.py:21](../nalarka-documentary-style/scripts/sound_bed.py#L21)|Samakan headroom|
|card_anchor|P1|[youtube-documentary-studio-v3.1/scripts/anchor_math.py:21](../youtube-documentary-studio-v3.1/scripts/anchor_math.py#L21)|Uji rotasi, pivot dan pemotongan foto|
|text_underline_world|P1|[youtube-documentary-studio-v3.1/scripts/anchor_math.py:65](../youtube-documentary-studio-v3.1/scripts/anchor_math.py#L65)|Uji rotasi, pivot dan pemotongan foto|
|scene_document|P2|[youtube-documentary-studio-v3.1/scripts/silent_film.py:194](../youtube-documentary-studio-v3.1/scripts/silent_film.py#L194)|Bandingkan dengan Nalarka sebelum memilih variasi|
|scene_newspaper|P2|[youtube-documentary-studio-v3.1/scripts/silent_film.py:248](../youtube-documentary-studio-v3.1/scripts/silent_film.py#L248)|Bandingkan dengan Nalarka sebelum memilih variasi|
|add_sfx|P2|[youtube-documentary-studio/scripts/audio_engine.py:185](../youtube-documentary-studio/scripts/audio_engine.py#L185)|Gabungkan pustaka audio|
|sfx_whoosh|P2|[youtube-documentary-studio/scripts/audio_engine.py:203](../youtube-documentary-studio/scripts/audio_engine.py#L203)|Gabungkan pustaka audio|
|apply_futz_archival|P1|[youtube-documentary-studio-v2/scripts/audio_engine.py:192](../youtube-documentary-studio-v2/scripts/audio_engine.py#L192)|Bandingkan dengan versi 3 pada level yang sama|
|build_jl_cut_music_bed|P1|[youtube-documentary-studio-v2/scripts/audio_engine.py:257](../youtube-documentary-studio-v2/scripts/audio_engine.py#L257)|Bandingkan dengan versi 3 pada level yang sama|


## REFACTOR

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|africa|P0|[Jejak-Pertama.html:108](../Jejak-Pertama.html#L108)|Koordinat dan tempo tertanam. Ekspor sebagai keyframe|
|prep|P1|[Jejak-Pertama.html:72](../Jejak-Pertama.html#L72)|Relief modern, tanpa deformasi kerak. Simpan datum dan skenario|
|fillSea|P1|[Jejak-Pertama.html:81](../Jejak-Pertama.html#L81)|Relief modern, tanpa deformasi kerak. Simpan datum dan skenario|
|sunda|P1|[Jejak-Pertama.html:128](../Jejak-Pertama.html#L128)|Relief modern, tanpa deformasi kerak. Simpan datum dan skenario|
|map|P0|[Jejak-Pertama.html:89](../Jejak-Pertama.html#L89)|Offset ubin tetap. Satukan transformasi label dan relief|
|label|P0|[Jejak-Pertama.html:96](../Jejak-Pertama.html#L96)|Offset ubin tetap. Satukan transformasi label dan relief|
|scene|P0|[Jejak-Pertama.html:144](../Jejak-Pertama.html#L144)|Batas 72 detik tetap. Pisahkan jadwal dari gambar|
|save|P0|[Jejak-Pertama.html:27](../Jejak-Pertama.html#L27)|Batas 72 detik tetap. Pisahkan jadwal dari gambar|
|main|P0|[Orbit-Afrika.html:20](../Orbit-Afrika.html#L20)|Relief terutama tekstur. Pisahkan sampler dari kamera|
|draw|P0|[Orbit-Afrika.html:91](../Orbit-Afrika.html#L91)|Tujuan tetap. Kunci ukuran buffer dan arah akhir|
|draw|P0|[Ledi-Geraru.html:81](../Ledi-Geraru.html#L81)|Titik piksel pada foto tertentu. Normalisasi terhadap citra asal|
|draw|P1|[Melampaui-Afrika.html:162](../Melampaui-Afrika.html#L162)|Pisahkan bagian Dmanisi dari perjalanan|
|skull|P1|[Dunia-Para-Manusia.html:83](../Dunia-Para-Manusia.html#L83)|Nyatakan tanpa skala jika belum dikalibrasi|
|pair|P1|[Dunia-Para-Manusia.html:93](../Dunia-Para-Manusia.html#L93)|Nyatakan tanpa skala jika belum dikalibrasi|
|fire|P2|[Revolusi-Kognitif.html:50](../Revolusi-Kognitif.html#L50)|Periksa arah cahaya wajah|
|population|P2|[Revolusi-Pertanian.html:121](../Revolusi-Pertanian.html#L121)|Tampilkan asumsi dan rentang ketidakpastian|
|render_map|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:395](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L395)|Uji label bertabrakan dan antimeridian|
|L_region|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:64](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L64)|Uji label bertabrakan dan antimeridian|
|L_border|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:80](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L80)|Uji label bertabrakan dan antimeridian|
|L_marker|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:233](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L233)|Uji label bertabrakan dan antimeridian|
|L_label|P1|[geo-story/GeoStory-Pack/engine/geostory/scene.py:241](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L241)|Uji label bertabrakan dan antimeridian|
|S_bars|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:149](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L149)|Validasi satuan dan pembulatan|
|S_counter|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:167](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L167)|Validasi satuan dan pembulatan|
|S_dots|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:262](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L262)|Validasi satuan dan pembulatan|
|S_stat|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:257](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L257)|Validasi satuan dan pembulatan|
|frame_at|P0|[geo-story/GeoStory-Pack/engine/geostory/scene.py:512](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L512)|FPS diimpor ke scene.py. Pastikan jam worker ikut berubah ketika format diubah|
|render_shot|P0|[geo-story/GeoStory-Pack/engine/geostory/scene.py:507](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L507)|Konteks dan format global perlu isolasi|
|snow|P1|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:286](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L286)|Tidak mengukur iklim|
|ocean_life|P1|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:390](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L390)|Tidak mengukur iklim|
|cloud_shadows|P1|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:401](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L401)|Tidak mengukur iklim|
|buildRoom|P1|[geo-story/GeoStory-Pack/engine/env3d/env.js:99](../geo-story/GeoStory-Pack/engine/env3d/env.js#L99)|Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata|
|buildTerrain|P1|[geo-story/GeoStory-Pack/engine/env3d/env.js:125](../geo-story/GeoStory-Pack/engine/env3d/env.js#L125)|Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata|
|heightAt|P1|[geo-story/GeoStory-Pack/engine/env3d/env.js:124](../geo-story/GeoStory-Pack/engine/env3d/env.js#L124)|Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata|
|water|P1|[geo-story/GeoStory-Pack/engine/env3d/env.js:128](../geo-story/GeoStory-Pack/engine/env3d/env.js#L128)|Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata|
|sunLight|P1|[geo-story/GeoStory-Pack/engine/env3d/env.js:119](../geo-story/GeoStory-Pack/engine/env3d/env.js#L119)|Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata|
|try_dem|P1|[geo-story/GeoStory-Pack/engine/geo/build_plate.py:106](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L106)|Periksa sumber dan tandai fallback|
|hillshade|P1|[geo-story/GeoStory-Pack/engine/geo/build_plate.py:37](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L37)|Periksa sumber dan tandai fallback|
|rasterize|P1|[geo-story/GeoStory-Pack/engine/geo/build_plate.py:79](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L79)|Periksa sumber dan tandai fallback|
|path_pose|P0|[terekam-sejarah-studio/pipeline/camera.py:32](../terekam-sejarah-studio/pipeline/camera.py#L32)|Kunci orientasi dan batas gambar|
|map_matrix|P0|[terekam-sejarah-studio/pipeline/camera.py:58](../terekam-sejarah-studio/pipeline/camera.py#L58)|Kunci orientasi dan batas gambar|
|still_matrix|P0|[terekam-sejarah-studio/pipeline/camera.py:92](../terekam-sejarah-studio/pipeline/camera.py#L92)|Kunci orientasi dan batas gambar|
|thread_path|P2|[terekam-sejarah-studio/pipeline/evidence_board.py:151](../terekam-sejarah-studio/pipeline/evidence_board.py#L151)|Cek garis melintasi teks|
|project_pose|P2|[terekam-sejarah-studio/pipeline/evidence_board.py:141](../terekam-sejarah-studio/pipeline/evidence_board.py#L141)|Cek garis melintasi teks|
|mix|P0|[terekam-sejarah-studio/pipeline/sound.py:207](../terekam-sejarah-studio/pipeline/sound.py#L207)|Uji pumping dan memori stereo panjang|
|_smooth_duck_envelope|P0|[terekam-sejarah-studio/pipeline/sound.py:179](../terekam-sejarah-studio/pipeline/sound.py#L179)|Uji pumping dan memori stereo panjang|
|normalize_vo_rms|P0|[terekam-sejarah-studio/pipeline/sound.py:126](../terekam-sejarah-studio/pipeline/sound.py#L126)|Uji pumping dan memori stereo panjang|
|align|P0|[terekam-sejarah-studio/narration.py:92](../terekam-sejarah-studio/narration.py#L92)|Uji nama ilmiah dan angka Indonesia|
|whisper_words|P0|[terekam-sejarah-studio/narration.py:223](../terekam-sejarah-studio/narration.py#L223)|Uji nama ilmiah dan angka Indonesia|
|attach|P0|[terekam-sejarah-studio/narration.py:347](../terekam-sejarah-studio/narration.py#L347)|Uji nama ilmiah dan angka Indonesia|
|plan|P0|[terekam-sejarah-studio/pipeline/director.py:65](../terekam-sejarah-studio/pipeline/director.py#L65)|Hindari akumulasi pembulatan per shot|
|review|P0|[terekam-sejarah-studio/pipeline/director.py:169](../terekam-sejarah-studio/pipeline/director.py#L169)|Hindari akumulasi pembulatan per shot|
|render|P0|[terekam-sejarah-studio/pipeline/visual.py:463](../terekam-sejarah-studio/pipeline/visual.py#L463)|Periksa validitas cache dan tetangga transisi|
|frame_source|P0|[terekam-sejarah-studio/pipeline/visual.py:53](../terekam-sejarah-studio/pipeline/visual.py#L53)|Periksa validitas cache dan tetangga transisi|
|subtitles|P0|[terekam-sejarah-studio/pipeline/package.py:22](../terekam-sejarah-studio/pipeline/package.py#L22)|Laporkan jika jumlah token berbeda|
|extract_sprite_and_inpaint_bg|P2|[historical-map-animation/scripts/engine_25d.py:19](../historical-map-animation/scripts/engine_25d.py#L19)|Warna tepi rumit dapat mengotori masker|
|paste_moving_sprite|P2|[historical-map-animation/scripts/engine_25d.py:69](../historical-map-animation/scripts/engine_25d.py#L69)|Warna tepi rumit dapat mengotori masker|
|WorldCam|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:161](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L161)|Jaga konsistensi transformasi CSS saat diekspor|
|Cam|P2|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:48](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L48)|Jaga konsistensi transformasi CSS saat diekspor|
|SplineCamera.at|P1|[youtube-documentary-studio-v3.1/scripts/map_engine.py:152](../youtube-documentary-studio-v3.1/scripts/map_engine.py#L152)|Interpolasi lintang linier pada peta ini|
|main|P1|[youtube-documentary-studio-v3.1/scripts/render_env3d.py:117](../youtube-documentary-studio-v3.1/scripts/render_env3d.py#L117)|Jangan jalankan apa adanya. launch_cdp baris 64 menghentikan semua proses chromium pada sistem yang mendukung pkill|
|configure|P0|[terekam-sejarah-studio/pipeline/stage.py:19](../terekam-sejarah-studio/pipeline/stage.py#L19)|Nilai 60 tertanam. Jadikan fps input eksplisit dan kosongkan cache terkait|
|Stage.frame|P0|[terekam-sejarah-studio/pipeline/stage.py:209](../terekam-sejarah-studio/pipeline/stage.py#L209)|Pisahkan pekerja agar konfigurasi tidak tertukar|
|Flight.at|P1|[terekam-sejarah-studio/pipeline/world.py:114](../terekam-sejarah-studio/pipeline/world.py#L114)|Uji pergantian garis tanggal|
|Flight.matrix|P1|[terekam-sejarah-studio/pipeline/world.py:146](../terekam-sejarah-studio/pipeline/world.py#L146)|Uji pergantian garis tanggal|
|brief|P0|[terekam-sejarah-studio/pipeline/script_engine.py:18](../terekam-sejarah-studio/pipeline/script_engine.py#L18)|Perlu penghubung bahasa natural dan persetujuan|
|compile_script|P0|[terekam-sejarah-studio/pipeline/script_engine.py:39](../terekam-sejarah-studio/pipeline/script_engine.py#L39)|Perlu penghubung bahasa natural dan persetujuan|
|sources|P0|[terekam-sejarah-studio/pipeline/delivery.py:26](../terekam-sejarah-studio/pipeline/delivery.py#L26)|Jangan aktifkan pengemasan otomatis|
|publication|P0|[terekam-sejarah-studio/pipeline/delivery.py:73](../terekam-sejarah-studio/pipeline/delivery.py#L73)|Jangan aktifkan pengemasan otomatis|
|build_orchestral_score|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:457](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L457)|Uji dengan VO Indonesia dan sumber berizin|
|mix_documentary_audio|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:491](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L491)|Uji dengan VO Indonesia dan sumber berizin|
|audit_audio_librosa|P1|[youtube-documentary-studio-v3.1/scripts/audio_engine.py:594](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L594)|Uji dengan VO Indonesia dan sumber berizin|


## IMPROVE

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|branch|P1|[Jejak-Pertama.html:54](../Jejak-Pertama.html#L54)|Panjang tidak berskala. Beri label pertukaran gen|
|portrait|P1|[Jejak-Pertama.html:46](../Jejak-Pertama.html#L46)|Jangan jadikan ilustrasi AI bukti spesimen|
|picture|P1|[Jejak-Pertama.html:38](../Jejak-Pertama.html#L38)|Jangan jadikan ilustrasi AI bukti spesimen|
|main|P1|[Turkana-Purba.html:17](../Turkana-Purba.html#L17)|Cocokkan titik danau dengan 01|
|main|P1|[Turkana-Purba.html:42](../Turkana-Purba.html#L42)|Kabut menutup horizon. Pertahankan satu acuan|
|life|P1|[Turkana-Purba.html:98](../Turkana-Purba.html#L98)|Kabut menutup horizon. Pertahankan satu acuan|
|main|P0|[Ledi-Geraru.html:24](../Ledi-Geraru.html#L24)|Bayangan kontak lemah. Pisahkan ilustrasi dan foto ilmiah|
|make|P2|[Batu-dan-Serpih.html:97](../Batu-dan-Serpih.html#L97)|Uji siluet dan kesesuaian bidang pecah|
|point|P2|[Batu-dan-Serpih.html:99](../Batu-dan-Serpih.html#L99)|Uji siluet dan kesesuaian bidang pecah|
|tree|P1|[Dunia-Para-Manusia.html:48](../Dunia-Para-Manusia.html#L48)|Percabangan bisa dianggap kepastian. Tambah tingkat keyakinan|
|branch|P1|[Dunia-Para-Manusia.html:37](../Dunia-Para-Manusia.html#L37)|Percabangan bisa dianggap kepastian. Tambah tingkat keyakinan|
|main|P1|[Dunia-Zaman-Es.html:21](../Dunia-Zaman-Es.html#L21)|Masker maksimum tidak memberi kronologi. Ganti dengan irisan waktu|
|wave|P2|[Revolusi-Kognitif.html:60](../Revolusi-Kognitif.html#L60)|Gunakan sampel VO jika menyebut sinyal sebenarnya|
|sign|P2|[Revolusi-Kognitif.html:33](../Revolusi-Kognitif.html#L33)|Gunakan sampel VO jika menyebut sinyal sebenarnya|
|mapScene|P2|[Revolusi-Kognitif.html:68](../Revolusi-Kognitif.html#L68)|Gunakan sampel VO jika menyebut sinyal sebenarnya|
|relic|P2|[Revolusi-Kognitif.html:86](../Revolusi-Kognitif.html#L86)|Pasangkan dengan foto bersumber|
|grain|P2|[Revolusi-Pertanian.html:34](../Revolusi-Pertanian.html#L34)|Kalibrasi morfologi dan musim|
|stalk|P2|[Revolusi-Pertanian.html:35](../Revolusi-Pertanian.html#L35)|Kalibrasi morfologi dan musim|
|field|P2|[Revolusi-Pertanian.html:45](../Revolusi-Pertanian.html#L45)|Kalibrasi morfologi dan musim|
|plant|P2|[Revolusi-Pertanian.html:63](../Revolusi-Pertanian.html#L63)|Kalibrasi morfologi dan musim|
|block|P2|[Lahirnya-Peradaban.html:73](../Lahirnya-Peradaban.html#L73)|Atap berulang. Tambah variasi dan larangan bangun|
|village|P2|[Lahirnya-Peradaban.html:60](../Lahirnya-Peradaban.html#L60)|Atap berulang. Tambah variasi dan larangan bangun|
|dwelling|P2|[Lahirnya-Peradaban.html:46](../Lahirnya-Peradaban.html#L46)|Atap berulang. Tambah variasi dan larangan bangun|
|L_traffic|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:129](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L129)|Belum menyatakan volume perdagangan|
|L_zonefill|P2|[geo-story/GeoStory-Pack/engine/geostory/scene.py:339](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L339)|Tidak menentukan validitas tahun|
|explosion|P3|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:201](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L201)|Perlu skala medan dan waktu peristiwa|
|smoke|P3|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:221](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L221)|Perlu skala medan dan waktu peristiwa|
|trail|P3|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:230](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L230)|Perlu skala medan dan waktu peristiwa|
|muzzle|P3|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:279](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L279)|Perlu skala medan dan waktu peristiwa|
|sweep|P3|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:263](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L263)|Perlu skala medan dan waktu peristiwa|
|walk_params|P2|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:140](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L140)|Gerak datar. Batasi pada diagram|
|draw_char|P2|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:145](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L145)|Gerak datar. Batasi pada diagram|
|draw_actors|P2|[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:180](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L180)|Gerak datar. Batasi pada diagram|
|EraWipe.frame|P2|[terekam-sejarah-studio/pipeline/board_map.py:243](../terekam-sejarah-studio/pipeline/board_map.py#L243)|Labeli tanggal kedua snapshot|
|Editorial.cause|P2|[terekam-sejarah-studio/pipeline/editorial.py:259](../terekam-sejarah-studio/pipeline/editorial.py#L259)|Ubah gaya terang agar sesuai acuan|
|Editorial.mechanism|P2|[terekam-sejarah-studio/pipeline/editorial.py:499](../terekam-sejarah-studio/pipeline/editorial.py#L499)|Ubah gaya terang agar sesuai acuan|
|Editorial.concept|P2|[terekam-sejarah-studio/pipeline/editorial.py:520](../terekam-sejarah-studio/pipeline/editorial.py#L520)|Ubah gaya terang agar sesuai acuan|
|Editorial.diagram_flow|P2|[terekam-sejarah-studio/pipeline/editorial.py:409](../terekam-sejarah-studio/pipeline/editorial.py#L409)|Ubah gaya terang agar sesuai acuan|
|Editorial.data|P2|[terekam-sejarah-studio/pipeline/editorial.py:274](../terekam-sejarah-studio/pipeline/editorial.py#L274)|Periksa basis perbandingan dan kontras|
|Editorial.comparison|P2|[terekam-sejarah-studio/pipeline/editorial.py:322](../terekam-sejarah-studio/pipeline/editorial.py#L322)|Periksa basis perbandingan dan kontras|
|Editorial.evolution|P2|[terekam-sejarah-studio/pipeline/editorial.py:287](../terekam-sejarah-studio/pipeline/editorial.py#L287)|Periksa basis perbandingan dan kontras|
|stamp|P0|[terekam-sejarah-studio/pipeline/cache.py:13](../terekam-sejarah-studio/pipeline/cache.py#L13)|Tambahkan hash isi dan versi renderer|
|reusable|P0|[terekam-sejarah-studio/pipeline/cache.py:19](../terekam-sejarah-studio/pipeline/cache.py#L19)|Tambahkan hash isi dan versi renderer|
|remember|P0|[terekam-sejarah-studio/pipeline/cache.py:31](../terekam-sejarah-studio/pipeline/cache.py#L31)|Tambahkan hash isi dan versi renderer|
|from_historical_basemaps|P1|[sejarah-manusia/engine/data.py:52](../sejarah-manusia/engine/data.py#L52)|Uji skema rilis dan tolak di luar rentang|
|from_cliopatria|P1|[sejarah-manusia/engine/data.py:62](../sejarah-manusia/engine/data.py#L62)|Uji skema rilis dan tolak di luar rentang|
|from_terra_tempora|P1|[sejarah-manusia/engine/data.py:74](../sejarah-manusia/engine/data.py#L74)|Uji skema rilis dan tolak di luar rentang|
|SnapshotPicker.pick|P1|[sejarah-manusia/engine/data.py:99](../sejarah-manusia/engine/data.py#L99)|Uji skema rilis dan tolak di luar rentang|
|render_frame|P1|[sejarah-manusia/engine/sites.py:139](../sejarah-manusia/engine/sites.py#L139)|Ganti dasar datar untuk latar sinematik|
|render_clip|P1|[sejarah-manusia/engine/sites.py:254](../sejarah-manusia/engine/sites.py#L254)|Ganti dasar datar untuk latar sinematik|
|figure|P2|[nalarka-documentary-style/scripts/silent_film.py:303](../nalarka-documentary-style/scripts/silent_film.py#L303)|Bukan animasi anatomis|
|animal|P2|[nalarka-documentary-style/scripts/silent_film.py:393](../nalarka-documentary-style/scripts/silent_film.py#L393)|Bukan animasi anatomis|
|scene_action|P2|[nalarka-documentary-style/scripts/silent_film.py:415](../nalarka-documentary-style/scripts/silent_film.py#L415)|Bukan animasi anatomis|
|apply_25d_camera|P2|[historical-map-animation/scripts/engine_25d.py:128](../historical-map-animation/scripts/engine_25d.py#L128)|Ukuran default 720 × 1280. Ubah ke lanskap dan hindari tepi kosong|
|TroopsIcon|P3|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:313](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L313)|Simbol tidak menunjukkan jumlah unit|
|PlaneIcon|P3|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:229](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L229)|Simbol tidak menunjukkan jumlah unit|
|TankIcon|P3|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:214](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L214)|Simbol tidak menunjukkan jumlah unit|
|MissileIcon|P3|[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:300](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L300)|Simbol tidak menunjukkan jumlah unit|
|depthShot|P2|[youtube-documentary-studio-v3.1/assets/depthshot.js:89](../youtube-documentary-studio-v3.1/assets/depthshot.js#L89)|Periksa lubang disoklusi dan pagar tepi|
|drawAt|P2|[youtube-documentary-studio-v3.1/assets/depthshot.js:123](../youtube-documentary-studio-v3.1/assets/depthshot.js#L123)|Periksa lubang disoklusi dan pagar tepi|
|forced|P1|[geo-story/GeoStory-Pack/engine/tools/align_words.py:9](../geo-story/GeoStory-Pack/engine/tools/align_words.py#L9)|Jangan asumsikan model cocok bahasa Indonesia|
|fallback|P1|[geo-story/GeoStory-Pack/engine/tools/align_words.py:29](../geo-story/GeoStory-Pack/engine/tools/align_words.py#L29)|Jangan asumsikan model cocok bahasa Indonesia|
|syl|P1|[nalarka-documentary-style/scripts/align_timing.py:25](../nalarka-documentary-style/scripts/align_timing.py#L25)|Hanya fallback, periksa singkatan|


## REBUILD

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|stones|P2|[Batu-dan-Serpih.html:118](../Batu-dan-Serpih.html#L118)|Kontak dan retakan tidak dihitung. Ganti dengan geometri yang saling cocok|
|part|P2|[Batu-dan-Serpih.html:121](../Batu-dan-Serpih.html#L121)|Kontak dan retakan tidak dihitung. Ganti dengan geometri yang saling cocok|
|forage|P2|[Revolusi-Pertanian.html:50](../Revolusi-Pertanian.html#L50)|Tidak cukup untuk rekonstruksi realistis. Pertahankan hanya untuk ikon|
|mapScene|P2|[Lahirnya-Peradaban.html:90](../Lahirnya-Peradaban.html#L90)|Ganti perluasan radial dengan snapshot jika mengklaim batas sejarah|


## DEPRECATE

|Definisi|Prioritas|Lokasi|Alasan atau syarat|
|---|---|---|---|
|build_or_load_relief_map|P1|[youtube-documentary-studio-v3.1/scripts/map_engine.py:88](../youtube-documentary-studio-v3.1/scripts/map_engine.py#L88)|Jangan gunakan untuk bukti elevasi|
|render|P1|[sejarah-manusia/scripts/linimasa.py:40](../sejarah-manusia/scripts/linimasa.py#L40)|Utamakan deep_time yang menerima lebih banyak baris|
|apply_vocal_pocket_eq|P1|[youtube-documentary-studio-v3/scripts/audio_engine.py:153](../youtube-documentary-studio-v3/scripts/audio_engine.py#L153)|Salinan identik versi 3.1, rawat satu|

