/* =====================================================================
   DATA MATERI  (file ini yang paling sering kamu edit)
   ===================================================================== */

/* ---------- 1. DATA PLANET ----------
   Urutan = dari yang terdekat Matahari. Untuk MENAMBAH planet, salin satu
   blok { ... } lalu ubah isinya.

   Teks yang tampil di panel info:
     nama, kelompok, fakta, diameter, jarak, revolusi, rotasi, satelit, suhu
   Angka untuk grafik "Bandingkan planet":
     diameterKm, jarakJutaKm, periodeHari
   Untuk tampilan 3D:
     warna     : warna titik pada panel info dan grafik
     tekstur   : nama file di assets/textures (tanpa .jpg)
     ukuran3d  : besar bola di layar 3D (bukan skala asli)
     orbit3d   : jarak orbit dari Matahari di layar 3D
     cincin    : besar cincin (hanya Saturnus; hapus baris ini kalau tidak bercincin)
     id        : nama unik, dipakai kamera dan tombol (huruf kecil, tanpa spasi) */
var PLANET = [
  {
    id: "merkurius", nama: "Merkurius", warna: "#a8a29e", tekstur: "merkurius", ukuran3d: 1.18, orbit3d: 32.09,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Planet terkecil dan terdekat dengan Matahari. Karena hampir tak punya atmosfer, siangnya sangat panas dan malamnya sangat dingin.",
    diameter: "4.879 km", jarak: "57,9 juta km", revolusi: "88 hari", rotasi: "59 hari",
    satelit: "0", suhu: "−180 hingga 430 °C",
    diameterKm: 4879, jarakJutaKm: 57.9, periodeHari: 88
  },
  {
    id: "venus", nama: "Venus", warna: "#e9b872", tekstur: "venus", ukuran3d: 1.48, orbit3d: 39.52,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Planet terpanas, padahal bukan yang terdekat. Atmosfernya tebal dan menahan panas. Venus berotasi berlawanan arah dengan kebanyakan planet.",
    diameter: "12.104 km", jarak: "108,2 juta km", revolusi: "225 hari", rotasi: "243 hari",
    satelit: "0", suhu: "sekitar 465 °C",
    diameterKm: 12104, jarakJutaKm: 108.2, periodeHari: 225
  },
  {
    id: "bumi", nama: "Bumi", warna: "#4c8dff", tekstur: "bumi", ukuran3d: 2.45, orbit3d: 50.44,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Satu-satunya planet yang diketahui memiliki kehidupan. Sekitar 71% permukaannya tertutup air.",
    diameter: "12.756 km", jarak: "149,6 juta km", revolusi: "365,25 hari", rotasi: "23 jam 56 menit",
    satelit: "1 (Bulan)", suhu: "rata-rata 15 °C",
    diameterKm: 12756, jarakJutaKm: 149.6, periodeHari: 365
  },
  {
    id: "mars", nama: "Mars", warna: "#e5533d", tekstur: "mars", ukuran3d: 2.72, orbit3d: 69.7,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Dijuluki planet merah karena tanahnya kaya besi berkarat. Di sini ada Olympus Mons, gunung tertinggi di tata surya.",
    diameter: "6.792 km", jarak: "227,9 juta km", revolusi: "687 hari", rotasi: "24 jam 37 menit",
    satelit: "2", suhu: "rata-rata −65 °C",
    diameterKm: 6792, jarakJutaKm: 227.9, periodeHari: 687
  },
  {
    id: "jupiter", nama: "Jupiter", warna: "#d9a066", tekstur: "jupiter", ukuran3d: 7.66, orbit3d: 100.49,
    kelompok: "Planet luar (raksasa gas)",
    fakta: "Planet terbesar. Bintik Merah Raksasa adalah badai yang sudah berlangsung ratusan tahun.",
    diameter: "142.984 km", jarak: "778,5 juta km", revolusi: "11,9 tahun", rotasi: "9 jam 56 menit",
    satelit: "lebih dari 90", suhu: "sekitar −110 °C (puncak awan)",
    diameterKm: 142984, jarakJutaKm: 778.5, periodeHari: 4333
  },
  {
    id: "saturnus", nama: "Saturnus", warna: "#e6cf93", tekstur: "saturnus", ukuran3d: 6.14, orbit3d: 134.36, cincin: 17.3,
    kelompok: "Planet luar (raksasa gas)",
    fakta: "Terkenal dengan cincinnya yang tersusun dari es dan batuan. Massa jenisnya lebih kecil daripada air, jadi secara teori ia akan mengapung.",
    diameter: "120.536 km", jarak: "1.434 juta km", revolusi: "29,5 tahun", rotasi: "10 jam 33 menit",
    satelit: "lebih dari 140", suhu: "sekitar −140 °C",
    diameterKm: 120536, jarakJutaKm: 1434, periodeHari: 10759
  },
  {
    id: "uranus", nama: "Uranus", warna: "#8fe3e0", tekstur: "uranus", ukuran3d: 5.21, orbit3d: 162.77,
    kelompok: "Planet luar (raksasa es)",
    fakta: "Sumbu rotasinya miring sekitar 98°, sehingga Uranus seperti berputar dalam posisi berguling.",
    diameter: "51.118 km", jarak: "2.871 juta km", revolusi: "84 tahun", rotasi: "17 jam 14 menit",
    satelit: "sekitar 28", suhu: "sekitar −195 °C",
    diameterKm: 51118, jarakJutaKm: 2871, periodeHari: 30687
  },
  {
    id: "neptunus", nama: "Neptunus", warna: "#5b7bff", tekstur: "neptunus", ukuran3d: 4.75, orbit3d: 186.63,
    kelompok: "Planet luar (raksasa es)",
    fakta: "Planet terjauh dengan angin tercepat di tata surya. Neptunus ditemukan lewat perhitungan matematika sebelum terlihat teleskop.",
    diameter: "49.528 km", jarak: "4.495 juta km", revolusi: "165 tahun", rotasi: "16 jam 6 menit",
    satelit: "16", suhu: "sekitar −200 °C",
    diameterKm: 49528, jarakJutaKm: 4495, periodeHari: 60190
  }
];

/* ---------- 1b. MATAHARI DAN BULAN ----------
   Strukturnya sama dengan planet, tetapi tidak ikut grafik perbandingan.
   baris : daftar kotak informasi [judul, isi] yang tampil di panel
   model : bentuk 3D yang dipakai (lihat js/models.js) */
var MATAHARI = {
  id: "matahari", nama: "Matahari", warna: "#ffb703", tekstur: "matahari", model: "matahari", ukuran3d: 15.13,
  kelompok: "Bintang (pusat tata surya)",
  fakta: "Bintang yang menjadi pusat tata surya dan sumber utama cahaya serta panas bagi Bumi. Massanya sekitar 99,8% dari seluruh massa tata surya.",
  baris: [
    ["Diameter", "1.392.000 km (sekitar 109 kali Bumi)"], ["Jenis", "Bintang katai kuning"],
    ["Suhu permukaan", "sekitar 5.500 °C"], ["Suhu inti", "sekitar 15 juta °C"],
    ["Rotasi", "sekitar 25 hari (di ekuator)"], ["Usia", "sekitar 4,6 miliar tahun"]
  ]
};

var BULAN = {
  id: "bulan", nama: "Bulan", warna: "#b8b8b8", tekstur: "bulan", model: "bulan", ukuran3d: 0.68,
  jarakDariBumi3d: 6.5,       // jarak Bulan dari Bumi di layar 3D (bukan skala asli)
  kelompok: "Satelit alami Bumi",
  fakta: "Satu-satunya satelit alami Bumi. Periode rotasi dan revolusinya sama, sehingga sisi yang sama selalu menghadap Bumi. Gravitasi Bulan menyebabkan pasang surut air laut.",
  baris: [
    ["Diameter", "3.475 km (sekitar ¼ Bumi)"], ["Jarak ke Bumi", "sekitar 384.400 km"],
    ["Revolusi", "27,3 hari"], ["Rotasi", "27,3 hari (sama dengan revolusi)"],
    ["Suhu permukaan", "−170 hingga 120 °C"], ["Gravitasi", "sekitar 1/6 gravitasi Bumi"]
  ]
};

/* ---------- 2. PILIHAN GRAFIK "BANDINGKAN PLANET" ----------
   kunci = nama pada tombol di index.html (atribut data-m)
   nilai = angka yang dipakai untuk panjang batang
   label = teks di ujung kanan batang */
var METRIK = {
  diameter: { nilai: function (p) { return p.diameterKm; },   label: function (p) { return p.diameter; } },
  jarak:    { nilai: function (p) { return p.jarakJutaKm; },  label: function (p) { return p.jarak.replace(" juta km", " jt km"); } },
  revolusi: { nilai: function (p) { return p.periodeHari; },  label: function (p) { return p.revolusi; } }
};

/* ---------- 3. SOAL KUIS ----------
   tanya       : teks soal
   pilihan     : daftar jawaban (bebas 2-5 pilihan)
   jawaban     : nomor pilihan yang benar, dihitung mulai dari 0
   penjelasan  : tampil setelah siswa menjawab */
var KUIS = [
  { tanya: "Planet manakah yang paling dekat dengan Matahari?",
    pilihan: ["Venus", "Merkurius", "Mars", "Bumi"], jawaban: 1,
    penjelasan: "Merkurius berjarak sekitar 57,9 juta km dari Matahari dan menjadi planet terdekat." },
  { tanya: "Planet terbesar di tata surya adalah…",
    pilihan: ["Saturnus", "Neptunus", "Jupiter", "Uranus"], jawaban: 2,
    penjelasan: "Jupiter berdiameter sekitar 142.984 km, lebih dari 11 kali diameter Bumi." },
  { tanya: "Peristiwa Bumi mengelilingi Matahari disebut…",
    pilihan: ["Rotasi", "Revolusi", "Gerhana", "Evolusi"], jawaban: 1,
    penjelasan: "Revolusi adalah peredaran mengelilingi Matahari (365,25 hari). Rotasi adalah perputaran pada sumbunya sendiri." },
  { tanya: "Planet terpanas di tata surya adalah…",
    pilihan: ["Merkurius", "Mars", "Jupiter", "Venus"], jawaban: 3,
    penjelasan: "Atmosfer tebal Venus menahan panas sehingga suhunya sekitar 465 °C, lebih panas daripada Merkurius." },
  { tanya: "Mengapa Pluto disebut planet kerdil?",
    pilihan: ["Karena terlalu panas", "Karena tidak mengelilingi Matahari", "Karena orbitnya belum bersih dari benda angkasa lain", "Karena tidak punya satelit"], jawaban: 2,
    penjelasan: "Sejak 2006, benda langit disebut planet bila orbitnya sudah bersih. Orbit Pluto belum memenuhi syarat itu." },
  { tanya: "Gerhana Matahari terjadi pada saat fase Bulan…",
    pilihan: ["Purnama", "Bulan baru", "Perempat pertama", "Perempat akhir"], jawaban: 1,
    penjelasan: "Gerhana Matahari terjadi saat Bulan baru, ketika Bulan berada di antara Matahari dan Bumi dalam satu garis." },
  { tanya: "Mengapa gerhana tidak terjadi setiap bulan?",
    pilihan: ["Karena Bulan kadang berhenti bergerak", "Karena orbit Bulan miring sekitar 5° terhadap orbit Bumi", "Karena Matahari berpindah tempat", "Karena Bumi berhenti berputar"], jawaban: 1,
    penjelasan: "Orbit Bulan miring, jadi saat Bulan baru atau purnama, Bulan biasanya lewat di atas atau di bawah garis Matahari–Bumi." },
  { tanya: "Saat gerhana Bulan total, Bulan tampak kemerahan karena…",
    pilihan: ["Bulan memanas", "Cahaya Matahari dibiaskan atmosfer Bumi ke arah Bulan", "Bulan memantulkan lampu kota", "Matahari berubah warna"], jawaban: 1,
    penjelasan: "Atmosfer Bumi membelokkan cahaya Matahari, terutama yang berwarna merah, sehingga sampai ke Bulan yang berada di bayangan Bumi." }
];

/* ---------- 4. MATERI GERHANA ----------
   Teks yang tampil di bagian "Gerhana". Silakan diubah.
   jenis : daftar [nama, penjelasan] yang tampil sebagai butir
   catatan : kotak penting di bagian bawah (keselamatan, dll.) */
var GERHANA = {
  matahari: {
    judul: "Gerhana Matahari",
    ringkas: "Terjadi saat Bulan baru, ketika Bulan berada tepat di antara Matahari dan Bumi sehingga bayangan Bulan jatuh ke permukaan Bumi.",
    jenis: [
      ["Total", "Seluruh Matahari tertutup Bulan. Terlihat di daerah yang tepat berada di bawah bayangan inti Bulan; langit menjadi gelap seperti senja."],
      ["Sebagian", "Hanya sebagian Matahari yang tertutup. Terlihat di daerah yang berada di bayangan tambahan (penumbra)."],
      ["Cincin", "Terjadi saat Bulan sedang jauh dari Bumi sehingga tampak lebih kecil dan tidak menutup penuh. Tersisa cincin cahaya (tidak ditampilkan pada simulasi ini)."]
    ],
    catatan: "Keselamatan: jangan menatap Matahari secara langsung, termasuk saat gerhana sebagian. Gunakan kacamata gerhana bersertifikat atau cara proyeksi lubang jarum."
  },
  bulan: {
    judul: "Gerhana Bulan",
    ringkas: "Terjadi saat purnama, ketika Bumi berada di antara Matahari dan Bulan sehingga Bulan masuk ke dalam bayangan Bumi.",
    jenis: [
      ["Total", "Seluruh Bulan masuk bayangan inti Bumi. Bulan tampak kemerahan karena cahaya Matahari dibiaskan oleh atmosfer Bumi."],
      ["Sebagian", "Hanya sebagian Bulan yang masuk bayangan inti Bumi."],
      ["Penumbra", "Bulan hanya melewati bayangan tambahan sehingga hanya sedikit meredup (tidak ditampilkan pada simulasi ini)."]
    ],
    catatan: "Gerhana Bulan aman dilihat dengan mata telanjang dan tampak dari seluruh sisi Bumi yang sedang malam."
  },
  alasan: "Orbit Bulan miring sekitar 5° terhadap orbit Bumi, jadi Bulan baru dan purnama biasanya tidak tepat segaris dengan Matahari dan Bumi. Centang \"Orbit Bulan miring\" untuk melihatnya (kemiringan sengaja dilebihkan).",
  status: {
    matahariTotal: "Gerhana Matahari: Bulan menutupi seluruh Matahari. Di daerah yang tepat di bawah bayangan Bulan, siang berubah seperti senja.",
    matahariSebagian: "Gerhana Matahari sebagian: Bulan hanya menutupi sebagian Matahari.",
    bulanTotal: "Gerhana Bulan total: Bulan sepenuhnya masuk ke bayangan Bumi dan tampak kemerahan.",
    bulanSebagian: "Gerhana Bulan sebagian: hanya sebagian Bulan yang masuk ke bayangan Bumi.",
    tidak: "Tidak ada gerhana.",
    miring: "Bulan lewat di atas atau di bawah bayangan, jadi tidak terjadi gerhana. Inilah sebabnya gerhana tidak terjadi setiap bulan."
  },
  /* delapan fase, dihitung dari Bulan baru (sudut 0°) tiap 45° */
  fase: ["Bulan baru", "Bulan sabit awal", "Perempat pertama", "Cembung awal", "Purnama", "Cembung akhir", "Perempat akhir", "Bulan sabit akhir"]
};

/* ---------- 5. TUJUAN PEMBELAJARAN DAN PETUNJUK ALUR ----------
   Tampil di bagian "Mulai di sini" (tepat di bawah banner).
   tujuan : kode + kalimat tujuan (bahasa siswa)
   alur   : langkah belajar berurutan
              id     = id bagian di index.html (untuk tombol "Buka bagian" dan lencana TP)
              tp     = nomor tujuan yang dilatih pada langkah itu
              durasi = perkiraan waktu
   tips   : petunjuk memakai kontrol */
var PETUNJUK = {
  pengantar: "Baca tujuan belajarnya dulu, lalu ikuti alur di bawah. Totalnya sekitar 45 menit dan boleh dibagi menjadi dua pertemuan.",
  catatanCP: "Sesuai Capaian Pembelajaran IPA Fase D, elemen Pemahaman IPA (Bumi dan antariksa).",
  tujuanJudul: "Setelah belajar dengan media ini, kamu diharapkan dapat:",
  tujuan: [
    { kode: 1, teks: "Menyebutkan anggota tata surya dan urutan planet dari Matahari." },
    { kode: 2, teks: "Menjelaskan perbedaan rotasi dan revolusi beserta akibatnya (siang dan malam serta lamanya satu tahun)." },
    { kode: 3, teks: "Membandingkan diameter, jarak, dan lama revolusi planet, lalu menyimpulkan hubungan jarak dengan lama revolusi." },
    { kode: 4, teks: "Mengelompokkan planet dalam dan planet luar, menyebutkan cirinya, serta menjelaskan mengapa Pluto disebut planet kerdil." },
    { kode: 5, teks: "Mendeskripsikan Matahari dan Bulan, termasuk alasan sisi Bulan yang sama selalu menghadap Bumi." },
    { kode: 6, teks: "Menjelaskan terjadinya gerhana Matahari dan gerhana Bulan serta cara aman mengamatinya." },
    { kode: 7, teks: "Menganalisis alasan gerhana tidak terjadi setiap bulan." }
  ],
  alur: [
    { id: "orbit", judul: "Jelajahi peta orbit", durasi: "± 10 menit", tp: [1, 2, 5],
      isi: "Putar peta dan ketuk Matahari, planet, atau Bulan untuk melihat modelnya. Atur kecepatan, lalu amati: planet mana yang paling cepat mengitari Matahari? Perhatikan juga Bulan yang mengitari Bumi." },
    { id: "bandingkan", judul: "Bandingkan planet", durasi: "± 5 menit", tp: [3],
      isi: "Ganti pilihan Diameter, Jarak ke Matahari, dan Lama revolusi. Cari polanya: apa hubungan jarak planet dengan lama revolusinya?" },
    { id: "kelompok", judul: "Kenali jenis planet", durasi: "± 5 menit", tp: [4],
      isi: "Baca perbedaan planet dalam dan planet luar, sabuk asteroid, dan alasan Pluto menjadi planet kerdil." },
    { id: "gerhana", judul: "Pelajari gerhana", durasi: "± 15 menit", tp: [6, 7],
      isi: "Pilih Gerhana Matahari atau Gerhana Bulan, lalu geser posisi Bulan. Lihat kapan bayangan jatuh dan perhatikan kotak “dilihat dari Bumi”. Centang “Orbit Bulan miring” untuk mencari tahu mengapa gerhana tidak terjadi tiap bulan." },
    { id: "kuis", judul: "Uji pemahamanmu", durasi: "± 10 menit", tp: [1, 2, 3, 4, 6, 7],
      isi: "Kerjakan kuis, baca penjelasan setiap jawaban, dan ulangi sampai paham. Kembali ke bagian yang masih terasa sulit bila perlu." }
  ],
  tips: [
    "Seret layar 3D untuk memutar sudut pandang. Cubit atau gulir untuk memperbesar dan memperkecil.",
    "Ketuk Matahari, planet, atau Bulan untuk melihat informasinya. Tombol Lihat semua mengembalikan tampilan ke seluruh tata surya.",
    "Tombol bulan atau matahari di pojok kanan atas mengganti mode terang dan gelap.",
    "Ukuran dan jarak di layar tidak sesuai skala asli agar semua benda terlihat."
  ],
  keselamatan: "Keselamatan: jangan menatap Matahari secara langsung, termasuk saat gerhana. Gunakan kacamata gerhana bersertifikat atau cara proyeksi lubang jarum."
};
