/* =====================================================================
   TAMPILAN 3D  (three.js)
   Membuat Matahari, planet, orbit, bintang, dan kamera.
   Data planet diambil dari PLANET (js/data.js).

   Cara memakai dari file lain:
     Scene3D.focus(3)        -> kamera menuju planet nomor 3 (0 = Merkurius)
     Scene3D.focus(-1)       -> kembali ke tampilan seluruh tata surya
     Scene3D.paused = true   -> jeda animasi
     Scene3D.speed = 2       -> kecepatan animasi
     Scene3D.onPick = fungsi -> dipanggil (dengan nomor planet) saat planet diketuk
   ===================================================================== */
var Scene3D = (function () {

  /* ---------- PENGATURAN (silakan diubah) ---------- */
  var KONFIG = {
    ukuranMatahari: 15.13,          // besar bola Matahari
    skalaCincin: 17.3,              // besar cincin Saturnus
    jumlahBintang: 1800,            // titik bintang di latar
    cahayaSekitar: 0.4,             // terang sisi planet yang membelakangi Matahari (0-1)
    cahayaMatahari: 1.8,            // terang cahaya dari Matahari
    kecepatanRotasi: 0.4,           // kecepatan planet berputar pada sumbunya
    detikPerOrbitMerkurius: 12,     // makin kecil = orbit makin cepat (pada kecepatan 1)
    posisiKameraAwal: [0, 250, 360],
    jarakKameraSemua: 440,          // jarak kamera pada tampilan "Lihat semua"
    warnaOrbit: 0x7d88d6
  };

  var api = {
    onPick: null,
    paused: false,
    speed: 2,
    focus: function () {}
  };

  var wadah = document.getElementById("gl");
  try {
    mulai();
  } catch (e) {
    wadah.innerHTML = '<p style="padding:24px;color:#ddd">Tampilan 3D tidak dapat dimuat. Periksa koneksi internet dan pastikan browser mendukung WebGL.</p>';
  }
  return api;

  /* ---------- Fungsi bantu ---------- */
  function dekode(base64, TipeArray) {
    var teks = atob(base64), byte = new Uint8Array(teks.length);
    for (var i = 0; i < teks.length; i++) byte[i] = teks.charCodeAt(i);
    return new TipeArray(byte.buffer);
  }

  function buatGeometri(model) {
    var g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(dekode(model.posisi, Float32Array), 3));
    g.setAttribute("normal",   new THREE.BufferAttribute(dekode(model.normal, Float32Array), 3));
    g.setAttribute("uv",       new THREE.BufferAttribute(dekode(model.uv, Float32Array), 2));
    g.setIndex(new THREE.BufferAttribute(dekode(model.indeks, Uint32Array), 1));
    return g;
  }

  function buatTekstur(nama) {
    var tekstur = new THREE.Texture(), gambar = new Image();
    gambar.onload = function () { tekstur.image = gambar; tekstur.needsUpdate = true; };
    gambar.src = TEXTURES[nama];
    tekstur.flipY = false;
    tekstur.encoding = THREE.sRGBEncoding;
    tekstur.anisotropy = 4;
    return tekstur;
  }

  /* ---------- Program utama ---------- */
  function mulai() {
    var renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    wadah.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(45, 1, 0.5, 5000);
    kamera.position.fromArray(KONFIG.posisiKameraAwal);

    var kontrol = new THREE.OrbitControls(kamera, renderer.domElement);
    kontrol.enableDamping = true;
    kontrol.minDistance = 8;
    kontrol.maxDistance = 1000;

    // Cahaya
    scene.add(new THREE.AmbientLight(0xffffff, KONFIG.cahayaSekitar));
    scene.add(new THREE.PointLight(0xffffff, KONFIG.cahayaMatahari, 0, 0)); // berada di pusat = posisi Matahari

    // Bintang latar
    var posBintang = new Float32Array(KONFIG.jumlahBintang * 3);
    for (var i = 0; i < KONFIG.jumlahBintang; i++) {
      var u = Math.random() * 2 - 1, sudut = Math.random() * Math.PI * 2;
      var r = Math.sqrt(1 - u * u), jarak = 1800 + Math.random() * 600;
      posBintang[i * 3]     = r * Math.cos(sudut) * jarak;
      posBintang[i * 3 + 1] = u * jarak;
      posBintang[i * 3 + 2] = r * Math.sin(sudut) * jarak;
    }
    var geoBintang = new THREE.BufferGeometry();
    geoBintang.setAttribute("position", new THREE.BufferAttribute(posBintang, 3));
    scene.add(new THREE.Points(geoBintang, new THREE.PointsMaterial({ color: 0xffffff, size: 1.8, sizeAttenuation: false })));

    // Matahari (MeshBasicMaterial = tidak terpengaruh cahaya, selalu terang)
    var geoBola = buatGeometri(MODEL_BOLA);
    var matahari = new THREE.Mesh(geoBola, new THREE.MeshBasicMaterial({ map: buatTekstur("matahari") }));
    matahari.scale.setScalar(KONFIG.ukuranMatahari);
    scene.add(matahari);

    // Planet
    var daftar = [];     // data tiap planet yang sedang bergerak
    var bolaPlanet = []; // hanya bola, dipakai untuk mendeteksi ketukan
    PLANET.forEach(function (p, i) {
      var grup = new THREE.Group();   // grup ini yang berpindah mengikuti orbit
      var bola = new THREE.Mesh(geoBola, new THREE.MeshStandardMaterial({ map: buatTekstur(p.tekstur), roughness: 1, metalness: 0 }));
      bola.scale.setScalar(p.ukuran3d);
      bola.userData.nomor = i;
      bolaPlanet.push(bola);

      if (p.cincin) {
        // Planet bercincin: sumbu putar planet disejajarkan dengan tegak lurus cincin
        var miring = new THREE.Group();
        miring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().fromArray(MODEL_CINCIN.sumbu));
        miring.add(bola);
        grup.add(miring);
        var teksturCincin = buatTekstur("cincin");
        var cincin = new THREE.Mesh(buatGeometri(MODEL_CINCIN), new THREE.MeshBasicMaterial({
          map: teksturCincin, alphaMap: teksturCincin, transparent: true, side: THREE.DoubleSide, depthWrite: false
        }));
        cincin.scale.setScalar(KONFIG.skalaCincin);
        grup.add(cincin);
      } else {
        grup.add(bola);
      }

      // Garis orbit
      var titik = [];
      for (var k = 0; k <= 128; k++) {
        var q = k / 128 * Math.PI * 2;
        titik.push(new THREE.Vector3(Math.cos(q) * p.orbit3d, 0, Math.sin(q) * p.orbit3d));
      }
      scene.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(titik),
        new THREE.LineBasicMaterial({ color: KONFIG.warnaOrbit, transparent: true, opacity: 0.45 })
      ));

      scene.add(grup);
      daftar.push({
        grup: grup, bola: bola,
        orbit: p.orbit3d, ukuran: p.ukuran3d,
        sudut: i * 0.9 + 0.5,   // posisi awal di orbit (agar tidak berderet lurus)
        // planet yang periodenya lebih panjang bergerak lebih lambat
        kecepatanOrbit: Math.PI * 2 / (KONFIG.detikPerOrbitMerkurius * Math.pow(p.periodeHari / 88, 0.6))
      });
    });

    // Ukuran layar
    function sesuaikanUkuran() {
      var w = wadah.clientWidth || 600, h = wadah.clientHeight || 400;
      renderer.setSize(w, h);
      kamera.aspect = w / h;
      kamera.updateProjectionMatrix();
    }
    window.addEventListener("resize", sesuaikanUkuran);
    sesuaikanUkuran();

    // Fokus kamera ke planet
    var fokus = -1, sisaWaktuPindah = 0;
    var tujuan = new THREE.Vector3(), targetLama = new THREE.Vector3(), selisih = new THREE.Vector3();
    api.focus = function (nomor) { fokus = nomor; sisaWaktuPindah = 2.2; };

    // Ketuk planet (dibedakan dari geser/putar: gerakan jari < 6 piksel)
    var raycaster = new THREE.Raycaster(), titikKetuk = new THREE.Vector2(), awalKetuk = null;
    renderer.domElement.addEventListener("pointerdown", function (e) { awalKetuk = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener("pointerup", function (e) {
      if (!awalKetuk || Math.hypot(e.clientX - awalKetuk[0], e.clientY - awalKetuk[1]) > 6) return;
      var kotak = renderer.domElement.getBoundingClientRect();
      titikKetuk.set((e.clientX - kotak.left) / kotak.width * 2 - 1, -((e.clientY - kotak.top) / kotak.height) * 2 + 1);
      raycaster.setFromCamera(titikKetuk, kamera);
      var kena = raycaster.intersectObjects(bolaPlanet, false);
      if (kena.length && api.onPick) api.onPick(kena[0].object.userData.nomor);
    });

    // Loop animasi (dipanggil tiap frame)
    var waktuLalu = performance.now();
    function animasi(waktu) {
      var dt = Math.min((waktu - waktuLalu) / 1000, 0.1);
      waktuLalu = waktu;

      if (!api.paused) {
        daftar.forEach(function (d) {
          d.sudut += dt * api.speed * d.kecepatanOrbit;
          d.bola.rotation.y += dt * api.speed * KONFIG.kecepatanRotasi;
        });
        matahari.rotation.y += dt * api.speed * 0.05;
      }
      daftar.forEach(function (d) {
        d.grup.position.set(Math.cos(d.sudut) * d.orbit, 0, Math.sin(d.sudut) * d.orbit);
      });

      // Kamera: menuju planet yang dipilih, lalu terus mengikutinya
      if (fokus < 0) tujuan.set(0, 0, 0); else tujuan.copy(daftar[fokus].grup.position);
      targetLama.copy(kontrol.target);
      var kelembutan = (fokus >= 0 && sisaWaktuPindah <= 0) ? 1 : (sisaWaktuPindah > 0 ? 0.08 : 0);
      kontrol.target.lerp(tujuan, kelembutan);
      kamera.position.add(selisih.copy(kontrol.target).sub(targetLama));

      if (sisaWaktuPindah > 0) {
        var jarakIdeal = fokus < 0 ? KONFIG.jarakKameraSemua : Math.max(daftar[fokus].ukuran * 4.2, 12);
        selisih.copy(kamera.position).sub(kontrol.target);
        var jarakKini = selisih.length();
        selisih.setLength(jarakKini + (jarakIdeal - jarakKini) * 0.07);
        kamera.position.copy(kontrol.target).add(selisih);
        sisaWaktuPindah -= dt;
      }

      kontrol.update();
      renderer.render(scene, kamera);
      requestAnimationFrame(animasi);
    }
    requestAnimationFrame(animasi);
  }
})();
