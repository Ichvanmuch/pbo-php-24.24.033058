# Analisis Lab 6: Abstract Class vs Interface

## Kapan Memilih Abstract Class?
Gunakan **abstract class** ketika:
1. Class-class anak memiliki hubungan **"adalah jenis dari" (*is-a relationship*)** yang erat, misalnya `Lingkaran`, `Persegi`, `PersegiPanjang`, dan `Segitiga` adalah jenis dari `BangunDatar`.
2. Kita ingin berbagi **properti atau method konkret (sudah ada isinya)** ke class turunan sehingga tidak perlu menulis ulang kode yang sama.
3. Kita hanya butuh **pewarisan tunggal** (`extends`), karena di PHP satu class hanya bisa mewarisi satu class induk.

## Kapan Memilih Interface?
Gunakan **interface** ketika:
1. Kita ingin mendefinisikan **kontrak perilaku (*capability / can-do*)** tanpa peduli dari hierarki mana class tersebut berasal, misalnya `Email`, `WhatsApp`, dan `SMS` sama-sama memiliki kemampuan `kirim(string $pesan)`.
2. Sebuah class perlu mengimplementasikan **banyak kontrak sekaligus** (*multiple implementation*), karena PHP mengizinkan `class A implements Interface1, Interface2`.
3. Kita ingin menerapkan **polimorfisme yang longgar (*loose coupling*)**, seperti pada fungsi `kirimSemua(array $notifikasi, string $pesan)` yang bisa menerima kanal notifikasi baru apa pun selama mengimplementasikan `Notifikasi`.