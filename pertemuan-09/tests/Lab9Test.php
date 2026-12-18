<?php

declare(strict_types=1);

namespace Tests;

use App\Exceptions\NilaiTidakValidException;
use App\Exceptions\SaldoTidakCukupException;
use App\Rekening;
use App\Siswa;
use PHPUnit\Framework\TestCase;

class Lab9Test extends TestCase
{
    // Skenario Berhasil 1
    public function testSetNilaiValid(): void
    {
        $siswa = new Siswa();
        $siswa->setNilai(85);
        $this->assertSame(85, $siswa->getNilai());
    }

    // Skenario Berhasil 2
    public function testTarikSaldoBerhasil(): void
    {
        $rekening = new Rekening(100000);
        $rekening->tarik(40000);
        $this->assertSame(60000.0, $rekening->getSaldo());
    }

    // Skenario Berhasil 3
    public function testTarikSeluruhSaldo(): void
    {
        $rekening = new Rekening(50000);
        $rekening->tarik(50000);
        $this->assertSame(0.0, $rekening->getSaldo());
    }

    // Skenario Gagal 1 (Exception)
    public function testSetNilaiDiLuarBatasMelemparException(): void
    {
        $this->expectException(NilaiTidakValidException::class);
        $siswa = new Siswa();
        $siswa->setNilai(150);
    }

    // Skenario Gagal 2 (Exception)
    public function testTarikMelebihiSaldoMelemparException(): void
    {
        $this->expectException(SaldoTidakCukupException::class);
        $rekening = new Rekening(50000);
        $rekening->tarik(75000);
    }
}