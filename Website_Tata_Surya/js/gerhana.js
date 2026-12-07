/* =====================================================================
   SIMULASI GERHANA  (three.js + kanvas 2D)
   Matahari, Bumi, dan Bulan memakai model/tekstur yang sama dengan peta orbit.
   Geser posisi Bulan: 0° = Bulan baru (gerhana Matahari bisa terjadi),
   180° = purnama (gerhana Bulan bisa terjadi).
   Teks penjelasan ada di GERHANA (js/data.js).
   Ukuran dan jarak di sini tidak sesuai skala asli.
   ===================================================================== */
var Gerhana = (function () {

  /* ---------- PENGATURAN ---------- */
  var K = {
    jarakMatahari: 50, ukuranMatahari: 8, ukuranBumi: 3, ukuranBulan: 0.9, jarakBulan: 9,
    kemiringanOrbit: 35,     // derajat; dilebihkan (aslinya sekitar 5°) supaya terlihat
    kecepatanOtomatis: 22,   // derajat per detik saat tombol "Putar" aktif
    bayanganInti: 1.1,       // jari-jari bayangan inti Bulan saat sampai di Bumi (dilebihkan)
    bayanganTambahan: 2.5    // jari-jari bayangan tambahan (penumbra)
  };

  var wadah = document.getElementById("gh");
  var api = {};
  if (!wadah) return api;
  function E(id) { return document.getElementById(id); }

  var sudut = 0, otomatis = false, tween = null, tab = "matahari", statusLama = "";
  var elSudut = E("ghSudut"), elDeg = E("ghDeg"), elPlay = E("ghPlay"), elMiring = E("ghMiring"),
      elBayang = E("ghBayang"), elDekat = E("ghDekat"), elStatus = E("ghStatus"),
      elJudulDari = E("ghJudulDari"), elTeks = E("ghTeks"), kanvas2d = E("ghDari");

  // Teks dan tombol jenis gerhana tetap berfungsi walau tampilan 3D gagal dimuat
  isiTeks();
  E("ghTab").onclick = function (e) {
    var tombol = e.target.closest("button"); if (!tombol) return;
    tab = tombol.dataset.gh;
    Array.prototype.forEach.call(this.children, function (t) { t.setAttribute("aria-pressed", t === tombol ? "true" : "false"); });
    isiTeks();
  };

  try {
    mulai();
  } catch (e) {
    wadah.innerHTML = '<p style="padding:24px;color:#ddd">Tampilan 3D tidak dapat dimuat. Periksa koneksi internet dan pastikan browser mendukung WebGL.</p>';
  }
  return api;

  /* ---------- Kanvas 2D: langit dilihat dari Bumi ---------- */
  function campur(a, b, t) {   // campur dua warna [r,g,b]
    return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); }).join(",") + ")";
  }

  function gambarFase(ctx, cx, cy, r, derajat) {
    var t = derajat * Math.PI / 180, c = Math.cos(t), membesar = Math.sin(t) > 0;
    ctx.save();
    ctx.translate(cx, cy);
    if (!membesar) ctx.scale(-1, 1);          // fase menyusut: sisi terang di kiri
    ctx.fillStyle = "#1d2133";                // bagian gelap
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e6e3d6";                // bagian terang
    ctx.beginPath();
    ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    ctx.ellipse(0, 0, Math.abs(r * c), r, 0, Math.PI / 2, -Math.PI / 2, c > 0);
    ctx.fill();
    ctx.restore();
  }

  function gambarBulanPenuh(ctx, cx, cy, r) {
    ctx.fillStyle = "#dcd9cb";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = "rgba(120,116,104,.45)";
    [[-.35, -.25, .3], [.3, -.1, .22], [-.05, .4, .26], [.45, .35, .14]].forEach(function (m) {
      ctx.beginPath(); ctx.arc(cx + m[0] * r, cy + m[1] * r, m[2] * r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function gambarDari(hasil) {
    var ctx = kanvas2d.getContext("2d"), w = kanvas2d.width, h = kanvas2d.height, cx = w / 2, cy = h / 2;
    var mw = hasil.mw, arah = Math.hypot(mw.z, mw.y) || 1, dz = mw.z / arah, dy = mw.y / arah;
    ctx.clearRect(0, 0, w, h);

    if (hasil.jenis === "matahari") {
      var tutup = hasil.tingkat === "total" ? 1 : 0.35;
      ctx.fillStyle = campur([88, 166, 232], [8, 11, 30], tutup); ctx.fillRect(0, 0, w, h);
      var R = 52, jarak = hasil.tingkat === "total" ? 0 : 26 + hasil.frak * 96;
      var mx = cx + dz * jarak, my = cy - dy * jarak;
      var g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 2.4);
      g.addColorStop(0, "rgba(255,220,120," + (0.55 * tutup + 0.15) + ")"); g.addColorStop(1, "rgba(255,220,120,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#ffd24a"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();   // Matahari
      ctx.fillStyle = "#0a0a14"; ctx.beginPath(); ctx.arc(mx, my, R, 0, Math.PI * 2); ctx.fill();    // Bulan
      return;
    }

    ctx.fillStyle = "#070a1c"; ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 30; i++) {
      ctx.fillStyle = "rgba(255,255,255," + (0.25 + (i % 4) * 0.12) + ")";
      ctx.fillRect((i * 97) % w, (i * 53) % h, 1.6, 1.6);
    }
    var r = 42;
    if (hasil.jenis === "bulan") {
      gambarBulanPenuh(ctx, cx, cy, r);
      var px = r / K.ukuranBulan;               // piksel per satuan layar
      var sx = cx - mw.z * px, sy = cy + mw.y * px, rs = hasil.rEs * px;   // pusat dan jari-jari bayangan Bumi
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = "rgba(110,22,12,.82)";
      ctx.beginPath(); ctx.arc(sx, sy, rs, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(sx, sy, rs, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    } else {
      gambarFase(ctx, cx, cy, r, sudut);
    }
  }

  /* ---------- Analisis posisi: apakah terjadi gerhana? ---------- */
  function analisis(mw) {
    var D = K.jarakMatahari, ER = K.ukuranBumi, MR = K.ukuranBulan;
    var off = Math.hypot(mw.y, mw.z), hasil = { jenis: "tidak", tingkat: "", mw: mw, off: off, frak: 0, rEs: 0 };
    if (mw.x < 0) {                                   // Bulan berada di sisi Matahari
      var skala = D / (D + mw.x);                     // pembesaran bayangan sampai ke Bumi
      var ofs = off * skala, rI = MR * skala, rT = rI * K.bayanganTambahan / K.bayanganInti;
      hasil.skala = skala; hasil.rI = rI; hasil.rT = rT;
      if (ofs < ER + rI) { hasil.jenis = "matahari"; hasil.tingkat = "total"; }
      else if (ofs < ER + rT) { hasil.jenis = "matahari"; hasil.tingkat = "sebagian"; hasil.frak = (ofs - ER - rI) / (rT - rI); }
    } else {                                          // Bulan berada di balik Bumi
      var rEs = ER * (D + mw.x) / D;                  // jari-jari bayangan Bumi di jarak Bulan
      hasil.rEs = rEs;
      if (off < rEs - MR) { hasil.jenis = "bulan"; hasil.tingkat = "total"; }
      else if (off < rEs + MR) { hasil.jenis = "bulan"; hasil.tingkat = "sebagian"; }
    }
    return hasil;
  }

  function teksStatus(hasil) {
    var S = GERHANA.status, fase = GERHANA.fase[Math.round(sudut / 45) % 8], t;
    if (hasil.jenis === "matahari") t = hasil.tingkat === "total" ? S.matahariTotal : S.matahariSebagian;
    else if (hasil.jenis === "bulan") t = hasil.tingkat === "total" ? S.bulanTotal : S.bulanSebagian;
    else {
      t = S.tidak;
      var dekatSejajar = Math.min(sudut, Math.abs(sudut - 180), 360 - sudut) < 14;
      if (elMiring.checked && dekatSejajar) t += " " + S.miring;
    }
    return t + " Fase Bulan: " + fase + ".";
  }

  function isiTeks() {
    var g = GERHANA[tab];
    elTeks.innerHTML = '<h3>' + g.judul + '</h3><p>' + g.ringkas + '</p><ul>' +
      g.jenis.map(function (j) { return '<li><strong>' + j[0] + ':</strong> ' + j[1] + '</li>'; }).join("") + '</ul>' +
      '<p class="aman">' + g.catatan + '</p><p><strong>Mengapa tidak terjadi setiap bulan?</strong> ' + GERHANA.alasan + '</p>';
  }

  /* ---------- Program utama ---------- */
  function mulai() {
    var renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    wadah.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(40, 1, 0.5, 2000);
    var kontrol = new THREE.OrbitControls(kamera, renderer.domElement);
    kontrol.enableDamping = true; kontrol.minDistance = 6; kontrol.maxDistance = 200;

    // Cahaya dari pusat Matahari (tanpa shadow map: bayangan digambar dengan perhitungan sendiri)
    scene.add(new THREE.AmbientLight(0xffffff, 0.16));
    var cahaya = new THREE.PointLight(0xffffff, 2.6, 0, 0);
    cahaya.position.set(-K.jarakMatahari, 0, 0);
    scene.add(cahaya);

    // Bintang latar
    var pos = new Float32Array(900 * 3);
    for (var i = 0; i < 900; i++) {
      var u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u), d = 700 + Math.random() * 200;
      pos[i * 3] = r * Math.cos(a) * d; pos[i * 3 + 1] = u * d; pos[i * 3 + 2] = r * Math.sin(a) * d;
    }
    var gb = new THREE.BufferGeometry(); gb.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(gb, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false })));

    // Matahari, Bumi, Bulan
    var bMatahari = Util3D.buatBenda(MATAHARI, K.ukuranMatahari);
    bMatahari.grup.position.set(-K.jarakMatahari, 0, 0);
    scene.add(bMatahari.grup);

    var dataBumi = PLANET.filter(function (p) { return p.id === "bumi"; })[0];
    var bBumi = Util3D.buatBenda(dataBumi, K.ukuranBumi);
    scene.add(bBumi.grup);

    var miringGrup = new THREE.Group();     // grup ini dimiringkan untuk orbit Bulan yang miring
    scene.add(miringGrup);
    var bBulan = Util3D.buatBenda(BULAN, K.ukuranBulan);
    miringGrup.add(bBulan.grup);
    miringGrup.add(Util3D.garisLingkaran(K.jarakBulan, 0x9aa4ff, 0.5));
    var sisiDekat = new THREE.Vector3().fromArray(MODEL.bulan.muka), arahBumi = new THREE.Vector3();
    var bahanBulan = bBulan.bola.material;

    // Kerucut bayangan (garis bantu agar bayangan terlihat di ruang kosong)
    function kerucut(rDekat, rJauh, panjang) {
      var g = new THREE.CylinderGeometry(rJauh, rDekat, panjang, 40, 1, true);
      g.translate(0, panjang / 2, 0);
      return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x9a8cff, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }));
    }
    var sumbuY = new THREE.Vector3(0, 1, 0);
    var kBumi = kerucut(K.ukuranBumi, K.ukuranBumi * (K.jarakMatahari + 34) / K.jarakMatahari, 34);
    kBumi.quaternion.setFromUnitVectors(sumbuY, new THREE.Vector3(1, 0, 0));
    scene.add(kBumi);
    var kBulan = kerucut(K.ukuranBulan, K.ukuranBulan * (K.jarakMatahari - K.jarakBulan + K.jarakBulan + 4) / (K.jarakMatahari - K.jarakBulan), K.jarakBulan + 4);
    scene.add(kBulan);

    // Bercak bayangan Bulan di permukaan Bumi (tutup bola hitam transparan)
    function tutupBola(alpha, opasitas, skala) {
      var g = new THREE.SphereGeometry(K.ukuranBumi * skala, 40, 20, 0, Math.PI * 2, 0, alpha);
      return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: opasitas, depthWrite: false }));
    }
    var bercakInti = tutupBola(K.bayanganInti / K.ukuranBumi, 0.78, 1.016);
    var bercakTambahan = tutupBola(K.bayanganTambahan / K.ukuranBumi, 0.22, 1.012);
    scene.add(bercakInti); scene.add(bercakTambahan);

    /* ---------- Kamera ---------- */
    var PANDANGAN = { semua: { pos: [-24, 40, 52], tgt: [-24, 0, 0] }, dekat: { pos: [-3, 17, 24], tgt: [-3, 0, 0] } };
    var pandangan = "semua", sisaKamera = 0;
    kamera.position.fromArray(PANDANGAN.semua.pos); kontrol.target.fromArray(PANDANGAN.semua.tgt);
    function setPandangan(nama) {
      pandangan = nama; sisaKamera = 1.6;
      elDekat.textContent = nama === "dekat" ? "Lihat semua" : "Dekatkan";
    }
    elDekat.onclick = function () { setPandangan(pandangan === "semua" ? "dekat" : "semua"); };

    function sesuaikanUkuran() {
      var w = wadah.clientWidth || 600, h = wadah.clientHeight || 400;
      renderer.setSize(w, h); kamera.aspect = w / h; kamera.updateProjectionMatrix();
    }
    window.addEventListener("resize", sesuaikanUkuran); sesuaikanUkuran();

    /* ---------- Kontrol ---------- */
    function setSudut(nilai) { sudut = ((nilai % 360) + 360) % 360; }
    elSudut.oninput = function () { otomatis = false; tween = null; elPlay.textContent = "Putar"; setSudut(+this.value); };
    elPlay.onclick = function () { otomatis = !otomatis; tween = null; this.textContent = otomatis ? "Jeda" : "Putar"; };
    E("ghTab").onclick = function (e) {
      var tombol = e.target.closest("button"); if (!tombol) return;
      tab = tombol.dataset.gh;
      Array.prototype.forEach.call(this.children, function (t) { t.setAttribute("aria-pressed", t === tombol ? "true" : "false"); });
      var tujuan = tab === "matahari" ? 0 : 180;
      otomatis = false; elPlay.textContent = "Putar";
      tween = { awal: sudut, delta: ((tujuan - sudut + 540) % 360) - 180, t: 0, dur: 1.2 };
      setPandangan("dekat"); isiTeks();
    };

    /* ---------- Loop animasi ---------- */
    var mata = Util3D.pantau(wadah), kemiringanKini = 0;
    var mw = new THREE.Vector3(), dirBulan = new THREE.Vector3(), matahariPos = new THREE.Vector3(-K.jarakMatahari, 0, 0);
    var p0 = new THREE.Vector3(), pc = new THREE.Vector3(), n = new THREE.Vector3();
    var waktuLalu = performance.now();

    function animasi(waktu) {
      var dt = Math.min((waktu - waktuLalu) / 1000, 0.1); waktuLalu = waktu;
      if (!mata.tampak) { requestAnimationFrame(animasi); return; }

      // posisi Bulan (derajat)
      if (tween) {
        tween.t += dt; var p = Math.min(1, tween.t / tween.dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        setSudut(tween.awal + tween.delta * e); if (p >= 1) tween = null;
      } else if (otomatis) setSudut(sudut + dt * K.kecepatanOtomatis);
      elSudut.value = Math.round(sudut) % 360; elDeg.textContent = Math.round(sudut) % 360 + "°";

      // orbit Bulan (boleh miring)
      var tujuanMiring = elMiring.checked ? K.kemiringanOrbit * Math.PI / 180 : 0;
      kemiringanKini += (tujuanMiring - kemiringanKini) * Math.min(1, dt * 5);
      miringGrup.rotation.z = kemiringanKini;
      var th = sudut * Math.PI / 180;
      bBulan.grup.position.set(-K.jarakBulan * Math.cos(th), 0, K.jarakBulan * Math.sin(th));
      arahBumi.copy(bBulan.grup.position).negate().normalize();
      bBulan.bola.quaternion.setFromUnitVectors(sisiDekat, arahBumi);   // sisi dekat selalu menghadap Bumi
      bBumi.bola.rotation.y += dt * 0.4;

      miringGrup.updateMatrixWorld(true);
      bBulan.grup.getWorldPosition(mw);
      var hasil = analisis(mw);

      // kerucut bayangan
      kBulan.position.copy(mw);
      dirBulan.copy(mw).sub(matahariPos).normalize();
      kBulan.quaternion.setFromUnitVectors(sumbuY, dirBulan);
      kBumi.visible = kBulan.visible = elBayang.checked;

      // bercak bayangan di Bumi
      var tampilBercak = mw.x < 0 && hasil.jenis === "matahari";
      bercakInti.visible = bercakTambahan.visible = tampilBercak;
      if (tampilBercak) {
        var b = matahariPos.dot(dirBulan), tc = -b;
        pc.copy(matahariPos).addScaledVector(dirBulan, tc);           // titik sinar terdekat dari pusat Bumi
        var jc = pc.length();
        if (jc < K.ukuranBumi) { p0.copy(matahariPos).addScaledVector(dirBulan, tc - Math.sqrt(K.ukuranBumi * K.ukuranBumi - jc * jc)); n.copy(p0).normalize(); }
        else n.copy(pc).normalize();
        bercakInti.quaternion.setFromUnitVectors(sumbuY, n);
        bercakTambahan.quaternion.copy(bercakInti.quaternion);
      }

      // Bulan meredup dan memerah saat masuk bayangan Bumi
      var tutup = hasil.jenis === "bulan" || (mw.x > 0 && hasil.rEs) ? Math.max(0, Math.min(1, (hasil.rEs + K.ukuranBulan - hasil.off) / (2 * K.ukuranBulan))) : 0;
      bahanBulan.color.setRGB(1 - 0.4 * tutup, 1 - 0.85 * tutup, 1 - 0.9 * tutup);
      bahanBulan.emissive.setRGB(0.2 * tutup, 0.035 * tutup, 0.015 * tutup);

      // kamera
      if (sisaKamera > 0) {
        var v = PANDANGAN[pandangan];
        kamera.position.lerp(new THREE.Vector3().fromArray(v.pos), 0.06);
        kontrol.target.lerp(new THREE.Vector3().fromArray(v.tgt), 0.06);
        sisaKamera -= dt;
      }
      kontrol.update();
      renderer.render(scene, kamera);

      // panel samping
      var teks = teksStatus(hasil);
      if (teks !== statusLama) { elStatus.textContent = teks; statusLama = teks; }
      elJudulDari.textContent = hasil.jenis === "matahari" ? "Matahari dilihat dari Bumi" : "Bulan dilihat dari Bumi";
      gambarDari(hasil);
      requestAnimationFrame(animasi);
    }
    requestAnimationFrame(animasi);
  }
})();
