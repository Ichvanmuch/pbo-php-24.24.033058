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
     cincin    : true kalau planet punya cincin (saat ini hanya Saturnus) */
var PLANET = [
  {
    nama: "Merkurius", warna: "#a8a29e", tekstur: "merkurius", ukuran3d: 1.18, orbit3d: 32.09,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Planet terkecil dan terdekat dengan Matahari. Karena hampir tak punya atmosfer, siangnya sangat panas dan malamnya sangat dingin.",
    diameter: "4.879 km", jarak: "57,9 juta km", revolusi: "88 hari", rotasi: "59 hari",
    satelit: "0", suhu: "−180 hingga 430 °C",
    diameterKm: 4879, jarakJutaKm: 57.9, periodeHari: 88
  },
  {
    nama: "Venus", warna: "#e9b872", tekstur: "venus", ukuran3d: 1.48, orbit3d: 39.52,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Planet terpanas, padahal bukan yang terdekat. Atmosfernya tebal dan menahan panas. Venus berotasi berlawanan arah dengan kebanyakan planet.",
    diameter: "12.104 km", jarak: "108,2 juta km", revolusi: "225 hari", rotasi: "243 hari",
    satelit: "0", suhu: "sekitar 465 °C",
    diameterKm: 12104, jarakJutaKm: 108.2, periodeHari: 225
  },
  {
    nama: "Bumi", warna: "#4c8dff", tekstur: "bumi", ukuran3d: 2.45, orbit3d: 50.44,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Satu-satunya planet yang diketahui memiliki kehidupan. Sekitar 71% permukaannya tertutup air.",
    diameter: "12.756 km", jarak: "149,6 juta km", revolusi: "365,25 hari", rotasi: "23 jam 56 menit",
    satelit: "1 (Bulan)", suhu: "rata-rata 15 °C",
    diameterKm: 12756, jarakJutaKm: 149.6, periodeHari: 365
  },
  {
    nama: "Mars", warna: "#e5533d", tekstur: "mars", ukuran3d: 2.72, orbit3d: 69.7,
    kelompok: "Planet dalam (berbatu)",
    fakta: "Dijuluki planet merah karena tanahnya kaya besi berkarat. Di sini ada Olympus Mons, gunung tertinggi di tata surya.",
    diameter: "6.792 km", jarak: "227,9 juta km", revolusi: "687 hari", rotasi: "24 jam 37 menit",
    satelit: "2", suhu: "rata-rata −65 °C",
    diameterKm: 6792, jarakJutaKm: 227.9, periodeHari: 687
  },
  {
    nama: "Jupiter", warna: "#d9a066", tekstur: "jupiter", ukuran3d: 7.66, orbit3d: 100.49,
    kelompok: "Planet luar (raksasa gas)",
    fakta: "Planet terbesar. Bintik Merah Raksasa adalah badai yang sudah berlangsung ratusan tahun.",
    diameter: "142.984 km", jarak: "778,5 juta km", revolusi: "11,9 tahun", rotasi: "9 jam 56 menit",
    satelit: "lebih dari 90", suhu: "sekitar −110 °C (puncak awan)",
    diameterKm: 142984, jarakJutaKm: 778.5, periodeHari: 4333
  },
  {
    nama: "Saturnus", warna: "#e6cf93", tekstur: "saturnus", ukuran3d: 6.14, orbit3d: 134.36, cincin: true,
    kelompok: "Planet luar (raksasa gas)",
    fakta: "Terkenal dengan cincinnya yang tersusun dari es dan batuan. Massa jenisnya lebih kecil daripada air, jadi secara teori ia akan mengapung.",
    diameter: "120.536 km", jarak: "1.434 juta km", revolusi: "29,5 tahun", rotasi: "10 jam 33 menit",
    satelit: "lebih dari 140", suhu: "sekitar −140 °C",
    diameterKm: 120536, jarakJutaKm: 1434, periodeHari: 10759
  },
  {
    nama: "Uranus", warna: "#8fe3e0", tekstur: "uranus", ukuran3d: 5.21, orbit3d: 162.77,
    kelompok: "Planet luar (raksasa es)",
    fakta: "Sumbu rotasinya miring sekitar 98°, sehingga Uranus seperti berputar dalam posisi berguling.",
    diameter: "51.118 km", jarak: "2.871 juta km", revolusi: "84 tahun", rotasi: "17 jam 14 menit",
    satelit: "sekitar 28", suhu: "sekitar −195 °C",
    diameterKm: 51118, jarakJutaKm: 2871, periodeHari: 30687
  },
  {
    nama: "Neptunus", warna: "#5b7bff", tekstur: "neptunus", ukuran3d: 4.75, orbit3d: 186.63,
    kelompok: "Planet luar (raksasa es)",
    fakta: "Planet terjauh dengan angin tercepat di tata surya. Neptunus ditemukan lewat perhitungan matematika sebelum terlihat teleskop.",
    diameter: "49.528 km", jarak: "4.495 juta km", revolusi: "165 tahun", rotasi: "16 jam 6 menit",
    satelit: "16", suhu: "sekitar −200 °C",
    diameterKm: 49528, jarakJutaKm: 4495, periodeHari: 60190
  }
];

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
    penjelasan: "Sejak 2006, benda langit disebut planet bila orbitnya sudah bersih. Orbit Pluto belum memenuhi syarat itu." }
];
