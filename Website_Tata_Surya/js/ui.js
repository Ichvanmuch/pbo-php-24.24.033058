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
  document.getElementById("ov").onclick = function () { Scene3D.focus(-1); };
})();

/* ---------- 2. Pilih planet + panel info ---------- */
var tombolPlanet = document.getElementById("chips");
var panelInfo = document.getElementById("info");

PLANET.forEach(function (p, i) {
  var tombol = document.createElement("button");
  tombol.type = "button";
  tombol.textContent = p.nama;
  tombol.setAttribute("aria-pressed", "false");
  tombol.onclick = function () { pilihPlanet(i); };
  tombolPlanet.appendChild(tombol);
});

function pilihPlanet(i) {
  var p = PLANET[i];
  Scene3D.focus(i);
  Array.prototype.forEach.call(tombolPlanet.children, function (t, k) {
    t.setAttribute("aria-pressed", k === i ? "true" : "false");
  });
  panelInfo.innerHTML =
    '<div class="dot" style="background:radial-gradient(circle at 32% 30%,' + p.warna + ',' + p.warna + ' 55%,#0006)"></div>' +
    '<div><h3>' + p.nama + '</h3><p class="tag">' + p.kelompok + '</p><p class="fact">' + p.fakta + '</p>' +
    '<dl>' +
      baris("Diameter", p.diameter) + baris("Jarak ke Matahari", p.jarak) +
      baris("Revolusi (1 tahun)", p.revolusi) + baris("Rotasi (1 hari)", p.rotasi) +
      baris("Satelit alami", p.satelit) + baris("Suhu", p.suhu) +
    '</dl></div>';
}
function baris(judul, isi) { return '<div><dt>' + judul + '</dt><dd>' + isi + '</dd></div>'; }

Scene3D.onPick = pilihPlanet;   // ketuk planet di layar 3D = sama dengan menekan tombolnya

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
            : skor >= 3 ? "Bagus! Baca lagi bagian planet yang masih keliru."
            : "Ayo coba lagi setelah menjelajahi peta orbit.";
  areaKuis.innerHTML = '<p class="q">Skor akhir: ' + skor + ' dari ' + KUIS.length + '</p><p>' + pesan + '</p><button type="button" id="rs">Ulangi kuis</button>';
  document.getElementById("rs").onclick = function () { nomorSoal = 0; skor = 0; tampilkanSoal(); };
}

/* ---------- 5. Tampilan awal ---------- */
pilihPlanet(2);       // panel info menampilkan Bumi
Scene3D.focus(-1);    // tetapi kamera memperlihatkan seluruh tata surya
gambarGrafik("diameter");
tampilkanSoal();
