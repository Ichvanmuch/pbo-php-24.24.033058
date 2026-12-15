<?php

declare(strict_types=1);

class Rekening
{
    private string $nomor;
    private string $pemilik;
    private float $saldo = 0;
    private array $riwayat = [];

    public function __construct(string $nomor, string $pemilik, float $saldoAwal = 0)
    {
        $this->nomor = $nomor;
        $this->pemilik = $pemilik;
        $this->saldo = $saldoAwal;
    }

    public function setor(float $jumlah_setor): bool
    {
        if ($jumlah_setor <= 0) {
            return false;
        }

        $this->saldo += $jumlah_setor;
        $this->riwayat[] = "Setor: +{$jumlah_setor}";
        return true;
    }

    public function tarik(float $jumlah_tarik): bool
    {
        if ($jumlah_tarik <= 0 || $jumlah_tarik > $this->saldo) {
            return false;
        }

        $this->saldo -= $jumlah_tarik;
        $this->riwayat[] = "Tarik: -{$jumlah_tarik}";
        return true;
    }

    public function transfer(Rekening $tujuan, float $jumlah_transfer): bool
    {
        if ($jumlah_transfer <= 0 || $jumlah_transfer > $this->saldo) {
            return false;
        }

        $this->saldo -= $jumlah_transfer;
        $tujuan->setor($jumlah_transfer);
        $this->riwayat[] = "Transfer ke {$tujuan->getNomor()}: -{$jumlah_transfer}";
        return true;
    }

    public function getNomor(): string
    {
        return $this->nomor;
    }

    public function getPemilik(): string
    {
        return $this->pemilik;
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