/* =====================================================================
   TOMBOL MODE TERANG / GELAP
   - Pilihan disimpan di browser (localStorage) dan diterapkan lagi saat halaman dibuka.
   - Kalau belum pernah memilih, mengikuti pengaturan perangkat.
   - Warna ada di variabel CSS (css/style.css); banner langit mengikuti lewat Langit.setTema().
   ===================================================================== */
var Tema = (function () {
  var KUNCI = "tema-tata-surya", akar = document.documentElement, tombol = document.getElementById("temaBtn");

  function dariPerangkat() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function sekarang() { return akar.getAttribute("data-theme") || dariPerangkat(); }

  function terapkan(tema, animasi, simpan) {
    akar.setAttribute("data-theme", tema);
    if (simpan) { try { localStorage.setItem(KUNCI, tema); } catch (e) {} }
    if (tombol) {
      var gelap = tema === "dark";
      tombol.textContent = gelap ? "☀️" : "🌙";
      tombol.setAttribute("aria-label", gelap ? "Ganti ke mode terang" : "Ganti ke mode gelap");
      tombol.title = gelap ? "Mode terang" : "Mode gelap";
    }
    Langit.setTema(tema, animasi);
  }

  if (tombol) tombol.onclick = function () { terapkan(sekarang() === "dark" ? "light" : "dark", true, true); };
  terapkan(sekarang(), false, false);
  return { terapkan: terapkan };
})();
