Tabel Analisis SOLID & Code Smell (Pertemuan 13)
1. Masalah: Kasir::bayar() memakai if/elseif berdasarkan string ('pelajar', 'member')
   Prinsip: OCP (Open/Closed Principle)
   Perbaikan: Ekstrak strategi diskon ke interface Diskon dan class implementasinya.

2. Masalah: Kasir bergantung pada tipe primitif/detail aturan diskon
   Prinsip: DIP (Dependency Inversion Principle)
   Perbaikan: Ubah parameter menjadi Diskon $d.

3. Masalah: Logika perhitungan, batas bawah harga, dan alur kasir bercampur
   Prinsip: SRP (Single Responsibility Principle)
   Perbaikan: Pisahkan aturan diskon ke DiskonPelajar, DiskonMember, dan TanpaDiskon.

4. Masalah: Risiko nilai negatif saat potongan melebihi total
   Prinsip: Clean Code / Guard
   Perbaikan: Batasi minimal 0.0 dengan max(0.0, ...).

5. Masalah: Duplikasi percabangan saat menambah promo baru
   Prinsip: DRY & OCP
   Perbaikan: Cukup tambah class baru yang mengimplementasi Diskon tanpa mengubah Kasir.

6. Masalah: Dependensi service/penyimpanan ter-instansiasi langsung di dalam class
   Prinsip: DIP & Dependency Injection
   Perbaikan: Inject Kasir dan PenyimpanTransaksi lewat constructor LayananToko.
