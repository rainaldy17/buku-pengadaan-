window.BUKU = {
judul: 'Buku Saku Pengadaan Barang/Jasa & PPHP',
pengantar: 'Belajar pengadaan barang/jasa pemerintah dengan bahasa sehari-hari, plus bekal kerja sebagai PPHP di dinas. Tiap bab ada contoh dan kuis singkat.',
bab: [

/* ============ BAB 1 ============ */
{ id:'dasar', judul:'Pengadaan itu apa & aturannya', ringkas:'Gambaran besar, prinsip, dan aturan yang berlaku sekarang',
isi:`
<p class="lead">Pengadaan barang/jasa (PBJ) = cara pemerintah membelanjakan uang APBN/APBD untuk mendapatkan barang atau jasa, dari mulai merencanakan kebutuhan sampai barangnya diserahkan.</p>

<div class="box"><b>Contoh sederhana</b>Dinas mau rapat koordinasi 2 hari untuk 60 orang. Butuh ruang rapat hotel, makan-minum, dan ATK. Semua itu dibeli pakai uang negara, jadi harus lewat aturan pengadaan: ada yang merencanakan, ada yang memilih penyedia, ada kontraknya, ada yang memeriksa hasilnya, baru dibayar.</div>

<h2>Kenapa ribet?</h2>
<p>Karena uangnya uang rakyat. Aturan pengadaan dibuat supaya harga wajar, barangnya sesuai, dan semua bisa dipertanggungjawabkan kalau diperiksa BPK atau Inspektorat. Yang ribet itu sebenarnya "jejak": siapa memutuskan apa, kapan, dan dengan dasar apa.</p>

<h2>Prinsip pengadaan</h2>
<p>Perpres 16/2018 Pasal 6 menyebut 7 prinsip. Hafalkan maknanya saja:</p>
<div class="table-wrap"><table>
<tr><th>Prinsip</th><th>Artinya dalam kerja sehari-hari</th></tr>
<tr><td>Efisien</td><td>Dana sekecil mungkin untuk hasil yang ditargetkan.</td></tr>
<tr><td>Efektif</td><td>Yang dibeli benar-benar memenuhi kebutuhan dan bermanfaat.</td></tr>
<tr><td>Transparan</td><td>Informasinya jelas dan bisa diketahui pihak yang berhak.</td></tr>
<tr><td>Terbuka</td><td>Penyedia yang memenuhi syarat boleh ikut.</td></tr>
<tr><td>Bersaing</td><td>Ada persaingan sehat, bukan diatur pemenangnya.</td></tr>
<tr><td>Adil</td><td>Perlakuan sama ke semua penyedia.</td></tr>
<tr><td>Akuntabel</td><td>Bisa dipertanggungjawabkan, ada dokumen buktinya.</td></tr>
</table></div>

<h2>Etika (Pasal 7)</h2>
<p>Inti etika untuk semua pelaku, termasuk pemeriksa:</p>
<ul>
<li>Tertib dan tanggung jawab, profesional, tidak saling memengaruhi.</li>
<li>Menghindari benturan kepentingan (misalnya penyedianya saudara atau teman dekat).</li>
<li>Tidak menerima, menawarkan, atau menjanjikan hadiah, imbalan, komisi, rabat dalam bentuk apa pun.</li>
<li>Tidak menyalahgunakan wewenang.</li>
</ul>
<div class="box warn"><b>Ingat</b>"Uang terima kasih" dari penyedia setelah pemeriksaan itu gratifikasi. Tolak dengan sopan. Kalau terlanjur diberi, laporkan sesuai aturan gratifikasi di instansimu.</div>

<h2>Aturan yang berlaku sekarang</h2>
<p>Aturan pengadaan itu bertingkat. Perpres jadi induknya, Peraturan LKPP jadi petunjuk teknisnya.</p>
<div class="table-wrap"><table>
<tr><th>Aturan</th><th>Isinya</th></tr>
<tr><td><b>Perpres 16 Tahun 2018</b></td><td>Induk aturan Pengadaan Barang/Jasa Pemerintah.</td></tr>
<tr><td><b>Perpres 12 Tahun 2021</b></td><td>Perubahan pertama. Salah satunya <b>menghapus PjPHP/PPHP</b> dari daftar pelaku pengadaan.</td></tr>
<tr><td><b>Perpres 46 Tahun 2025</b></td><td>Perubahan kedua (terbit April 2025). Antara lain: batas pengadaan langsung konstruksi naik jadi Rp400 juta, e-purchasing wajib kalau barangnya ada di katalog, PPK wajib punya sertifikat kompetensi, pengutamaan produk dalam negeri dan UMK/koperasi.</td></tr>
<tr><td><b>Peraturan LKPP 3 Tahun 2026</b></td><td>Pedoman persiapan dan pelaksanaan pengadaan <b>melalui penyedia</b>. Ditetapkan 21 September 2026, mencabut Peraturan LKPP 12/2021 dan 4/2024.</td></tr>
<tr><td><b>Peraturan LKPP 2 Tahun 2026</b></td><td>Katalog elektronik (e-katalog). Menggantikan Peraturan LKPP 9/2021.</td></tr>
<tr><td><b>Peraturan LKPP 3 Tahun 2021</b></td><td>Pedoman swakelola. Per 3 Desember 2026 belum ketemu penggantinya.</td></tr>
</table></div>
<div class="box warn"><b>Catatan jujur</b>Aturan pengadaan sering berubah. Isi tabel di atas dicek 3 Desember 2026 dari ringkasan dan JDIH yang bisa diakses. Sebelum dipakai untuk keputusan penting, cocokkan dengan naskah resmi di jdih.lkpp.go.id.</div>

<h2>Satu kalimat untuk diingat</h2>
<div class="box good"><b>Rumus gampang</b>Rencana &rarr; pilih cara &rarr; pilih penyedia &rarr; kontrak &rarr; kerjakan &rarr; periksa &rarr; serah terima &rarr; bayar. Tugasmu sebagai PPHP ada di langkah "periksa".</div>
`,
quiz:[
{t:'Prinsip pengadaan yang artinya "dana sekecil mungkin untuk hasil yang ditargetkan" adalah…', p:['Efektif','Efisien','Akuntabel','Adil'], a:1, k:'Efisien = hemat untuk hasil yang sama. Efektif = tepat sasaran.'},
{t:'Aturan mana yang menghapus PjPHP/PPHP dari daftar pelaku pengadaan nasional?', p:['Perpres 16/2018','Perpres 12/2021','Perpres 46/2025','Peraturan LKPP 3/2026'], a:1, k:'Perpres 12/2021 menghapus PjPHP/PPHP dari Pasal 8 dan Pasal 15.'},
{t:'Petunjuk teknis pengadaan melalui penyedia yang berlaku sekarang adalah…', p:['Peraturan LKPP 12/2021','Peraturan LKPP 9/2021','Peraturan LKPP 3/2026','Perpres 54/2010'], a:2, k:'Peraturan LKPP 3/2026 mencabut Peraturan LKPP 12/2021 beserta perubahannya.'},
{t:'Penyedia memberi amplop "terima kasih" setelah barangnya kamu periksa. Sikap yang benar?', p:['Terima, toh pemeriksaan sudah selesai','Terima lalu bagi ke tim','Tolak, dan laporkan kalau terlanjur diterima','Terima asal nilainya kecil'], a:2, k:'Itu gratifikasi. Etika pengadaan melarang menerima imbalan dalam bentuk apa pun.'}
]},

/* ============ BAB 2 ============ */
{ id:'pelaku', judul:'Siapa saja yang terlibat', ringkas:'PA, KPA, PPK, Pejabat Pengadaan, Pokja, penyedia, dan posisi PPHP',
isi:`
<p class="lead">Pengadaan itu kerja tim. Tiap orang punya peran dan tanda tangan sendiri. Kalau paham siapa melakukan apa, kamu tahu harus bertanya ke siapa.</p>

<h2>Daftar pelaku (Perpres 16/2018 Pasal 8, sesudah diubah)</h2>
<div class="table-wrap"><table>
<tr><th>Pelaku</th><th>Perannya, bahasa gampangnya</th><th>Di dinas biasanya</th></tr>
<tr><td><b>PA</b> (Pengguna Anggaran)</td><td>Pemilik anggaran. Penanggung jawab tertinggi.</td><td>Kepala Dinas</td></tr>
<tr><td><b>KPA</b> (Kuasa Pengguna Anggaran)</td><td>Orang yang dilimpahi sebagian wewenang PA.</td><td>Pejabat yang ditunjuk Kadis</td></tr>
<tr><td><b>PPK</b> (Pejabat Pembuat Komitmen)</td><td>Yang "berkomitmen" atas nama negara: menyusun spesifikasi dan HPS, tanda tangan kontrak, mengendalikan pekerjaan, <b>memeriksa dan menerima hasil</b>. Sejak Perpres 46/2025 wajib punya sertifikat kompetensi PPK.</td><td>Pejabat di dinas yang ditunjuk</td></tr>
<tr><td><b>PPTK</b></td><td>Pejabat pelaksana teknis kegiatan (khusus APBD). Kalau tidak ada PPK yang ditetapkan, PA/KPA bisa menugaskan PPTK menjalankan tugas PPK, asal memenuhi syarat kompetensi.</td><td>Kasubag/Kasi/pejabat teknis</td></tr>
<tr><td><b>Pejabat Pengadaan</b></td><td>Memilih penyedia untuk pengadaan langsung dan e-purchasing nilai kecil.</td><td>Pegawai bersertifikat pengadaan</td></tr>
<tr><td><b>Pokja Pemilihan</b></td><td>Tim (3 orang) dari UKPBJ yang menjalankan tender/seleksi.</td><td>Bagian/UKPBJ Setda</td></tr>
<tr><td><b>Agen Pengadaan</b></td><td>Pihak luar yang bisa ditunjuk melaksanakan pengadaan.</td><td>Jarang di dinas</td></tr>
<tr><td><b>Penyelenggara Swakelola</b></td><td>Tim yang mengerjakan sendiri pekerjaan swakelola.</td><td>Tim dari dinas/instansi/ormas/kelompok masyarakat</td></tr>
<tr><td><b>Penyedia</b></td><td>Pelaku usaha yang menyediakan barang/jasa sesuai kontrak.</td><td>Hotel, katering, toko, CV, PT</td></tr>
</table></div>

<h2>Lalu PPHP di mana?</h2>
<p>Dulu, di Perpres 16/2018 versi awal, ada <b>PjPHP</b> (Pejabat Pemeriksa Hasil Pekerjaan) dan <b>PPHP</b> (Panitia Pemeriksa Hasil Pekerjaan). Tugasnya memeriksa <b>administrasi</b> hasil pekerjaan sebelum diserahkan ke PA/KPA.</p>
<p>Perpres 12/2021 <b>menghapus</b> keduanya. Sekarang pemeriksaan hasil pekerjaan jadi tanggung jawab PPK, yang boleh dibantu tim teknis atau tim pendukung.</p>
<div class="box warn"><b>Kenapa di Kab Tangerang masih ada PPHP?</b>Daerah boleh tetap menunjuk pejabat atau tim untuk membantu memeriksa, lewat SK kepala daerah atau kepala dinas, misalnya untuk keperluan pengelolaan barang milik daerah atau pencairan. Jadi tugas persismu ditentukan <b>SK penunjukanmu dan aturan lokal</b>, bukan Perpres. Buku ini tidak bisa memastikan isi aturan lokal itu. Minta salinan SK-mu dan tanyakan dasarnya ke atasan atau PPK.</div>
<div class="box"><b>Konsekuensinya buat kamu</b>Karena secara nasional yang bertanggung jawab memeriksa dan menerima adalah PPK, peranmu adalah <b>membantu memastikan</b> berkas dan barangnya cocok. Kalau ada yang tidak cocok, catat dan sampaikan, jangan diam lalu tanda tangan.</div>

<h2>Cara gampang mengingat</h2>
<ul>
<li><b>Uangnya punya siapa?</b> PA/KPA.</li>
<li><b>Siapa yang tanda tangan kontrak?</b> PPK.</li>
<li><b>Siapa yang pilih penyedia?</b> Pejabat Pengadaan (nilai kecil) atau Pokja (tender).</li>
<li><b>Siapa yang kerjakan?</b> Penyedia, atau tim swakelola.</li>
<li><b>Siapa yang cek hasil?</b> PPK, dibantu tim. Di dinasmu: PPHP ikut memeriksa.</li>
</ul>
`,
quiz:[
{t:'Siapa yang menandatangani kontrak dengan penyedia?', p:['PA','PPK','Pejabat Pengadaan','PPHP'], a:1, k:'PPK yang membuat komitmen atas nama negara, termasuk menandatangani kontrak.'},
{t:'Menurut aturan nasional sekarang, siapa yang bertanggung jawab memeriksa dan menerima hasil pekerjaan?', p:['PPHP','Pokja Pemilihan','PPK (boleh dibantu tim)','Bendahara'], a:2, k:'Sejak Perpres 12/2021, PjPHP/PPHP dihapus; pemeriksaan ada di PPK.'},
{t:'Pengadaan langsung nilai kecil, yang memilih penyedianya biasanya…', p:['Pokja Pemilihan','Pejabat Pengadaan','PA','Penyedia'], a:1, k:'Pejabat Pengadaan menangani pengadaan langsung dan e-purchasing nilai kecil.'},
{t:'Tugas persis PPHP di Kab Tangerang paling tepat dicek di…', p:['Perpres 46/2025','SK penunjukan dan aturan lokal','Peraturan LKPP 2/2026','Google'], a:1, k:'PPHP sudah tidak diatur Perpres, jadi dasarnya ada di SK dan aturan daerah.'}
]},

/* ============ BAB 3 ============ */
{ id:'cara', judul:'Swakelola, penyedia, dan metodenya', ringkas:'E-purchasing, pengadaan langsung, penunjukan langsung, tender, plus batas nilainya',
isi:`
<p class="lead">Pertanyaan pertama tiap pengadaan: dikerjakan sendiri (swakelola) atau beli dari pihak luar (melalui penyedia)?</p>

<h2>Swakelola vs melalui penyedia</h2>
<div class="table-wrap"><table>
<tr><th></th><th>Swakelola</th><th>Melalui penyedia</th></tr>
<tr><td>Artinya</td><td>Dikerjakan sendiri oleh instansi, instansi lain, ormas, atau kelompok masyarakat.</td><td>Dibeli dari pelaku usaha (toko, hotel, katering, CV, PT).</td></tr>
<tr><td>Contoh di dinas</td><td>Pelatihan kader yang diselenggarakan dinas sendiri; pekerjaan oleh kelompok masyarakat.</td><td>Sewa ruang rapat hotel, pesan nasi kotak, beli laptop.</td></tr>
<tr><td>Pedoman teknis</td><td>Peraturan LKPP 3/2021</td><td>Peraturan LKPP 3/2026</td></tr>
</table></div>
<p>Dalam satu kegiatan swakelola pun bisa ada belanja melalui penyedia. Misalnya pelatihannya swakelola, tapi makan-minumnya dibeli dari katering.</p>

<h2>Metode memilih penyedia</h2>
<p>Untuk barang, pekerjaan konstruksi, dan jasa lainnya ada lima metode:</p>
<ol>
<li><b>E-purchasing</b>: beli lewat katalog elektronik (e-katalog di INAPROC), mirip belanja di marketplace. Sejak Perpres 46/2025, <b>wajib</b> dipakai kalau barang/jasanya sudah ada di katalog. Pengecualian boleh kalau volume, spesifikasi, waktu, lokasi, atau layanannya tidak bisa dipenuhi, atau ada cara lain yang lebih efisien. Yang menilai pengecualian itu PPK.</li>
<li><b>Pengadaan Langsung</b>: langsung ke satu penyedia untuk nilai kecil.</li>
<li><b>Penunjukan Langsung</b>: menunjuk satu penyedia untuk keadaan tertentu (misalnya hanya ada satu penyedia yang mampu, atau kondisi khusus yang diatur Perpres), bukan karena nilainya kecil.</li>
<li><b>Tender Cepat</b>: tender yang dipercepat kalau spesifikasi dan volumenya sudah jelas dan penyedianya sudah terkualifikasi di sistem.</li>
<li><b>Tender</b>: persaingan terbuka untuk nilai besar.</li>
</ol>
<p>Untuk <b>jasa konsultansi</b>, metodenya: e-purchasing, pengadaan langsung, penunjukan langsung, dan seleksi.</p>

<h2>Batas nilai yang paling sering dipakai</h2>
<div class="table-wrap"><table>
<tr><th>Jenis</th><th>Pengadaan langsung paling banyak</th><th>Di atas itu</th></tr>
<tr><td>Barang / jasa lainnya</td><td>Rp200 juta</td><td>Tender / tender cepat</td></tr>
<tr><td>Pekerjaan konstruksi</td><td>Rp400 juta (naik di Perpres 46/2025)</td><td>Tender / tender cepat</td></tr>
<tr><td>Jasa konsultansi</td><td>Rp100 juta</td><td>Seleksi</td></tr>
</table></div>
<ul>
<li>Pengadaan langsung <b>di atas Rp50 juta</b> wajib lewat sistem elektronik yang transaksional. Sampai Rp50 juta boleh cukup dicatat di sistem.</li>
<li>E-purchasing di atas Rp200 juta dilakukan oleh PPK.</li>
<li>HPS (harga perkiraan sendiri) tidak wajib untuk pengadaan sampai Rp10 juta dan e-purchasing sampai Rp100 juta.</li>
</ul>
<div class="box warn"><b>Jangan dipecah</b>Memecah paket supaya nilainya di bawah batas tender (misalnya satu kebutuhan Rp300 juta dipecah jadi dua paket Rp150 juta) itu dilarang kalau tujuannya menghindari tender. Ini temuan klasik pemeriksa.</div>

<h2>Contoh</h2>
<div class="card">
<p><b>Rapat 2 hari, paket meeting hotel Rp45 juta.</b> Cek dulu di e-katalog. Kalau ada hotel/paket yang cocok, pakai e-purchasing. Kalau tidak, pengadaan langsung oleh Pejabat Pengadaan, cukup dicatat di sistem karena di bawah Rp50 juta.</p>
<p><b>Beli 20 laptop Rp300 juta.</b> Laptop umumnya ada di e-katalog, jadi e-purchasing. Karena di atas Rp200 juta, dilakukan PPK.</p>
<p><b>Nasi kotak rapat Rp4 juta.</b> Nilai sangat kecil. Bisa pengadaan langsung dengan bukti pembelian/nota, tanpa HPS.</p>
</div>
`,
quiz:[
{t:'Barang yang dibutuhkan ternyata ada di e-katalog dan cocok. Menurut Perpres 46/2025, metodenya…', p:['Boleh pilih bebas','Wajib e-purchasing','Wajib tender','Pengadaan langsung saja'], a:1, k:'E-purchasing wajib bila tersedia di katalog, kecuali ada alasan pengecualian yang dinilai PPK.'},
{t:'Batas pengadaan langsung untuk pekerjaan konstruksi sekarang…', p:['Rp100 juta','Rp200 juta','Rp400 juta','Rp1 miliar'], a:2, k:'Perpres 46/2025 menaikkan batasnya menjadi Rp400 juta.'},
{t:'Pengadaan langsung barang Rp80 juta. Prosesnya…', p:['Cukup kuitansi tanpa sistem','Wajib lewat sistem elektronik transaksional','Wajib tender','Harus swakelola'], a:1, k:'Di atas Rp50 juta wajib memakai fitur transaksional sistem pengadaan elektronik.'},
{t:'Satu kebutuhan Rp300 juta dipecah jadi dua paket Rp150 juta supaya tidak tender. Ini…', p:['Strategi efisien','Dilarang','Wajib','Boleh asal beda penyedia'], a:1, k:'Memecah paket untuk menghindari tender dilarang.'}
]},

/* ============ BAB 4 ============ */
{ id:'alur', judul:'Alur dan dokumen dari awal sampai bayar', ringkas:'RUP, HPS, SPK, kontrak, BAST, dan bentuk-bentuk kontrak',
isi:`
<p class="lead">Kalau kamu hafal alurnya, kamu bisa menebak dokumen apa yang seharusnya ada di map berkas. Itu modal utama pemeriksa.</p>

<h2>Alur besar pengadaan melalui penyedia</h2>
<ol class="flow">
<li><b>Perencanaan.</b> Kebutuhan disusun dan diumumkan sebagai RUP (Rencana Umum Pengadaan) di SiRUP. Paket yang tidak ada di RUP seharusnya tidak dibelanjakan.</li>
<li><b>Persiapan oleh PPK.</b> Menyusun spesifikasi teknis/KAK (apa persisnya yang dibeli), HPS (perkiraan harga wajar), dan rancangan kontrak.</li>
<li><b>Pemilihan penyedia.</b> Oleh Pejabat Pengadaan atau Pokja, sesuai metodenya. Untuk pengadaan langsung: undangan, penawaran, evaluasi, klarifikasi dan negosiasi harga, lalu berita acara hasil pengadaan langsung.</li>
<li><b>Kontrak.</b> PPK dan penyedia menandatangani kontrak, bentuknya tergantung nilai (lihat tabel di bawah).</li>
<li><b>Pelaksanaan.</b> Penyedia bekerja. Untuk pekerjaan yang butuh tanggal mulai resmi, PPK menerbitkan SPMK. Kalau ada perubahan, dibuat adendum (tambahan nilai paling banyak 10% dari kontrak awal).</li>
<li><b>Pemeriksaan.</b> Setelah 100% selesai, penyedia minta serah terima. Hasil diperiksa: jumlah, spesifikasi, kualitas, kelengkapan dokumen. Di dinasmu, PPHP ikut di tahap ini.</li>
<li><b>Serah terima.</b> PPK dan penyedia menandatangani BAST (Berita Acara Serah Terima). Lalu PPK menyerahkan hasilnya ke PA/KPA dengan berita acara.</li>
<li><b>Pembayaran.</b> Berkas diajukan ke bendahara/keuangan. Pembayaran sesuai prestasi yang sudah diterima, setelah dipotong pajak.</li>
</ol>

<h2>Bentuk kontrak menurut nilainya (Perpres 16/2018 Pasal 28, terakhir diubah Perpres 46/2025)</h2>
<div class="table-wrap"><table>
<tr><th>Bentuk kontrak</th><th>Dipakai untuk</th></tr>
<tr><td><b>Bukti pembelian/pembayaran</b> (nota, struk)</td><td>Barang/jasa lainnya sampai Rp10 juta</td></tr>
<tr><td><b>Kuitansi</b></td><td>Barang/jasa lainnya sampai Rp50 juta</td></tr>
<tr><td><b>SPK</b> (Surat Perintah Kerja)</td><td>Barang/jasa lainnya di atas Rp50 juta sampai Rp200 juta; konstruksi sampai Rp400 juta; konsultansi sampai Rp100 juta</td></tr>
<tr><td><b>Surat perjanjian</b></td><td>Di atas batas SPK</td></tr>
<tr><td><b>Surat/bukti pesanan</b></td><td>Pembelian lewat e-purchasing</td></tr>
</table></div>
<div class="box"><b>Pakai ini untuk cek cepat</b>Paket hotel Rp120 juta tapi kontraknya cuma kuitansi? Itu janggal, harusnya SPK. Sebaliknya, nasi kotak Rp3 juta tidak butuh surat perjanjian.</div>

<h2>Arti dokumen yang sering muncul</h2>
<div class="table-wrap"><table>
<tr><th>Dokumen</th><th>Fungsinya</th></tr>
<tr><td>RUP</td><td>Bukti paket sudah direncanakan dan diumumkan.</td></tr>
<tr><td>KAK / spesifikasi teknis</td><td>Patokan "apa yang dibeli". Inilah acuan utama saat memeriksa.</td></tr>
<tr><td>HPS</td><td>Harga perkiraan wajar dari PPK. Tidak boleh memasukkan biaya tak terduga, biaya lain-lain, dan PPh.</td></tr>
<tr><td>Penawaran</td><td>Harga dan spesifikasi yang ditawarkan penyedia.</td></tr>
<tr><td>BA hasil pengadaan langsung / BA negosiasi</td><td>Bukti proses memilih penyedia dan harga yang disepakati.</td></tr>
<tr><td>SPK / surat perjanjian</td><td>Kontraknya. Memuat apa, berapa, kapan selesai, dan harga.</td></tr>
<tr><td>SPMK</td><td>Perintah mulai kerja (tanggal mulai resmi).</td></tr>
<tr><td>Adendum</td><td>Perubahan kontrak yang sah.</td></tr>
<tr><td>BA pemeriksaan hasil pekerjaan</td><td>Catatan hasil cek: sesuai atau tidak. Di dinasmu ditandatangani PPHP.</td></tr>
<tr><td>BAST</td><td>Bukti hasil sudah diterima dari penyedia. Dasar pembayaran.</td></tr>
<tr><td>Invoice/tagihan &amp; faktur/nota</td><td>Permintaan bayar dari penyedia.</td></tr>
</table></div>
<div class="box warn"><b>Urutan dan nama dokumen bisa beda</b>Format berkas pencairan (misalnya apakah BA pemeriksaan wajib dilampirkan di SPP-LS) ditentukan aturan keuangan daerah dan kebiasaan dinas. Minta contoh berkas lengkap yang pernah lolos di dinasmu, lalu jadikan patokan.</div>
`,
quiz:[
{t:'Pengadaan barang Rp35 juta. Bentuk kontrak paling pas?', p:['Bukti pembelian','Kuitansi','SPK','Surat perjanjian'], a:1, k:'Kuitansi untuk barang/jasa lainnya sampai Rp50 juta.'},
{t:'Pengadaan jasa lainnya Rp150 juta. Kontraknya seharusnya…', p:['Kuitansi','SPK','Bukti pesanan','Cukup nota'], a:1, k:'SPK untuk barang/jasa lainnya di atas Rp50 juta sampai Rp200 juta.'},
{t:'Dokumen yang jadi acuan utama saat memeriksa "apakah barangnya sesuai" adalah…', p:['Invoice','KAK/spesifikasi dan kontrak','RUP','Kuitansi'], a:1, k:'Yang diperiksa adalah kesesuaian hasil dengan spesifikasi dan isi kontrak.'},
{t:'BAST ditandatangani oleh…', p:['PPK dan penyedia','PPHP dan bendahara','PA dan Pokja','Penyedia saja'], a:0, k:'BAST ditandatangani PPK dan penyedia setelah hasil diperiksa.'},
{t:'Tambahan nilai lewat adendum paling banyak…', p:['5%','10%','20%','Bebas'], a:1, k:'Perubahan kontrak bisa menambah nilai paling banyak 10% dari kontrak awal (keadaan darurat diatur lain).'}
]},

/* ============ BAB 5 ============ */
{ id:'pphp', judul:'PPHP: tugasmu, langkah, dan jebakannya', ringkas:'Cara memeriksa yang aman untuk kamu dan untuk dinas',
isi:`
<p class="lead">Intinya satu: kamu memastikan apa yang dibayar negara sama dengan apa yang diterima negara. Tidak lebih, tidak kurang.</p>

<h2>Yang kamu periksa</h2>
<ul>
<li><b>Administrasi:</b> dokumennya lengkap, konsisten satu sama lain, dan cocok dengan kontrak.</li>
<li><b>Fisik/hasil</b> (kalau SK-mu menugaskan): jumlah, jenis, spesifikasi, kondisi barang, atau bukti jasa memang terlaksana.</li>
</ul>
<p>Pemeriksa <b>tidak</b> menilai apakah harganya kemahalan dari pasar (itu ranah PPK dan HPS) dan <b>tidak</b> menghitung pajak (itu bendahara). Tapi kalau ada yang jelas janggal, catat dan sampaikan.</p>

<h2>Langkah kerja, dari map datang sampai tanda tangan</h2>
<ol class="flow">
<li><b>Pegang acuannya dulu.</b> Ambil kontrak (SPK/kuitansi/surat pesanan) dan spesifikasi/KAK. Tanpa ini kamu tidak bisa memeriksa apa pun.</li>
<li><b>Cocokkan identitas.</b> Nama paket, nama penyedia, nomor kontrak, dan nilai harus sama di semua dokumen.</li>
<li><b>Cocokkan isi.</b> Item, jumlah (volume), satuan, harga satuan, dan total di tagihan harus sama atau lebih kecil dari kontrak.</li>
<li><b>Cocokkan tanggal.</b> Urutannya masuk akal: penawaran &rarr; negosiasi &rarr; kontrak &rarr; pelaksanaan &rarr; pemeriksaan &rarr; BAST &rarr; tagihan. Pekerjaan selesai dalam masa kontrak.</li>
<li><b>Cek bukti pelaksanaan.</b> Daftar hadir, foto, laporan, nota yang sah (ada nama dan stempel penyedia, tanggal, rincian).</li>
<li><b>Cek fisik bila perlu.</b> Hitung barang, lihat merek/tipe, coba nyalakan, cek segel dan garansi.</li>
<li><b>Catat temuan.</b> Tulis apa yang tidak sesuai dengan jelas: "Daftar hadir hari ke-2 tercatat 48 orang, tagihan makan 60 porsi."</li>
<li><b>Putuskan.</b> Sesuai: tanda tangan BA pemeriksaan. Tidak sesuai: kembalikan untuk dilengkapi/diperbaiki, atau tuangkan temuan di BA. Sampaikan ke PPK.</li>
</ol>

<h2>Kalau ada yang tidak cocok</h2>
<div class="table-wrap"><table>
<tr><th>Situasi</th><th>Yang sebaiknya dilakukan</th></tr>
<tr><td>Dokumen kurang (misalnya foto belum ada)</td><td>Minta dilengkapi dulu, jangan tanda tangan "nanti menyusul".</td></tr>
<tr><td>Jumlah realisasi lebih sedikit dari kontrak</td><td>Yang dibayar hanya yang benar-benar diterima. Tulis angka sebenarnya di BA, sampaikan ke PPK.</td></tr>
<tr><td>Spesifikasi beda (merek/tipe lain)</td><td>Tanyakan apakah ada adendum. Kalau tidak ada, catat sebagai tidak sesuai.</td></tr>
<tr><td>Tanggal mundur/tidak logis</td><td>Tanyakan. Dokumen yang dibuat "mundur tanggal" berisiko jadi temuan.</td></tr>
<tr><td>Kamu ditekan untuk tanda tangan cepat</td><td>Tanda tanganmu bertanggung jawab secara pribadi. Sampaikan baik-baik apa yang masih kurang.</td></tr>
</table></div>

<h2>Tanda bahaya yang sering jadi temuan</h2>
<ul>
<li>Nota/kuitansi tanpa identitas penyedia yang jelas, atau tulisan tangannya sama dengan dokumen internal.</li>
<li>Stempel atau kop penyedia beda-beda di satu paket.</li>
<li>Jumlah peserta di tagihan lebih banyak dari daftar hadir.</li>
<li>Foto kegiatan dipakai ulang dari kegiatan lain.</li>
<li>Barang belum datang tapi BAST sudah ditandatangani.</li>
<li>Satu kebutuhan dipecah jadi banyak paket kecil.</li>
<li>Penyedia ternyata punya hubungan keluarga dengan pejabat yang terlibat.</li>
</ul>

<h2>Hal yang perlu kamu tanyakan sekali di awal</h2>
<ul class="cek" data-cek="tanya-awal">
<li>Minta salinan SK penunjukan PPHP dan baca tugasnya.</li>
<li>Tanya dasar aturan lokalnya (Perbup/keputusan) ke atasan atau PPK.</li>
<li>Tanya: PPHP memeriksa administrasi saja, atau juga fisik?</li>
<li>Minta format BA pemeriksaan yang dipakai dinas.</li>
<li>Minta satu contoh berkas lengkap per jenis paket (hotel, mamin, barang) yang sudah pernah lolos.</li>
<li>Tanya siapa PPK untuk tiap kegiatan yang akan kamu periksa.</li>
</ul>

<div class="box good"><b>Prinsip aman</b>Tanda tangan hanya untuk yang sudah kamu lihat sendiri. Kalau ragu, tulis catatannya. Catatan yang jujur melindungi kamu.</div>
`,
quiz:[
{t:'Langkah pertama sebelum memeriksa berkas adalah…', p:['Tanda tangan dulu biar cepat','Pegang kontrak dan spesifikasinya','Hitung pajak','Telepon penyedia'], a:1, k:'Tanpa kontrak dan spesifikasi, kamu tidak punya patokan untuk memeriksa.'},
{t:'Kontrak 60 porsi makan, daftar hadir 48 orang. Yang benar…', p:['Bayar 60, toh sudah dipesan','Catat selisihnya dan sampaikan ke PPK','Ubah daftar hadir jadi 60','Abaikan'], a:1, k:'Yang dibayar sesuai yang benar-benar diterima, dan ketentuan kontraknya. Temuan dicatat jujur.'},
{t:'Menghitung potongan PPh dan PPN tugas siapa?', p:['PPHP','Bendahara/keuangan','Penyedia saja','Pokja'], a:1, k:'Pajak urusan bendahara. PPHP cukup memastikan nota/faktur sah dan sesuai.'},
{t:'Barang belum datang tapi diminta tanda tangan BA dulu. Sikapmu?', p:['Tanda tangan, nanti juga datang','Tolak sampai barang diterima dan diperiksa','Tanda tangan separuh','Minta penyedia tanda tangan untukmu'], a:1, k:'BA pemeriksaan mencatat kondisi nyata. Menandatangani sebelum barang ada itu berisiko.'}
]},

/* ============ BAB 6 ============ */
{ id:'checklist', judul:'Checklist per paket', ringkas:'Centang langsung di HP saat memeriksa: umum, hotel, mamin, barang',
isi:`
<p class="lead">Pakai checklist umum untuk semua paket, lalu tambah checklist sesuai jenis paketnya. Centang tersimpan di HP ini. Kosongkan sebelum mulai paket berikutnya.</p>
<div class="box warn"><b>Sesuaikan dengan dinasmu</b>Daftar ini disusun dari aturan nasional dan praktik umum. Kalau format di dinasmu minta dokumen lain, ikuti format dinas.</div>

<h2>A. Umum (semua paket)</h2>
<ul class="cek" data-cek="umum">
<li>Paket ada di RUP (minta nomor/cetakan SiRUP kalau ragu).</li>
<li>Bentuk kontrak sesuai nilai: nota &le;Rp10 jt, kuitansi &le;Rp50 jt, SPK sampai Rp200 jt, di atasnya surat perjanjian, e-purchasing pakai surat pesanan.</li>
<li>Nama paket, nama penyedia, nomor kontrak, dan nilai sama di semua dokumen.</li>
<li>Spesifikasi/KAK ada dan jelas.</li>
<li>Ada dokumen pemilihan penyedia (penawaran, BA negosiasi/hasil pengadaan langsung, atau bukti transaksi e-katalog).</li>
<li>Kontrak ditandatangani PPK dan penyedia, bertanggal, bermeterai bila diwajibkan.</li>
<li>Urutan tanggal masuk akal dan pekerjaan selesai dalam masa kontrak.</li>
<li>Item, volume, satuan, harga satuan di tagihan sama dengan kontrak.</li>
<li>Total tagihan tidak melebihi nilai kontrak (atau adendum yang sah).</li>
<li>Kalau ada perubahan, ada adendum yang ditandatangani.</li>
<li>Nota/invoice sah: identitas penyedia, tanggal, rincian, tanda tangan/stempel.</li>
<li>Ada bukti pelaksanaan (foto, daftar hadir, laporan, surat jalan).</li>
<li>Temuan dicatat dan disampaikan ke PPK sebelum tanda tangan BA.</li>
</ul>

<h2>B. Hotel / paket meeting</h2>
<ul class="cek" data-cek="hotel">
<li>Jenis paket sesuai kontrak (fullboard / fullday / halfday / residensial).</li>
<li>Tanggal kegiatan dan jumlah hari sesuai kontrak.</li>
<li>Jumlah peserta di tagihan sama dengan daftar hadir per hari (yang ditandatangani peserta).</li>
<li>Jumlah kamar dan malam sesuai daftar menginap (rooming list) dari hotel.</li>
<li>Ruang rapat dan fasilitas (proyektor, sound, backdrop) sesuai yang dijanjikan.</li>
<li>Tidak ada biaya tambahan di luar kontrak (minibar, laundry, extra bed) yang ikut ditagihkan ke dinas.</li>
<li>Bill/folio resmi hotel ada dan rinciannya cocok dengan tagihan.</li>
<li>Foto kegiatan menunjukkan ruangan, peserta, dan tanggal yang benar.</li>
<li>Undangan/surat tugas peserta ada sebagai pendukung jumlah peserta.</li>
</ul>

<h2>C. Makan-minum / katering</h2>
<ul class="cek" data-cek="mamin">
<li>Jenis (nasi kotak, prasmanan, snack) dan menu sesuai pesanan/kontrak.</li>
<li>Jumlah porsi per waktu makan sesuai kontrak.</li>
<li>Jumlah porsi masuk akal dibanding daftar hadir kegiatan.</li>
<li>Harga satuan tidak melebihi kontrak (dan standar biaya daerah yang berlaku).</li>
<li>Nota/kuitansi dari katering asli, dengan nama usaha, alamat, tanggal, rincian.</li>
<li>Tanggal nota sama dengan tanggal kegiatan.</li>
<li>Ada foto makanan saat kegiatan.</li>
<li>Ada surat pesanan/order dari dinas ke katering.</li>
</ul>

<h2>D. Barang (ATK, alat, elektronik, perlengkapan)</h2>
<ul class="cek" data-cek="barang">
<li>Barang sudah benar-benar diterima di kantor (bukan masih di toko).</li>
<li>Jumlah dihitung langsung dan sama dengan surat jalan dan kontrak.</li>
<li>Merek, tipe, ukuran, warna sesuai spesifikasi.</li>
<li>Kondisi baru dan baik, segel utuh, berfungsi saat dicoba.</li>
<li>Kartu garansi, buku manual, dan aksesori lengkap.</li>
<li>Nomor seri (untuk elektronik) dicatat.</li>
<li>Surat jalan/tanda terima barang ditandatangani penerima di dinas.</li>
<li>Barang yang termasuk aset dicatat/diserahkan ke pengurus barang.</li>
<li>Untuk e-katalog: barang sama dengan yang tercantum di surat pesanan.</li>
</ul>

<h2>E. Jasa lainnya (sewa, cetak, dokumentasi, dll.)</h2>
<ul class="cek" data-cek="jasa">
<li>Hasil jasa sesuai KAK (jumlah cetakan, ukuran, bahan, durasi sewa).</li>
<li>Ada bukti jasa terlaksana (contoh cetakan, foto, laporan, berita acara pelaksanaan).</li>
<li>Waktu pelaksanaan sesuai kontrak.</li>
<li>Kalau sewa kendaraan/alat: jumlah unit dan hari sesuai, ada bukti pemakaian.</li>
</ul>
`,
quiz:[
{t:'Tagihan hotel memuat laundry dan minibar peserta. Seharusnya…', p:['Dibayar dinas karena satu paket','Dikeluarkan kalau tidak ada di kontrak','Dibagi rata','Diabaikan'], a:1, k:'Yang ditagih ke dinas hanya yang ada di kontrak.'},
{t:'Untuk barang elektronik, selain jumlah, yang penting dicatat adalah…', p:['Warna kardus','Nomor seri','Nama kurir','Jam pengiriman'], a:1, k:'Nomor seri membantu pencatatan aset dan klaim garansi.'},
{t:'Tanggal nota katering berbeda dari tanggal kegiatan. Artinya…', p:['Wajar, abaikan','Perlu ditanyakan dan dicatat','Langsung tolak paketnya','Ganti tanggal notanya'], a:1, k:'Tanyakan dulu; bisa salah tulis, bisa juga masalah. Jangan pernah mengubah dokumen penyedia.'}
]},

/* ============ BAB 7 ============ */
{ id:'kamus', judul:'Kamus istilah', ringkas:'Cari singkatan dan istilah pengadaan',
isi:`
<p class="lead">Ketik singkatan atau kata kunci.</p>
<input type="search" id="glossQ" placeholder="Contoh: BAST, HPS, SPK…" autocomplete="off">
<dl class="gloss" id="gloss"></dl>
`,
quiz:[
{t:'HPS adalah…', p:['Harga Pasti Sementara','Harga Perkiraan Sendiri','Hasil Pemeriksaan Sah','Harga Penawaran Setuju'], a:1, k:'HPS = Harga Perkiraan Sendiri, disusun PPK.'},
{t:'BAST adalah…', p:['Berita Acara Serah Terima','Bukti Administrasi Surat Tugas','Berkas Akhir Setor Tagihan','Bukti Akhir Serah Tagihan'], a:0, k:'BAST = Berita Acara Serah Terima.'},
{t:'SiRUP dipakai untuk…', p:['Membayar penyedia','Mengumumkan rencana umum pengadaan','Lelang barang bekas','Absen pegawai'], a:1, k:'SiRUP = Sistem Informasi Rencana Umum Pengadaan.'}
]},

/* ============ BAB 8 ============ */
{ id:'sumber', judul:'Sumber aturan & cara cek terbaru', ringkas:'Daftar aturan yang dipakai buku ini dan tempat mengeceknya',
isi:`
<p class="lead">Buku ini ringkasan belajar. Untuk keputusan resmi, selalu baca naskah aslinya.</p>
<h2>Aturan yang dipakai</h2>
<ul>
<li>Peraturan Presiden Nomor 16 Tahun 2018 tentang Pengadaan Barang/Jasa Pemerintah.</li>
<li>Peraturan Presiden Nomor 12 Tahun 2021 tentang Perubahan atas Perpres 16/2018.</li>
<li>Peraturan Presiden Nomor 46 Tahun 2025 tentang Perubahan Kedua atas Perpres 16/2018.</li>
<li>Peraturan LKPP Nomor 3 Tahun 2026 tentang Pedoman Persiapan dan Pelaksanaan Pengadaan Barang/Jasa Pemerintah Melalui Penyedia (ditetapkan 21 September 2026).</li>
<li>Peraturan LKPP Nomor 2 Tahun 2026 tentang katalog elektronik.</li>
<li>Peraturan LKPP Nomor 3 Tahun 2021 tentang Pedoman Swakelola.</li>
</ul>
<h2>Tempat mengecek</h2>
<ul>
<li><a href="https://jdih.lkpp.go.id/" target="_blank" rel="noopener">JDIH LKPP</a>: semua Perpres dan Peraturan LKPP soal pengadaan.</li>
<li><a href="https://peraturan.bpk.go.id/" target="_blank" rel="noopener">JDIH BPK</a>: status aturan (masih berlaku, diubah, atau dicabut).</li>
<li>JDIH Kabupaten Tangerang: Perbup dan aturan lokal, termasuk soal PPHP.</li>
<li>UKPBJ/Bagian Pengadaan Setda Kab Tangerang: tempat bertanya resmi soal praktik di daerah.</li>
</ul>
<h2>Catatan versi</h2>
<p>Isi dicek 3 Desember 2026. Beberapa detail (misalnya ketentuan lengkap Peraturan LKPP 2/2026 dan 3/2026) diambil dari ringkasan resmi daerah dan JDIH yang bisa diakses, bukan dari pembacaan naskah lengkap. Kalau ada yang berbeda dengan naskah resmi, ikuti naskah resmi.</p>
`, quiz:[] }
],

istilah: [
['Adendum','Perubahan kontrak yang sah dan ditandatangani kedua pihak.'],
['APBD','Anggaran Pendapatan dan Belanja Daerah.'],
['BA','Berita Acara: catatan resmi suatu kejadian atau hasil, ditandatangani pihak terkait.'],
['BAST','Berita Acara Serah Terima: bukti hasil pekerjaan sudah diterima dari penyedia. Ditandatangani PPK dan penyedia.'],
['BA Pemeriksaan','Berita acara hasil pemeriksaan pekerjaan (sesuai/tidak sesuai). Di dinasmu ditandatangani PPHP.'],
['E-katalog','Katalog elektronik berisi barang/jasa dan penyedianya, dipakai untuk e-purchasing. Sekarang lewat INAPROC.'],
['E-purchasing','Cara membeli lewat katalog elektronik. Wajib kalau barang/jasanya tersedia di katalog (Perpres 46/2025).'],
['FHO','Final Hand Over: serah terima akhir, biasanya di konstruksi setelah masa pemeliharaan.'],
['Gratifikasi','Pemberian dalam bentuk apa pun kepada pegawai terkait jabatannya. Harus ditolak atau dilaporkan.'],
['HPS','Harga Perkiraan Sendiri: perkiraan harga wajar yang disusun PPK sebagai batas atas penawaran.'],
['INAPROC','Portal pengadaan nasional milik LKPP, termasuk katalog elektronik.'],
['Jaminan pelaksanaan','Jaminan dari penyedia untuk kontrak di atas Rp200 juta, umumnya 5% dari nilai kontrak.'],
['KAK','Kerangka Acuan Kerja: uraian kebutuhan dan hasil yang diharapkan, terutama untuk jasa.'],
['KPA','Kuasa Pengguna Anggaran: pejabat yang dilimpahi sebagian wewenang PA.'],
['Kuitansi','Bentuk kontrak untuk barang/jasa lainnya sampai Rp50 juta.'],
['LKPP','Lembaga Kebijakan Pengadaan Barang/Jasa Pemerintah: pembuat aturan teknis pengadaan.'],
['Nota / bukti pembelian','Bentuk kontrak paling sederhana, untuk barang/jasa lainnya sampai Rp10 juta.'],
['PA','Pengguna Anggaran: pemegang kewenangan anggaran, di dinas biasanya Kepala Dinas.'],
['Pejabat Pengadaan','Pejabat yang memilih penyedia untuk pengadaan langsung dan e-purchasing nilai kecil.'],
['Pengadaan Langsung','Memilih langsung satu penyedia untuk nilai kecil: barang/jasa lainnya &le;Rp200 jt, konstruksi &le;Rp400 jt, konsultansi &le;Rp100 jt.'],
['Penunjukan Langsung','Menunjuk satu penyedia karena keadaan tertentu yang diatur Perpres, bukan karena nilai kecil.'],
['PHO','Provisional Hand Over: serah terima pertama, biasanya di konstruksi.'],
['PjPHP / PPHP','Pejabat/Panitia Pemeriksa Hasil Pekerjaan. Dihapus dari aturan nasional oleh Perpres 12/2021, tapi sebagian daerah masih menunjuk lewat SK.'],
['Pokja Pemilihan','Kelompok kerja (3 orang) di UKPBJ yang menjalankan tender/seleksi.'],
['PPK','Pejabat Pembuat Komitmen: menyusun spesifikasi dan HPS, menandatangani kontrak, mengendalikan pekerjaan, memeriksa dan menerima hasil.'],
['PPTK','Pejabat Pelaksana Teknis Kegiatan (APBD). Bisa menjalankan tugas PPK kalau tidak ada PPK yang ditetapkan.'],
['Retensi','Bagian pembayaran yang ditahan sampai masa pemeliharaan selesai (umumnya konstruksi).'],
['RUP','Rencana Umum Pengadaan: daftar paket yang direncanakan setahun.'],
['SiRUP','Sistem Informasi Rencana Umum Pengadaan: tempat RUP diumumkan.'],
['SPK','Surat Perintah Kerja: kontrak untuk barang/jasa lainnya >Rp50–200 jt, konstruksi s.d. Rp400 jt, konsultansi s.d. Rp100 jt.'],
['SPMK','Surat Perintah Mulai Kerja: penanda tanggal mulai pekerjaan.'],
['SPP-LS','Surat Permintaan Pembayaran Langsung: berkas pengajuan bayar langsung ke penyedia (keuangan daerah).'],
['SPSE','Sistem Pengadaan Secara Elektronik: aplikasi untuk tender dan pengadaan langsung elektronik.'],
['Surat perjanjian','Bentuk kontrak untuk nilai di atas batas SPK.'],
['Surat pesanan','Bentuk kontrak untuk pembelian lewat e-purchasing.'],
['Swakelola','Pengadaan yang dikerjakan sendiri oleh instansi, instansi lain, ormas, atau kelompok masyarakat.'],
['Tender','Pemilihan penyedia dengan persaingan terbuka untuk nilai besar.'],
['Tender cepat','Tender yang dipercepat bila spesifikasi dan volume sudah jelas dan penyedia sudah terkualifikasi.'],
['TKDN','Tingkat Komponen Dalam Negeri: ukuran kandungan lokal suatu produk.'],
['UKPBJ','Unit Kerja Pengadaan Barang/Jasa: unit pengadaan di pemerintah daerah.'],
['UMK','Usaha Mikro dan Kecil. Perpres mewajibkan alokasi paling sedikit 40% belanja barang/jasa untuk produk UMK/koperasi dalam negeri.']
]
};
