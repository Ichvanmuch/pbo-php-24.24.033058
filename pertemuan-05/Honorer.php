<?php

declare(strict_types=1);

require_once __DIR__ . '/Pegawai.php';

class Honorer extends Pegawai
{
    public function __construct(
        string $nama,
        private float $gajiPerJam,
        private int $jamKerja
    ) {
        parent::__construct($nama, 0.0);
    }

    public function hitungGaji(): float
    {
        return $this->gajiPerJam * $this->jamKerja;
    }
}