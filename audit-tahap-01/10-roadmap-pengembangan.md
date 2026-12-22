# 10 · Roadmap berbasis kriteria kelulusan

PROPOSED · Urutan berikut mengutamakan risiko yang dapat membuat satu episode harus dirender ulang. Tingkat kesulitan relatif terhadap kode yang tersedia. Tidak ada tahap pembangunan atau produksi yang dijalankan dalam audit.

|Prioritas dan pekerjaan|Alasan|Bergantung pada|Kesulitan|Kriteria selesai|
|---|---|---|---|---|
|P0.1 · Lingkungan, bukti dan hak|Aset tanpa izin dapat menggagalkan pilot|Inventaris dan pemilihan sumber|Sedang|Lingkungan terisolasi bisa dipulihkan. Semua klaim punya kutipan dan setiap aset punya hash, izin, kredit atau status diblokir.|
|P0.2 · Jam, kontrak scene dan cache|Perbedaan 30/60 membuat narasi meleset|P0.1|Tinggi|Uji empat fps selama 10 dtk. Jumlah frame tepat. Cue sama dalam toleransi satu frame. Cache rusak dideteksi.|
|P0.3 · Web ke frame|Rupa terbaik tersebar antarlapisan|P0.2 dan font terkunci|Tinggi|Orbit dan foto gigi tampil 1920 × 1080, tanpa kontrol. Lima titik terlihat. Seek, urutan acak dan ulang cocok pada mesin terkunci.|
|P0.4 · Charon dan audio|Durasi adegan dikendalikan VO|P0.1, naskah disetujui dan akses suara saat integrasi|Tinggi|Satu master Indonesia terkunci. Token kunci ditinjau. SRT tanpa tumpang tindih. Musik merunduk dan ambience serta SFX dapat diatur terpisah.|
|P0.5 · Review dan pilot 90 dtk|Menguji siklus tanpa editing manual|P0.2–4|Tinggi|2.700 frame pada 30 fps, MP4 H.264, AAC 48 kHz, SRT, kredit dan QC. Sinkron akhir ≤1 frame. Satu revisi timestamp dan satu pemulihan paksa berhasil. Hash adegan di luar dampak tetap.|
|P1.1 · Atlas, waktu dan evolusi|Episode awal memerlukan orientasi dan bukti|Pilot, registri sumber|Tinggi|01 menuju 02 cocok pada titik kontrol. Foto dan rute memiliki penanda bukti. Pohon tidak menyiratkan kepastian palsu. Uji Year UC, lubang geometri, tahun nol dan batas sampel.|
|P1.2 · Ketahanan episode|Belum ada bukti lulus untuk durasi target|P1.1 dan QC|Tinggi|Uji 15 lalu 30 menit. Catat RAM, VRAM, disk dan throughput. Tidak ada drift akhir >1 frame, kegagalan senyap atau pertumbuhan memori tanpa batas. Ulang satu shot saja beserta tetangga terdampak.|
|P2.1 · Lingkungan, alat, manusia|Realisme terlemah pada kontak dan kehidupan|P1 dan referensi terverifikasi|Sangat tinggi|Kontak alat dan serpih diuji per frame. Gerak kaki tidak meluncur. Skenario lingkungan memuat data atau penanda ilustrasi.|
|P2.2 · Desa, kota, agama, niaga dan kerajaan|Ekspansi lintas periode membutuhkan tipe data baru|P1.1 dan adaptor kalender|Tinggi|Dua snapshot berizin, satu jaringan barang dan satu dokumen terjemahan dapat direvisi dari brief. Jalan bebas tabrakan. Tidak ada kuantitas rekaan.|
|P3.1 · Industri hingga digital|Diperlukan arsip, jaringan dan simulasi skala besar|P2 dan ledger hak|Sangat tinggi|Contoh mekanisme, front perang, arsip, jaringan ekonomi dan data modern lulus validasi asal, satuan, waktu serta konteks.|
|P3.2 · Master 4K dan skala serial|Menguji produktivitas setelah 1080p stabil|P1.2 dan kebutuhan distribusi|Tinggi|Komposit 3840 × 2160 asli, detail sumber memadai, profil biaya tercatat dan koreksi sumber dapat melacak semua episode terdampak.|

## Keputusan berikutnya untuk sutradara

Setelah P0.1–4, tinjau naskah dan papan adegan pilot dengan urutan orbit, orientasi geografis, lokasi Ledi-Geraru dan anotasi foto. Hindari transisi langsung yang menyiratkan rahang ditemukan di Turkana. Produksi episode panjang menunggu pilot dan uji ketahanan. Rekomendasi 30 fps untuk pilot merupakan pilihan kerja mengikuti evaluasi lama, dengan syarat jam 60 pada Studio dibenahi.
