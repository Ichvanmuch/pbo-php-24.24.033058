<?php

declare(strict_types=1);

class Pegawai
{
    public function __construct(
        protected string $nama,
        protected float $gajiPokok = 0.0
    ) {
    }

    public function getNama(): string
    {
        return $this->nama;
    }

    public function hitungGaji(): float
    {
        return $this->gajiPokok;
    }

    final public function info(): string
    {
        return "{$this->nama} | Gaji: Rp " . number_format($this->hitungGaji(), 0, ',', '.');
    }
}