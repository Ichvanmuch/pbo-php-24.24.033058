/* =====================================================================
   PENAMPIL 3D KECIL di panel info (benda yang dipilih berputar pelan).
   Bisa diseret untuk memutar. Dipanggil dari ui.js:
     Pratinjau3D.tampil(objek)   // objek = salah satu isi PLANET, MATAHARI, atau BULAN
   ===================================================================== */
var Pratinjau3D = (function () {
  var api = { tampil: function () {} };
  var wadah = document.getElementById("pv");
  if (!wadah) return api;
  try {
    mulai();
  } catch (e) {
    wadah.innerHTML = '<p style="padding:12px;color:#ddd;font-size:.85rem">3D tidak tersedia</p>';
  }
  return api;

  function mulai() {
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    wadah.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var kamera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    scene.add(kamera);
    // cahaya ikut kamera, jadi sisi yang terlihat selalu terang
    kamera.add(new THREE.AmbientLight(0xffffff, 0.7));
    var cahaya = new THREE.DirectionalLight(0xffffff, 1.2);
    cahaya.position.set(3, 2, 4);
    kamera.add(cahaya);

    var kontrol = new THREE.OrbitControls(kamera, renderer.domElement);
    kontrol.enableZoom = false;
    kontrol.enablePan = false;
    kontrol.enableDamping = true;

    var benda = null, bolaPutar = null;

    function sesuaikanUkuran() {
      var s = wadah.clientWidth || 200;
      renderer.setSize(s, s);
      kamera.aspect = 1;
      kamera.updateProjectionMatrix();
    }
    window.addEventListener("resize", sesuaikanUkuran);
    sesuaikanUkuran();

    api.tampil = function (objek) {
      if (benda) scene.remove(benda);
      var b = Util3D.buatBenda(objek, 1);          // jari-jari 1 supaya selalu pas di layar
      benda = b.grup;
      bolaPutar = b.bola;
      scene.add(benda);
      var jarak = objek.cincin ? 6.2 : 3.3;        // planet bercincin perlu kamera lebih jauh
      kamera.position.set(0, jarak * 0.22, jarak);
      kontrol.target.set(0, 0, 0);
      kontrol.update();
    };

    var mata = Util3D.pantau(wadah);
    var waktuLalu = performance.now();
    function animasi(waktu) {
      if (!mata.tampak) { waktuLalu = waktu; requestAnimationFrame(animasi); return; }
      var dt = Math.min((waktu - waktuLalu) / 1000, 0.1);
      waktuLalu = waktu;
      if (bolaPutar && !Scene3D.paused) bolaPutar.rotation.y += dt * 0.5;
      kontrol.update();
      renderer.render(scene, kamera);
      requestAnimationFrame(animasi);
    }
    requestAnimationFrame(animasi);
  }
})();
