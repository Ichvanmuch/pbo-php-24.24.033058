<?php

declare(strict_types=1);

require_once __DIR__ . '/DiskonKasir.php';

interface PenyimpanTransaksi
{
    public function simpan(string $ringkasan): void;
}

class LogTransaksiFile implements PenyimpanTransaksi
{
    private string $pathFile;

    public function __construct(?string $pathFile = null)
    {
        $this->pathFile = $pathFile ?? __DIR__ . '/transaksi.log';
    }

    public function simpan(string $ringkasan): void
    {
        $baris = date('Y-m-d H:i:s') . ' | ' . $ringkasan . PHP_EOL;
        file_put_contents($this->pathFile, $baris, FILE_APPEND);
    }
}

class LayananToko
{
    public function __construct(
        private Kasir $kasir,
        private PenyimpanTransaksi $penyimpan
    ) {}

    public function checkout(float $total, Diskon $diskon): float
    {
        $bayar = $this->kasir->bayar($total, $diskon);
        $this->penyimpan->simpan("Total: {$total}, Bayar: {$bayar}");

        return $bayar;
    }
}