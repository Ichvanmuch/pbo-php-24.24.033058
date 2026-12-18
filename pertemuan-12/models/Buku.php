<?php

declare(strict_types=1);

require_once __DIR__ . '/../core/Database.php';

class Buku
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    public function all(): array
    {
        return $this->pdo->query('SELECT * FROM buku ORDER BY id DESC')->fetchAll();
    }

    public function find(int $id): ?array
    {
        $stmt = $this->pdo->prepare('SELECT * FROM buku WHERE id = :id');
        $stmt->execute(['id' => $id]);
        $row = $stmt->fetch();
        return $row ?: null;
    }

    public function create(string $judul, string $penulis, int $tahun): void
    {
        $stmt = $this->pdo->prepare(
            'INSERT INTO buku (judul, penulis, tahun_terbit) VALUES (:judul, :penulis, :tahun)'
        );
        $stmt->execute([
            'judul'   => $judul,
            'penulis' => $penulis,
            'tahun'   => $tahun,
        ]);
    }

    public function update(int $id, string $judul, string $penulis, int $tahun): void
    {
        $stmt = $this->pdo->prepare(
            'UPDATE buku SET judul = :judul, penulis = :penulis, tahun_terbit = :tahun WHERE id = :id'
        );
        $stmt->execute([
            'id'      => $id,
            'judul'   => $judul,
            'penulis' => $penulis,
            'tahun'   => $tahun,
        ]);
    }

    public function delete(int $id): void
    {
        $stmt = $this->pdo->prepare('DELETE FROM buku WHERE id = :id');
        $stmt->execute(['id' => $id]);
    }
}