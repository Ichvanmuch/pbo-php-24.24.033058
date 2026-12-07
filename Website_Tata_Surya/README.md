# Jelajah Tata Surya (website interaktif untuk SMP)

## Cara membuka
Klik dua kali `index.html`. Perlu internet karena pustaka three.js dan font dimuat dari CDN.
Untuk dipasang online, unggah seluruh folder ini ke hosting statis (GitHub Pages, Netlify, dll).

## Struktur folder
```
index.html              kerangka halaman (teks judul, section, tombol)
css/style.css           warna dan tata letak
js/data.js              ISI MATERI: data planet + soal kuis   <- paling sering diedit
js/scene3d.js           tampilan 3D (orbit, kamera, cahaya); pengaturan ada di KONFIG
js/ui.js                tombol, panel info, grafik, kuis
js/textures.js          dibuat otomatis dari assets/textures (jangan diedit)
js/models.js            bentuk bola/cincin dari file GLB (jangan diedit)
assets/textures/        gambar tekstur tiap planet
tools/build_textures.py skrip pembuat js/textures.js
```

## Yang sering ingin diubah
- **Ubah teks fakta/angka planet**: edit blok planet di `js/data.js`.
- **Tambah atau ubah soal kuis**: edit daftar `KUIS` di `js/data.js`.
- **Tambah bagian materi baru**: tambah `<section>` di `index.html`, lalu gaya di `css/style.css`.
- **Ubah kecepatan, terang cahaya, jumlah bintang, jarak kamera**: bagian `KONFIG` paling atas `js/scene3d.js`.
- **Ganti warna tema**: variabel di bagian atas `css/style.css`.
- **Ganti tekstur planet**: timpa gambar di `assets/textures/` (nama file sama), lalu jalankan
  `python tools/build_textures.py`. Pakai JPG 1024 hingga 2048 px agar ringan di HP.
- **Tambah planet/benda baru** (mis. planet kerdil): salin satu blok di `PLANET` pada `js/data.js`,
  isi `tekstur`, `ukuran3d`, dan `orbit3d`, taruh gambar teksturnya di `assets/textures/`, lalu jalankan skrip tekstur.

## Catatan
- Ukuran dan jarak di layar 3D tidak sesuai skala asli (agar semua planet terlihat).
- Jangan taruh data bernilai rahasia di sini; semua file dapat dilihat siapa pun yang membuka halaman.
