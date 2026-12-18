<!DOCTYPE html>
<html lang="id">
<head><meta charset="UTF-8"><title>Tambah Buku</title></head>
<body>
    <h1>Tambah Buku</h1>
    <form action="/buku/store" method="POST">
        <p><input type="text" name="judul" placeholder="Judul Buku" required></p>
        <p><input type="text" name="penulis" placeholder="Penulis" required></p>
        <p><input type="number" name="tahun_terbit" placeholder="Tahun Terbit" required></p>
        <button type="submit">Simpan</button>
        <a href="/buku">Batal</a>
    </form>
</body>
</html>