<?php
// LAB 1 — Gaya prosedural vs OOP
// Spesifikasi: class Buku dengan constructor(string $judul, string $penulis, int $tahun)
//              dan method info(): string yang memuat judul & tahun.

// 1) Versi prosedural
$buku = [
    ['judul' => 'Laskar Pelangi', 'penulis' => 'Andrea Hirata', 'tahun' => 2005],
    ['judul' => 'Presiden Solusi', 'penulis' => 'Dirgayuza Subianto', 'tahun' => 2025],
    ['judul' => 'Islam Ala Prabowo', 'penulis' => 'Abdur Rahim Hasan DKK', 'tahun' => 2025],
    
];
foreach ($buku as $b) {
    echo "{$b['judul']} - {$b['penulis']} ({$b['tahun']})\n";
}

echo "\n";

// 2) Versi OOP
class Buku
{
    public function __construct(
        public string $judul,
        public string $penulis,     
        public int $tahun
    ) {}

    public function info(): string
    {
        return "{$this->judul} - ditulis oleh {$this->penulis} ({$this->tahun})";
    }
}

$koleksiBuku = [
    new Buku('Laskar Pelangi',  'Andrea Hirata', 2005),
    new Buku('Presiden Solusi', 'Dirgayuza Subianto', 2025),
    new Buku('Islam Ala Prabowo', 'Abdur Rahim Hasan DKK', 2025),
];
foreach ($koleksiBuku as $item) {
    echo $item->info() . "\n";
}