<?php

declare(strict_types=1);

class Siswa
{
    public function __construct(
        private string $nis,
        private string $nama
    ) {}

    public function getNama(): string
    {
        return $this->nama;
    }
}

class Kelas
{
    /** @var Siswa[] */
    private array $siswa = [];

    public function __construct(
        private string $nama
    ) {}

    public function tambahSiswa(Siswa $s): void
    {
        $this->siswa[] = $s;
    }

    public function jumlahSiswa(): int
    {
        return count($this->siswa);
    }

    public function daftarNama(): array
    {
        return array_map(fn(Siswa $s) => $s->getNama(), $this->siswa);
    }
}

interface DapatDipinjam
{
    public function pinjam(): bool;
    public function kembalikan(): void;
}

abstract class Pengguna
{
    public function __construct(
        protected string $id,
        protected string $nama
    ) {}

    abstract public function peran(): string;
}

final class Anggota extends Pengguna
{
    public function peran(): string
    {
        return 'Anggota';
    }
}

final class Buku implements DapatDipinjam
{
    private bool $dipinjam = false;

    public function __construct(private string $judul) {}

    public function pinjam(): bool
    {
        if ($this->dipinjam) {
            return false;
        }
        $this->dipinjam = true;
        return true;
    }

    public function kembalikan(): void
    {
        $this->dipinjam = false;
    }
}