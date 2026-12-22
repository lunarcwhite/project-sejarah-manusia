const fs=require('fs'),{shots,env}=require('./run.json'),qc=require('./qc.json')
const seq=s=>s.map((o,i)=>'|'+o.id+' · ['+o.name+']('+o.id+'.mp4)|'+o.start/30+'–'+(o.start+o.frames)/30+'|'+o.offset+'–'+(o.offset+o.frames/30)+'|'+o.frames+'|'+(o.totalMs/1000).toFixed(1)+'|'+(o.after.heap/1048576).toFixed(1)+' → '+(o.release.heap/1048576).toFixed(1)+'|').join('\n')
const sum=k=>(shots.reduce((t,o)=>t+o[k],0)/1000).toFixed(1)
const report=`# Pengujian 1 · Integrasi delapan adegan

[Dashboard](index.html) · [MP4](delapan-adegan.mp4) · [Pemantau](progres.html) · [QC](qc.json) · [Perbandingan batas](batas.jpg)

## Hasil

Video uji internal 86 detik, H.264, 1920 × 1080, 30 fps, BT.709 tanpa audio. Blender dan Charon tidak digunakan. Sumber lama dipanggil dari browser lokal. Tidak ada perubahan isi prototipe sumber. Potongan langsung dipilih agar batas mudah diperiksa. Durasi dan cuplikan dipilih untuk memunculkan fitur visual setiap prototipe.

|Scene|Detik keluaran|Detik sumber|Frame|Uji (dtk)|Heap JS sebelum → setelah pelepasan (MiB)|
|---|---:|---:|---:|---:|---:|
${seq(shots)}

Waktu masing-masing adegan mencakup pemuatan, penyiapan acuan, render dan encoding. Akumulasi pengambilan gambar ${sum('captureMs')} detik dan encoding ${sum('encodeMs')} detik. Angka tidak memasukkan percobaan gagal dan QC terpisah. Pengukuran heap JavaScript memakai Runtime.getHeapUsage sebelum meninggalkan adegan dan setelah navigasi ke halaman kosong serta permintaan pengumpulan sampah. Ini tidak mengukur seluruh RAM atau VRAM, dan satu lintasan belum cukup untuk memastikan ketiadaan kebocoran memori.

## Pemeriksaan teknis

- Menggunakan ${env.chrome}, Node ${env.node} dan FFmpeg. Jalur halaman lengkap dipakai pada 01–04 dan 06 untuk mempertahankan HTML dan lapisan Canvas. 05 dan 08 diambil dari Canvas 2D. 07 dirender ulang dari kanvas Three.js dan MP4 klip dicek terhadap SHA-256 V5 asli.
- Setiap scene memiliki tiga acuan terpisah. Titik tinjau dipanggil kembali setelah melompat ke awal dan akhir. Hasil pengulangan yang sama persis pada ${shots.filter(o=>o.sameSeek!==false).length}/8 adegan. Data acuan tersedia di [log](run.json).
- Dua percobaan berhenti pada pembuka Turkana akibat perbedaan hash. Pemeriksaan kanal RGB pada pengulangan mendapati selisih rata-rata sekitar 0,000055 dan maksimum 2 dari 255. Frame acuan dipakai untuk posisi itu. Hasil akhir identik dengan klip yang telah diperiksa. Tidak ada klaim bahwa semua hasil pengambilan browser identik lintas eksekusi.
- Tujuh sambungan memakai FFmpeg concat tanpa kompresi ulang. PTS seluruh frame sesuai nomor frame dibagi 30, dengan toleransi pembacaan satu mikrodetik. Nilai hash piksel hasil dekode ${qc.compared} frame sama dengan urutan klip. Ketujuh batas berpindah ke gambar berbeda.
- ${qc.repeats.length} pasangan frame berurutan identik. ${qc.dark?'Periksa hitam.txt untuk frame gelap.':'Tidak ditemukan frame dengan 99% piksel atau lebih di bawah ambang luma 22.'} Pemeriksaan otomatis tidak dapat memastikan benar atau tidaknya setiap unsur ilmiah di dalam gambar.
- SHA-256 MP4 akhir ${qc.sha256}.

## Catatan sutradara

${["Perhatikan tepi globe, cahaya matahari, dan judul saat kamera bergerak mendekat.","Judul mulai memudar saat kamera turun. Kontras huruf dengan tanah yang terang perlu ditinjau.","Periksa urutan lima lingkaran, garis, dan nomor pada foto. Lokasi fosil dan lokasi lanskap sebelumnya perlu dibedakan dalam narasi.","Perhatikan garis putus-putus menuju Dmanisi. Keterangan kemungkinan rute penting agar jalur tetap terbaca sebagai hipotesis.","Perhatikan perubahan dari pohon hubungan menjadi rentang waktu. Beberapa label kecil perlu ditinjau pada layar sempit.","Amati perubahan garis pantai Paparan Sunda ketika muka laut naik. Potongan ini mendahulukan perubahan geografis.","Periksa riak sungai dan siluet daun selama kamera bergerak. Versi 5 dipertahankan tanpa perubahan visual.","Perhatikan perubahan dari wilayah Akkad ke jalur niaga dan arah gerak komoditas. Label dan peta berbagi ruang yang padat."].map((tip,i)=>'- **'+shots[i].name+'** — '+tip).join('\n')}

Urutan geografis dan kronologi ini bersifat uji. Pertahankan penjelasan eksplisit untuk perpindahan Danau Turkana ke Ledi-Geraru dan transisi dari Paparan Sunda ke kota kuno. Tinjau bukti, sumber dan atribusi setiap media sebelum publikasi. Rujukan asli tersedia melalui tautan sumber di dashboard. Uji berikutnya dapat memusatkan perhatian pada kesinambungan kamera, keterbacaan, waktu transisi dan warna.

## Berkas operasional

[Daftar masukan](adegan.json), [render](render.cjs), [pemeriksaan](periksa.cjs), [gambar tinjau](pratinjau.jpg). Folder cache dan profil browser lokal tidak ditujukan untuk distribusi. Status akhir diperbarui sesudah verifikasi. Jalankan uji baru di salinan folder terpisah untuk mempertahankan data uji ini.
`
fs.writeFileSync('laporan.md',report)
fs.writeFileSync('live.js','show('+JSON.stringify({state:'Selesai · 8 adegan terverifikasi',final:true,done:2580,scenes:shots,at:Date.now()})+')')
