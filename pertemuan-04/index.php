<?php

declare(strict_types=1);

require_once __DIR__ . '/Mahasiswa.php';
require_once __DIR__ . '/Produk.php';

$mahasiswaList = [
    new Mahasiswa('24.24.033058', 'Ichvan Khomara Muchtarom', 'Pendidikan Teknologi Informasi', 3.85, Semester::from('ganjil')),
    new Mahasiswa('24.24.033059', 'Ahmad Ihsan', 'Teknik Informatika', 3.25, Semester::Genap),
    new Mahasiswa('24.24.033060', 'Ahmad Maulandani Kevin', 'Sistem Informasi', 4.00, Semester::Ganjil),
];

echo "=== DATA MAHASISWA (PHP 8 REFACTOR) ===\n";
echo "Batas Maksimal SKS: " . Mahasiswa::BATAS_SKS . " SKS\n";
echo "Total Object Mahasiswa Dibuat: " . Mahasiswa::getJumlah() . "\n\n";

foreach ($mahasiswaList as $mhs) {
    echo $mhs->info() . " | Predikat: " . $mhs->predikat()->label() . "\n";
}

echo "\n=== DATA PRODUK (PHP 8 REFACTOR) ===\n";
$produk = new Produk('Laptop Lenovo', 8500000, 4);
echo "Produk: {$produk->nama} | Total Nilai: Rp " . number_format($produk->totalNilai(), 0, ',', '.') . "\n";

// Bukti error saat mengubah properti readonly $nim:
// try {
//     $mahasiswaList[0]->nim = '24.24.000000';
// } catch (Error $e) {
//     echo $e->getMessage(); // Fatal error: Uncaught Error: Cannot modify readonly property Mahasiswa::$nim
// }