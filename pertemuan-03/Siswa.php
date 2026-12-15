<?php

declare(strict_types=1);

class Siswa
{
    private string $nama = '';
    private int $nilai = 0;

    public function __construct(string $nama = '', int $nilai = 0)
    {
        if ($nama !== '') {
            $this->setNama($nama);
        }
        $this->setNilai($nilai);
    }

    public function getNama(): string
    {
        return $this->nama;
    }

    public function setNama(string $nama): bool
    {
        $namaBersih = trim($nama);
        if ($namaBersih === '') {
            return false;
        }

        $this->nama = $namaBersih;
        return true;
    }

    public function getNilai(): int
    {
        return $this->nilai;
    }

    public function setNilai(int $nilai): bool
    {
        if ($nilai < 0 || $nilai > 100) {
            return false;
        }

        $this->nilai = $nilai;
        return true;
    }
}