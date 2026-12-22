const result=document.getElementById('hasil')
result.innerHTML=`<b>Hasil pemeriksaan · 1080p30</b>
<p>Seluruh 2.580 frame cocok dengan catatan film yang disetujui. Hasil perakitan ulang identik sampai tingkat byte. Tidak terdeteksi kilatan singkat, frame duplikat, atau waktu tayang yang melompat dalam file.</p>
<p>Chrome melewatkan 5 frame pada uji awal. Pada pengujian 86 detik dengan persiapan dekoder, Chrome melaporkan 0 frame terlewat. Seluruh 39 uji navigasi menampilkan frame yang dituju. Film ini tanpa audio.</p>
<h2>Perubahan terang sepanjang film</h2>
<canvas width=1050 height=164 style="width:100%;cursor:pointer" aria-label="Rata-rata terang per frame"></canvas>
<p>Pilih titik pada grafik untuk meninjau gambar. Garis emas menandai 20, 28,6, 29,5 dan 32,7 detik. Peredupan sekitar 35,5 detik dan kabut pada 60,6 detik merupakan bagian dari transisi.</p>
<details><summary>Tinjau tujuh sambungan dan empat titik perbaikan</summary>
<p>Setiap baris memperlihatkan empat frame sebelumnya, titik tengah dan empat frame sesudahnya.</p>
<p>8,5 · 16,5 · 20 · 24,5 · 28,6 · 29,5 detik</p><img loading=lazy width="100%" src="tinjau0.jpg" alt="Orbit, Turkana, fosil dan peta">
<p>32,7 · 35,5 · 49,5 · 60,6 · 71,5 detik</p><img loading=lazy width="100%" src="tinjau1.jpg" alt="Migrasi, linimasa, Sunda, kabut dan kota">
</details>`
const chart=result.querySelector('canvas'),ctx=chart.getContext('2d')
ctx.strokeStyle='#83bfc1';ctx.beginPath()
light.forEach((a,i)=>ctx.lineTo(1050*i/2579,136-a*115/Math.max(...topLight)))
ctx.stroke();ctx.fillStyle='#efbf7a'
for(let t of [20,28.6,29.5,32.7])ctx.fillRect(1050*t/86,0,1,136)
ctx.font='16px system-ui'
for(let t=0;t<=80;t+=10)ctx.fillText(t+'s',1050*t/86,159)
chart.onclick=e=>go(Math.round(2579*e.offsetX/chart.clientWidth))
