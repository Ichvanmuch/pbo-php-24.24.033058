<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Ubah Buku</title></head>
<body>
    <h1>Ubah Buku</h1>
    <form action="/buku/update" method="POST">
        <input type="hidden" name="id" value="<?= htmlspecialchars((string)$item['id']) ?>">
        <p><input type="text" name="judul" value="<?= htmlspecialchars($item['judul']) ?>" required></p>
        <p><input type="text" name="penulis" value="<?= htmlspecialchars($item['penulis']) ?>" required></p>
        <p><input type="number" name="tahun_terbit" value="<?= htmlspecialchars((string)$item['tahun_terbit']) ?>" required></p>
        <button type="submit">Update</button>
        <a href="/buku">Batal</a>
    </form>
</body>
</html>