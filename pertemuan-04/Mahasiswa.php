<?php

declare(strict_types=1);

require_once __DIR__ . '/Semester.php';
require_once __DIR__ . '/Predikat.php';

class Mahasiswa
{
    public const BATAS_SKS = 24;

    private static int $jumlah = 0;

    public function __construct(
        public readonly string $nim,
        public string $nama,
        public string $prodi = 'Pendidikan Teknologi Informasi',
        public float $ipk = 0.0,
        public Semester $semester = Semester::Ganjil
    ) {
        self::$jumlah++;
    }

    public static function getJumlah(): int
    {
        return self::$jumlah;
    }

    public function info(): string
    {
        return "{$this->nim} - {$this->nama} ({$this->prodi}) | IPK: {$this->ipk} | Semester: {$this->semester->value}";
    }

    public function predikat(): Predikat
    {
        return Predikat::dariIpk($this->ipk);
    }
}