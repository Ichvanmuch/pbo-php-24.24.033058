/* =====================================================================
   TAMPILAN 3D TATA SURYA  (three.js)
   Membuat Matahari, planet, Bulan, orbit, bintang, dan kamera.
   Data diambil dari PLANET, MATAHARI, BULAN (js/data.js).

   Cara memakai dari file lain:
     Scene3D.focus("bumi")   -> kamera menuju benda itu (id dari data.js)
     Scene3D.focus(null)     -> kembali ke tampilan seluruh tata surya
     Scene3D.paused = true   -> jeda animasi
     Scene3D.speed = 2       -> kecepatan animasi
     Scene3D.onPick = fungsi -> dipanggil (dengan id benda) saat benda diketuk
   ===================================================================== */
var Scene3D = (function () {

  /* ---------- PENGATURAN (silakan diubah) ---------- */
  var KONFIG = {
    jumlahBintang: 1800,            // titik bintang di latar
    cahayaSekitar: 0.4,             // terang sisi yang membelakangi Matahari (0-1)
    cahayaMatahari: 1.8,            // terang cahaya dari Matahari
    kecepatanRotasi: 0.4,           // kecepatan planet berputar pada sumbunya
    detikPerOrbitMerkurius: 12,     // makin kecil = orbit makin cepat (pada kecepatan 1)
    kecepatanBulan: 1.0,            // kecepatan Bulan mengitari Bumi (radian per detik)
    posisiKameraAwal: [0, 250, 360],
    jarakKameraSemua: 440,          // jarak kamera pada tampilan "Lihat semua"
    warnaOrbit: 0x7d88d6
  };

  var api = { onPick: null, paused: false, speed: 2, focus: function () {} };

  var wadah = document.getElementById("gl");
  try {
    mulai();
  } catch (e) {
    wadah.innerHTML = '<p style="padding:24px;color:#ddd">Tampilan 3D tidak dapat dimuat. Periksa koneksi internet dan pastikan browser mendukung WebGL.</p>';
  }
  return api;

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
    kontrol.minDistance = 3;
    kontrol.maxDistance = 1000;

    // Cahaya: lampu titik di pusat = posisi Matahari
    scene.add(new THREE.AmbientLight(0xffffff, KONFIG.cahayaSekitar));
    scene.add(new THREE.PointLight(0xffffff, KONFIG.cahayaMatahari, 0, 0));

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

    /* ---------- Membuat benda-benda ----------
       semua benda disimpan di "benda" menurut id-nya, mis. benda.bumi */
    var benda = {};
    var bolaKlik = [];   // dipakai untuk mendeteksi ketukan

    function daftarkan(objek, b, jarakKamera) {
      b.bola.userData.id = objek.id;
      bolaKlik.push(b.bola);
      benda[objek.id] = { grup: b.grup, bola: b.bola, jarakKamera: jarakKamera };
      return benda[objek.id];
    }

    // Matahari
    var bMatahari = Util3D.buatBenda(MATAHARI, MATAHARI.ukuran3d);
    scene.add(bMatahari.grup);
    daftarkan(MATAHARI, bMatahari, MATAHARI.ukuran3d * 3.2);

    // Planet
    var orbitPlanet = [];   // data gerak tiap planet
    PLANET.forEach(function (p, i) {
      var b = Util3D.buatBenda(p, p.ukuran3d);
      scene.add(Util3D.garisLingkaran(p.orbit3d, KONFIG.warnaOrbit, 0.45));
      scene.add(b.grup);
      daftarkan(p, b, Math.max(p.ukuran3d * 4.2, 12));
      orbitPlanet.push({
        id: p.id, radius: p.orbit3d,
        sudut: i * 0.9 + 0.5,   // posisi awal di orbit (agar tidak berderet lurus)
        // planet yang periodenya lebih panjang bergerak lebih lambat
        kecepatan: Math.PI * 2 / (KONFIG.detikPerOrbitMerkurius * Math.pow(p.periodeHari / 88, 0.6))
      });
    });

    // Bulan: menjadi anak dari grup Bumi, jadi ikut bergerak bersama Bumi
    var bBulan = Util3D.buatBenda(BULAN, BULAN.ukuran3d);
    benda.bumi.grup.add(Util3D.garisLingkaran(BULAN.jarakDariBumi3d, KONFIG.warnaOrbit, 0.35));
    benda.bumi.grup.add(bBulan.grup);
    daftarkan(BULAN, bBulan, 4.5);
    var sudutBulan = 0;
    var sisiDekat = new THREE.Vector3().fromArray(MODEL.bulan.muka);   // sisi Bulan yang menghadap Bumi
    var arahBumi = new THREE.Vector3();

    /* ---------- Ukuran layar ---------- */
    function sesuaikanUkuran() {
      var w = wadah.clientWidth || 600, h = wadah.clientHeight || 400;
      renderer.setSize(w, h);
      kamera.aspect = w / h;
      kamera.updateProjectionMatrix();
    }
    window.addEventListener("resize", sesuaikanUkuran);
    sesuaikanUkuran();

    /* ---------- Fokus kamera ---------- */
    var fokus = null, sisaWaktuPindah = 0;
    var tujuan = new THREE.Vector3(), targetLama = new THREE.Vector3(), selisih = new THREE.Vector3();
    api.focus = function (id) { fokus = id; sisaWaktuPindah = 2.2; };

    /* ---------- Ketuk benda (dibedakan dari geser: gerakan jari < 6 piksel) ---------- */
    var raycaster = new THREE.Raycaster(), titikKetuk = new THREE.Vector2(), awalKetuk = null;
    renderer.domElement.addEventListener("pointerdown", function (e) { awalKetuk = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener("pointerup", function (e) {
      if (!awalKetuk || Math.hypot(e.clientX - awalKetuk[0], e.clientY - awalKetuk[1]) > 6) return;
      var kotak = renderer.domElement.getBoundingClientRect();
      titikKetuk.set((e.clientX - kotak.left) / kotak.width * 2 - 1, -((e.clientY - kotak.top) / kotak.height) * 2 + 1);
      raycaster.setFromCamera(titikKetuk, kamera);
      var kena = raycaster.intersectObjects(bolaKlik, false);
      if (kena.length && api.onPick) api.onPick(kena[0].object.userData.id);
    });

    /* ---------- Loop animasi (dipanggil tiap frame) ---------- */
    var mata = Util3D.pantau(wadah);
    var waktuLalu = performance.now();
    function animasi(waktu) {
      if (!mata.tampak) { waktuLalu = waktu; requestAnimationFrame(animasi); return; }   // hemat baterai
      var dt = Math.min((waktu - waktuLalu) / 1000, 0.1);
      waktuLalu = waktu;
      var laju = api.paused ? 0 : api.speed;

      // planet mengorbit dan berputar
      orbitPlanet.forEach(function (o) {
        o.sudut += dt * laju * o.kecepatan;
        benda[o.id].grup.position.set(Math.cos(o.sudut) * o.radius, 0, Math.sin(o.sudut) * o.radius);
        benda[o.id].bola.rotation.y += dt * laju * KONFIG.kecepatanRotasi;
      });
      benda.matahari.bola.rotation.y += dt * laju * 0.05;

      // Bulan mengitari Bumi, dengan sisi dekat selalu menghadap Bumi
      sudutBulan += dt * laju * KONFIG.kecepatanBulan;
      benda.bulan.grup.position.set(Math.cos(sudutBulan) * BULAN.jarakDariBumi3d, 0, Math.sin(sudutBulan) * BULAN.jarakDariBumi3d);
      arahBumi.copy(benda.bulan.grup.position).negate().normalize();
      benda.bulan.bola.quaternion.setFromUnitVectors(sisiDekat, arahBumi);

      // kamera: menuju benda yang dipilih, lalu terus mengikutinya
      if (fokus) benda[fokus].grup.getWorldPosition(tujuan); else tujuan.set(0, 0, 0);
      targetLama.copy(kontrol.target);
      var kelembutan = (fokus && sisaWaktuPindah <= 0) ? 1 : (sisaWaktuPindah > 0 ? 0.08 : 0);
      kontrol.target.lerp(tujuan, kelembutan);
      kamera.position.add(selisih.copy(kontrol.target).sub(targetLama));

      if (sisaWaktuPindah > 0) {
        var jarakIdeal = fokus ? benda[fokus].jarakKamera : KONFIG.jarakKameraSemua;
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
