<?php

declare(strict_types=1);

require_once __DIR__ . '/src/Database.php';
require_once __DIR__ . '/src/BukuRepository.php';

use App\BukuRepository;
use App\Database;

$pdo = Database::getConnection();
$repo = new BukuRepository($pdo);
$pesan = '';

// Proses Tambah Data
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['tambah'])) {
    $judul = trim($_POST['judul'] ?? '');
    $penulis = trim($_POST['penulis'] ?? '');
    $tahun = (int) ($_POST['tahun_terbit'] ?? 0);

    if ($judul !== '' && $penulis !== '' && $tahun > 0) {
        $repo->create($judul, $penulis, $tahun);
        $pesan = 'Data buku berhasil ditambahkan!';
    }
}

// Proses Hapus Data
if (isset($_GET['hapus'])) {
    $id = (int) $_GET['hapus'];
    $repo->delete($id);
    header('Location: index.php');
    exit;
}

$daftarBuku = $repo->findAll();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Lab 11 - CRUD PDO</title>
    <style>
        body { font-family: sans-serif; max-width: 750px; margin: 30px auto; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #f4f4f4; }
        form { background: #f9f9f9; padding: 15px; border: 1px solid #ddd; }
        input { padding: 6px; margin-right: 8px; }
        .msg { color: green; font-weight: bold; }
    </style>
</head>
<body>
    <h2>Manajemen Data Buku (PDO)</h2>

    <?php if ($pesan): ?>
        <p class="msg"><?= htmlspecialchars($pesan) ?></p>
    <?php endif; ?>

    <form method="POST">
        <input type="text" name="judul" placeholder="Judul Buku" required>
        <input type="text" name="penulis" placeholder="Penulis" required>
        <input type="number" name="tahun_terbit" placeholder="Tahun" required style="width: 90px;">
        <button type="submit" name="tambah">Tambah</button>
    </form>

    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Judul</th>
                <th>Penulis</th>
                <th>Tahun</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($daftarBuku as $buku): ?>
                <tr>
                    <td><?= htmlspecialchars((string) $buku['id']) ?></td>
                    <td><?= htmlspecialchars($buku['judul']) ?></td>
                    <td><?= htmlspecialchars($buku['penulis']) ?></td>
                    <td><?= htmlspecialchars((string) $buku['tahun_terbit']) ?></td>
                    <td>
                        <a href="?hapus=<?= $buku['id'] ?>" onclick="return confirm('Hapus data ini?')">Hapus</a>
                    </td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>