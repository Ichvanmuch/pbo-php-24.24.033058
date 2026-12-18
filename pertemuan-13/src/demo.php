<?php

declare(strict_types=1);

require_once __DIR__ . '/LayananToko.php';

$kasir = new Kasir();
$penyimpan = new LogTransaksiFile();
$layanan = new LayananToko($kasir, $penyimpan);

echo 'Pelajar: ' . $layanan->checkout(100000, new DiskonPelajar()) . PHP_EOL;
echo 'Member:  ' . $layanan->checkout(100000, new DiskonMember()) . PHP_EOL;
echo 'Normal:  ' . $layanan->checkout(100000, new TanpaDiskon()) . PHP_EOL;