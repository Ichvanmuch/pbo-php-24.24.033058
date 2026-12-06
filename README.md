# Lab 1 — Pemrograman Berorientasi Objek (PHP)

Repositori tugas Lab 1 menggunakan **PHP 8.6.0**.

## 3 Perbedaan Gaya Prosedural dan OOP

1. Struktur Data: Pada versi prosedural, data buku disimpan sebagai "array asosiatif" (`$buku`), sedangkan pada versi OOP setiap buku dibungkus menjadi "object" dari `class Buku` dengan tipe properti yang jelas (`string $judul`, `string $penulis`, `int $tahun`).
2. Cara Menampilkan Informasi: Versi prosedural mencetak field "array" langsung di dalam "loop" `foreach`, sedangkan versi OOP memanggil "method" `$item->info()` yang mengembalikan `string` berisi judul, penulis, danctahun.
3. Kemudahan Perawatan & Pengembangan: Memanggil "method" `info()` membuat format informasi terpusat di dalam `class Buku`, sehingga lebih rapi dan mudah dikembangkan. Jadi jika suatu saat ingin menambahkan banyak judul buku lagi jadi lebih mudah.