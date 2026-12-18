No,Masalah / Code Smell,Prinsip,Perbaikan
1,Kasir::bayar() memakai if/elseif berdasarkan string 'pelajar' dan 'member',OCP (Open/Closed Principle),Ekstrak strategi diskon ke interface Diskon dan class implementasinya
2,"Kasir bergantung pada tipe primitif/detail aturan diskon, bukan abstraksi",DIP (Dependency Inversion Principle),Ubah parameter menjadi Diskon $d
3,"Logika perhitungan harga, validasi/batas bawah, dan kasir bercampur",SRP (Single Responsibility Principle),"Pisahkan aturan diskon ke class masing-masing (DiskonPelajar, DiskonMember, TanpaDiskon)"
4,Risiko nilai negatif saat potongan lebih besar dari total (100000 - 5000 di kasus lain),Clean Code / Guard,"Batasi minimal 0.0 dengan max(0.0, ...)"
5,Duplikasi percabangan jika ada promo baru (mis. voucher/akhir tahun),DRY & OCP,Cukup tambah class baru yang mengimplementasi Diskon tanpa menyentuh Kasir
6,Service/repository di proyek ter-instansiasi langsung di dalam class,DIP & Dependency Injection,Inject dependensi lewat constructor (mis. BukuController / service toko)