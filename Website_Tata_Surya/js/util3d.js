/* =====================================================================
   FUNGSI BANTU 3D (dipakai oleh scene3d.js dan preview3d.js)
   Util3D.geometri("bola")     -> bentuk 3D dari MODEL (js/models.js)
   Util3D.tekstur("bumi")      -> tekstur dari TEXTURES (js/textures.js)
   Util3D.bahan(objek)         -> material yang sesuai (Matahari menyala, lainnya kena cahaya)
   Util3D.buatBenda(objek, r)  -> bola (+cincin) siap dipakai
   Util3D.garisLingkaran(...)  -> garis orbit
   Util3D.pantau(elemen)       -> {tampak:true/false}, untuk menghemat baterai
   ===================================================================== */
var Util3D = (function () {
  var gambarSiap = {};   // gambar dibuat sekali lalu dipakai ulang

  function dekode(base64, TipeArray) {
    var teks = atob(base64), byte = new Uint8Array(teks.length);
    for (var i = 0; i < teks.length; i++) byte[i] = teks.charCodeAt(i);
    return new TipeArray(byte.buffer);
  }

  function geometri(namaModel) {
    var m = MODEL[namaModel], g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(dekode(m.posisi, Float32Array), 3));
    g.setAttribute("normal",   new THREE.BufferAttribute(dekode(m.normal, Float32Array), 3));
    g.setAttribute("uv",       new THREE.BufferAttribute(dekode(m.uv, Float32Array), 2));
    g.setIndex(new THREE.BufferAttribute(dekode(m.indeks, Uint32Array), 1));
    return g;
  }

  function tekstur(nama) {
    if (!gambarSiap[nama]) { gambarSiap[nama] = new Image(); gambarSiap[nama].src = TEXTURES[nama]; }
    var gambar = gambarSiap[nama], t = new THREE.Texture();
    t.flipY = false;
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    if (gambar.complete && gambar.naturalWidth) { t.image = gambar; t.needsUpdate = true; }
    else gambar.addEventListener("load", function () { t.image = gambar; t.needsUpdate = true; });
    return t;
  }

  function bahan(objek) {
    var peta = tekstur(objek.tekstur);
    if (objek.id === "matahari") return new THREE.MeshBasicMaterial({ map: peta });
    return new THREE.MeshStandardMaterial({ map: peta, roughness: 1, metalness: 0 });
  }

  function bahanCincin() {
    var t = tekstur("cincin");
    return new THREE.MeshBasicMaterial({ map: t, alphaMap: t, transparent: true, side: THREE.DoubleSide, depthWrite: false });
  }

  /* Membuat satu benda lengkap (bola, plus cincin kalau ada).
     Mengembalikan { grup, bola } : grup = yang dipindah/diletakkan, bola = yang berputar.
     skala = jari-jari bola dalam satuan layar. */
  function buatBenda(objek, skala) {
    var grup = new THREE.Group();
    var bola = new THREE.Mesh(geometri(objek.model || "bola"), bahan(objek));
    bola.scale.setScalar(skala);
    if (objek.cincin) {
      // sumbu putar planet disejajarkan dengan tegak lurus cincin
      var miring = new THREE.Group();
      miring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().fromArray(MODEL.cincin.sumbu));
      miring.add(bola);
      grup.add(miring);
      var cincin = new THREE.Mesh(geometri("cincin"), bahanCincin());
      cincin.scale.setScalar(objek.cincin * skala / objek.ukuran3d);
      grup.add(cincin);
    } else {
      grup.add(bola);
    }
    return { grup: grup, bola: bola };
  }

  /* Garis lingkaran datar (untuk menggambar orbit) pada bidang XZ */
  function garisLingkaran(radius, warna, opasitas) {
    var titik = [];
    for (var k = 0; k <= 128; k++) {
      var q = k / 128 * Math.PI * 2;
      titik.push(new THREE.Vector3(Math.cos(q) * radius, 0, Math.sin(q) * radius));
    }
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(titik),
      new THREE.LineBasicMaterial({ color: warna, transparent: true, opacity: opasitas })
    );
  }

  /* Memantau apakah sebuah elemen sedang terlihat di layar.
     Dipakai agar animasi 3D berhenti saat tidak terlihat (hemat baterai HP). */
  function pantau(elemen) {
    var status = { tampak: true };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { status.tampak = e[0].isIntersecting; }).observe(elemen);
    }
    return status;
  }

  return { geometri: geometri, tekstur: tekstur, bahan: bahan, buatBenda: buatBenda, garisLingkaran: garisLingkaran, pantau: pantau };
})();
