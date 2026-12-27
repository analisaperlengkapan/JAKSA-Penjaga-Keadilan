/* Pemasangan sebagai aplikasi (PWA) dan permainan tanpa internet. Tidak aktif di dalam APK Android dan aplikasi Windows. */
(function () {
  'use strict';
  var ua = navigator.userAgent;
  if (window.JaksaAndroid || /Electron/i.test(ua)) return;
  var ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var terpasang = navigator.standalone === true || (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches));
  var tawaran = null;
  var tombol = document.querySelectorAll('[data-pasang]');

  function kabar(teks) {
    var e;
    try { e = new CustomEvent('jaksa:kabar', { detail: teks }); } catch (x) { return; }
    window.dispatchEvent(e);
  }
  function tampilkan(ya) {
    Array.prototype.forEach.call(tombol, function (b) { b.hidden = !ya; });
  }

  /* ---------- petunjuk untuk peramban yang tidak punya tombol pasang otomatis ---------- */
  var LANGKAH = {
    ios: ['Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas). Di iOS terbaru, tombol itu ada di dalam menu <b>•••</b>.', 'Gulir ke bawah, lalu pilih <b>Tambah ke Layar Utama</b> <i>(Add to Home Screen)</i>.', 'Ketuk <b>Tambah</b>. JAKSA muncul di layar utama seperti aplikasi lain.'],
    android: ['Bila halaman ini terbuka di dalam aplikasi lain, buka dulu di <b>Chrome</b> atau <b>Samsung Internet</b>.', 'Buka menu peramban (<b>⋮</b> atau <b>≡</b>).', 'Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>, lalu setujui.'],
    lain: ['<b>Chrome</b> atau <b>Edge</b>: ketuk ikon pasang di ujung kolom alamat.', '<b>Safari</b> di Mac: menu <b>File</b>, lalu <b>Tambahkan ke Dock</b> <i>(Add to Dock)</i>.']
  };
  function petunjuk() {
    var jenis = ios ? 'ios' : android ? 'android' : 'lain';
    var asal = document.activeElement;
    var tirai = document.createElement('div');
    tirai.className = 'pasang-tirai';
    tirai.innerHTML = '<div class="pasang-kartu" role="dialog" aria-modal="true" aria-labelledby="pasang-judul"><h2 id="pasang-judul">Pasang JAKSA</h2><p>Dibuka dari layar utama, tampil satu layar penuh, dan bisa dimainkan tanpa internet.</p><' +
      (jenis === 'lain' ? 'ul' : 'ol') + '>' + LANGKAH[jenis].map(function (t) { return '<li><span>' + t + '</span></li>'; }).join('') + '</' + (jenis === 'lain' ? 'ul' : 'ol') + '>' +
      (ios ? '<p class="pasang-catatan">Simpanan di Safari tidak ikut pindah ke aplikasi yang terpasang, jadi sebaiknya pasang sebelum mulai bermain.</p>' : '') +
      '<button type="button">Mengerti</button></div>';
    function tutup() {
      document.removeEventListener('keydown', kunci, true);
      if (tirai.parentNode) tirai.parentNode.removeChild(tirai);
      if (asal && asal.focus) asal.focus();
    }
    function kunci(e) {
      if (e.key === 'Escape') { e.stopPropagation(); tutup(); }
      if (e.key === 'Tab') { e.preventDefault(); tirai.querySelector('button').focus(); }
    }
    tirai.addEventListener('click', function (e) { if (e.target === tirai || e.target.tagName === 'BUTTON') tutup(); });
    document.addEventListener('keydown', kunci, true);
    document.body.appendChild(tirai);
    tirai.querySelector('button').focus();
  }

  Array.prototype.forEach.call(tombol, function (b) {
    b.addEventListener('click', function () {
      if (!tawaran) { petunjuk(); return; }
      var t = tawaran;
      tawaran = null; // satu tawaran hanya bisa dipakai sekali
      t.prompt();
      if (t.userChoice) t.userChoice.then(function (p) { if (p.outcome === 'accepted') tampilkan(false); }, function () {});
    });
  });
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    tawaran = e;
    tampilkan(true);
  });
  window.addEventListener('appinstalled', function () {
    tawaran = null;
    tampilkan(false);
    simpanGambar();
  });
  if (!terpasang && (ios || android || document.body.hasAttribute('data-halaman-unduh'))) tampilkan(true);
  if (terpasang) {
    tampilkan(false);
    var unduh = document.getElementById('link-download');
    if (unduh) unduh.hidden = true;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  }

  /* ---------- permainan tanpa internet ---------- */
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  var sebelumnya = navigator.serviceWorker.controller;
  var sibuk = false;

  function tanya(sw, pesan, jawab) {
    var saluran = new MessageChannel();
    saluran.port1.onmessage = function (e) { jawab(e.data); };
    sw.postMessage(pesan, [saluran.port2]);
  }
  // Setelah game dipasang, semua gambar disimpan supaya bab yang belum dibuka pun bisa dimainkan luring.
  function simpanGambar() {
    var hemat = navigator.connection && navigator.connection.saveData;
    if (sibuk || hemat || navigator.onLine === false) return;
    sibuk = true;
    navigator.serviceWorker.ready.then(function (reg) {
      tanya(reg.active, { jenis: 'gambar-kurang' }, function (antre) {
        var total = antre.length;
        var gagal = 0;
        var jalan = 0;
        if (!total) { sibuk = false; return; }
        function lanjut() {
          if (gagal > 5) antre = [];
          if (!antre.length) {
            if (!jalan) { sibuk = false; if (!gagal) kabar('Semua gambar tersimpan. JAKSA kini bisa dimainkan tanpa internet.'); }
            return;
          }
          jalan += 1;
          fetch(antre.shift()).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
            .catch(function () { gagal += 1; }).then(function () { jalan -= 1; lanjut(); });
        }
        for (var i = 0; i < 3; i += 1) lanjut();
      });
    });
  }

  navigator.serviceWorker.addEventListener('controllerchange', function () {
    var sw = navigator.serviceWorker.controller;
    if (sebelumnya && sw) {
      // Halaman selalu diambil dari jaringan lebih dulu, jadi biasanya sudah versi terbaru dan tidak perlu diberi tahu.
      var berkas = Array.prototype.map.call(document.querySelectorAll('script[src*="?v="], link[href*="?v="]'), function (n) { return n.src || n.href; });
      tanya(sw, { jenis: 'cek-versi', berkas: berkas }, function (sama) {
        if (!sama) kabar('Versi baru sudah siap. Buka ulang game untuk memakainya.');
      });
    }
    sebelumnya = sw;
    if (terpasang) simpanGambar();
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      var terakhir = Date.now();
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState !== 'visible' || Date.now() - terakhir < 3600000) return;
        terakhir = Date.now();
        reg.update().catch(function () {});
      });
      if (terpasang && navigator.serviceWorker.controller) setTimeout(simpanGambar, 4000);
    }).catch(function () { /* peramban menolak: game tetap jalan seperti biasa */ });
  });
}());
