<?php

declare(strict_types=1);

require_once __DIR__ . '/Guru.php';
require_once __DIR__ . '/Staf.php';
require_once __DIR__ . '/Honorer.php';
require_once __DIR__ . '/Sekolah.php';

$guru = new Guru('Ichvan', 4000000, 24);
$staf = new Staf('Siti', 3500000, 500000);
$honorer = new Honorer('Ihsan', 25000, 80);

$sekolah = new Sekolah();
$sekolah->tambahPegawai($guru);
$sekolah->tambahPegawai($staf);
$sekolah->tambahPegawai($honorer);

echo "=== DAFTAR PEGAWAI SEKOLAH ===\n";
$sekolah->tampilkanPegawai();
echo "Total Gaji Semua Pegawai: Rp " . number_format($sekolah->totalGaji(), 0, ',', '.') . "\n";