/* =====================================================================
   ANTARMUKA: kontrol animasi, panel info, grafik perbandingan, kuis.
   Data dibaca dari js/data.js, tampilan 3D dari js/scene3d.js.
   ===================================================================== */

/* ---------- 1. Kontrol animasi ---------- */
(function () {
  var tombolJeda = document.getElementById("pp");
  // Hormati pengaturan "kurangi gerakan" di perangkat
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) Scene3D.paused = true;
  tombolJeda.textContent = Scene3D.paused ? "Putar" : "Jeda";
  tombolJeda.onclick = function () {
    Scene3D.paused = !Scene3D.paused;
    tombolJeda.textContent = Scene3D.paused ? "Putar" : "Jeda";
  };
  document.getElementById("sp").oninput = function () { Scene3D.speed = +this.value; };
  document.getElementById("ov").onclick = function () { Scene3D.focus(null); };
})();

/* ---------- 2. Pilih benda langit + panel info ----------
   Urutan tombol: Matahari, planet (Bulan menyusul setelah Bumi). */
var DAFTAR = [MATAHARI];
PLANET.forEach(function (p) {
  DAFTAR.push(p);
  if (p.id === "bumi") DAFTAR.push(BULAN);
});

var tombolPlanet = document.getElementById("chips");
var teksInfo = document.getElementById("infoTeks");

DAFTAR.forEach(function (objek) {
  var tombol = document.createElement("button");
  tombol.type = "button";
  tombol.textContent = objek.nama;
  tombol.setAttribute("aria-pressed", "false");
  tombol.onclick = function () { pilihObjek(objek.id); };
  tombolPlanet.appendChild(tombol);
});

function pilihObjek(id) {
  var objek = DAFTAR.filter(function (o) { return o.id === id; })[0];
  Scene3D.focus(id);          // kamera di peta 3D menuju benda ini
  Pratinjau3D.tampil(objek);  // penampil 3D kecil di panel info
  Array.prototype.forEach.call(tombolPlanet.children, function (t, k) {
    t.setAttribute("aria-pressed", DAFTAR[k].id === id ? "true" : "false");
  });
  // kotak informasi: pakai "baris" kalau ada (Matahari, Bulan), kalau tidak pakai data planet
  var baris = objek.baris || [
    ["Diameter", objek.diameter], ["Jarak ke Matahari", objek.jarak],
    ["Revolusi (1 tahun)", objek.revolusi], ["Rotasi (1 hari)", objek.rotasi],
    ["Satelit alami", objek.satelit], ["Suhu", objek.suhu]
  ];
  teksInfo.innerHTML =
    '<h3>' + objek.nama + '</h3><p class="tag">' + objek.kelompok + '</p><p class="fact">' + objek.fakta + '</p><dl>' +
    baris.map(function (b) { return '<div><dt>' + b[0] + '</dt><dd>' + b[1] + '</dd></div>'; }).join("") +
    '</dl>';
}

Scene3D.onPick = pilihObjek;   // ketuk benda di layar 3D = sama dengan menekan tombolnya

/* ---------- 3. Grafik "Bandingkan planet" ---------- */
var areaGrafik = document.getElementById("bars");
function gambarGrafik(kunci) {
  var m = METRIK[kunci];
  var terbesar = Math.max.apply(null, PLANET.map(m.nilai));
  areaGrafik.innerHTML = PLANET.map(function (p) {
    var lebar = Math.max(1.5, m.nilai(p) / terbesar * 100);
    return '<div class="row"><span>' + p.nama + '</span>' +
           '<div class="track"><div class="fill" style="width:' + lebar + '%;background:' + p.warna + '"></div></div>' +
           '<span>' + m.label(p) + '</span></div>';
  }).join("");
}
document.getElementById("mchips").onclick = function (e) {
  var tombol = e.target.closest("button");
  if (!tombol) return;
  Array.prototype.forEach.call(this.children, function (t) {
    t.setAttribute("aria-pressed", t === tombol ? "true" : "false");
  });
  gambarGrafik(tombol.dataset.m);
};

/* ---------- 4. Kuis ---------- */
var areaKuis = document.getElementById("quiz");
var nomorSoal = 0, skor = 0;

function tampilkanSoal() {
  var s = KUIS[nomorSoal];
  areaKuis.innerHTML =
    '<div class="meta"><span>Soal ' + (nomorSoal + 1) + ' dari ' + KUIS.length + '</span><span>Skor ' + skor + '</span></div>' +
    '<p class="q">' + s.tanya + '</p>' +
    '<div class="opts">' + s.pilihan.map(function (teks, i) {
      return '<button type="button" data-i="' + i + '">' + teks + '</button>';
    }).join("") + '</div>' +
    '<p class="fb" id="fb" aria-live="polite"></p>' +
    '<button type="button" id="nx" hidden>' + (nomorSoal < KUIS.length - 1 ? "Soal berikutnya" : "Lihat hasil") + '</button>';

  var tombolPilihan = areaKuis.querySelectorAll(".opts button");
  tombolPilihan.forEach(function (tombol) {
    tombol.onclick = function () {
      var dipilih = +tombol.dataset.i, benar = (dipilih === s.jawaban);
      tombolPilihan.forEach(function (t) { t.disabled = true; });
      tombolPilihan[s.jawaban].classList.add("ok");
      if (benar) skor++; else tombol.classList.add("no");
      document.getElementById("fb").textContent = (benar ? "Benar! " : "Belum tepat. ") + s.penjelasan;
      var lanjut = document.getElementById("nx");
      lanjut.hidden = false;
      lanjut.focus();
      lanjut.onclick = function () {
        nomorSoal++;
        if (nomorSoal < KUIS.length) tampilkanSoal(); else tampilkanHasil();
      };
    };
  });
}

function tampilkanHasil() {
  var pesan = skor === KUIS.length ? "Sempurna! Kamu menguasai materi ini."
            : skor >= KUIS.length * 0.6 ? "Bagus! Baca lagi bagian planet yang masih keliru."
            : "Ayo coba lagi setelah menjelajahi peta orbit.";
  areaKuis.innerHTML = '<p class="q">Skor akhir: ' + skor + ' dari ' + KUIS.length + '</p><p>' + pesan + '</p><button type="button" id="rs">Ulangi kuis</button>';
  document.getElementById("rs").onclick = function () { nomorSoal = 0; skor = 0; tampilkanSoal(); };
}

/* ---------- 4b. Tujuan pembelajaran dan alur belajar (data: PETUNJUK di data.js) ---------- */
(function () {
  var P = PETUNJUK;
  document.getElementById("petPengantar").textContent = P.pengantar;
  document.getElementById("petCP").textContent = P.catatanCP;
  document.getElementById("petTujuanJudul").textContent = P.tujuanJudul;

  document.getElementById("petTujuan").innerHTML = P.tujuan.map(function (t) {
    return '<li class="tp-item"><span class="tp-badge">TP ' + t.kode + '</span><span>' + t.teks + '</span></li>';
  }).join("");

  document.getElementById("petAlur").innerHTML = P.alur.map(function (a, i) {
    var kode = a.tp.map(function (k) { return k; }).join(", ");
    return '<li class="langkah"><span class="no" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div class="isi"><h4>' + a.judul + ' <small>' + a.durasi + '</small></h4><p>' + a.isi + '</p>' +
      '<p class="melatih">Melatih TP ' + kode + '</p></div>' +
      '<a class="buka" href="#' + a.id + '">Buka bagian</a></li>';
  }).join("");

  document.getElementById("petTips").innerHTML =
    '<h3>Tips memakai media</h3><ul>' + P.tips.map(function (t) { return '<li>' + t + '</li>'; }).join("") + '</ul>' +
    '<p class="aman">' + P.keselamatan + '</p>';

  // lencana tujuan di judul tiap bagian yang melatihnya
  P.alur.forEach(function (a) {
    var judul = document.querySelector("#" + a.id + " > h2");
    if (judul) judul.insertAdjacentHTML("afterend", '<p class="tp-tag">Melatih TP ' + a.tp.join(", ") + '</p>');
  });
})();

/* ---------- 5. Tampilan awal ---------- */
pilihObjek("bumi");   // panel info menampilkan Bumi
Scene3D.focus(null);  // tetapi kamera memperlihatkan seluruh tata surya
gambarGrafik("diameter");
tampilkanSoal();
