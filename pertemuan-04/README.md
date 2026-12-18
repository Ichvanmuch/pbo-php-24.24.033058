# Catatan Perbedaan Refactor Pertemuan 2 ke Pertemuan 4

## Perbandingan Jumlah Baris Kode

| File / Class | Sebelum (Pertemuan 2) | Sesudah (Pertemuan 4) | Selisih | Keterangan Perubahan |
| :--- | :---: | :---: | :---: | :--- |
| `Produk.php` | 18 baris | 18 baris | 0 baris | Menggunakan `declare(strict_types=1)`, *constructor property promotion*, serta `readonly` pada `$nama`. Total baris tetap sama karena baris deklarasi properti dan assignment manual digantikan oleh baris `strict_types` dan parameter *constructor* yang lebih rapi. |
| `Mahasiswa.php` | 32 baris | 38 baris | +6 baris | Kode inti *constructor* jauh lebih ringkas berkat *constructor property promotion* dan `readonly` pada `$nim`. Total baris bertambah karena penambahan fitur baru Pertemuan 4: `const BATAS_SKS`, properti & getter `static $jumlah`, `require_once` untuk enum, serta integrasi `enum Semester` dan `enum Predikat`. |
| `Semester.php` & `Predikat.php` | 0 baris (belum ada) | 39 baris | +39 baris | Penambahan *Backed Enum* (`Semester`) dan *Unit Enum* (`Predikat`) dengan `match` expression menggantikan percabangan `if-elseif-else` konvensional. |

## Ringkasan Peningkatan PHP 8
1. **Constructor Property Promotion & `readonly`**: Mengeliminasi *boilerplate* penulisan properti berulang sekaligus melindungi properti identitas (`$nim` dan `$nama` produk) dari modifikasi setelah objek diinstansiasi.
2. **Typed Constants & Static Counter**: `BATAS_SKS = 24` menjaga konsistensi aturan akademik, sementara `private static int $jumlah` melacak total instansiasi objek secara akurat di level class.
3. **Enum & `match` Expression**: Membuat nilai semester dan predikat kelulusan menjadi *type-safe* sehingga terhindar dari kesalahan ketik string manual.