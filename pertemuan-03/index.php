<?php

class Rekening
{
    private string $nomor;
    private string $pemilik;
    private float $saldo = 0;
    private array $riwayat = [];

    public function __construct(string $nomor, string $pemilik)
    {
        $this->nomor = $nomor;
        $this->pemilik = $pemilik;
    }

    public function getNomor(): string
    {
        return $this->nomor;
    }

    public function getPemilik(): string
    {
        return $this->pemilik;
    }

    public function setor(float $jumlah): bool
    {
        if ($jumlah <= 0) {
            return false;
        }

        $this->saldo += $jumlah;
        $this->riwayat[] = "Setor: +{$jumlah}";
        return true;
    }

    public function tarik(float $jumlah): bool
    {
        if ($jumlah <= 0 || $jumlah > $this->saldo) {
            return false;
        }

        $this->saldo -= $jumlah;
        $this->riwayat[] = "Tarik: -{$jumlah}";
        return true;
    }

    public function transfer(Rekening $tujuan, float $jumlah): bool
    {
        if ($jumlah <= 0 || $jumlah > $this->saldo) {
            return false;
        }

        $this->saldo -= $jumlah;
        $tujuan->setor($jumlah);
        $this->riwayat[] = "Transfer ke {$tujuan->getNomor()}: -{$jumlah}";
        return true;
    }

    public function getSaldo(): float
    {
        return $this->saldo;
    }

    public function getRiwayat(): array
    {
        return $this->riwayat;
    }
}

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


$a = new Rekening('001', 'Ichvan Khomara Muchtarom');
$b = new Rekening('002', 'Kanokari');
$a->setor(100000);

echo "Setor -5 berhasil? " . ($a->setor(-5) ? 'Ya' : 'Tidak (Ditolak)') . "\n";
echo "Tarik 500.000 berhasil? " . ($a->tarik(500000) ? 'Ya' : 'Tidak (Ditolak)') . "\n";

$a->transfer($b, 40000);
echo "Saldo Ichvan Khomara Muchtarom: " . $a->getSaldo() . "\n";
echo "Saldo Kanokari: " . $b->getSaldo() . "\n";

$s = new Siswa();
$s->setNama('Ichvan Khomara Muchtarom');
$s->setNilai(85);
echo "Set nilai 150 berhasil? " . ($s->setNilai(150) ? 'Ya' : 'Tidak (Ditolak)') . "\n";
echo "Siswa: {$s->getNama()} | Nilai: {$s->getNilai()}\n";

// 2 Contoh akses ilegal yang ditolak PHP:
// 1. $a->saldo = 999999;   // Fatal error: Cannot access private property Rekening::$saldo
// 2. $siswa->nilai = 150;  // Fatal error: Cannot access private property Siswa::$nilai