<?php

declare(strict_types=1);

namespace App;

use PDO;

class BukuRepository
{
    public function __construct(
        private PDO $pdo
    ) {
    }

    // READ ALL
    public function findAll(): array
    {
        $stmt = $this->pdo->query('SELECT * FROM buku ORDER BY id DESC');
        return $stmt->fetchAll();
    }

    // READ BY ID
    public function findById(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM buku WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $result = $stmt->fetch();

        return $result !== false ? $result : null;
    }

    // CREATE
    public function create(string $judul, string $penulis, int $tahunTerbit): bool
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO buku (judul, penulis, tahun_terbit) VALUES (:judul, :penulis, :tahun_terbit)'
        );

        return $stmt->execute([
            'judul'        => $judul,
            'penulis'      => $penulis,
            'tahun_terbit' => $tahunTerbit,
        ]);
    }

    // UPDATE
    public function update(int $id, string $judul, string $penulis, int $tahunTerbit): bool
    {
        $stmt = $this->pdo->prepare(
            'UPDATE buku SET judul = :judul, penulis = :penulis, tahun_terbit = :tahun_terbit WHERE id = :id'
        );

        return $stmt->execute([
            'id'           => $id,
            'judul'        => $judul,
            'penulis'      => $penulis,
            'tahun_terbit' => $tahunTerbit,
        ]);
    }

    // DELETE
    public function delete(int $id): bool
    {
        $stmt = $this->pdo->prepare('DELETE FROM buku WHERE id = :id');
        return $stmt->execute(['id' => $id]);
    }

    // Contoh pencarian aman (PDO Prepared Statement)
    public function searchByJudul(string $keyword): array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM buku WHERE judul LIKE :keyword');
        $stmt->execute(['keyword' => "%{$keyword}%"]);
        return $stmt->fetchAll();
    }
}