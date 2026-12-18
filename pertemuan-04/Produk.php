<?php

declare(strict_types=1);

class Produk
{
    public function __construct(
        public readonly string $nama,
        public int $harga,
        public int $stok
    ) {
    }

    public function totalNilai(): int
    {
        return $this->harga * $this->stok;
    }
}