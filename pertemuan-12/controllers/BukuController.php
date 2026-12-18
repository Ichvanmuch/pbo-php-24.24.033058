<?php

declare(strict_types=1);

require_once __DIR__ . '/../models/Buku.php';

class BukuController
{
    private Buku $buku;

    public function __construct()
    {
        $this->buku = new Buku();
    }

    public function index(): void
    {
        $daftarBuku = $this->buku->all();
        require __DIR__ . '/../views/buku/index.php';
    }

    public function create(): void
    {
        require __DIR__ . '/../views/buku/create.php';
    }

    public function store(): void
    {
        $judul   = trim($_POST['judul'] ?? '');
        $penulis = trim($_POST['penulis'] ?? '');
        $tahun   = (int) ($_POST['tahun_terbit'] ?? 0);

        if ($judul !== '' && $penulis !== '' && $tahun > 0) {
            $this->buku->create($judul, $penulis, $tahun);
        }

        header('Location: /buku');
        exit;
    }

    public function edit(): void
    {
        $id = (int) ($_GET['id'] ?? 0);
        $item = $this->buku->find($id);
        if (!$item) {
            http_response_code(404);
            echo 'Buku tidak ditemukan';
            return;
        }
        require __DIR__ . '/../views/buku/edit.php';
    }

    public function update(): void
    {
        $id      = (int) ($_POST['id'] ?? 0);
        $judul   = trim($_POST['judul'] ?? '');
        $penulis = trim($_POST['penulis'] ?? '');
        $tahun   = (int) ($_POST['tahun_terbit'] ?? 0);

        if ($id > 0 && $judul !== '' && $penulis !== '' && $tahun > 0) {
            $this->buku->update($id, $judul, $penulis, $tahun);
        }

        header('Location: /buku');
        exit;
    }

    public function delete(): void
    {
        $id = (int) ($_POST['id'] ?? 0);
        if ($id > 0) {
            $this->buku->delete($id);
        }

        header('Location: /buku');
        exit;
    }
}