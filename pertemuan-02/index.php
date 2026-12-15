<?php

declare(strict_types=1);

require_once __DIR__ . '/Mahasiswa.php';
require_once __DIR__ . '/Produk.php';

$mahasiswaList = [
    new Mahasiswa('24.24.033058', 'Ichvan Khomara Muchtarom', 'Pendidikan Teknologi Informasi', 3.58),
    new Mahasiswa('24.24.033059', 'Ahmad Ihsan', 'Bahasa Inggris', 3.57),
    new Mahasiswa('24.24.033060', 'Ahmad Marwaji', 'Kedokteran', 3.59),
    new Mahasiswa('24.24.033061', 'Ahmad Maulandani Kevin', 'Keagamaan', 3.00),
];

echo "=== DATA MAHASISWA ===\n";
foreach ($mahasiswaList as $mhs) {
    echo $mhs->info() . " | Predikat: " . $mhs->predikat() . "\n";
}


$produklist = [
    new Produk('Anti Gores', 20000, 100),
    new Produk('Samsung S22', 12000000, 4),
    new Produk('Softcase Robot', 45000, 43),
    new Produk('Headset JBL', 25000, 20),
];

echo "=== LIST PRODUK ===\n";
foreach ($produklist as $produk){
   echo "Produk: {$produk->nama} | Harga: Rp " . number_format($produk->harga, 0, ',', '.')
    . " | Stok: {$produk->stok} | Total Nilai: Rp " . number_format($produk->totalNilai(), 0, ',', '.') . "\n";
}