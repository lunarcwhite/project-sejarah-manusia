# 02 · Katalog fungsi animasi dan produksi

230 definisi pilihan di 28 kategori memiliki rekomendasi teknis. [JSON utama](function-catalog.json) · [Indeks lebih luas](indeks-lengkap.json) · [Contoh konfigurasi demo](galeri.json). Keterangan mekanisme dan keluaran bersama berlaku untuk satu keluarga fungsi. Satu entri berarti deklarasi pada lokasi tertentu. Salinan di file lain tetap dihitung sebagai deklarasi. Fungsi internal perlu konteks modulnya. Contoh dengan nomor baris adalah petikan lokasi pemakaian di file yang sama, bisa terpotong. Pola pemakaian menjelaskan tanda tangan dan belum tentu dapat dipanggil dari luar. Parameter shader juga berasal dari uniform dan sampler. Dependensi Python mencakup impor file, termasuk bawaan dan impor lokal.

Lingkup lebih luas berisi 1.389 def Python dari AST, 556 fungsi atau metode bernama JS/TS dari Babel dan 74 kandidat shader dari pola deklarasi GLSL. Konten base64 panjang disingkat dalam memori sebelum parsing JS. Import map page.html berupa JSON. Indeks mencakup alat, UI, tes, fungsi bersarang dan salinan. Callback anonim, isi string selain pola shader, perintah shell dan skrip top-level tidak dihitung sebagai fungsi terpisah. Angka 2.019 tidak menunjukkan jumlah efek unik. [Kelas](kelas.json) dan [potongan panggilan Python](panggilan.json) membantu penelusuran.

## 01 · Kamera sinematik

### `africa(t)` · REFACTOR P0

[Jejak-Pertama.html:108](../Jejak-Pertama.html#L108) · Jejak-Pertama · JS/TS

Mengubah pusat, lebar cakupan dan rotasi Mercator saat berpindah dari Afrika ke timur. Keluaran modul — Bingkai peta. Terikat konteks atau konfigurasi. Koordinat dan tempo tertanam. Ekspor sebagai keyframe.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `157 · if(t>=28&&t<51)save(sm(28,29,t),()=>africa(t-28))`

### `draw()` · REFACTOR P0

[Orbit-Afrika.html:91](../Orbit-Afrika.html#L91) · Orbit-Afrika · JS/TS

Mengirim angle, roll, center dan jarak eksponensial ke shader. Keluaran modul — Globe menuju Turkana. Terikat konteks atau konfigurasi. Tujuan tetap. Kunci ukuran buffer dan arah akhir.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara pada orbit, buffer bergantung ukuran layar · penilaian tingkat adegan.

Contoh — `103 · window.draw=draw;ready=true;$('#status').hidden=true;draw();new ResizeObserver(draw).observe(cv);`

### `cam_at(mp, keys, t, actors=None)` · MERGE P0

[geo-story/GeoStory-Pack/engine/geostory/scene.py:38](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L38) · geo-story · def

Menghitung keadaan kamera peta atau memproyeksikan adegan ruang. Keluaran modul — Pose atau koordinat layar. Tumpang tindih dengan modul lain. Samakan satuan pandangan km dengan FOV dan span.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `396 · ws = ctx['ws']; mp = MapPlate.get(ws, shot['plate']); acts = {a['id']: a for a in shot.get('actors', [])}; cam = cam_at(mp, shot['camera'], t, acts)`

### `cam3d(v, u)` · MERGE P0

[geo-story/GeoStory-Pack/engine/geostory/scene.py:446](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L446) · geo-story · def

Menghitung keadaan kamera peta atau memproyeksikan adegan ruang. Keluaran modul — Pose atau koordinat layar. Tumpang tindih dengan modul lain. Samakan satuan pandangan km dengan FOV dan span.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `451 · pos, look, fov = cam3d(v, u); pos, look, p = np.array(pos, float), np.array(look, float), np.array(p, float); f = look - pos; f /= np.linalg.norm(f); r = np.cross(f, [0, `

### `project3d(v, u, p)` · MERGE P0

[geo-story/GeoStory-Pack/engine/geostory/scene.py:450](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L450) · geo-story · def

Menghitung keadaan kamera peta atau memproyeksikan adegan ruang. Keluaran modul — Pose atau koordinat layar. Tumpang tindih dengan modul lain. Samakan satuan pandangan km dengan FOV dan span.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `481 · px, py, dz = project3d(v, u, [pos[0], 0, pos[1]]); px2, py2, _ = project3d(v, u, [pos[0], 1, pos[1]]); ppm = abs(py - py2)`

### `path_pose(s, t, project, center, span, bearing)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/camera.py:32](../terekam-sejarah-studio/pipeline/camera.py#L32) · terekam-sejarah-studio · def

Mengubah jalur kamera menjadi pose atau matriks. Keluaran modul — Transformasi bingkai. Terikat konteks atau konfigurasi. Kunci orientasi dan batas gambar.

Dependensi modul — cv2, director, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `66 · pos, span, angle = path_pose(s, t, point, center, span, angle)`

### `map_matrix(s, t, point, units, w, h)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/camera.py:58](../terekam-sejarah-studio/pipeline/camera.py#L58) · terekam-sejarah-studio · def

Mengubah jalur kamera menjadi pose atau matriks. Keluaran modul — Transformasi bingkai. Terikat konteks atau konfigurasi. Kunci orientasi dan batas gambar.

Dependensi modul — cv2, director, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · map_matrix(s, t, point, units, w, h)`

### `still_matrix(s, t, iw, ih, w, h)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/camera.py:92](../terekam-sejarah-studio/pipeline/camera.py#L92) · terekam-sejarah-studio · def

Mengubah jalur kamera menjadi pose atau matriks. Keluaran modul — Transformasi bingkai. Terikat konteks atau konfigurasi. Kunci orientasi dan batas gambar.

Dependensi modul — cv2, director, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · still_matrix(s, t, iw, ih, w, h)`

### `apply_25d_camera(canvas_rgba, zoom, pan_x, pan_y, tilt_deg, transition_blur=0.0, width=W, height=H)` · IMPROVE P2

[historical-map-animation/scripts/engine_25d.py:128](../historical-map-animation/scripts/engine_25d.py#L128) · historical-map-animation · def

Memotong gambar lalu mengubah ukuran dan orientasi. Keluaran modul — Kanvas 2,5D. Berguna dengan batas metode atau tampilan. Ukuran default 720 × 1280. Ubah ke lanskap dan hindari tepi kosong.

Dependensi modul — PIL, cv2, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · apply_25d_camera(canvas_rgba, zoom, pan_x, pan_y, tilt_deg, transition_blur=0.0, width=W, height=H)`

### `WorldCam({ keys, children, maxBlur = 4 })` · REFACTOR P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:161](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L161) · VintageDossier-Pack · JS/TS

Mentransformasi anak komposisi menurut waktu. Keluaran modul — Kamera grafis React. Terikat konteks atau konfigurasi. Jaga konsistensi transformasi CSS saat diekspor.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · WorldCam({ keys, children, maxBlur = 4 })`

### `Cam({ keys, children })` · REFACTOR P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:48](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L48) · VintageDossier-Pack · JS/TS

Mentransformasi anak komposisi menurut waktu. Keluaran modul — Kamera grafis React. Terikat konteks atau konfigurasi. Jaga konsistensi transformasi CSS saat diekspor.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Cam({ keys, children })`

### `SplineCamera.at(self, t)` · REFACTOR P1

[youtube-documentary-studio-v3.1/scripts/map_engine.py:152](../youtube-documentary-studio-v3.1/scripts/map_engine.py#L152) · youtube-documentary-studio-v3.1 · def

Menyampel PCHIP bujur, lintang serta log span. Keluaran modul — Matriks dan proyektor. Terikat konteks atau konfigurasi. Interpolasi lintang linier pada peta ini.

Dependensi modul — PIL, cv2, geopandas, math, numpy, os, scipy.interpolate. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · SplineCamera.at(self, t)`

### `depthShot(opt)` · IMPROVE P2

[youtube-documentary-studio-v3.1/assets/depthshot.js:89](../youtube-documentary-studio-v3.1/assets/depthshot.js#L89) · youtube-documentary-studio-v3.1 · JS/TS

Menyusun parallax berbasis tekstur kedalaman pada WebGL. Keluaran modul — Render berlapis. Berguna dengan batas metode atau tampilan. Periksa lubang disoklusi dan pagar tepi.

Dependensi modul — WebGL dan JavaScript. Visual — Belum dinilai terpisah.

Contoh — `5 · // depthShot({`

### `drawAt(tl_t)` · IMPROVE P2

[youtube-documentary-studio-v3.1/assets/depthshot.js:123](../youtube-documentary-studio-v3.1/assets/depthshot.js#L123) · youtube-documentary-studio-v3.1 · JS/TS

Menyusun parallax berbasis tekstur kedalaman pada WebGL. Keluaran modul — Render berlapis. Berguna dengan batas metode atau tampilan. Periksa lubang disoklusi dan pagar tepi.

Dependensi modul — WebGL dan JavaScript. Visual — Belum dinilai terpisah.

Contoh — `166 · gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); drawAt(tt);`

### `Flight.at(self, t)` · REFACTOR P1

[terekam-sejarah-studio/pipeline/world.py:114](../terekam-sejarah-studio/pipeline/world.py#L114) · terekam-sejarah-studio · def

Menyampel penerbangan Mercator kontinu. Keluaran modul — Pose atau matriks kamera. Terikat konteks atau konfigurasi. Uji pergantian garis tanggal.

Dependensi modul — PIL, actors, camera, cv2, functools, geopandas, json, labels, math, numpy, pathlib, stage. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Flight.at(self, t)`

### `Flight.matrix(self, t)` · REFACTOR P1

[terekam-sejarah-studio/pipeline/world.py:146](../terekam-sejarah-studio/pipeline/world.py#L146) · terekam-sejarah-studio · def

Menyampel penerbangan Mercator kontinu. Keluaran modul — Pose atau matriks kamera. Terikat konteks atau konfigurasi. Uji pergantian garis tanggal.

Dependensi modul — PIL, actors, camera, cv2, functools, geopandas, json, labels, math, numpy, pathlib, stage. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Flight.matrix(self, t)`

## 02 · Globe dan medan 3D

### `main()` · REFACTOR P0

[Orbit-Afrika.html:20](../Orbit-Afrika.html#L20) · Orbit-Afrika · GLSL

Memotong sinar dengan bola dan memadukan peta siang, relief, detail, awan serta bayangan. Keluaran modul — Warna fragmen globe. Terikat konteks atau konfigurasi. Relief terutama tekstur. Pisahkan sampler dari kamera.

Dependensi modul — WebGL2 · uniform sampler2D dayTex,cloudTex,terrain,detail;, uniform vec2 res,center,angle;, uniform float t,d,roll;. Visual — Setara pada orbit, buffer bergantung ukuran layar · penilaian tingkat adegan.

Contoh — `Shader main dipanggil GPU melalui 99 · gl.uniform1f(loc('t'),t);gl.drawArrays(gl.TRIANGLES,0,3);`

### `main()` · IMPROVE P1

[Turkana-Purba.html:17](../Turkana-Purba.html#L17) · Turkana-Purba · GLSL

Mengatur kemiringan dan kedalaman verteks medan seiring waktu. Keluaran modul — Posisi mesh dan kabut. Berguna dengan batas metode atau tampilan. Cocokkan titik danau dengan 01.

Dependensi modul — WebGL2 · uniform sampler2D heights;, uniform float t;. Visual — Mendekati, kabut terlalu dominan · penilaian tingkat adegan.

Contoh — `Shader main dipanggil GPU melalui 120 · gl.uniform1f(loc('t'),t);gl.clear(gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);`

### `buildRoom(S, spec)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/env3d/env.js:99](../geo-story/GeoStory-Pack/engine/env3d/env.js#L99) · geo-story · JS/TS

Menghasilkan ruang, medan prosedural atau pencahayaan Three.js. Keluaran modul — Geometri dan keadaan scene. Terikat konteks atau konfigurasi. Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata.

Dependensi modul — Three.js. Visual — Belum dinilai terpisah.

Contoh — `156 · if (spec.kind === 'room') { buildRoom(S, spec); const amb = new THREE.HemisphereLight(0xfff4e0, 0x5a4630, spec.hemi ?? .35); S.add(amb); addProps(S, spec.props, P); }`

### `buildTerrain(S, o)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/env3d/env.js:125](../geo-story/GeoStory-Pack/engine/env3d/env.js#L125) · geo-story · JS/TS

Menghasilkan ruang, medan prosedural atau pencahayaan Three.js. Keluaran modul — Geometri dan keadaan scene. Terikat konteks atau konfigurasi. Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata.

Dependensi modul — Three.js. Visual — Belum dinilai terpisah.

Contoh — `157 · else { skyDome(S, spec.sky ?? 'day'); sunLight(S, spec); S.add(new THREE.HemisphereLight(0xcfe6ff, 0x5a6a48, spec.hemi ?? .55)); if (spec.terrain !== false) buildTerrain(`

### `heightAt(o, x, z)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/env3d/env.js:124](../geo-story/GeoStory-Pack/engine/env3d/env.js#L124) · geo-story · JS/TS

Menghasilkan ruang, medan prosedural atau pencahayaan Three.js. Keluaran modul — Geometri dan keadaan scene. Terikat konteks atau konfigurasi. Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata.

Dependensi modul — Three.js. Visual — Belum dinilai terpisah.

Contoh — `125 · function buildTerrain(S, o) { const sz = o.size ?? 300, seg = 160, geo = new THREE.PlaneGeometry(sz, sz, seg, seg); geo.rotateX(-Math.PI / 2); const p = geo.attributes.po`

### `water(S, o)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/env3d/env.js:128](../geo-story/GeoStory-Pack/engine/env3d/env.js#L128) · geo-story · JS/TS

Menghasilkan ruang, medan prosedural atau pencahayaan Three.js. Keluaran modul — Geometri dan keadaan scene. Terikat konteks atau konfigurasi. Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata.

Dependensi modul — Three.js. Visual — Belum dinilai terpisah.

Contoh — `157 · else { skyDome(S, spec.sky ?? 'day'); sunLight(S, spec); S.add(new THREE.HemisphereLight(0xcfe6ff, 0x5a6a48, spec.hemi ?? .55)); if (spec.terrain !== false) buildTerrain(`

### `sunLight(S, o)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/env3d/env.js:119](../geo-story/GeoStory-Pack/engine/env3d/env.js#L119) · geo-story · JS/TS

Menghasilkan ruang, medan prosedural atau pencahayaan Three.js. Keluaran modul — Geometri dan keadaan scene. Terikat konteks atau konfigurasi. Tinggi sintetis. Gunakan DEM terdaftar untuk lokasi nyata.

Dependensi modul — Three.js. Visual — Belum dinilai terpisah.

Contoh — `157 · else { skyDome(S, spec.sky ?? 'day'); sunLight(S, spec); S.add(new THREE.HemisphereLight(0xcfe6ff, 0x5a6a48, spec.hemi ?? .55)); if (spec.terrain !== false) buildTerrain(`

## 03 · Peta sejarah

### `map(reg, lon, lat, span, bearing=0)` · REFACTOR P0

[Jejak-Pertama.html:89](../Jejak-Pertama.html#L89) · Jejak-Pertama · JS/TS

Menggeser ubin menurut bujur dan lintang Mercator serta memproyeksikan titik ke layar. Keluaran modul — Proyektor atau label peta. Terikat konteks atau konfigurasi. Offset ubin tetap. Satukan transformasi label dan relief.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `111 · let P=map(false,lon,lat,span,-.085*(1-z)+.048*Math.sin(t*.23))`

### `label(P, x, y, str, size=30, col='#fff5db', sp=5)` · REFACTOR P0

[Jejak-Pertama.html:96](../Jejak-Pertama.html#L96) · Jejak-Pertama · JS/TS

Menggeser ubin menurut bujur dan lintang Mercator serta memproyeksikan titik ke layar. Keluaran modul — Proyektor atau label peta. Terikat konteks atau konfigurasi. Offset ubin tetap. Satukan transformasi label dan relief.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `115 · label(P,22,15,'AFRIKA',39);label(P,48,24,'ARABIA',29)`

### `render_map(shot, t, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:395](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L395) · geo-story · def

Merakit lapisan peta dari plate dan geometri menurut kamera. Keluaran modul — Relief dan tanda posisi. Terikat konteks atau konfigurasi. Uji label bertabrakan dan antimeridian.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `508 · img = render_map(shot, t, ctx) if shot['type'] == 'map' else (render_env(shot, t, ctx) if shot['type'] == 'env' else np.zeros((H, W, 3), np.float32) + NAVY)`

### `L_region(img, cam, mp, d, t, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:64](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L64) · geo-story · def

Merakit lapisan peta dari plate dan geometri menurut kamera. Keluaran modul — Relief dan tanda posisi. Terikat konteks atau konfigurasi. Uji label bertabrakan dan antimeridian.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_region(img, cam, mp, d, t, ctx)`

### `L_border(img, cam, mp, d, t, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:80](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L80) · geo-story · def

Merakit lapisan peta dari plate dan geometri menurut kamera. Keluaran modul — Relief dan tanda posisi. Terikat konteks atau konfigurasi. Uji label bertabrakan dan antimeridian.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_border(img, cam, mp, d, t, ctx)`

### `L_marker(img, cam, mp, d, t, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:233](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L233) · geo-story · def

Merakit lapisan peta dari plate dan geometri menurut kamera. Keluaran modul — Relief dan tanda posisi. Terikat konteks atau konfigurasi. Uji label bertabrakan dan antimeridian.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_marker(img, cam, mp, d, t, ctx)`

### `L_label(img, cam, mp, d, t, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:241](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L241) · geo-story · def

Merakit lapisan peta dari plate dan geometri menurut kamera. Keluaran modul — Relief dan tanda posisi. Terikat konteks atau konfigurasi. Uji label bertabrakan dan antimeridian.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_label(img, cam, mp, d, t, ctx)`

### `try_dem(bbox, W, H)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geo/build_plate.py:106](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L106) · geo-story · def

Membaca elevasi atau mengubah grid dan vektor menjadi raster. Keluaran modul — Bahan plate. Terikat konteks atau konfigurasi. Periksa sumber dan tandai fallback.

Dependensi modul — argparse, cv2, io, json, math, numpy, os, proj, scipy.ndimage, sys, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `131 · if a.tier in ('auto', 'terrain', 'imagery') and (imagery is None or a.tier == 'auto'): dem = try_dem(bb, W, H)`

### `hillshade(z_m, m_per_px, exag=2.0, az=(-0.6, -0.6, 0.55))` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geo/build_plate.py:37](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L37) · geo-story · def

Membaca elevasi atau mengubah grid dan vektor menjadi raster. Keluaran modul — Bahan plate. Terikat konteks atau konfigurasi. Periksa sumber dan tandai fallback.

Dependensi modul — argparse, cv2, io, json, math, numpy, os, proj, scipy.ndimage, sys, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `140 · zs = gaussian_filter(z.astype(np.float32), 1.2); hs = hillshade(zs, m_px, 5.0 if tier == 'vector' else 2.0)`

### `rasterize(polys, meta, scale=1.0)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geo/build_plate.py:79](../geo-story/GeoStory-Pack/engine/geo/build_plate.py#L79) · geo-story · def

Membaca elevasi atau mengubah grid dan vektor menjadi raster. Keluaran modul — Bahan plate. Terikat konteks atau konfigurasi. Periksa sumber dan tandai fallback.

Dependensi modul — argparse, cv2, io, json, math, numpy, os, proj, scipy.ndimage, sys, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `127 · land = rasterize(polys, meta); land = cv2.GaussianBlur(land, (0, 0), .8).astype(np.float32) / 255.; L = land > .5`

### `from_historical_basemaps(feature, snapshot_year)` · IMPROVE P1

[sejarah-manusia/engine/data.py:52](../sejarah-manusia/engine/data.py#L52) · sejarah-manusia · def

Menormalkan satu fitur atau memilih tahun sampel. Keluaran modul — Record nama, rentang umur, cincin luar, presisi, sumber, lisensi, jenis dan catatan. Berguna dengan batas metode atau tampilan. Uji skema rilis dan tolak di luar rentang.

Dependensi modul — style. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · from_historical_basemaps(feature, snapshot_year)`

### `from_cliopatria(feature)` · IMPROVE P1

[sejarah-manusia/engine/data.py:62](../sejarah-manusia/engine/data.py#L62) · sejarah-manusia · def

Menormalkan satu fitur atau memilih tahun sampel. Keluaran modul — Record nama, rentang umur, cincin luar, presisi, sumber, lisensi, jenis dan catatan. Berguna dengan batas metode atau tampilan. Uji skema rilis dan tolak di luar rentang.

Dependensi modul — style. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · from_cliopatria(feature)`

### `from_terra_tempora(feature)` · IMPROVE P1

[sejarah-manusia/engine/data.py:74](../sejarah-manusia/engine/data.py#L74) · sejarah-manusia · def

Menormalkan satu fitur atau memilih tahun sampel. Keluaran modul — Record nama, rentang umur, cincin luar, presisi, sumber, lisensi, jenis dan catatan. Berguna dengan batas metode atau tampilan. Uji skema rilis dan tolak di luar rentang.

Dependensi modul — style. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · from_terra_tempora(feature)`

### `SnapshotPicker.pick(self, target_years_ago)` · IMPROVE P1

[sejarah-manusia/engine/data.py:99](../sejarah-manusia/engine/data.py#L99) · sejarah-manusia · def

Menormalkan satu fitur atau memilih tahun sampel. Keluaran modul — Umur snapshot dalam tahun relatif. Berguna dengan batas metode atau tampilan. Uji skema rilis dan tolak di luar rentang.

Dependensi modul — style. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · SnapshotPicker.pick(self, target_years_ago)`

### `build_or_load_relief_map(shapefile_path, cache_npz_path)` · DEPRECATE P1

[youtube-documentary-studio-v3.1/scripts/map_engine.py:88](../youtube-documentary-studio-v3.1/scripts/map_engine.py#L88) · youtube-documentary-studio-v3.1 · def

Membentuk relief dari noise dan sabuk pegunungan. Keluaran modul — Peta ilustratif. Hindari pada jalur utama. Jangan gunakan untuk bukti elevasi.

Dependensi modul — PIL, cv2, geopandas, math, numpy, os, scipy.interpolate. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · build_or_load_relief_map(shapefile_path, cache_npz_path)`

### `configure(w, h)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/stage.py:19](../terekam-sejarah-studio/pipeline/stage.py#L19) · terekam-sejarah-studio · def

Menyesuaikan ukuran konteks GeoStory atau menyusun frame pada jam lokal Studio. Keluaran modul — Keadaan modul atau raster. Terikat konteks atau konfigurasi. Nilai 60 tertanam. Jadikan fps input eksplisit dan kosongkan cache terkait.

Dependensi modul — camera, cv2, engine.geostory, hq_render, json, math, numpy, pathlib, types, world. Visual — Belum dinilai terpisah.

Contoh — `39 · configure(w,h)`

### `Stage.frame(self, t)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/stage.py:209](../terekam-sejarah-studio/pipeline/stage.py#L209) · terekam-sejarah-studio · def

Menyesuaikan ukuran konteks GeoStory atau menyusun frame pada jam lokal Studio. Keluaran modul — Keadaan modul atau raster. Terikat konteks atau konfigurasi. Pisahkan pekerja agar konfigurasi tidak tertukar.

Dependensi modul — camera, cv2, engine.geostory, hq_render, json, math, numpy, pathlib, types, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Stage.frame(self, t)`

### `HQ.render(self, cam, t, shot, actors, ctx)` · REUSE P1

[terekam-sejarah-studio/pipeline/hq_render.py:39](../terekam-sejarah-studio/pipeline/hq_render.py#L39) · terekam-sejarah-studio · def

Menggabungkan plate dan kendaraan pada SSAA lalu atmosfer. Keluaran modul — Raster peta. Kontrak cukup terpisah. Uji memori untuk SSAA 2.

Dependensi modul — copy, cv2, director, engine.geostory, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · HQ.render(self, cam, t, shot, actors, ctx)`

## 04 · Paleogeografi

### `prep()` · REFACTOR P1

[Jejak-Pertama.html:72](../Jejak-Pertama.html#L72) · Jejak-Pertama · JS/TS

Membaca kanal kedalaman, menyimpan indeks dangkal dan mencampur warna piksel pada ambang muka laut. Keluaran modul — Raster Sunda dan legenda. Terikat konteks atau konfigurasi. Relief modern, tanpa deformasi kerak. Simpan datum dan skenario.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `189 · status();Promise.all(Object.keys(media).filter(k=>k!=='skor').map(k=>{let im=imgs[k]=new Image();im.src=media[k];return im.decode()})).then(()=>{prep();ready=true;draw();`

### `fillSea(lev)` · REFACTOR P1

[Jejak-Pertama.html:81](../Jejak-Pertama.html#L81) · Jejak-Pertama · JS/TS

Membaca kanal kedalaman, menyimpan indeks dangkal dan mencampur warna piksel pada ambang muka laut. Keluaran modul — Raster Sunda dan legenda. Terikat konteks atau konfigurasi. Relief modern, tanpa deformasi kerak. Simpan datum dan skenario.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `130 · fillSea(lev);let z=manual?.58:sm(0,15,t)`

### `sunda(t, manual)` · REFACTOR P1

[Jejak-Pertama.html:128](../Jejak-Pertama.html#L128) · Jejak-Pertama · JS/TS

Membaca kanal kedalaman, menyimpan indeks dangkal dan mencampur warna piksel pada ambang muka laut. Keluaran modul — Raster Sunda dan legenda. Terikat konteks atau konfigurasi. Relief modern, tanpa deformasi kerak. Simpan datum dan skenario.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `146 · if(manual){sunda(10,true);return}`

### `draw()` · MERGE P1

[Dunia-Zaman-Es.html:116](../Dunia-Zaman-Es.html#L116) · Dunia-Zaman-Es · JS/TS

Memasok level laut dari animasi atau kontrol dan memperbarui legenda. Keluaran modul — Skenario genangan. Tumpang tindih dengan modul lain. Satukan dengan fillSea dan cek tanda kedalaman.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara pada Sunda, masker es ilustratif · penilaian tingkat adegan.

Contoh — `159 · window.draw=draw;ready=true;$('#status').hidden=true;draw();new ResizeObserver(draw).observe(cv);`

### `mode(v)` · MERGE P1

[Dunia-Zaman-Es.html:161](../Dunia-Zaman-Es.html#L161) · Dunia-Zaman-Es · JS/TS

Memasok level laut dari animasi atau kontrol dan memperbarui legenda. Keluaran modul — Skenario genangan. Tumpang tindih dengan modul lain. Satukan dengan fillSea dan cek tanda kedalaman.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara pada Sunda, masker es ilustratif · penilaian tingkat adegan.

Contoh — `162 · function seek(x){if(manual)mode(false);audio.currentTime=t=Math.max(0,Math.min(72,x));if(ready)draw()}`

## 05 · Migrasi dan rute

### `ray(P, pts, p, col, faint=false)` · MERGE P1

[Jejak-Pertama.html:97](../Jejak-Pertama.html#L97) · Jejak-Pertama · JS/TS

Menyampel kurva kubik 30 kali per ruas lalu menyalakan kepala lintasan. Keluaran modul — Koridor bercahaya. Tumpang tindih dengan modul lain. Cepat pada ruas panjang. Gunakan jarak kumulatif Route.sample.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `116 · ray(P,[[33,10],[32,16],[30.7,21],[31.7,26],[31.3,30],[34,31],[35.8,32.7],[37.7,35]],sm(2.5,9,t),'#ffca74')`

### `atlasFrame()` · MERGE P1

[Melampaui-Afrika.html:132](../Melampaui-Afrika.html#L132) · Melampaui-Afrika · JS/TS

Menganimasikan pusat Mercator serta memperlihatkan rute dan situs pada atlas. Keluaran modul — Peta perjalanan. Tumpang tindih dengan modul lain. Kamera memiliki rumus sendiri. Ikat pada posisi lintasan dengan jeda.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara pada relief, gerak kamera perlu diikat ke rute · penilaian tingkat adegan.

Contoh — `175 · atlasFrame();`

### `L_route(img, cam, mp, d, t, ctx)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:94](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L94) · geo-story · def

Menggambar segmen rute dan panah pada koordinat terproyeksi. Keluaran modul — Garis perjalanan. Tumpang tindih dengan modul lain. Pisahkan arah dari kepastian hipotesis.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_route(img, cam, mp, d, t, ctx)`

### `L_arrow(img, cam, mp, d, t, ctx)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:105](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L105) · geo-story · def

Menggambar segmen rute dan panah pada koordinat terproyeksi. Keluaran modul — Garis perjalanan. Tumpang tindih dengan modul lain. Pisahkan arah dari kepastian hipotesis.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_arrow(img, cam, mp, d, t, ctx)`

### `Route.sample(self, length)` · REUSE P1

[terekam-sejarah-studio/pipeline/board_map_motion.py:168](../terekam-sejarah-studio/pipeline/board_map_motion.py#L168) · terekam-sejarah-studio · def

Mencari posisi sepanjang jarak kumulatif titik yang berbeda dan menggambar lintasan. Keluaran modul — Pasangan koordinat terinterpolasi dan indeks ruas. Kontrak cukup terpisah. Jarak layar berbeda dari jarak geodesik.

Dependensi modul — ., PIL, bisect, camera, itertools, math, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Route.sample(self, length)`

### `Route.draw(self, overlay, time)` · REUSE P1

[terekam-sejarah-studio/pipeline/board_map_motion.py:174](../terekam-sejarah-studio/pipeline/board_map_motion.py#L174) · terekam-sejarah-studio · def

Mencari posisi sepanjang jarak kumulatif titik yang berbeda dan menggambar lintasan. Keluaran modul — Posisi atau rute. Kontrak cukup terpisah. Jarak layar berbeda dari jarak geodesik.

Dependensi modul — ., PIL, bisect, camera, itertools, math, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Route.draw(self, overlay, time)`

### `render_frame(d, t, width=1920, base_dir=Path('.'))` · IMPROVE P1

[sejarah-manusia/engine/sites.py:139](../sejarah-manusia/engine/sites.py#L139) · sejarah-manusia · def

Memproyeksikan situs dan garis dugaan pada bbox. Keluaran modul — Gambar PIL RGB berasio 16:9. Berguna dengan batas metode atau tampilan. Ganti dasar datar untuk latar sinematik.

Dependensi modul — PIL, argparse, hud, json, math, pathlib, style, subprocess. Visual — Uji gambar 1080p dan 4K.

Contoh — `266 · enc.stdin.write(render_frame(d, i / fps, width, base_dir).tobytes())`

### `render_clip(d, output, width=1920, fps=30, base_dir=Path('.'))` · IMPROVE P1

[sejarah-manusia/engine/sites.py:254](../sejarah-manusia/engine/sites.py#L254) · sejarah-manusia · def

Memproyeksikan situs dan garis dugaan pada bbox. Keluaran modul — MP4 H.264 bisu melalui pipa FFmpeg. Berguna dengan batas metode atau tampilan. Ganti dasar datar untuk latar sinematik.

Dependensi modul — PIL, argparse, hud, json, math, pathlib, style, subprocess. Visual — Belum dinilai terpisah.

Contoh — `280 · render_clip(d, a.output, a.width, a.fps, base_dir=a.input.resolve().parent)`

## 06 · Wilayah dan batas

### `mapScene(T)` · REBUILD P2

[Lahirnya-Peradaban.html:90](../Lahirnya-Peradaban.html#L90) · Lahirnya-Peradaban · JS/TS

Memproyeksikan sungai dan memperluas poligon Akkad menurut waktu. Keluaran modul — Area ilustratif. Metode tidak cukup untuk target realistis. Ganti perluasan radial dengan snapshot jika mengklaim batas sejarah.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `139 · if(manual)mapScene(+$('[id=period]').value);`

### `L_zonefill(img, cam, mp, d, t, ctx)` · IMPROVE P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:339](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L339) · geo-story · def

Mengisi wilayah dengan efek visual. Keluaran modul — Sorot wilayah. Berguna dengan batas metode atau tampilan. Tidak menentukan validitas tahun.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_zonefill(img, cam, mp, d, t, ctx)`

### `dated_features(path, year, bbox)` · REUSE P2

[terekam-sejarah-studio/pipeline/board_map.py:65](../terekam-sejarah-studio/pipeline/board_map.py#L65) · terekam-sejarah-studio · def

Menyaring interval tahun dan memotong geometri dalam bbox. Keluaran modul — Fitur aktif. Kontrak cukup terpisah. Wajib terjemahkan start dan end.

Dependensi modul — ., PIL, atlas, camera, geo.proj, geo.snap, json, math, shapely, shapely.geometry, world. Visual — Belum dinilai terpisah.

Contoh — `305 · for props, clipped in dated_features(root / spec["layers"], spec["year"], spec["bbox"]):`

### `EraWipe.frame(self, time, before)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/board_map.py:243](../terekam-sejarah-studio/pipeline/board_map.py#L243) · terekam-sejarah-studio · def

Mengungkap lapisan kedua dengan sapuan waktu. Keluaran modul — Transisi EraWipe. Berguna dengan batas metode atau tampilan. Labeli tanggal kedua snapshot.

Dependensi modul — ., PIL, atlas, camera, geo.proj, geo.snap, json, math, shapely, shapely.geometry, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · EraWipe.frame(self, time, before)`

### `select_snapshot(index, requested_year)` · REUSE P2

[terekam-sejarah-studio/scripts/fetch_historical_map.py:27](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L27) · terekam-sejarah-studio · def

Memilih tahun yang tersedia, memotong wilayah atau menyiapkan atribusi. Keluaran modul — Tahun dan nama berkas yang lolos validasi. Kontrak cukup terpisah. Terapkan pemeriksaan hak sebelum persetujuan.

Dependensi modul — argparse, json, pathlib, pipeline.board_map, shapely, shapely.errors, shapely.geometry, tempfile, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `95 · year, filename = select_snapshot(read_remote(f"{RAW}/index.json"), requested_year)`

### `prepare(snapshot, year, bbox)` · REUSE P2

[terekam-sejarah-studio/scripts/fetch_historical_map.py:57](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L57) · terekam-sejarah-studio · def

Memilih tahun yang tersedia, memotong wilayah atau menyiapkan atribusi. Keluaran modul — Tahun, fitur atau folder GeoJSON. Kontrak cukup terpisah. Terapkan pemeriksaan hak sebelum persetujuan.

Dependensi modul — argparse, json, pathlib, pipeline.board_map, shapely, shapely.errors, shapely.geometry, tempfile, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `103 · features = prepare(read_remote(source), year, bbox)`

### `fetch(project, requested_year, bbox, output=None)` · REUSE P2

[terekam-sejarah-studio/scripts/fetch_historical_map.py:89](../terekam-sejarah-studio/scripts/fetch_historical_map.py#L89) · terekam-sejarah-studio · def

Memilih tahun yang tersedia, memotong wilayah atau menyiapkan atribusi. Keluaran modul — Tahun, fitur atau folder GeoJSON. Kontrak cukup terpisah. Terapkan pemeriksaan hak sebelum persetujuan.

Dependensi modul — argparse, json, pathlib, pipeline.board_map, shapely, shapely.errors, shapely.geometry, tempfile, urllib.request. Visual — Belum dinilai terpisah.

Contoh — `132 · folder, actual, count = fetch(args.project, args.year, args.bbox, args.output)`

## 07 · Perdagangan

### `route(coords, progress, c, width, dash=[])` · MERGE P2

[Lahirnya-Peradaban.html:97](../Lahirnya-Peradaban.html#L97) · Lahirnya-Peradaban · JS/TS

Menginterpolasi ruas garis dan memberi penanda pusat niaga. Keluaran modul — Lintasan dan simpul dagang. Tumpang tindih dengan modul lain. Laju per ruas. Pisahkan barang, arah dan bukti transaksi.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `104 · for(let r of [tig,eup]){route(r,1,'#142e36af',4);route(r,1,'#8cc7ca',1.7)}`

### `pin(name, x, y, dx, dy, c=gold)` · MERGE P2

[Lahirnya-Peradaban.html:112](../Lahirnya-Peradaban.html#L112) · Lahirnya-Peradaban · JS/TS

Menginterpolasi ruas garis dan memberi penanda pusat niaga. Keluaran modul — Lintasan dan simpul dagang. Tumpang tindih dengan modul lain. Laju per ruas. Pisahkan barang, arah dan bukti transaksi.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `116 · pin('Uruk',45.64,31.32,-27,-8);pin('Ur',46.1,30.96,26,21);pin('Nippur',45.23,32.13,27,-13);pin('Kish',44.6,32.54,-28,-26);`

### `L_traffic(img, cam, mp, d, t, ctx)` · IMPROVE P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:129](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L129) · geo-story · def

Menggerakkan penanda lalu lintas pada jalur. Keluaran modul — Aliran ikon. Berguna dengan batas metode atau tampilan. Belum menyatakan volume perdagangan.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · L_traffic(img, cam, mp, d, t, ctx)`

## 08 · Perang dan gerak militer

### `explosion(img, cam, mp, d, t, acts, ctx)` · IMPROVE P3

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:201](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L201) · geo-story · def

Menggambar efek lokal pada posisi aktor. Keluaran modul — Efek konflik. Berguna dengan batas metode atau tampilan. Perlu skala medan dan waktu peristiwa.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · explosion(img, cam, mp, d, t, acts, ctx)`

### `smoke(img, cam, mp, d, t, acts, ctx)` · IMPROVE P3

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:221](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L221) · geo-story · def

Menggambar efek lokal pada posisi aktor. Keluaran modul — Efek konflik. Berguna dengan batas metode atau tampilan. Perlu skala medan dan waktu peristiwa.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · smoke(img, cam, mp, d, t, acts, ctx)`

### `trail(img, cam, mp, d, t, acts, ctx)` · IMPROVE P3

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:230](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L230) · geo-story · def

Menggambar efek lokal pada posisi aktor. Keluaran modul — Efek konflik. Berguna dengan batas metode atau tampilan. Perlu skala medan dan waktu peristiwa.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `122 · trail(img, cam, mp, {'actor': a['id'], 'style': 'wake', 'len': 2.2, 'n': 12, 'width_km': a.get('length_km', 40) * .16}, t, actors, ctx)`

### `muzzle(img, cam, mp, d, t, acts, ctx)` · IMPROVE P3

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:279](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L279) · geo-story · def

Menggambar efek lokal pada posisi aktor. Keluaran modul — Efek konflik. Berguna dengan batas metode atau tampilan. Perlu skala medan dan waktu peristiwa.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · muzzle(img, cam, mp, d, t, acts, ctx)`

### `sweep(img, cam, mp, d, t, acts, ctx)` · IMPROVE P3

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:263](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L263) · geo-story · def

Menggambar efek lokal pada posisi aktor. Keluaran modul — Efek konflik. Berguna dengan batas metode atau tampilan. Perlu skala medan dan waktu peristiwa.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · sweep(img, cam, mp, d, t, acts, ctx)`

### `TroopsIcon({ a, b, t, t2, size = 70 })` · IMPROVE P3

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:313](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L313) · VintageDossier-Pack · JS/TS

Menggerakkan ikon dengan jam frame Remotion. Keluaran modul — Elemen React untuk gerak militer. Berguna dengan batas metode atau tampilan. Simbol tidak menunjukkan jumlah unit.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · TroopsIcon({ a, b, t, t2, size = 70 })`

### `PlaneIcon({ a, b, t, t2, size = 120 })` · IMPROVE P3

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:229](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L229) · VintageDossier-Pack · JS/TS

Menggerakkan ikon dengan jam frame Remotion. Keluaran modul — Elemen React untuk gerak militer. Berguna dengan batas metode atau tampilan. Simbol tidak menunjukkan jumlah unit.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · PlaneIcon({ a, b, t, t2, size = 120 })`

### `TankIcon({ a, c, b, t, t2, u0 = 0.25, u1 = 0.92, size = 90 })` · IMPROVE P3

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:214](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L214) · VintageDossier-Pack · JS/TS

Menggerakkan ikon dengan jam frame Remotion. Keluaran modul — Elemen React untuk gerak militer. Berguna dengan batas metode atau tampilan. Simbol tidak menunjukkan jumlah unit.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · TankIcon({ a, c, b, t, t2, u0 = 0.25, u1 = 0.92, size = 90 })`

### `MissileIcon({ a, b, t, t2, arc = 0.35, size = 90 })` · IMPROVE P3

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:300](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L300) · VintageDossier-Pack · JS/TS

Menggerakkan ikon dengan jam frame Remotion. Keluaran modul — Elemen React untuk gerak militer. Berguna dengan batas metode atau tampilan. Simbol tidak menunjukkan jumlah unit.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · MissileIcon({ a, b, t, t2, arc = 0.35, size = 90 })`

## 09 · Artefak

### `portrait(t, cover)` · IMPROVE P1

[Jejak-Pertama.html:46](../Jejak-Pertama.html#L46) · Jejak-Pertama · JS/TS

Mencuplik ilustrasi dengan skala dan titik fokus. Keluaran modul — Latar potret. Berguna dengan batas metode atau tampilan. Jangan jadikan ilustrasi AI bukti spesimen.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `147 · if(t<6.9)portrait(t,cover)`

### `picture(key, z, ax=.5, ay=.5)` · IMPROVE P1

[Jejak-Pertama.html:38](../Jejak-Pertama.html#L38) · Jejak-Pertama · JS/TS

Mencuplik ilustrasi dengan skala dan titik fokus. Keluaran modul — Latar potret. Berguna dengan batas metode atau tampilan. Jangan jadikan ilustrasi AI bukti spesimen.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `47 · picture('face',1.02+.1*sm(0,7,t),.64,.3);shade(0,0,985,0,'#060b10be','#07090b00');vignette();air(t,.75);`

### `main()` · IMPROVE P0

[Ledi-Geraru.html:24](../Ledi-Geraru.html#L24) · Ledi-Geraru · GLSL

Memakai intensitas tekstur dan derau untuk menyingkap foto di tanah. Keluaran modul — Fragmen fosil. Berguna dengan batas metode atau tampilan. Bayangan kontak lemah. Pisahkan ilustrasi dan foto ilmiah.

Dependensi modul — WebGL2 · uniform float t;, uniform vec2 res;, uniform sampler2D bone,plain,stone;. Visual — Setara untuk anotasi, penemuan perlu bayangan lebih baik · penilaian tingkat adegan.

Contoh — `Shader main dipanggil GPU melalui 83 · gl.uniform2f(loc('res'),w,cv.height);gl.uniform1f(loc('t'),t);gl.drawArrays(gl.TRIANGLES,0,3);`

### `draw()` · REFACTOR P1

[Melampaui-Afrika.html:162](../Melampaui-Afrika.html#L162) · Melampaui-Afrika · JS/TS

Mengatur shader, batu dan lapisan atlas mengikuti waktu film. Keluaran modul — Komposit perjalanan dan spesimen. Terikat konteks atau konfigurasi. Pisahkan bagian Dmanisi dari perjalanan.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara pada relief, gerak kamera perlu diikat ke rute · penilaian tingkat adegan.

Contoh — `180 · window.draw=draw;ready=true;$('#status').hidden=true;draw();new ResizeObserver(draw).observe(cv);`

### `relic()` · IMPROVE P2

[Revolusi-Kognitif.html:86](../Revolusi-Kognitif.html#L86) · Revolusi-Kognitif · JS/TS

Menampilkan pola pada permukaan batu. Keluaran modul — Ilustrasi ukiran. Berguna dengan batas metode atau tampilan. Pasangkan dengan foto bersumber.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati hanya sebagai diagram · penilaian tingkat adegan.

Contoh — `Pola pemakaian · relic()`

## 10 · Dokumen sejarah

### `thread_path(start, end, elapsed, unit, side)` · REFACTOR P2

[terekam-sejarah-studio/pipeline/evidence_board.py:151](../terekam-sejarah-studio/pipeline/evidence_board.py#L151) · terekam-sejarah-studio · def

Menghitung jalur benang atau koordinat kartu dalam kamera. Keluaran modul — Jangkar dokumen. Terikat konteks atau konfigurasi. Cek garis melintasi teks.

Dependensi modul — ., PIL, bisect, board_effects, camera, cv2, math, numpy, re, world. Visual — Belum dinilai terpisah.

Contoh — `430 · path = thread_path(origin, destination, elapsed, unit, side)`

### `project_pose(camera, canvas, center, size, turn=0)` · REFACTOR P2

[terekam-sejarah-studio/pipeline/evidence_board.py:141](../terekam-sejarah-studio/pipeline/evidence_board.py#L141) · terekam-sejarah-studio · def

Menghitung jalur benang atau koordinat kartu dalam kamera. Keluaran modul — Jangkar dokumen. Terikat konteks atau konfigurasi. Cek garis melintasi teks.

Dependensi modul — ., PIL, bisect, board_effects, camera, cv2, math, numpy, re, world. Visual — Belum dinilai terpisah.

Contoh — `182 · return project_pose(camera, canvas, center, size, angle)`

### `Page.draw(self, output, age)` · REUSE P2

[terekam-sejarah-studio/pipeline/paper_document.py:117](../terekam-sejarah-studio/pipeline/paper_document.py#L117) · terekam-sejarah-studio · def

Merender halaman dengan pembungkusan teks. Keluaran modul — Dokumen raster. Kontrak cukup terpisah. Bedakan reproduksi dari arsip asli.

Dependensi modul — PIL, board_effects, camera, math, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Page.draw(self, output, age)`

### `make_card(path, wworld, border=14, crop=None, gray=False, ai_label=None)` · MERGE P2

[nalarka-documentary-style/scripts/board_engine.py:69](../nalarka-documentary-style/scripts/board_engine.py#L69) · nalarka-documentary-style · def

Membentuk kartu atau menentukan jangkar tulisan. Keluaran modul — Raster atau posisi anotasi. Tumpang tindih dengan modul lain. Satukan dengan board Terekam.

Dependensi modul — PIL, cv2, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `349 · add(make_card(IMG["post"], 900), 900, 720, -3, .2)`

### `make_paper(lines, wworld, hworld)` · MERGE P2

[nalarka-documentary-style/scripts/board_engine.py:92](../nalarka-documentary-style/scripts/board_engine.py#L92) · nalarka-documentary-style · def

Membentuk kartu atau menentukan jangkar tulisan. Keluaran modul — Raster atau posisi anotasi. Tumpang tindih dengan modul lain. Satukan dengan board Terekam.

Dependensi modul — PIL, cv2, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `354 · add(make_paper([("28 JUNE 1914", 30), ("", 20), ("> TOWN HALL", 26), ("  RECEPTION", 26), ("", 20), ("> HOSPITAL", 26), ("  VISIT WOUNDED", 26)], 520, 560), 2500, 3480, -`

### `card_anchor(cd, u=0.0, v=0.0, pad_world=50.0)` · MERGE P2

[nalarka-documentary-style/scripts/board_engine.py:122](../nalarka-documentary-style/scripts/board_engine.py#L122) · nalarka-documentary-style · def

Membentuk kartu atau menentukan jangkar tulisan. Keluaran modul — Raster atau posisi anotasi. Tumpang tindih dengan modul lain. Satukan dengan board Terekam.

Dependensi modul — PIL, cv2, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · card_anchor(cd, u=0.0, v=0.0, pad_world=50.0)`

### `make_paper_tracked(lines, wworld, hworld)` · MERGE P2

[nalarka-documentary-style/scripts/board_engine.py:129](../nalarka-documentary-style/scripts/board_engine.py#L129) · nalarka-documentary-style · def

Membentuk kartu atau menentukan jangkar tulisan. Keluaran modul — Raster atau posisi anotasi. Tumpang tindih dengan modul lain. Satukan dengan board Terekam.

Dependensi modul — PIL, cv2, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · make_paper_tracked(lines, wworld, hworld)`

### `scene_document(sc, t, lt)` · MERGE P2

[nalarka-documentary-style/scripts/silent_film.py:192](../nalarka-documentary-style/scripts/silent_film.py#L192) · nalarka-documentary-style · def

Menggambar dokumen dan koran dalam interval shot. Keluaran modul — Kartu arsip bergaya. Tumpang tindih dengan modul lain. Tandai teks rekaan.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · scene_document(sc, t, lt)`

### `scene_newspaper(sc, t, lt)` · MERGE P2

[nalarka-documentary-style/scripts/silent_film.py:246](../nalarka-documentary-style/scripts/silent_film.py#L246) · nalarka-documentary-style · def

Menggambar dokumen dan koran dalam interval shot. Keluaran modul — Kartu arsip bergaya. Tumpang tindih dengan modul lain. Tandai teks rekaan.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · scene_newspaper(sc, t, lt)`

### `Print({ src, x, y, w, rot, t, from = [0, 900, 14], pin = true, aspect, children })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:76](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L76) · VintageDossier-Pack · JS/TS

Menyusun cetakan, pena atau benang pada papan. Keluaran modul — Elemen React. Tumpang tindih dengan modul lain. Perlu aset staticFile dan gaya bersama.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Print({ src, x, y, w, rot, t, from = [0, 900, 14], pin = true, aspect, children })`

### `PenPath({ d, t, dur, width = 5, color = T.color.red })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:120](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L120) · VintageDossier-Pack · JS/TS

Menyusun cetakan, pena atau benang pada papan. Keluaran modul — Elemen React. Tumpang tindih dengan modul lain. Perlu aset staticFile dan gaya bersama.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · PenPath({ d, t, dur, width = 5, color = T.color.red })`

### `Stamp({ text, t, x, y, rot = -9, size = 64 })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:146](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L146) · VintageDossier-Pack · JS/TS

Menyusun cetakan, pena atau benang pada papan. Keluaran modul — Elemen React. Tumpang tindih dengan modul lain. Perlu aset staticFile dan gaya bersama.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Stamp({ text, t, x, y, rot = -9, size = 64 })`

### `StringLine({ a, b, t, dur, sag = 70 })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:136](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L136) · VintageDossier-Pack · JS/TS

Menyusun cetakan, pena atau benang pada papan. Keluaran modul — Elemen React. Tumpang tindih dengan modul lain. Perlu aset staticFile dan gaya bersama.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · StringLine({ a, b, t, dur, sag = 70 })`

### `scene_document(sc, t, lt)` · MERGE P2

[youtube-documentary-studio-v3.1/scripts/silent_film.py:194](../youtube-documentary-studio-v3.1/scripts/silent_film.py#L194) · youtube-documentary-studio-v3.1 · def

Merender tata letak cetak film bisu. Keluaran modul — Bingkai surat atau koran. Tumpang tindih dengan modul lain. Bandingkan dengan Nalarka sebelum memilih variasi.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · scene_document(sc, t, lt)`

### `scene_newspaper(sc, t, lt)` · MERGE P2

[youtube-documentary-studio-v3.1/scripts/silent_film.py:248](../youtube-documentary-studio-v3.1/scripts/silent_film.py#L248) · youtube-documentary-studio-v3.1 · def

Merender tata letak cetak film bisu. Keluaran modul — Bingkai surat atau koran. Tumpang tindih dengan modul lain. Bandingkan dengan Nalarka sebelum memilih variasi.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · scene_newspaper(sc, t, lt)`

## 11 · Linimasa

### `timeline()` · MERGE P1

[Dunia-Para-Manusia.html:65](../Dunia-Para-Manusia.html#L65) · Dunia-Para-Manusia · JS/TS

Memetakan rentang spesies ke sumbu layar dan sorotan waktu. Keluaran modul — Batang sezaman. Tumpang tindih dengan modul lain. Ambil data tervalidasi deep_time.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati, label pohon tipis · penilaian tingkat adegan.

Contoh — `Pola pemakaian · timeline()`

### `S_timeline(img, d, t, ctx)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/scene.py:373](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L373) · geo-story · def

Menempatkan linimasa sebagai lapisan layar. Keluaran modul — Penanda waktu. Tumpang tindih dengan modul lain. Sinkronkan dengan HUD.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · S_timeline(img, d, t, ctx)`

### `view_at(views, t)` · REUSE P1

[sejarah-manusia/engine/deep_time.py:63](../sejarah-manusia/engine/deep_time.py#L63) · sejarah-manusia · def

Menginterpolasi jendela waktu, menggambar batang atau mengirim RGB ke encoder. Keluaran modul — Dua batas jendela waktu relatif. Kontrak cukup terpisah. Maksimal 12 baris. Tata ulang label pendek.

Dependensi modul — PIL, argparse, hud, json, pathlib, style, subprocess. Visual — Belum dinilai terpisah.

Contoh — `94 · l, r = view_at(d["views"], t)`

### `render_frame(d, t, width=1920)` · REUSE P1

[sejarah-manusia/engine/deep_time.py:71](../sejarah-manusia/engine/deep_time.py#L71) · sejarah-manusia · def

Menginterpolasi jendela waktu, menggambar batang atau mengirim RGB ke encoder. Keluaran modul — Gambar PIL RGB berasio 16:9. Kontrak cukup terpisah. Maksimal 12 baris. Tata ulang label pendek.

Dependensi modul — PIL, argparse, hud, json, pathlib, style, subprocess. Visual — Uji gambar 1080p dan 4K.

Contoh — `196 · enc.stdin.write(render_frame(d, i / fps, width).tobytes())`

### `render_clip(d, output, width=1920, fps=30)` · REUSE P1

[sejarah-manusia/engine/deep_time.py:184](../sejarah-manusia/engine/deep_time.py#L184) · sejarah-manusia · def

Menginterpolasi jendela waktu, menggambar batang atau mengirim RGB ke encoder. Keluaran modul — MP4 H.264 bisu melalui pipa FFmpeg. Kontrak cukup terpisah. Maksimal 12 baris. Tata ulang label pendek.

Dependensi modul — PIL, argparse, hud, json, pathlib, style, subprocess. Visual — Belum dinilai terpisah.

Contoh — `210 · render_clip(d, a.output, a.width, a.fps)`

### `draw_hud(img, cfg, current_ago, scale=1.0)` · REUSE P1

[sejarah-manusia/engine/hud.py:23](../sejarah-manusia/engine/hud.py#L23) · sejarah-manusia · def

Memetakan posisi waktu pada skala seri dan bab. Keluaran modul — HUD dua tingkat. Kontrak cukup terpisah. Uji tumpang tindih takarir.

Dependensi modul — PIL, math, style. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · draw_hud(img, cfg, current_ago, scale=1.0)`

### `render(t)` · DEPRECATE P1

[sejarah-manusia/scripts/linimasa.py:40](../sejarah-manusia/scripts/linimasa.py#L40) · sejarah-manusia · def

Menggambar linimasa versi awal. Keluaran modul — Bingkai perbandingan. Hindari pada jalur utama. Utamakan deep_time yang menerima lebih banyak baris.

Dependensi modul — PIL, argparse, json, math, pathlib, subprocess. Visual — Belum dinilai terpisah.

Contoh — `78 · for i in range(round(duration*a.fps)):enc.stdin.write(render(i/a.fps).tobytes())`

## 12 · Evolusi dan kekerabatan

### `branch(t)` · IMPROVE P1

[Jejak-Pertama.html:54](../Jejak-Pertama.html#L54) · Jejak-Pertama · JS/TS

Membuka dua lintasan dan titik lintas cabang dengan selisih waktu. Keluaran modul — Diagram garis keturunan. Berguna dengan batas metode atau tampilan. Panjang tidak berskala. Beri label pertukaran gen.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `148 · if(t>=5.9&&t<15.5)save(sm(5.9,6.9,t),()=>branch(t-5.9))`

### `tree(end)` · IMPROVE P1

[Dunia-Para-Manusia.html:48](../Dunia-Para-Manusia.html#L48) · Dunia-Para-Manusia · JS/TS

Menggambar kurva bercabang dan label spesies. Keluaran modul — Diagram hipotesis. Berguna dengan batas metode atau tampilan. Percabangan bisa dianggap kepastian. Tambah tingkat keyakinan.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati, label pohon tipis · penilaian tingkat adegan.

Contoh — `118 · layer(show(6.7,8,21.5,23.5),()=>tree(false));`

### `branch(x, y, X, Y, p, c, uncertain=false)` · IMPROVE P1

[Dunia-Para-Manusia.html:37](../Dunia-Para-Manusia.html#L37) · Dunia-Para-Manusia · JS/TS

Menggambar kurva bercabang dan label spesies. Keluaran modul — Diagram hipotesis. Berguna dengan batas metode atau tampilan. Percabangan bisa dianggap kepastian. Tambah tingkat keyakinan.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati, label pohon tipis · penilaian tingkat adegan.

Contoh — `52 · branch(64,292,241,292,v,gold);`

## 13 · Perbandingan dan anotasi

### `draw()` · REFACTOR P0

[Ledi-Geraru.html:81](../Ledi-Geraru.html#L81) · Ledi-Geraru · JS/TS

Menggambar WebGL lalu memproyeksikan lima titik gigi ke kanvas air dengan skala yang sama. Keluaran modul — Foto beranotasi. Terikat konteks atau konfigurasi. Titik piksel pada foto tertentu. Normalisasi terhadap citra asal.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Setara untuk anotasi, penemuan perlu bayangan lebih baik · penilaian tingkat adegan.

Contoh — `106 · window.draw=draw;ready=true;$('#status').hidden=true;draw();new ResizeObserver(draw).observe(cv);`

### `skull(i, x, y, z)` · REFACTOR P1

[Dunia-Para-Manusia.html:83](../Dunia-Para-Manusia.html#L83) · Dunia-Para-Manusia · JS/TS

Menyusun profil tengkorak dan penunjuk perbedaan. Keluaran modul — Perbandingan visual. Terikat konteks atau konfigurasi. Nyatakan tanpa skala jika belum dikalibrasi.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati, label pohon tipis · penilaian tingkat adegan.

Contoh — `97 · skull(0,l,257,.94+.13*k-.23*p);skull(1,r,257,.94+.13*k-.23*p);`

### `pair()` · REFACTOR P1

[Dunia-Para-Manusia.html:93](../Dunia-Para-Manusia.html#L93) · Dunia-Para-Manusia · JS/TS

Menyusun profil tengkorak dan penunjuk perbedaan. Keluaran modul — Perbandingan visual. Terikat konteks atau konfigurasi. Nyatakan tanpa skala jika belum dikalibrasi.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati, label pohon tipis · penilaian tingkat adegan.

Contoh — `Pola pemakaian · pair()`

### `draw_pen(output, pose, geometry, strokes, progress, weight)` · MERGE P1

[terekam-sejarah-studio/pipeline/board_effects.py:173](../terekam-sejarah-studio/pipeline/board_effects.py#L173) · terekam-sejarah-studio · def

Menggambar anotasi pada waktu tertentu. Keluaran modul — Sorotan grafis. Tumpang tindih dengan modul lain. Satukan dengan koordinat foto 03.

Dependensi modul — ., PIL, camera, editorial, functools, itertools, math, re, world. Visual — Belum dinilai terpisah.

Contoh — `258 · draw_pen(output, pose, geometry, effect["strokes"], progress, weight)`

### `lettering(kind, text, width_text, size, face, tape='dark', text_color=None)` · MERGE P1

[terekam-sejarah-studio/pipeline/board_effects.py:219](../terekam-sejarah-studio/pipeline/board_effects.py#L219) · terekam-sejarah-studio · def

Menggambar anotasi pada waktu tertentu. Keluaran modul — Sorotan grafis. Tumpang tindih dengan modul lain. Satukan dengan koordinat foto 03.

Dependensi modul — ., PIL, camera, editorial, functools, itertools, math, re, world. Visual — Belum dinilai terpisah.

Contoh — `296 · tile = lettering(kind, shown, box, max(10, round(2 * self.unit * size)), self.face,`

### `card_anchor(card_center, card_rot_deg, body_w, body_h, u=0.0, v=0.0)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/anchor_math.py:21](../youtube-documentary-studio-v3.1/scripts/anchor_math.py#L21) · youtube-documentary-studio-v3.1 · def

Memetakan titik kartu dan garis ke ruang dunia. Keluaran modul — Koordinat jangkar. Tumpang tindih dengan modul lain. Uji rotasi, pivot dan pemotongan foto.

Dependensi modul — PIL, math, numpy, scipy.ndimage. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · card_anchor(card_center, card_rot_deg, body_w, body_h, u=0.0, v=0.0)`

### `text_underline_world(card_center, card_rot_deg, meta, line_idx, y_pad=6.0)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/anchor_math.py:65](../youtube-documentary-studio-v3.1/scripts/anchor_math.py#L65) · youtube-documentary-studio-v3.1 · def

Memetakan titik kartu dan garis ke ruang dunia. Keluaran modul — Koordinat jangkar. Tumpang tindih dengan modul lain. Uji rotasi, pivot dan pemotongan foto.

Dependensi modul — PIL, math, numpy, scipy.ndimage. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · text_underline_world(card_center, card_rot_deg, meta, line_idx, y_pad=6.0)`

## 14 · Populasi

### `population()` · REFACTOR P2

[Revolusi-Pertanian.html:121](../Revolusi-Pertanian.html#L121) · Revolusi-Pertanian · JS/TS

Mengubah rumah dan penghuni menjadi hitungan serta titik. Keluaran modul — Populasi simulasi. Terikat konteks atau konfigurasi. Tampilkan asumsi dan rentang ketidakpastian.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `Pola pemakaian · population()`

## 15 · Permukiman dan kota

### `village(p)` · MERGE P2

[Revolusi-Pertanian.html:102](../Revolusi-Pertanian.html#L102) · Revolusi-Pertanian · JS/TS

Menambah unit hunian menurut jumlah rumah. Keluaran modul — Desa perspektif miring. Tumpang tindih dengan modul lain. Satukan tata letak dengan 10 dan lindungi jalan.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `136 · if(manual)village((Number($('#count').value)-1)/119);`

### `dwelling({x,y,u,v,index}, a)` · MERGE P2

[Revolusi-Pertanian.html:88](../Revolusi-Pertanian.html#L88) · Revolusi-Pertanian · JS/TS

Menambah unit hunian menurut jumlah rumah. Keluaran modul — Desa perspektif miring. Tumpang tindih dengan modul lain. Satukan tata letak dengan 10 dan lindungi jalan.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `112 · for(let h of houses){let k=smooth(0,1,number-h.index);if(k)dwelling(h,k)}`

### `block(w, h, c)` · IMPROVE P2

[Lahirnya-Peradaban.html:73](../Lahirnya-Peradaban.html#L73) · Lahirnya-Peradaban · JS/TS

Mengelompokkan rumah dan pusat monumental. Keluaran modul — Kota skematis. Berguna dengan batas metode atau tampilan. Atap berulang. Tambah variasi dan larangan bangun.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `77 · block(.94,35*a,'#eabc78');`

### `village(p)` · IMPROVE P2

[Lahirnya-Peradaban.html:60](../Lahirnya-Peradaban.html#L60) · Lahirnya-Peradaban · JS/TS

Mengelompokkan rumah dan pusat monumental. Keluaran modul — Kota skematis. Berguna dengan batas metode atau tampilan. Atap berulang. Tambah variasi dan larangan bangun.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `147 · layer(show(6,8,18,20),()=>village(smooth(7,18)));`

### `dwelling({x,y,u,v,index}, a)` · IMPROVE P2

[Lahirnya-Peradaban.html:46](../Lahirnya-Peradaban.html#L46) · Lahirnya-Peradaban · JS/TS

Mengelompokkan rumah dan pusat monumental. Keluaran modul — Kota skematis. Berguna dengan batas metode atau tampilan. Atap berulang. Tambah variasi dan larangan bangun.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati pada rute niaga · penilaian tingkat adegan.

Contoh — `71 · for(let h of houses){let k=smooth(0,1,number-h.index);if(k)dwelling(h,k)}`

## 16 · Pertanian dan lahan

### `grain(x, y, z, r, c)` · IMPROVE P2

[Revolusi-Pertanian.html:34](../Revolusi-Pertanian.html#L34) · Revolusi-Pertanian · JS/TS

Menyusun bagian tanaman dan tahapan pertumbuhan secara prosedural. Keluaran modul — Ilustrasi lahan. Berguna dengan batas metode atau tampilan. Kalibrasi morfologi dan musim.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `42 · for(let j=0;j<13;j++){let s=j%2?1:-1;line(4*s,-5*j,19*s,-5*j-45,stalkColor,.75);grain(4*s,-5*j,.68,-.45*s,stalkColor)}`

### `stalk(x, y, size, n, ripening, phase)` · IMPROVE P2

[Revolusi-Pertanian.html:35](../Revolusi-Pertanian.html#L35) · Revolusi-Pertanian · JS/TS

Menyusun bagian tanaman dan tahapan pertumbuhan secara prosedural. Keluaran modul — Ilustrasi lahan. Berguna dengan batas metode atau tampilan. Kalibrasi morfologi dan musim.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `48 · for(let j=0;j<12;j++)layer(.26,()=>stalk(666+j*30,590,.45+.38*dust[j][0],1,1,j-4))`

### `field()` · IMPROVE P2

[Revolusi-Pertanian.html:45](../Revolusi-Pertanian.html#L45) · Revolusi-Pertanian · JS/TS

Menyusun bagian tanaman dan tahapan pertumbuhan secara prosedural. Keluaran modul — Ilustrasi lahan. Berguna dengan batas metode atau tampilan. Kalibrasi morfologi dan musim.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `Pola pemakaian · field()`

### `plant()` · IMPROVE P2

[Revolusi-Pertanian.html:63](../Revolusi-Pertanian.html#L63) · Revolusi-Pertanian · JS/TS

Menyusun bagian tanaman dan tahapan pertumbuhan secara prosedural. Keluaran modul — Ilustrasi lahan. Berguna dengan batas metode atau tampilan. Kalibrasi morfologi dan musim.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `Pola pemakaian · plant()`

## 17 · Iklim dan lingkungan

### `main()` · IMPROVE P1

[Turkana-Purba.html:42](../Turkana-Purba.html#L42) · Turkana-Purba · GLSL

Mencampur lanskap dan debu atau menganimasikan lapisan kehidupan sabana. Keluaran modul — Transisi ke rekonstruksi. Berguna dengan batas metode atau tampilan. Kabut menutup horizon. Pertahankan satu acuan.

Dependensi modul — WebGL2 · uniform sampler2D heights;, uniform float t;, uniform sampler2D terrain,sky,plain,heights;, uniform float t;, uniform vec2 res;. Visual — Mendekati, kabut terlalu dominan · penilaian tingkat adegan.

Contoh — `Shader main dipanggil GPU melalui 120 · gl.uniform1f(loc('t'),t);gl.clear(gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);`

### `life()` · IMPROVE P1

[Turkana-Purba.html:98](../Turkana-Purba.html#L98) · Turkana-Purba · JS/TS

Mencampur lanskap dan debu atau menganimasikan lapisan kehidupan sabana. Keluaran modul — Transisi ke rekonstruksi. Berguna dengan batas metode atau tampilan. Kabut menutup horizon. Pertahankan satu acuan.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Mendekati, kabut terlalu dominan · penilaian tingkat adegan.

Contoh — `122 · life();`

### `main()` · IMPROVE P1

[Dunia-Zaman-Es.html:21](../Dunia-Zaman-Es.html#L21) · Dunia-Zaman-Es · GLSL

Membuka masker es berdasarkan ambang dan mencampur warna kedalaman di Sunda. Keluaran modul — Globe es serta garis pantai. Berguna dengan batas metode atau tampilan. Masker maksimum tidak memberi kronologi. Ganti dengan irisan waktu.

Dependensi modul — WebGL2 · uniform sampler2D dayTex,cloudTex,ice,land,seaMap,bathy,hero;, uniform float level;, uniform vec2 res,center,angle;, uniform float t,d,roll;. Visual — Setara pada Sunda, masker es ilustratif · penilaian tingkat adegan.

Contoh — `Shader main dipanggil GPU melalui 126 · gl.uniform1f(loc('roll'),0);gl.uniform1f(loc('d'),dist);gl.uniform1f(loc('t'),time);gl.uniform1f(loc('level'),sea);gl.drawArrays(gl.TRIANGLES,0,3);`

### `snow(img, cam, mp, d, t, acts, ctx)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:286](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L286) · geo-story · def

Menambahkan cuaca dan variasi tekstur permukaan. Keluaran modul — Efek lingkungan. Terikat konteks atau konfigurasi. Tidak mengukur iklim.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · snow(img, cam, mp, d, t, acts, ctx)`

### `ocean_life(img, cam, mp, t, strength=1.0)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:390](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L390) · geo-story · def

Menambahkan cuaca dan variasi tekstur permukaan. Keluaran modul — Efek lingkungan. Terikat konteks atau konfigurasi. Tidak mengukur iklim.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · ocean_life(img, cam, mp, t, strength=1.0)`

### `cloud_shadows(img, cam, mp, t, amt=0.2)` · REFACTOR P1

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:401](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L401) · geo-story · def

Menambahkan cuaca dan variasi tekstur permukaan. Keluaran modul — Efek lingkungan. Terikat konteks atau konfigurasi. Tidak mengukur iklim.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · cloud_shadows(img, cam, mp, t, amt=0.2)`

## 18 · Manusia dan hewan

### `forage()` · REBUILD P2

[Revolusi-Pertanian.html:50](../Revolusi-Pertanian.html#L50) · Revolusi-Pertanian · JS/TS

Menggerakkan figur dan hewan bergaya simbol. Keluaran modul — Diagram perburuan. Metode tidak cukup untuk target realistis. Tidak cukup untuk rekonstruksi realistis. Pertahankan hanya untuk ikon.

Dependensi modul — Browser, Canvas/DOM. Visual — Gerak hidup masih jauh dari acuan · penilaian tingkat adegan.

Contoh — `Pola pemakaian · forage()`

### `walk_params(a, t, mp, actors, h)` · IMPROVE P2

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:140](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L140) · geo-story · def

Menghitung fase langkah dan menyusun sprite aktor. Keluaran modul — Karakter pada peta. Berguna dengan batas metode atau tampilan. Gerak datar. Batasi pada diagram.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `151 · bob, tilt, _, moving = walk_params(a, t, mp, actors, h); br = math.sin(t * 5 + hrand(sum(map(ord, a['id']))) * 6) * .012; pop = e_back(seg(t, (a.get('show') or [a['keys']`

### `draw_char(img, cam, mp, a, t, actors, ctx)` · IMPROVE P2

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:145](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L145) · geo-story · def

Menghitung fase langkah dan menyusun sprite aktor. Keluaran modul — Karakter pada peta. Berguna dengan batas metode atau tampilan. Gerak datar. Batasi pada diagram.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · draw_char(img, cam, mp, a, t, actors, ctx)`

### `draw_actors(img, cam, mp, shot, t, ctx)` · IMPROVE P2

[geo-story/GeoStory-Pack/engine/geostory/mapfx.py:180](../geo-story/GeoStory-Pack/engine/geostory/mapfx.py#L180) · geo-story · def

Menghitung fase langkah dan menyusun sprite aktor. Keluaran modul — Karakter pada peta. Berguna dengan batas metode atau tampilan. Gerak datar. Batasi pada diagram.

Dependensi modul — ., core, cv2, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · draw_actors(img, cam, mp, shot, t, ctx)`

### `figure(d, x, gy, s, face, pose, col, t, k, hat='none', dress=False, holds='none')` · IMPROVE P2

[nalarka-documentary-style/scripts/silent_film.py:303](../nalarka-documentary-style/scripts/silent_film.py#L303) · nalarka-documentary-style · def

Menyusun figur sendi dan latar sesuai pose. Keluaran modul — Reka adegan bergaya film bisu. Berguna dengan batas metode atau tampilan. Bukan animasi anatomis.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `467 · figure(d, cx, ygy, .7*s0*U*(0.85 if PORTRAIT else 1), 1 if k % 2 else -1, pz, col, t, 900+k*13, hat=("peci" if k % 3 == 0 else "none"))`

### `animal(d, kind, x, gy, s, face, t, k, moving=True)` · IMPROVE P2

[nalarka-documentary-style/scripts/silent_film.py:393](../nalarka-documentary-style/scripts/silent_film.py#L393) · nalarka-documentary-style · def

Menyusun figur sendi dan latar sesuai pose. Keluaran modul — Reka adegan bergaya film bisu. Berguna dengan batas metode atau tampilan. Bukan animasi anatomis.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `460 · if lt >= o.get("appear", -1e9): animal(d, kind, x, yy_, s, face, t, 1500+i*41, moving=abs(v) > 1e-4 or kind != "beast")`

### `scene_action(sc, t, lt)` · IMPROVE P2

[nalarka-documentary-style/scripts/silent_film.py:415](../nalarka-documentary-style/scripts/silent_film.py#L415) · nalarka-documentary-style · def

Menyusun figur sendi dan latar sesuai pose. Keluaran modul — Reka adegan bergaya film bisu. Berguna dengan batas metode atau tampilan. Bukan animasi anatomis.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · scene_action(sc, t, lt)`

### `extract_sprite_and_inpaint_bg(pil_img, bbox_norm, width=W, height=H)` · REFACTOR P2

[historical-map-animation/scripts/engine_25d.py:19](../historical-map-animation/scripts/engine_25d.py#L19) · historical-map-animation · def

Memisahkan sprite dari kotak lalu menyusun ulang posisinya. Keluaran modul — Sprite, latar atau komposit. Terikat konteks atau konfigurasi. Warna tepi rumit dapat mengotori masker.

Dependensi modul — PIL, cv2, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · extract_sprite_and_inpaint_bg(pil_img, bbox_norm, width=W, height=H)`

### `paste_moving_sprite(canvas_rgba, sprite_pil, base_rect, dx=0.0, dy=0.0, scale=1.0, angle_deg=0.0, shadow=True)` · REFACTOR P2

[historical-map-animation/scripts/engine_25d.py:69](../historical-map-animation/scripts/engine_25d.py#L69) · historical-map-animation · def

Memisahkan sprite dari kotak lalu menyusun ulang posisinya. Keluaran modul — Sprite, latar atau komposit. Terikat konteks atau konfigurasi. Warna tepi rumit dapat mengotori masker.

Dependensi modul — PIL, cv2, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · paste_moving_sprite(canvas_rgba, sprite_pil, base_rect, dx=0.0, dy=0.0, scale=1.0, angle_deg=0.0, shadow=True)`

## 19 · Objek dan fisika

### `stones()` · REBUILD P2

[Batu-dan-Serpih.html:118](../Batu-dan-Serpih.html#L118) · Batu-dan-Serpih · JS/TS

Mengatur transformasi bagian batu dan serpih dengan pose serta sudut terjadwal. Keluaran modul — Demonstrasi pukulan. Metode tidak cukup untuk target realistis. Kontak dan retakan tidak dihitung. Ganti dengan geometri yang saling cocok.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Jauh untuk kontak realistis · penilaian tingkat adegan.

Contoh — `134 · gl.uniform2f(loc('res'),w,cv.height);gl.uniform1f(loc('t'),t);gl.drawArrays(gl.TRIANGLES,0,3);stones();`

### `part(i, x, y, s, ry, rz, pivot, alpha)` · REBUILD P2

[Batu-dan-Serpih.html:121](../Batu-dan-Serpih.html#L121) · Batu-dan-Serpih · JS/TS

Mengatur transformasi bagian batu dan serpih dengan pose serta sudut terjadwal. Keluaran modul — Demonstrasi pukulan. Metode tidak cukup untuk target realistis. Kontak dan retakan tidak dihitung. Ganti dengan geometri yang saling cocok.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Jauh untuk kontak realistis · penilaian tingkat adegan.

Contoh — `125 · part(0,390-46*k,219+8*k,91,-.68*k,0,0,a*(1-smooth(28,30)));`

### `make(kind)` · IMPROVE P2

[Batu-dan-Serpih.html:97](../Batu-dan-Serpih.html#L97) · Batu-dan-Serpih · JS/TS

Membentuk geometri model prosedural. Keluaran modul — Data bentuk batu. Berguna dengan batas metode atau tampilan. Uji siluet dan kesesuaian bidang pecah.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Jauh untuk kontak realistis · penilaian tingkat adegan.

Contoh — `Pola pemakaian · make(kind)`

### `point(i, j, flat)` · IMPROVE P2

[Batu-dan-Serpih.html:99](../Batu-dan-Serpih.html#L99) · Batu-dan-Serpih · JS/TS

Membentuk geometri model prosedural. Keluaran modul — Data bentuk batu. Berguna dengan batas metode atau tampilan. Uji siluet dan kesesuaian bidang pecah.

Dependensi modul — Browser, Canvas/DOM dan WebGL. Visual — Jauh untuk kontak realistis · penilaian tingkat adegan.

Contoh — `111 · let a=point(i,j,f),b=point(i+1,j,f),c=point(i+1,j+1,f),d=point(i,j+1,f);`

## 20 · Konsep abstrak

### `wave()` · IMPROVE P2

[Revolusi-Kognitif.html:60](../Revolusi-Kognitif.html#L60) · Revolusi-Kognitif · JS/TS

Menghubungkan gelombang ilustratif, simbol dan lokasi rencana. Keluaran modul — Diagram komunikasi. Berguna dengan batas metode atau tampilan. Gunakan sampel VO jika menyebut sinyal sebenarnya.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati hanya sebagai diagram · penilaian tingkat adegan.

Contoh — `106 · layer(show(16,17,21,22.7),()=>{wave();center('Bagaimana kita menunjuk hari esok?',461,27,ivory,'italic')});`

### `sign(ctx, x, y, size, id, progress=1)` · IMPROVE P2

[Revolusi-Kognitif.html:33](../Revolusi-Kognitif.html#L33) · Revolusi-Kognitif · JS/TS

Menghubungkan gelombang ilustratif, simbol dan lokasi rencana. Keluaran modul — Diagram komunikasi. Berguna dengan batas metode atau tampilan. Gunakan sampel VO jika menyebut sinyal sebenarnya.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati hanya sebagai diagram · penilaian tingkat adegan.

Contoh — `46 · sign(ctx,400,129,1.7,night);sign(ctx,400,300,2.4,2+hill);sign(ctx,163,277,1.2,4);sign(ctx,637,277,1.2,4);`

### `mapScene()` · IMPROVE P2

[Revolusi-Kognitif.html:68](../Revolusi-Kognitif.html#L68) · Revolusi-Kognitif · JS/TS

Menghubungkan gelombang ilustratif, simbol dan lokasi rencana. Keluaran modul — Diagram komunikasi. Berguna dengan batas metode atau tampilan. Gunakan sampel VO jika menyebut sinyal sebenarnya.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati hanya sebagai diagram · penilaian tingkat adegan.

Contoh — `Pola pemakaian · mapScene()`

### `Editorial.cause(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:259](../terekam-sejarah-studio/pipeline/editorial.py#L259) · terekam-sejarah-studio · def

Menata hubungan visual dan tahapan penjelasan. Keluaran modul — Diagram editorial. Berguna dengan batas metode atau tampilan. Ubah gaya terang agar sesuai acuan.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.cause(self)`

### `Editorial.mechanism(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:499](../terekam-sejarah-studio/pipeline/editorial.py#L499) · terekam-sejarah-studio · def

Menata hubungan visual dan tahapan penjelasan. Keluaran modul — Diagram editorial. Berguna dengan batas metode atau tampilan. Ubah gaya terang agar sesuai acuan.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.mechanism(self)`

### `Editorial.concept(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:520](../terekam-sejarah-studio/pipeline/editorial.py#L520) · terekam-sejarah-studio · def

Menata hubungan visual dan tahapan penjelasan. Keluaran modul — Diagram editorial. Berguna dengan batas metode atau tampilan. Ubah gaya terang agar sesuai acuan.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.concept(self)`

### `Editorial.diagram_flow(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:409](../terekam-sejarah-studio/pipeline/editorial.py#L409) · terekam-sejarah-studio · def

Menata hubungan visual dan tahapan penjelasan. Keluaran modul — Diagram editorial. Berguna dengan batas metode atau tampilan. Ubah gaya terang agar sesuai acuan.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.diagram_flow(self)`

## 21 · Visualisasi data

### `S_bars(img, d, t, ctx)` · REFACTOR P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:149](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L149) · geo-story · def

Menyusun statistik dalam ruang layar. Keluaran modul — Batang, angka atau titik. Terikat konteks atau konfigurasi. Validasi satuan dan pembulatan.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · S_bars(img, d, t, ctx)`

### `S_counter(img, d, t, ctx)` · REFACTOR P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:167](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L167) · geo-story · def

Menyusun statistik dalam ruang layar. Keluaran modul — Batang, angka atau titik. Terikat konteks atau konfigurasi. Validasi satuan dan pembulatan.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · S_counter(img, d, t, ctx)`

### `S_dots(img, d, t, ctx)` · REFACTOR P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:262](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L262) · geo-story · def

Menyusun statistik dalam ruang layar. Keluaran modul — Batang, angka atau titik. Terikat konteks atau konfigurasi. Validasi satuan dan pembulatan.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · S_dots(img, d, t, ctx)`

### `S_stat(img, d, t, ctx)` · REFACTOR P2

[geo-story/GeoStory-Pack/engine/geostory/scene.py:257](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L257) · geo-story · def

Menyusun statistik dalam ruang layar. Keluaran modul — Batang, angka atau titik. Terikat konteks atau konfigurasi. Validasi satuan dan pembulatan.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · S_stat(img, d, t, ctx)`

### `Editorial.data(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:274](../terekam-sejarah-studio/pipeline/editorial.py#L274) · terekam-sejarah-studio · def

Menyajikan data dan panel pembanding. Keluaran modul — Grafik editorial. Berguna dengan batas metode atau tampilan. Periksa basis perbandingan dan kontras.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.data(self)`

### `Editorial.comparison(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:322](../terekam-sejarah-studio/pipeline/editorial.py#L322) · terekam-sejarah-studio · def

Menyajikan data dan panel pembanding. Keluaran modul — Grafik editorial. Berguna dengan batas metode atau tampilan. Periksa basis perbandingan dan kontras.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.comparison(self)`

### `Editorial.evolution(self)` · IMPROVE P2

[terekam-sejarah-studio/pipeline/editorial.py:287](../terekam-sejarah-studio/pipeline/editorial.py#L287) · terekam-sejarah-studio · def

Menyajikan data dan panel pembanding. Keluaran modul — Grafik editorial. Berguna dengan batas metode atau tampilan. Periksa basis perbandingan dan kontras.

Dependensi modul — ., PIL, board_map, board_map_motion, camera, functools, math, textwrap, visual, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Editorial.evolution(self)`

## 22 · Tipografi dan takarir

### `text(str, x, y, size, color=cream, align='left', style='serif', sp=0)` · REUSE P0

[Jejak-Pertama.html:28](../Jejak-Pertama.html#L28) · Jejak-Pertama · JS/TS

Menata teks serif, penanda emas atau takarir di atas gradasi. Keluaran modul — Teks raster. Kontrak cukup terpisah. Tetapkan font lokal dan ukur lebar bahasa Indonesia.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `37 · function card(str,x,y){line(x,y,x+64,y,gold,2);text(str,x+88,y,24,gold,'left','sans',5)}`

### `caption(str, alpha=1)` · REUSE P0

[Jejak-Pertama.html:45](../Jejak-Pertama.html#L45) · Jejak-Pertama · JS/TS

Menata teks serif, penanda emas atau takarir di atas gradasi. Keluaran modul — Teks raster. Kontrak cukup terpisah. Tetapkan font lokal dan ukur lebar bahasa Indonesia.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `122 · caption('Kelompok manusia meninggalkan Afrika dalam beberapa gelombang.',fade(t,.6,6.6))`

### `card(str, x, y)` · REUSE P0

[Jejak-Pertama.html:37](../Jejak-Pertama.html#L37) · Jejak-Pertama · JS/TS

Menata teks serif, penanda emas atau takarir di atas gradasi. Keluaran modul — Teks raster. Kontrak cukup terpisah. Tetapkan font lokal dan ukur lebar bahasa Indonesia.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `49 · card('SEJARAH MANUSIA',140,290);`

### `subtitles(t, lang, primary)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/package.py:22](../terekam-sejarah-studio/pipeline/package.py#L22) · terekam-sejarah-studio · def

Membagi teks dan menentukan waktu token atau perkiraan. Keluaran modul — Teks SRT. Terikat konteks atau konfigurasi. Laporkan jika jumlah token berbeda.

Dependensi modul — ., PIL, archive_audio, cache, csv, director, editorial, inserts, json, pathlib, sound, subprocess, textwrap, visual. Visual — Belum dinilai terpisah.

Contoh — `263 · save(out / f"subtitles_{lang}.srt", subtitles(t, lang, main))`

## 23 · Transisi

### `scene(t, cover=false, manual=false)` · REFACTOR P0

[Jejak-Pertama.html:144](../Jejak-Pertama.html#L144) · Jejak-Pertama · JS/TS

Memilih rentang waktu yang bertumpang tindih dan membatasi alpha dengan save serta restore. Keluaran modul — Komposit Canvas. Terikat konteks atau konfigurasi. Batas 72 detik tetap. Pisahkan jadwal dari gambar.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `168 · let t=au.currentTime;scene(t,cover,manual);$('elapsed').textContent=clock(t)+' / 01:12';$('seek').value=t`

### `save(alpha, fn)` · REFACTOR P0

[Jejak-Pertama.html:27](../Jejak-Pertama.html#L27) · Jejak-Pertama · JS/TS

Memilih rentang waktu yang bertumpang tindih dan membatasi alpha dengan save serta restore. Keluaran modul — Komposit Canvas. Terikat konteks atau konfigurasi. Batas 72 detik tetap. Pisahkan jadwal dari gambar.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `45 · function caption(str,alpha=1){save(alpha,()=>{shade(0,1050,0,785,'#030709de','#03070900');text(str,960,935,39,cream,'center','sans')})}`

### `film_burn(previous, current, progress)` · REUSE P2

[terekam-sejarah-studio/pipeline/board_film.py:169](../terekam-sejarah-studio/pipeline/board_film.py#L169) · terekam-sejarah-studio · def

Menghasilkan efek cahaya atau jadwal penutupan proyektor. Keluaran modul — Transisi atau data QA. Kontrak cukup terpisah. Hindari kilatan bertumpuk.

Dependensi modul — PIL, camera, chapter_board, cv2, functools, math, numpy, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · film_burn(previous, current, progress)`

### `planned_shutters(timeline, fps)` · REUSE P2

[terekam-sejarah-studio/pipeline/board_film.py:70](../terekam-sejarah-studio/pipeline/board_film.py#L70) · terekam-sejarah-studio · def

Menghasilkan efek cahaya atau jadwal penutupan proyektor. Keluaran modul — Transisi atau data QA. Kontrak cukup terpisah. Hindari kilatan bertumpuk.

Dependensi modul — PIL, camera, chapter_board, cv2, functools, math, numpy, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · planned_shutters(timeline, fps)`

### `iris(o, r)` · REUSE P2

[nalarka-documentary-style/scripts/silent_film.py:551](../nalarka-documentary-style/scripts/silent_film.py#L551) · nalarka-documentary-style · def

Mengatur bukaan dan pergantian gambar. Keluaran modul — Transisi film. Kontrak cukup terpisah. Batasi pada segmen arsip.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `557 · if kind == "iris": return iris(out, FULL*ease(u))`

### `transition(out, kind, u, entering)` · REUSE P2

[nalarka-documentary-style/scripts/silent_film.py:556](../nalarka-documentary-style/scripts/silent_film.py#L556) · nalarka-documentary-style · def

Mengatur bukaan dan pergantian gambar. Keluaran modul — Transisi film. Kontrak cukup terpisah. Batasi pada segmen arsip.

Dependensi modul — PIL, cv2, json, math, numpy, os, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `575 · if t - sc["t0"] < .4: out = transition(out, ti, (t-sc["t0"])/.4, True)`

### `Scene({ a, b, inTr = "none", outTr = "none", children })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:58](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L58) · VintageDossier-Pack · JS/TS

Menyusun transisi berdasarkan waktu komposisi. Keluaran modul — Lapisan transisi. Tumpang tindih dengan modul lain. Cek batas kilatan.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Scene({ a, b, inTr = "none", outTr = "none", children })`

### `Shutter({ t })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:73](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L73) · VintageDossier-Pack · JS/TS

Menyusun transisi berdasarkan waktu komposisi. Keluaran modul — Lapisan transisi. Tumpang tindih dengan modul lain. Cek batas kilatan.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · Shutter({ t })`

### `BurnFlash({ t, dur = 0.35, color = "255,226,180" })` · MERGE P2

[VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx:69](../VintageDossier-Pack/00-setup/engine/src/styles/dossier/kit.tsx#L69) · VintageDossier-Pack · JS/TS

Menyusun transisi berdasarkan waktu komposisi. Keluaran modul — Lapisan transisi. Tumpang tindih dengan modul lain. Cek batas kilatan.

Dependensi modul — React dan Remotion, props komponen. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · BurnFlash({ t, dur = 0.35, color = "255,226,180" })`

## 24 · Efek dan pascaproses

### `air(t, power=1)` · REUSE P0

[Jejak-Pertama.html:40](../Jejak-Pertama.html#L40) · Jejak-Pertama · JS/TS

Menggambar partikel bergerak atau gradasi radial di atas komposisi. Keluaran modul — Cahaya dan kedalaman. Kontrak cukup terpisah. Cek banding dan moiré setelah kompresi.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `47 · picture('face',1.02+.1*sm(0,7,t),.64,.3);shade(0,0,985,0,'#060b10be','#07090b00');vignette();air(t,.75);`

### `glow(x, y, r, alpha=1, col='255,178,74')` · REUSE P0

[Jejak-Pertama.html:33](../Jejak-Pertama.html#L33) · Jejak-Pertama · JS/TS

Menggambar partikel bergerak atau gradasi radial di atas komposisi. Keluaran modul — Cahaya dan kedalaman. Kontrak cukup terpisah. Cek banding dan moiré setelah kompresi.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `42 · g.globalAlpha=power*(.18+.21*(1+Math.sin(1.63*t+k)))*z;circle(xx,yy,.65+z**4*2.3,'#ffe4a6');if(z>.91)glow(xx,yy,17,.47)`

### `vignette()` · REUSE P0

[Jejak-Pertama.html:44](../Jejak-Pertama.html#L44) · Jejak-Pertama · JS/TS

Menggambar partikel bergerak atau gradasi radial di atas komposisi. Keluaran modul — Cahaya dan kedalaman. Kontrak cukup terpisah. Cek banding dan moiré setelah kompresi.

Dependensi modul — Browser, Canvas/DOM. Visual — Acuan komposisi dan hierarki · penilaian tingkat adegan.

Contoh — `47 · picture('face',1.02+.1*sm(0,7,t),.64,.3);shade(0,0,985,0,'#060b10be','#07090b00');vignette();air(t,.75);`

### `fire()` · REFACTOR P2

[Revolusi-Kognitif.html:50](../Revolusi-Kognitif.html#L50) · Revolusi-Kognitif · JS/TS

Memperbarui cahaya dan partikel pada adegan api. Keluaran modul — Atmosfer. Terikat konteks atau konfigurasi. Periksa arah cahaya wajah.

Dependensi modul — Browser, Canvas/DOM. Visual — Mendekati hanya sebagai diagram · penilaian tingkat adegan.

Contoh — `Pola pemakaian · fire()`

### `motion_blur(img, dx, n=13)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/core.py:136](../geo-story/GeoStory-Pack/engine/geostory/core.py#L136) · geo-story · def

Memproses warna, blur atau cahaya pada raster. Keluaran modul — Bingkai pascaproses. Tumpang tindih dengan modul lain. Jangan gandakan grain dengan finishing master.

Dependensi modul — PIL, cv2, json, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · motion_blur(img, dx, n=13)`

### `zoom_blur(img, amt, n=9)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/core.py:141](../geo-story/GeoStory-Pack/engine/geostory/core.py#L141) · geo-story · def

Memproses warna, blur atau cahaya pada raster. Keluaran modul — Bingkai pascaproses. Tumpang tindih dengan modul lain. Jangan gandakan grain dengan finishing master.

Dependensi modul — PIL, cv2, json, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · zoom_blur(img, amt, n=9)`

### `bloom(img, thr=165.0, amt=0.28, sigma=14.0)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/core.py:213](../geo-story/GeoStory-Pack/engine/geostory/core.py#L213) · geo-story · def

Memproses warna, blur atau cahaya pada raster. Keluaran modul — Bingkai pascaproses. Tumpang tindih dengan modul lain. Jangan gandakan grain dengan finishing master.

Dependensi modul — PIL, cv2, json, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · bloom(img, thr=165.0, amt=0.28, sigma=14.0)`

### `grade(img, kind, amt=1.0)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/core.py:163](../geo-story/GeoStory-Pack/engine/geostory/core.py#L163) · geo-story · def

Memproses warna, blur atau cahaya pada raster. Keluaran modul — Bingkai pascaproses. Tumpang tindih dengan modul lain. Jangan gandakan grain dengan finishing master.

Dependensi modul — PIL, cv2, json, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · grade(img, kind, amt=1.0)`

### `finish(img, f, t, total, fade_in=0.25, fade_out=0.45)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/core.py:169](../geo-story/GeoStory-Pack/engine/geostory/core.py#L169) · geo-story · def

Memproses warna, blur atau cahaya pada raster. Keluaran modul — Bingkai pascaproses. Tumpang tindih dengan modul lain. Jangan gandakan grain dengan finishing master.

Dependensi modul — PIL, cv2, json, math, numpy, os. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · finish(img, f, t, total, fade_in=0.25, fade_out=0.45)`

### `shot_filters(spec)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/finish.py:33](../youtube-documentary-studio-v3.1/scripts/finish.py#L33) · youtube-documentary-studio-v3.1 · def

Menentukan filter koreksi tiap shot. Keluaran modul — Rantai filter. Tumpang tindih dengan modul lain. Hindari koreksi dua kali.

Dependensi modul — argparse, json, shlex, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `65 · v += shot_filters(s)`

## 25 · Desain suara

### `mix(root, t, folder)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/sound.py:207](../terekam-sejarah-studio/pipeline/sound.py#L207) · terekam-sejarah-studio · def

Membangun campuran atau kurva penurunan musik mengikuti VO. Keluaran modul — Sinyal audio. Terikat konteks atau konfigurasi. Uji pumping dan memori stereo panjang.

Dependensi modul — ., director, engine.geostory, hashlib, json, num2words, numpy, re, scipy.signal, scripts.audio_engine, scripts.score, soundfile, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · mix(root, t, folder)`

### `_smooth_duck_envelope(v_mono, block=480, attack_sec=0.12, release_sec=0.45)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/sound.py:179](../terekam-sejarah-studio/pipeline/sound.py#L179) · terekam-sejarah-studio · def

Membangun campuran atau kurva penurunan musik mengikuti VO. Keluaran modul — Sinyal audio. Terikat konteks atau konfigurasi. Uji pumping dan memori stereo panjang.

Dependensi modul — ., director, engine.geostory, hashlib, json, num2words, numpy, re, scipy.signal, scripts.audio_engine, scripts.score, soundfile, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `284 · env = _smooth_duck_envelope(np.concatenate((left, v[:, 0], right)))[len(left):len(left) + n]`

### `normalize_vo_rms(data, target_rms=None, max_peak=0.85)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/sound.py:126](../terekam-sejarah-studio/pipeline/sound.py#L126) · terekam-sejarah-studio · def

Membangun campuran atau kurva penurunan musik mengikuti VO. Keluaran modul — Sinyal audio. Terikat konteks atau konfigurasi. Uji pumping dan memori stereo panjang.

Dependensi modul — ., director, engine.geostory, hashlib, json, num2words, numpy, re, scipy.signal, scripts.audio_engine, scripts.score, soundfile, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `220 · v[: len(data)] = data if s.get("master_vo") else normalize_vo_rms(data, target_rms=target_rms)`

### `foley_sword_clash(pitch_mult=1.0)` · MERGE P2

[historical-map-animation/scripts/foley_mixer.py:79](../historical-map-animation/scripts/foley_mixer.py#L79) · historical-map-animation · def

Membentuk bunyi prosedural untuk kejadian peta. Keluaran modul — Efek audio. Tumpang tindih dengan modul lain. Samakan laju sampel dan seed.

Dependensi modul — numpy, scipy.signal. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · foley_sword_clash(pitch_mult=1.0)`

### `foley_ocean_and_ship(duration=5.4)` · MERGE P2

[historical-map-animation/scripts/foley_mixer.py:103](../historical-map-animation/scripts/foley_mixer.py#L103) · historical-map-animation · def

Membentuk bunyi prosedural untuk kejadian peta. Keluaran modul — Efek audio. Tumpang tindih dengan modul lain. Samakan laju sampel dan seed.

Dependensi modul — numpy, scipy.signal. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · foley_ocean_and_ship(duration=5.4)`

### `foley_desert_march(duration=4.2)` · MERGE P2

[historical-map-animation/scripts/foley_mixer.py:142](../historical-map-animation/scripts/foley_mixer.py#L142) · historical-map-animation · def

Membentuk bunyi prosedural untuk kejadian peta. Keluaran modul — Efek audio. Tumpang tindih dengan modul lain. Samakan laju sampel dan seed.

Dependensi modul — numpy, scipy.signal. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · foley_desert_march(duration=4.2)`

### `build_jl_cut_music_bed(total_sec, segments, sr=SR, cache_dir='/tmp/vox_audio_cache')` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:241](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L241) · youtube-documentary-studio-v3.1 · def

Mengatur kesinambungan musik, ruang frekuensi suara atau warna arsip. Keluaran modul — Bed atau sinyal terolah. Tumpang tindih dengan modul lain. Jaga master Charon tetap bersih.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `527 · music, seg_keys = build_jl_cut_music_bed(total_sec, bgm_segments, sr=SR)`

### `apply_vocal_pocket_eq(stereo, low_hz=800.0, high_hz=3200.0, cut_ratio=0.33, sr=SR)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:153](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L153) · youtube-documentary-studio-v3.1 · def

Mengatur kesinambungan musik, ruang frekuensi suara atau warna arsip. Keluaran modul — Bed atau sinyal terolah. Tumpang tindih dengan modul lain. Jaga master Charon tetap bersih.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `533 · music = apply_vocal_pocket_eq(music, low_hz=800.0, high_hz=3200.0, cut_ratio=0.33, sr=SR)`

### `apply_futz_archival(sig, preset='am_radio', sr=SR, seed=42, mix_wet=1.0)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:176](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L176) · youtube-documentary-studio-v3.1 · def

Mengatur kesinambungan musik, ruang frekuensi suara atau warna arsip. Keluaran modul — Bed atau sinyal terolah. Tumpang tindih dengan modul lain. Jaga master Charon tetap bersih.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `229 · futzed = apply_futz_archival(seg, preset=preset, sr=sr, seed=100 + idx)`

### `apply_silence_drops(stereo, drops, sr=SR, fade_sec=0.18)` · MERGE P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:294](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L294) · youtube-documentary-studio-v3.1 · def

Mengatur kesinambungan musik, ruang frekuensi suara atau warna arsip. Keluaran modul — Bed atau sinyal terolah. Tumpang tindih dengan modul lain. Jaga master Charon tetap bersih.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `537 · music = apply_silence_drops(music, silence_drops, sr=SR)`

### `mix_span(narration, first, events)` · REUSE P2

[terekam-sejarah-studio/pipeline/archive_audio.py:90](../terekam-sejarah-studio/pipeline/archive_audio.py#L90) · terekam-sejarah-studio · def

Menempatkan rekaman pada rentang jam episode. Keluaran modul — Campuran arsip. Kontrak cukup terpisah. Pisahkan lisensi suara dan gambar.

Dependensi modul — finishing, functools, numpy, scipy.signal, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · mix_span(narration, first, events)`

### `blend_beds(timeline, lengths, rate, music_key, generate, standardize, fade)` · REUSE P0

[terekam-sejarah-studio/pipeline/music_transitions.py:18](../terekam-sejarah-studio/pipeline/music_transitions.py#L18) · terekam-sejarah-studio · def

Transisi equal power melintasi potongan gambar. Keluaran modul — Bed musik. Kontrak cukup terpisah. Uji fase pada dua klip serupa.

Dependensi modul — bisect, itertools, math, numpy. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · blend_beds(timeline, lengths, rate, music_key, generate, standardize, fade)`

### `mix(spec, voice_path, out_path, total, sfx_scale=0.3, duck=0.55)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/audio.py:129](../geo-story/GeoStory-Pack/engine/geostory/audio.py#L129) · geo-story · def

Mencampur audio atau membuat aksen gerak. Keluaran modul — Campuran atau efek. Tumpang tindih dengan modul lain. Sesuaikan dengan bus Studio.

Dependensi modul — numpy, scipy.signal, soundfile. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · mix(spec, voice_path, out_path, total, sfx_scale=0.3, duck=0.55)`

### `whoosh(dur=0.45, f0=300, f1=1800, tone=0.0)` · MERGE P1

[geo-story/GeoStory-Pack/engine/geostory/audio.py:15](../geo-story/GeoStory-Pack/engine/geostory/audio.py#L15) · geo-story · def

Mencampur audio atau membuat aksen gerak. Keluaran modul — Campuran atau efek. Tumpang tindih dengan modul lain. Sesuaikan dengan bus Studio.

Dependensi modul — numpy, scipy.signal, soundfile. Visual — Belum dinilai terpisah.

Contoh — `22 · if name == 'swish': return whoosh(.28, 700, 2600) * .7`

### `whoosh(d=0.6)` · MERGE P2

[nalarka-documentary-style/scripts/sound_bed.py:21](../nalarka-documentary-style/scripts/sound_bed.py#L21) · nalarka-documentary-style · def

Sintesis aksen gerak pada bed. Keluaran modul — Efek audio. Tumpang tindih dengan modul lain. Samakan headroom.

Dependensi modul — json, numpy, sys, wave. Visual — Belum dinilai terpisah.

Contoh — `29 · W = whoosh()`

### `build_orchestral_score(total_sec)` · REFACTOR P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:457](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L457) · youtube-documentary-studio-v3.1 · def

Membangun musik, mencampur atau mengukur sinyal. Keluaran modul — Skor, audio atau laporan. Terikat konteks atau konfigurasi. Uji dengan VO Indonesia dan sumber berizin.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `20 · # Always pass a 100% original Lyria instrumental via ′music_bed′ or rely on pure procedural ′build_orchestral_score()′.`

### `mix_documentary_audio(vo_path, out_wav, sfx_events, tail_sec=0.8, mood=None, music_bed=None, loudnorm=True, credits_path=None, bgm_segments=None, silence_drops=None, futz_windows=None, archival_clips=None, bgm_pause_gain=0.115, bgm_duck_drop=0.055)` · REFACTOR P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:491](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L491) · youtube-documentary-studio-v3.1 · def

Membangun musik, mencampur atau mengukur sinyal. Keluaran modul — Skor, audio atau laporan. Terikat konteks atau konfigurasi. Uji dengan VO Indonesia dan sumber berizin.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · mix_documentary_audio(vo_path, out_wav, sfx_events, tail_sec=0.8, mood=None, music_bed=None, loudnorm=True, credits_path=None, bgm_segments=None, silence_drops=None, futz_windows=None, archival_clips=None, bgm_pause_gain=0.115, bgm_duck_drop=0.055)`

### `audit_audio_librosa(mix_wav, vo_wav=None, flatness_thresh=0.06)` · REFACTOR P1

[youtube-documentary-studio-v3.1/scripts/audio_engine.py:594](../youtube-documentary-studio-v3.1/scripts/audio_engine.py#L594) · youtube-documentary-studio-v3.1 · def

Membangun musik, mencampur atau mengukur sinyal. Keluaran modul — Skor, audio atau laporan. Terikat konteks atau konfigurasi. Uji dengan VO Indonesia dan sumber berizin.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · audit_audio_librosa(mix_wav, vo_wav=None, flatness_thresh=0.06)`

### `add_sfx(buf, sig, t_sec, gain=1.0, pan=0.0)` · MERGE P2

[youtube-documentary-studio/scripts/audio_engine.py:185](../youtube-documentary-studio/scripts/audio_engine.py#L185) · youtube-documentary-studio · def

Menambahkan efek atau menyintesis sapuan gerak. Keluaran modul — Sampel efek. Tumpang tindih dengan modul lain. Gabungkan pustaka audio.

Dependensi modul — librosa, math, numpy, os, scipy.signal, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `399 · add_sfx(sfx, sig, t_sec, gain=gain, pan=pan)`

### `sfx_whoosh(dur=0.55, low=170, high=920)` · MERGE P2

[youtube-documentary-studio/scripts/audio_engine.py:203](../youtube-documentary-studio/scripts/audio_engine.py#L203) · youtube-documentary-studio · def

Menambahkan efek atau menyintesis sapuan gerak. Keluaran modul — Sampel efek. Tumpang tindih dengan modul lain. Gabungkan pustaka audio.

Dependensi modul — librosa, math, numpy, os, scipy.signal, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `395 · # Never silently fall back to noisy sfx_whoosh(); use crisp tonal sfx_pop()`

### `apply_futz_archival(sig, preset='am_radio', sr=SR, seed=42, mix_wet=1.0)` · MERGE P1

[youtube-documentary-studio-v2/scripts/audio_engine.py:192](../youtube-documentary-studio-v2/scripts/audio_engine.py#L192) · youtube-documentary-studio-v2 · def

Memberi warna rekaman lama atau menyusun musik lintas shot. Keluaran modul — Sinyal hasil olahan. Tumpang tindih dengan modul lain. Bandingkan dengan versi 3 pada level yang sama.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `245 · futzed = apply_futz_archival(seg, preset=preset, sr=sr, seed=100 + idx)`

### `build_jl_cut_music_bed(total_sec, segments, sr=SR, cache_dir='/tmp/vox_audio_cache')` · MERGE P1

[youtube-documentary-studio-v2/scripts/audio_engine.py:257](../youtube-documentary-studio-v2/scripts/audio_engine.py#L257) · youtube-documentary-studio-v2 · def

Memberi warna rekaman lama atau menyusun musik lintas shot. Keluaran modul — Sinyal hasil olahan. Tumpang tindih dengan modul lain. Bandingkan dengan versi 3 pada level yang sama.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `540 · music, seg_keys = build_jl_cut_music_bed(total_sec, bgm_segments, sr=SR)`

### `apply_vocal_pocket_eq(stereo, low_hz=800.0, high_hz=3200.0, cut_ratio=0.33, sr=SR)` · DEPRECATE P1

[youtube-documentary-studio-v3/scripts/audio_engine.py:153](../youtube-documentary-studio-v3/scripts/audio_engine.py#L153) · youtube-documentary-studio-v3 · def

Mengurangi energi bed di wilayah spektrum suara. Keluaran modul — Bed dengan ruang vokal. Hindari pada jalur utama. Salinan identik versi 3.1, rawat satu.

Dependensi modul — librosa, math, numpy, os, scipy.signal, soundfile, subprocess, tempfile, urllib.request, wave. Visual — Belum dinilai terpisah.

Contoh — `533 · music = apply_vocal_pocket_eq(music, low_hz=800.0, high_hz=3200.0, cut_ratio=0.33, sr=SR)`

## 26 · Sinkronisasi narasi

### `align(rows, tokens, duration, p, audio=None, rate=None, notes=None)` · REFACTOR P0

[terekam-sejarah-studio/narration.py:92](../terekam-sejarah-studio/narration.py#L92) · terekam-sejarah-studio · def

Mentranskripsi atau memetakan token dan mengaitkan master ke proyek. Keluaran modul — Waktu narasi per adegan. Terikat konteks atau konfigurasi. Uji nama ilmiah dan angka Indonesia.

Dependensi modul — argparse, difflib, faster_whisper, hashlib, json, math, numpy, os, pathlib, pipeline.director, pipeline.forced_voice, pipeline.sound, pipeline.voice_trim, re, scipy.signal, soundfile, subprocess, tempfile. Visual — Belum dinilai terpisah.

Contoh — `274 · align(rows, tokens, duration, p, notes=notes)`

### `whisper_words(mono, duration, language, model_name)` · REFACTOR P0

[terekam-sejarah-studio/narration.py:223](../terekam-sejarah-studio/narration.py#L223) · terekam-sejarah-studio · def

Mentranskripsi atau memetakan token dan mengaitkan master ke proyek. Keluaran modul — Waktu narasi per adegan. Terikat konteks atau konfigurasi. Uji nama ilmiah dan angka Indonesia.

Dependensi modul — argparse, difflib, faster_whisper, hashlib, json, math, numpy, os, pathlib, pipeline.director, pipeline.forced_voice, pipeline.sound, pipeline.voice_trim, re, scipy.signal, soundfile, subprocess, tempfile. Visual — Belum dinilai terpisah.

Contoh — `272 · tokens = whisper_words(mono, duration, language, model_name)`

### `attach(root, p, approving=False)` · REFACTOR P0

[terekam-sejarah-studio/narration.py:347](../terekam-sejarah-studio/narration.py#L347) · terekam-sejarah-studio · def

Mentranskripsi atau memetakan token dan mengaitkan master ke proyek. Keluaran modul — Waktu narasi per adegan. Terikat konteks atau konfigurasi. Uji nama ilmiah dan angka Indonesia.

Dependensi modul — argparse, difflib, faster_whisper, hashlib, json, math, numpy, os, pathlib, pipeline.director, pipeline.forced_voice, pipeline.sound, pipeline.voice_trim, re, scipy.signal, soundfile, subprocess, tempfile. Visual — Belum dinilai terpisah.

Contoh — `410 · attach(root, p, args.action == "approve")`

### `prepare(root, p, t, preview)` · REUSE P0

[terekam-sejarah-studio/pipeline/sound.py:57](../terekam-sejarah-studio/pipeline/sound.py#L57) · terekam-sejarah-studio · def

Memeriksa WAV, transkrip dan sync_word. Keluaran modul — Daftar masalah serta perubahan token adegan. Kontrak cukup terpisah. Butuh audio yang sudah tersedia.

Dependensi modul — ., director, engine.geostory, hashlib, json, num2words, numpy, re, scipy.signal, scripts.audio_engine, scripts.score, soundfile, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · prepare(root, p, t, preview)`

### `plan_cuts(intervals, frames, rate)` · REUSE P0

[terekam-sejarah-studio/pipeline/voice_trim.py:39](../terekam-sejarah-studio/pipeline/voice_trim.py#L39) · terekam-sejarah-studio · def

Menghitung potongan jeda dan menulis ulang master kerja. Keluaran modul — Rentang atau audio kerja. Kontrak cukup terpisah. Kunci master sebelum alignment dan simpan asli.

Dependensi modul — numpy, re, soundfile, subprocess. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · plan_cuts(intervals, frames, rate)`

### `write_master(path, audio, rate, cuts)` · REUSE P0

[terekam-sejarah-studio/pipeline/voice_trim.py:60](../terekam-sejarah-studio/pipeline/voice_trim.py#L60) · terekam-sejarah-studio · def

Menghitung potongan jeda dan menulis ulang master kerja. Keluaran modul — Rentang atau audio kerja. Kontrak cukup terpisah. Kunci master sebelum alignment dan simpan asli.

Dependensi modul — numpy, re, soundfile, subprocess. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · write_master(path, audio, rate, cuts)`

### `forced()` · IMPROVE P1

[geo-story/GeoStory-Pack/engine/tools/align_words.py:9](../geo-story/GeoStory-Pack/engine/tools/align_words.py#L9) · geo-story · def

Penyelarasan paksa atau perkiraan timing. Keluaran modul — Token berwaktu. Berguna dengan batas metode atau tampilan. Jangan asumsikan model cocok bahasa Indonesia.

Dependensi modul — json, math, numpy, os, pocketsphinx, re, subprocess, sys, wave. Visual — Belum dinilai terpisah.

Contoh — `39 · try: res = forced(); print(f'forced alignment OK: {len(res)} words, last end {res[-1]["end"]}s')`

### `fallback()` · IMPROVE P1

[geo-story/GeoStory-Pack/engine/tools/align_words.py:29](../geo-story/GeoStory-Pack/engine/tools/align_words.py#L29) · geo-story · def

Penyelarasan paksa atau perkiraan timing. Keluaran modul — Token berwaktu. Berguna dengan batas metode atau tampilan. Jangan asumsikan model cocok bahasa Indonesia.

Dependensi modul — json, math, numpy, os, pocketsphinx, re, subprocess, sys, wave. Visual — Belum dinilai terpisah.

Contoh — `40 · except Exception as ex: print('forced alignment unavailable ->', ex, '\n   using fallback timing (good to ~0.15 s)'); res = fallback()`

### `syl(w)` · IMPROVE P1

[nalarka-documentary-style/scripts/align_timing.py:25](../nalarka-documentary-style/scripts/align_timing.py#L25) · nalarka-documentary-style · def

Memperkirakan bobot suku kata untuk pemetaan jeda. Keluaran modul — Bobot kata. Berguna dengan batas metode atau tampilan. Hanya fallback, periksa singkatan.

Dependensi modul — json, math, re, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `26 · W = [sum(syl(w) for w in s.split()) for s in S]; T = sum(W)`

## 27 · Penyuntingan otomatis

### `plan(p, fps=C['camera']['fps'])` · REFACTOR P0

[terekam-sejarah-studio/pipeline/director.py:65](../terekam-sejarah-studio/pipeline/director.py#L65) · terekam-sejarah-studio · def

Membangun batas frame atau memeriksa rencana penyutradaraan. Keluaran modul — Timeline atau daftar masalah. Terikat konteks atau konfigurasi. Hindari akumulasi pembulatan per shot.

Dependensi modul — ., archive_audio, board_map, camera, editorial, finishing, inserts, json, media, music_transitions, pathlib, re, urllib.parse, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · plan(p, fps=C['camera']['fps'])`

### `review(p, t)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/director.py:169](../terekam-sejarah-studio/pipeline/director.py#L169) · terekam-sejarah-studio · def

Membangun batas frame atau memeriksa rencana penyutradaraan. Keluaran modul — Timeline atau daftar masalah. Terikat konteks atau konfigurasi. Hindari akumulasi pembulatan per shot.

Dependensi modul — ., archive_audio, board_map, camera, editorial, finishing, inserts, json, media, music_transitions, pathlib, re, urllib.parse, world. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · review(p, t)`

### `audit(root, p, t)` · REUSE P0

[terekam-sejarah-studio/pipeline/research.py:10](../terekam-sejarah-studio/pipeline/research.py#L10) · terekam-sejarah-studio · def

Mencocokkan kutipan lokal dan klaim per shot. Keluaran modul — Masalah dan ledger. Kontrak cukup terpisah. Kebenaran ilmiah perlu peninjauan.

Dependensi modul — re. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · audit(root, p, t)`

### `brief(topic, minutes, genre)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/script_engine.py:18](../terekam-sejarah-studio/pipeline/script_engine.py#L18) · terekam-sejarah-studio · def

Membentuk arahan atau mengompilasi naskah terstruktur. Keluaran modul — Brief atau proyek. Terikat konteks atau konfigurasi. Perlu penghubung bahasa natural dan persetujuan.

Dependensi modul — director. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · brief(topic, minutes, genre)`

### `compile_script(data)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/script_engine.py:39](../terekam-sejarah-studio/pipeline/script_engine.py#L39) · terekam-sejarah-studio · def

Membentuk arahan atau mengompilasi naskah terstruktur. Keluaran modul — Brief atau proyek. Terikat konteks atau konfigurasi. Perlu penghubung bahasa natural dan persetujuan.

Dependensi modul — director. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · compile_script(data)`

### `sources(root, scenes)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/delivery.py:26](../terekam-sejarah-studio/pipeline/delivery.py#L26) · terekam-sejarah-studio · def

Menyusun informasi sumber atau publikasi. Keluaran modul — Materi kredit. Terikat konteks atau konfigurasi. Jangan aktifkan pengemasan otomatis.

Dependensi modul — PIL, archive_audio, cache, datetime, editorial, inserts, json, pathlib, re, tempfile, world, zipfile. Visual — Belum dinilai terpisah.

Contoh — `140 · **sources(root, [*scenes.values(), *vertical])}`

### `publication(p, out, clips)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/delivery.py:73](../terekam-sejarah-studio/pipeline/delivery.py#L73) · terekam-sejarah-studio · def

Menyusun informasi sumber atau publikasi. Keluaran modul — Materi kredit. Terikat konteks atau konfigurasi. Jangan aktifkan pengemasan otomatis.

Dependensi modul — PIL, archive_audio, cache, datetime, editorial, inserts, json, pathlib, re, tempfile, world, zipfile. Visual — Belum dinilai terpisah.

Contoh — `144 · main, shorts = publication(p, out, clips)`

## 28 · Render dan ekspor

### `frame_at(spec, f, ctx)` · REFACTOR P0

[geo-story/GeoStory-Pack/engine/geostory/scene.py:512](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L512) · geo-story · def

Memilih shot dari spesifikasi lalu menyusun lapisan. Keluaran modul — Array bingkai. Terikat konteks atau konfigurasi. FPS diimpor ke scene.py. Pastikan jam worker ikut berubah ketika format diubah.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · frame_at(spec, f, ctx)`

### `render_shot(shot, t, ctx)` · REFACTOR P0

[geo-story/GeoStory-Pack/engine/geostory/scene.py:507](../geo-story/GeoStory-Pack/engine/geostory/scene.py#L507) · geo-story · def

Memilih shot dari spesifikasi lalu menyusun lapisan. Keluaran modul — Array bingkai. Terikat konteks atau konfigurasi. Konteks dan format global perlu isolasi.

Dependensi modul — ., core, cv2, json, math, numpy, os, proj, sys. Visual — Belum dinilai terpisah.

Contoh — `516 · im = render_shot(shot, t, ctx); fi = shot.get('fade_in', 0.0); a = sm(shot['t0'], shot['t0'] + fi, t) if fi > 0 else 1.0`

### `render(root, s, w, h, fps, previous=None)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/visual.py:463](../terekam-sejarah-studio/pipeline/visual.py#L463) · terekam-sejarah-studio · def

Membangun penggambar per adegan atau mengalirkan hasil per chunk. Keluaran modul — Path MP4 dalam cache adegan. Terikat konteks atau konfigurasi. Periksa validitas cache dan tetangga transisi.

Dependensi modul — ., PIL, atlas, board_effects, cv2, director, editorial, finishing, hashlib, hq, json, media, numpy, os, pathlib, sound, stage, subprocess, textwrap. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · render(root, s, w, h, fps, previous=None)`

### `frame_source(root, s, w, h)` · REFACTOR P0

[terekam-sejarah-studio/pipeline/visual.py:53](../terekam-sejarah-studio/pipeline/visual.py#L53) · terekam-sejarah-studio · def

Membangun penggambar per adegan atau mengalirkan hasil per chunk. Keluaran modul — Fungsi lokal draw_frame(t) beserta close dan sampel kamera. Terikat konteks atau konfigurasi. Periksa validitas cache dan tetangga transisi.

Dependensi modul — ., PIL, atlas, board_effects, cv2, director, editorial, finishing, hashlib, hq, json, media, numpy, os, pathlib, sound, stage, subprocess, textwrap. Visual — Belum dinilai terpisah.

Contoh — `534 · frame = frame_source(root, s, w, h)`

### `normalize(path)` · REUSE P0

[terekam-sejarah-studio/pipeline/package.py:54](../terekam-sejarah-studio/pipeline/package.py#L54) · terekam-sejarah-studio · def

Mengukur loudness atau menggabungkan cache dan campuran. Keluaran modul — Rantai filter loudnorm lintasan kedua, atau anull jika senyap. Kontrak cukup terpisah. Uji offset AAC dan perubahan durasi.

Dependensi modul — ., PIL, archive_audio, cache, csv, director, editorial, inserts, json, pathlib, sound, subprocess, textwrap, visual. Visual — Belum dinilai terpisah.

Contoh — `151 · normalize(out / "mix.wav"),`

### `assemble(root, t, out, w, h, fps, progress, visual_only=False)` · REUSE P0

[terekam-sejarah-studio/pipeline/package.py:83](../terekam-sejarah-studio/pipeline/package.py#L83) · terekam-sejarah-studio · def

Mengukur loudness atau menggabungkan cache dan campuran. Keluaran modul — Filter FFmpeg atau master. Kontrak cukup terpisah. Uji offset AAC dan perubahan durasi.

Dependensi modul — ., PIL, archive_audio, cache, csv, director, editorial, inserts, json, pathlib, sound, subprocess, textwrap, visual. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · assemble(root, t, out, w, h, fps, progress, visual_only=False)`

### `check_clock(path, count)` · REUSE P0

[terekam-sejarah-studio/pipeline/tracking.py:189](../terekam-sejarah-studio/pipeline/tracking.py#L189) · terekam-sejarah-studio · def

Menguji jam atau jejak perpindahan. Keluaran modul — Laporan QC. Kontrak cukup terpisah. Perlu trace yang juga berasal dari browser.

Dependensi modul — cv2, director, json, numpy, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `235 · row = check_clock(clip, item["frames"])`

### `check_motion(path, trace, start, skip)` · REUSE P0

[terekam-sejarah-studio/pipeline/tracking.py:10](../terekam-sejarah-studio/pipeline/tracking.py#L10) · terekam-sejarah-studio · def

Menguji jam atau jejak perpindahan. Keluaran modul — Laporan QC. Kontrak cukup terpisah. Perlu trace yang juga berasal dari browser.

Dependensi modul — cv2, director, json, numpy, subprocess, world. Visual — Belum dinilai terpisah.

Contoh — `251 · row["camera"] = check_motion(clip, trace, 0, 0)`

### `stamp(path)` · IMPROVE P0

[terekam-sejarah-studio/pipeline/cache.py:13](../terekam-sejarah-studio/pipeline/cache.py#L13) · terekam-sejarah-studio · def

Merekam dan memeriksa ukuran serta waktu modifikasi. Keluaran modul — Receipt atau keputusan pakai ulang. Berguna dengan batas metode atau tampilan. Tambahkan hash isi dan versi renderer.

Dependensi modul — hashlib, json, pathlib, re. Visual — Belum dinilai terpisah.

Contoh — `26 · return record["files"] == [stamp(x) for x in files]`

### `reusable(out, name, token, files=None)` · IMPROVE P0

[terekam-sejarah-studio/pipeline/cache.py:19](../terekam-sejarah-studio/pipeline/cache.py#L19) · terekam-sejarah-studio · def

Merekam dan memeriksa ukuran serta waktu modifikasi. Keluaran modul — Receipt atau keputusan pakai ulang. Berguna dengan batas metode atau tampilan. Tambahkan hash isi dan versi renderer.

Dependensi modul — hashlib, json, pathlib, re. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · reusable(out, name, token, files=None)`

### `remember(out, name, token, files)` · IMPROVE P0

[terekam-sejarah-studio/pipeline/cache.py:31](../terekam-sejarah-studio/pipeline/cache.py#L31) · terekam-sejarah-studio · def

Merekam dan memeriksa ukuran serta waktu modifikasi. Keluaran modul — Receipt atau keputusan pakai ulang. Berguna dengan batas metode atau tampilan. Tambahkan hash isi dan versi renderer.

Dependensi modul — hashlib, json, pathlib, re. Visual — Belum dinilai terpisah.

Contoh — `Pola pemakaian · remember(out, name, token, files)`

### `main()` · REFACTOR P1

[youtube-documentary-studio-v3.1/scripts/render_env3d.py:117](../youtube-documentary-studio-v3.1/scripts/render_env3d.py#L117) · youtube-documentary-studio-v3.1 · def

Mengendalikan browser, memproyeksikan jangkar dan mengirim PNG dolly ke FFmpeg. Keluaran modul — PNG, JSON atau MP4. Terikat konteks atau konfigurasi. Jangan jalankan apa adanya. launch_cdp baris 64 menghentikan semua proses chromium pada sistem yang mendukung pkill.

Dependensi modul — argparse, base64, json, os, shutil, subprocess, sys, time, urllib.request, websocket. Visual — Belum dinilai terpisah.

Contoh — `206 · main()`

### `check_bitstream(path)` · MERGE P0

[youtube-documentary-studio-v3.1/scripts/verify_master.py:61](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L61) · youtube-documentary-studio-v3.1 · def

Memeriksa bitstream, luminans, gerak atau audio. Keluaran modul — Metrik QA. Tumpang tindih dengan modul lain. Bandingkan dengan aturan Terekam dan periksa positif palsu.

Dependensi modul — PIL, argparse, json, librosa, math, numpy, os, re, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `162 · err_cnt, err_samples = check_bitstream(args.video)`

### `analyze_luma_and_motion(path, fps)` · MERGE P0

[youtube-documentary-studio-v3.1/scripts/verify_master.py:67](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L67) · youtube-documentary-studio-v3.1 · def

Memeriksa bitstream, luminans, gerak atau audio. Keluaran modul — Metrik QA. Tumpang tindih dengan modul lain. Bandingkan dengan aturan Terekam dan periksa positif palsu.

Dependensi modul — PIL, argparse, json, librosa, math, numpy, os, re, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `163 · vis = analyze_luma_and_motion(args.video, meta["r_fps"])`

### `check_audio_metrics(path, vo_wav=None)` · MERGE P0

[youtube-documentary-studio-v3.1/scripts/verify_master.py:100](../youtube-documentary-studio-v3.1/scripts/verify_master.py#L100) · youtube-documentary-studio-v3.1 · def

Memeriksa bitstream, luminans, gerak atau audio. Keluaran modul — Metrik QA. Tumpang tindih dengan modul lain. Bandingkan dengan aturan Terekam dan periksa positif palsu.

Dependensi modul — PIL, argparse, json, librosa, math, numpy, os, re, subprocess, sys. Visual — Belum dinilai terpisah.

Contoh — `164 · aud = check_audio_metrics(args.video, args.vo) if meta["codec_a"] else {}`
