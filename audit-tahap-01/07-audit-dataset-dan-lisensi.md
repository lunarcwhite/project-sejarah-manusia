# 07 · Data peta, hak dan atribusi

## Keputusan pemilihan

Gunakan Seshat untuk kueri rentang politik, UC Merced untuk tampilan snapshot selaras, Terra Tempora untuk membandingkan interpretasi serta historical-basemaps untuk orientasi lintas zaman. Tidak satu pun menyediakan rute individu Homo atau pantai Sunda yang terkalibrasi. Pemeriksaan mencakup README, lisensi, metadata GitHub, kamus dan indeks, tanpa mengunduh paket geometri besar. Rekomendasi lisensi adalah penyaringan teknis awal. Periksa kembali rilis yang benar-benar akan diterbitkan.

### [Historical Basemaps · André Ourednik](https://github.com/aourednik/historical-basemaps)

[Indeks master](https://raw.githubusercontent.com/aourednik/historical-basemaps/master/index.json) yang dibaca memuat 54 entri tahun, 123.000 SM hingga 2010 M. Entri pertama berisi nama kelompok manusia, entri berikut 10.000 SM. Interval sangat tidak seragam. GeoJSON dunia per tahun, SVG hasil konversi dan tempat yang masih berupa draf. Nama, ketelitian batas dan subordinasi bisa berbeda antarfitur. Untuk skala benua atau global. Tumpang tindih bisa bermakna. Jangan interpolasi negara atau mengubah sebaran manusia menjadi wilayah negara. [Lisensi GPL-3.0](https://github.com/aourednik/historical-basemaps/blob/master/LICENSE). Catat versi, perubahan, atribusi dan tinjau kewajiban jika mendistribusikan data turunan. Jangan otomatis menerapkan satu keputusan untuk data mentah dan film jadi.

Sudah ada scripts/fetch_historical_map.py:27–121 di Terekam. Ia memilih tahun terdahulu, memotong bbox dan merekam approved=False. Gabungkan dengan from_historical_basemaps:52 untuk metadata, pertahankan GeoJSON asal beserta interior polygon.

### [Terra Tempora · Edgar Maucourant](https://github.com/EdgarMaucourant/terra-tempora)

[README main](https://raw.githubusercontent.com/EdgarMaucourant/terra-tempora/main/README.md) membedakan timeline mulai 10.000 SM dari cakupan batas 1.560 peradaban pada 3400 SM–2024 M. Globe CesiumJS, sepuluh proyeksi datar, garis waktu, peristiwa dan pendahulu. Format internal borders-*.json padat. Ekspor GeoJSON untuk akhir tahun atau seluruh rentang inklusif, properti name/from/to/kind/partOf/source. Koordinat dibulatkan 0,01°, tanpa jaminan ketepatan historis setara. Pertahankan hatch, group, blank dan absennya daerah yang belum ditinjau.

Kode MIT menurut [proyek](https://github.com/EdgarMaucourant/terra-tempora/blob/main/LICENSE). Batas hasil kompilasi CC BY-SA 4.0. Wikidata CC0, teks Wikipedia dan gambar bergantung sumber. README saat diperiksa menyebut pengelompokan Natural Earth 1:10m dan pemotongan berdasarkan peta lain, termasuk Wikimedia. Jangan menilai versi terkini sebagai salinan langsung Seshat hanya karena periode sama. from_terra_tempora:74 bekerja pada ekspor, tidak mendekode file compact. Pisahkan data turunannya agar atribusi dan ketentuan berbagi serupa dapat ditinjau.

### [Cliopatria · Seshat](https://github.com/Seshat-Global-History-Databank/cliopatria)

Sekitar 14 ribu record dalam satu GeoJSON terkompresi, EPSG:4326. Rentang 3400 SM–2024 M. FromYear dan ToYear inklusif, Name, Type, Area dan tautan terkait. Satu entitas dapat punya beberapa geometri atau periode. Data menggambarkan satu interpretasi, dengan ketidakpastian batas dan kronologi. Prioritaskan untuk pertanyaan tentang tanggal, cek entitas relasional dan sumber regional. [CC BY 4.0](https://raw.githubusercontent.com/Seshat-Global-History-Databank/cliopatria/main/LICENSE.md) memerlukan atribusi, tautan lisensi dan penjelasan perubahan. Simpan juga rujukan dataset saat from_cliopatria:62 memasukkan URL Wikipedia sebagai sumber fitur. Nilai precision=2 dari kode lokal tidak membuktikan resolusi ilmiah.

### [Aligned Cliopatria · UC Merced GIS Center](https://github.com/ucmerced-giscenter/cliopatria)

Rilis v1.2 dilaporkan memuat 159.681 record polygon pada 508 snapshot, 3400 SM–2024 M. Banyak polygon dapat mewakili satu entitas. MapLibre membaca PMTiles per tahun, titik label terpisah, tersedia GeoJSON dan lapisan ArcGIS. ID luar termasuk Wikidata dan SeshatID dari Cliopatria v0.2.1 bila tersedia. [Kode Apache-2.0](https://github.com/ucmerced-giscenter/cliopatria/blob/main/LICENSE), data CC BY 4.0 menurut README. Skala snapshot memadai untuk perbandingan atlas. Jumlah polygon bukan ukuran ketelitian atau jumlah kerajaan.

**Ketidakcocokan nyata.** [Kamus UC](https://ucmerced-giscenter.github.io/cliopatria/developer.html) mendefinisikan Year sebagai tahun sampel tanpa tahun nol. Uji properti sintetis Name dan Year pada from_cliopatria menghasilkan kesalahan misses year range. [Log](kasus.txt). Tambahkan adaptor snapshot terpisah, jangan memberi interval fiktif. Rekam requested year dan snapshot year secara terpisah. UC dan Seshat merupakan satu keluarga data sehingga tidak bisa menjadi dua konfirmasi independen.

Pemeriksaan [metadata repositori GitHub](https://docs.github.com/en/rest/repos/repos#get-a-repository) melalui GET /repos/{pemilik}/{repo} mengembalikan fork=false untuk keempatnya. Ini status fork teknis. Hubungan turunan data tetap ada meskipun repository dibuat mandiri.

## Kandidat tambahan

|Kebutuhan|Kandidat dan bentuk|Batas serta tindakan|
|---|---|---|
|Elevasi dan batimetri|[NOAA ETOPO 2022](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ngdc.mgg.dem%3Aetopo_2022), grid global 15 detik busur|Dasar modern. Simpan varian es, datum vertikal dan atribusi sumber. Tidak cukup untuk detail tapak.|
|Paleogeografi|[PaleoMAP PaleoCoastlines](https://zenodo.org/records/7994000), shapefile batas benua dan pesisir|Konteks geologi jauh. Gunakan rekonstruksi regional untuk Pleistosen akhir, jangan mencampur skala jutaan tahun dan ribuan tahun.|
|Muka laut|[NOAA, Spratt dan Lisiecki](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=noaa-ocean-19982), rekonstruksi global 0–800 ka|Kurva global dan ketidakpastian. Koreksi relatif setempat diperlukan di Sunda. Uji konektivitas cekungan dengan laut.|
|Lapisan es|[PMIP4 ICE-6G_C](https://pmip4.lsce.ipsl.fr/doku.php/data%3Aice_ice6g_c), potongan NetCDF|Model deglasiasi. Catat versi, langkah waktu dan ketentuan tim model. Jangan mengubah masker maksimum menjadi tanggal.|
|Vegetasi|[LegacyVegetation 1.0](https://zenodo.org/records/12793806), rekonstruksi serbuk sari 14 ka belahan utara|Tidak mencakup sabana Afrika 2,8 juta tahun lalu. Cari proksi sedimen regional. Metadata indeks saja.|
|Migrasi dan situs|[ROAD 2025](https://zenodo.org/records/18171454) dan [kajian rute keluar Afrika](https://zenodo.org/records/4969494)|Titik temuan dan studi populasi mendukung hipotesis. Bukan lintasan GPS. Periksa ketelitian lokasi, sensitivitas situs dan syarat penggunaan rilis.|
|Toponim kuno|[Pleiades](https://pleiades.stoa.org/downloads), tabel lokasi, nama dan tempat CSV, CC BY 3.0 pada halaman|Pertahankan ID dan rentang berlaku. Hindari menyamakan nama modern dengan entitas kuno.|
|Niaga|[Itiner-e](https://www.itiner-e.org/documentation), jaringan jalan Romawi dan tingkat reliabilitas|Jaringan memungkinkan perjalanan. Transaksi dan volume perlu bukti lain seperti tablet atau manifes. Titik tempat berasal dari Pleiades.|
|Populasi dan lahan|[HYDE 3.2](https://essd.copernicus.org/articles/9/927/2017/essd-9-927-2017.html), estimasi grid Holosen sejak 10.000 SM|Model spasial. Beri label estimasi dan hindari angka rumah presisi untuk situs. Pisahkan izin artikel dan berkas data.|

Untuk kandidat tambahan yang tidak mencantumkan lisensi terverifikasi di tabel, status hak tetap **tertahan**. Halaman arsip Zenodo tertentu hanya terbaca lewat hasil pencarian dan permintaan metadata tambahan habis waktu. Belum menguji impor, resolusi lokal atau hak publikasi semua rilis.

## Hak aset lokal

[Catatan yang diekstrak dari film](catatan.json) menyebut Brian Villmoare, LD 350-1, CC BY 4.0 pada 03 dan 04, foto D4500/D2600 Gerbil CC BY-SA 4.0 pada 05, serta tablet The Met domain publik pada 10. Jangan pindahkan foto perdagangan Asyur ke periode Akkad tanpa penanda waktu. 01 dan 07 menyebut Solar System Scope. Relief Mapzen, warna NASA, masker es melalui ArcGIS dan musik sintetis perlu asal per file. Catatan HTML merupakan pernyataan pembuat, belum bukti pemeriksaan ulang halaman hak setiap aset.

GeoStory menyediakan empat OTF dan lima WOFF beserta file lisensi. Inter menyebut SIL OFL 1.1. Notice Whitaker dalam Terekam assets/world tidak mencakup semua media. private pada package.json tidak memberikan izin distribusi. Simpan judul, pembuat, URL asal, versi, tanggal akses, teks izin, kredit, perubahan, hash dan batas wilayah penggunaan. Untuk materi AI simpan asal, prompt bila tersedia, peran ilustratif dan penanda layar. Pisahkan lisensi data, kode, font, musik, rekaman, gambar dan hasil adaptasi.
