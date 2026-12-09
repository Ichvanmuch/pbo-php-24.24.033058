# Jelajah Tata Surya (website interaktif untuk SMP)

## Cara membuka
Klik dua kali `index.html`. Perlu internet karena pustaka three.js dan font dimuat dari CDN.
Untuk dipasang online, unggah seluruh folder ini ke hosting statis (GitHub Pages, Netlify, dll).

## Struktur folder
```
index.html              kerangka halaman (teks judul, section, tombol)
css/style.css           warna dan tata letak
js/data.js              ISI MATERI: planet, Matahari, Bulan, soal kuis   <- paling sering diedit
js/util3d.js            fungsi bantu membuat bola/tekstur (dipakai dua penampil 3D)
js/scene3d.js           peta orbit 3D (orbit, kamera, cahaya); pengaturan ada di KONFIG
js/gerhana.js           simulasi gerhana Matahari/Bulan (3D + tampilan dari Bumi); pengaturan ada di K
js/langit.js            banner langit siang-malam di bagian atas
js/tema.js              tombol mode terang/gelap
js/preview3d.js         penampil 3D kecil di panel info
js/ui.js                tombol, panel info, grafik, kuis
js/textures.js          dibuat otomatis dari assets/textures (jangan diedit)
js/models.js            bentuk bola, cincin, Matahari, Bulan dari file GLB (jangan diedit)
assets/textures/        gambar tekstur tiap planet
tools/build_textures.py skrip pembuat js/textures.js
```

## Yang sering ingin diubah
- **Ubah teks fakta/angka planet, Matahari, atau Bulan**: edit blok yang bersangkutan di `js/data.js`.
  Matahari dan Bulan memakai `baris` (daftar kotak info) agar isinya bebas.
- **Ubah tujuan pembelajaran, alur belajar, atau tips**: edit objek `PETUNJUK` di `js/data.js` (bagian "Mulai di sini").
- **Tambah atau ubah soal kuis**: edit daftar `KUIS` di `js/data.js`.
- **Ubah teks pembahasan gerhana** (jenis, catatan keselamatan, pesan status): edit `GERHANA` di `js/data.js`.
- **Mode terang/gelap**: warna diatur variabel CSS di `css/style.css`. Pilihan pengguna tersimpan di browser.
- **Banner langit**: mode terang = siang, mode gelap = malam, dengan animasi senja/fajar saat tombol ditekan.
  Ingin langit berputar terus? Ubah `siklusOtomatis: true` di `js/langit.js`. Ingin menghapusnya? Hapus `<canvas id="langit">` di `index.html` dan `js/langit.js`.
- **Atur simulasi gerhana** (ukuran, jarak, kemiringan orbit, kecepatan putar): objek `K` paling atas `js/gerhana.js`.
- **Tambah bagian materi baru**: tambah `<section>` di `index.html`, lalu gaya di `css/style.css`.
- **Ubah kecepatan, terang cahaya, jumlah bintang, jarak kamera**: bagian `KONFIG` paling atas `js/scene3d.js`.
- **Ganti warna tema**: variabel di bagian atas `css/style.css`.
- **Ganti tekstur planet**: timpa gambar di `assets/textures/` (nama file sama), lalu jalankan
  `python tools/build_textures.py`. Pakai JPG 1024 hingga 2048 px agar ringan di HP.
- **Tambah planet/benda baru** (mis. planet kerdil): salin satu blok di `PLANET` pada `js/data.js`,
  beri `id` unik, isi `tekstur`, `ukuran3d`, dan `orbit3d`, taruh gambar teksturnya di `assets/textures/`, lalu jalankan skrip tekstur.
  Bentuk bolanya otomatis memakai `MODEL.bola`.
- **Ubah jarak/kecepatan Bulan**: `jarakDariBumi3d` di `BULAN` (data.js) dan `kecepatanBulan` di `KONFIG` (scene3d.js).

## Catatan
- Ada tiga tampilan 3D (peta orbit, panel info, gerhana). Animasinya berhenti otomatis saat tidak terlihat di layar untuk menghemat baterai.
- Ukuran, jarak, dan kecepatan di layar 3D tidak sesuai skala asli (agar semua benda terlihat).
- Tekstur Matahari memakai bentuk khusus dari `matahari_123.glb` (dua belahan pada satu gambar). Kalau ingin mengganti gambar Matahari, pakai gambar dengan tata letak yang sama.
- Jangan taruh data bernilai rahasia di sini; semua file dapat dilihat siapa pun yang membuka halaman.
