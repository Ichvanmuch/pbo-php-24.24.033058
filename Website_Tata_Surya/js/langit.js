/* =====================================================================
   BANNER LANGIT: animasi siang dan malam di bagian atas halaman.
   Mode terang = siang, mode gelap = malam. Saat tombol tema ditekan,
   Matahari terbenam dan Bulan terbit (atau sebaliknya).

   Ingin langit berputar terus tanpa menunggu tombol tema?
   Ubah  siklusOtomatis: true  di KONFIG di bawah.
   Ingin menghapus banner? Hapus <canvas id="langit"> di index.html dan file ini.
   ===================================================================== */
var Langit = (function () {
  var api = { setTema: function () {} };
  var kanvas = document.getElementById("langit");
  if (!kanvas || !kanvas.getContext) return api;

  var KONFIG = {
    siklusOtomatis: false,   // true = langit berganti siang-malam terus-menerus
    detikSehari: 60,         // lama satu hari penuh bila siklusOtomatis aktif
    detikPergantian: 3.2,    // lama animasi saat tombol tema ditekan
    jumlahBintang: 90
  };

  var ctx = kanvas.getContext("2d"), induk = kanvas.parentNode, keterangan = document.getElementById("langitWaktu");
  var W = 0, H = 0, jam = 12, tween = null, tampak = true, labelLama = "";
  var kurangiGerak = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* warna langit menurut jam: [jam, warna atas, warna bawah] */
  var WARNA = [[0, "#050818", "#141a45"], [4.5, "#0b1030", "#222a68"], [5.6, "#2a2f78", "#8a4f8e"], [6.6, "#4a74c9", "#f6a561"],
               [8.5, "#3f89d8", "#97cdf2"], [12, "#2f7fd1", "#7cc4ee"], [16, "#3a82cf", "#9bd0ee"], [17.8, "#4b5eb2", "#f28b54"],
               [19, "#232566", "#8a4a7a"], [20.8, "#0a0e30", "#1a2050"], [24, "#050818", "#141a45"]];

  var bintang = [], awan = [[0.1, 0.28, 1, 7], [0.5, 0.42, 0.8, 4], [0.82, 0.2, 1.2, 5]];
  for (var i = 0; i < KONFIG.jumlahBintang; i++) bintang.push([Math.random(), Math.random() * 0.72, Math.random() * 6]);

  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function campur(a, b, t) {
    a = typeof a === "string" ? rgb(a) : a; b = typeof b === "string" ? rgb(b) : b;
    return "rgb(" + [0, 1, 2].map(function (k) { return Math.round(a[k] + (b[k] - a[k]) * t); }).join(",") + ")";
  }
  function langitPada(x) {
    for (var i = 0; i < WARNA.length - 1; i++) {
      var p = WARNA[i], q = WARNA[i + 1];
      if (x >= p[0] && x <= q[0]) { var t = (x - p[0]) / (q[0] - p[0]); return [campur(p[1], q[1], t), campur(p[2], q[2], t)]; }
    }
    return [WARNA[0][1], WARNA[0][2]];
  }
  /* 1 = gelap penuh, 0 = terang penuh */
  function malam(x) {
    if (x < 4.5 || x >= 20.5) return 1;
    if (x < 6.5) return 1 - (x - 4.5) / 2;
    if (x < 17.5) return 0;
    return (x - 17.5) / 3;
  }

  function ukuran() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = induk.clientWidth; H = induk.clientHeight;
    kanvas.width = W * dpr; kanvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if ("ResizeObserver" in window) new ResizeObserver(ukuran).observe(induk); else window.addEventListener("resize", ukuran);
  ukuran();
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { tampak = e[0].isIntersecting; }).observe(induk);

  function benda(x, besar) {     // posisi Matahari/Bulan pada busur langit; x = jam benda itu
    var e = ((x % 24) - 6) / 12, horizon = H * 0.78;
    // busur dipusatkan ke sisi kanan banner supaya tidak menutupi judul dan teks di kiri
    return { x: W * (0.46 + 0.46 * e), y: horizon - Math.sin(Math.PI * e) * horizon * 0.62, tinggi: Math.sin(Math.PI * e) };
  }

  function gambar(detik) {
    var x = jam % 24, m = malam(x), horizon = H * 0.78, warna = langitPada(x);
    var g = ctx.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, warna[0]); g.addColorStop(1, warna[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // bintang
    bintang.forEach(function (b) {
      var kedip = kurangiGerak ? 0.8 : 0.55 + 0.45 * Math.sin(detik * 2 + b[2]);
      ctx.fillStyle = "rgba(255,255,255," + (m * kedip).toFixed(2) + ")";
      ctx.fillRect(b[0] * W, b[1] * H, 1.7, 1.7);
    });

    // Matahari
    var s = benda(x), t = Math.max(0, Math.min(1, s.tinggi * 2));
    var gs = ctx.createRadialGradient(s.x, s.y, 4, s.x, s.y, 90);
    gs.addColorStop(0, "rgba(255,210,120,.65)"); gs.addColorStop(1, "rgba(255,160,60,0)");
    ctx.fillStyle = gs; ctx.fillRect(s.x - 90, s.y - 90, 180, 180);
    ctx.fillStyle = campur("#ff7a2f", "#fff2a8", t); ctx.beginPath(); ctx.arc(s.x, s.y, 24, 0, 7); ctx.fill();

    // Bulan
    var b = benda(x + 12);
    var gm = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, 60);
    gm.addColorStop(0, "rgba(220,225,255,.3)"); gm.addColorStop(1, "rgba(220,225,255,0)");
    ctx.fillStyle = gm; ctx.fillRect(b.x - 60, b.y - 60, 120, 120);
    ctx.fillStyle = "#eceae0"; ctx.beginPath(); ctx.arc(b.x, b.y, 18, 0, 7); ctx.fill();
    ctx.fillStyle = "rgba(140,136,124,.35)";
    [[-6, -4, 5], [5, 3, 4], [-2, 8, 3]].forEach(function (c) { ctx.beginPath(); ctx.arc(b.x + c[0], b.y + c[1], c[2], 0, 7); ctx.fill(); });

    // awan (hanya terlihat saat terang)
    ctx.fillStyle = "rgba(255,255,255," + (0.6 * (1 - m)).toFixed(2) + ")";
    awan.forEach(function (c) {
      var cx = ((c[0] * W + detik * c[3] * 4) % (W + 240)) - 120, cy = c[1] * H, k = c[2] * 22;
      [[0, 0, 1.6], [1.1, 0.2, 1.2], [-1.1, 0.25, 1.1]].forEach(function (e) {
        ctx.beginPath(); ctx.ellipse(cx + e[0] * k, cy + e[1] * k, k * e[2], k * 0.6, 0, 0, 7); ctx.fill();
      });
    });

    // tanah / perbukitan
    ctx.fillStyle = campur("#0b1124", "#2d6a4a", 1 - m);
    ctx.beginPath(); ctx.moveTo(0, H);
    ctx.lineTo(0, horizon + 8);
    ctx.quadraticCurveTo(W * 0.2, horizon - 14, W * 0.42, horizon + 6);
    ctx.quadraticCurveTo(W * 0.68, horizon + 24, W * 0.85, horizon - 4);
    ctx.quadraticCurveTo(W * 0.95, horizon - 14, W, horizon + 4);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }

  function labelWaktu() {
    var x = jam % 24, nama = x < 4.5 || x >= 19.5 ? "Malam" : x < 6.5 ? "Fajar" : x < 10 ? "Pagi" : x < 15 ? "Siang" : x < 17.5 ? "Sore" : "Senja";
    var jj = Math.floor(x), mm = Math.floor((x - jj) * 60);
    var teks = nama + " · " + (jj < 10 ? "0" : "") + jj + "." + (mm < 10 ? "0" : "") + mm;
    if (teks !== labelLama && keterangan) { keterangan.textContent = teks; labelLama = teks; }
  }

  var lalu = performance.now();
  function lingkar(waktu) {
    var dt = Math.min((waktu - lalu) / 1000, 0.1); lalu = waktu;
    if (tween) {
      tween.t += dt;
      var p = Math.min(1, tween.t / tween.dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      jam = tween.awal + (tween.akhir - tween.awal) * e;
      if (p >= 1) tween = null;
    } else if (KONFIG.siklusOtomatis && !kurangiGerak) {
      jam += dt * 24 / KONFIG.detikSehari;
    }
    if (tampak) { gambar(waktu / 1000); labelWaktu(); }
    requestAnimationFrame(lingkar);
  }
  requestAnimationFrame(lingkar);

  /* tema: "light" -> siang (jam 12), "dark" -> malam (jam 0). Jam selalu maju, jadi
     pergantian selalu melewati senja atau fajar. */
  api.setTema = function (tema, animasi) {
    var target = tema === "dark" ? 0 : 12, sisa = ((target - (jam % 24)) + 24) % 24;
    if (sisa < 0.01) return;
    if (!animasi || kurangiGerak) { jam += sisa; tween = null; }
    else tween = { awal: jam, akhir: jam + sisa, t: 0, dur: KONFIG.detikPergantian };
  };
  return api;
})();
