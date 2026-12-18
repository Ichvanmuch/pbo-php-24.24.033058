<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Daftar Buku</title></head>
<body>
    <h1>Daftar Buku</h1>
    <p><a href="/">Beranda</a> | <a href="/buku/create">+ Tambah Buku</a></p>
    <table border="1" cellpadding="8" cellspacing="0">
        <tr>
            <th>ID</th><th>Judul</th><th>Penulis</th><th>Tahun</th><th>Aksi</th>
        </tr>
        <?php foreach ($daftarBuku as $b): ?>
        <tr>
            <td><?= htmlspecialchars((string)$b['id']) ?></td>
            <td><?= htmlspecialchars($b['judul']) ?></td>
            <td><?= htmlspecialchars($b['penulis']) ?></td>
            <td><?= htmlspecialchars((string)$b['tahun_terbit']) ?></td>
            <td>
                <a href="/buku/edit?id=<?= htmlspecialchars((string)$b['id']) ?>">Ubah</a>
                <form action="/buku/delete" method="POST" style="display:inline" onsubmit="return confirm('Hapus buku ini?')">
                    <input type="hidden" name="id" value="<?= htmlspecialchars((string)$b['id']) ?>">
                    <button type="submit">Hapus</button>
                </form>
            </td>
        </tr>
        <?php endforeach; ?>
    </table>
</body>
</html>