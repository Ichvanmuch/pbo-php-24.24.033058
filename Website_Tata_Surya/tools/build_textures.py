"""Membuat js/textures.js dari semua gambar di assets/textures/.

Cara pakai (dari folder proyek):
    python tools/build_textures.py

Ganti/ tambah gambar di assets/textures/ (nama file = nama tekstur,
mis. bumi.jpg), lalu jalankan skrip ini. Tidak butuh library tambahan.
Tips: pakai gambar JPG selebar 1024-2048 px supaya ringan di HP.
"""
import base64, json, os
akar = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
folder = os.path.join(akar, "assets", "textures")
tipe = {".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp"}
hasil = {}
for nama in sorted(os.listdir(folder)):
    kunci, ekstensi = os.path.splitext(nama)
    if ekstensi.lower() in tipe:
        with open(os.path.join(folder, nama), "rb") as f:
            hasil[kunci] = "data:image/%s;base64,%s" % (tipe[ekstensi.lower()], base64.b64encode(f.read()).decode())
with open(os.path.join(akar, "js", "textures.js"), "w") as f:
    f.write("/* DIBUAT OTOMATIS oleh tools/build_textures.py. Jangan diedit langsung. */\n")
    f.write("var TEXTURES = " + json.dumps(hasil) + ";\n")
print("Selesai:", ", ".join(hasil))
