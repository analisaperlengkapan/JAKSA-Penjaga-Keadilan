/* Profil pemain lokal JAKSA: progres tiap orang disimpan terpisah di browser. */
(function () {
  'use strict';

  var STORE_KEY = 'jaksa.profiles.v1';
  var LEGACY_KEYS = ['jaksa.vn.v2', 'jaksa.v1'];
  var memory = null;
  var switching = false;

  function now() { return Date.now(); }
  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function cleanName(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, 24);
  }
  function readStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return memory;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.profiles)) return memory;
      var profiles = parsed.profiles.filter(function (profile) {
        return profile && typeof profile.id === 'string' && profile.id && typeof profile.name === 'string';
      }).map(function (profile) {
        return { id: profile.id, name: cleanName(profile.name) || 'Pemain', createdAt: profile.createdAt || now() };
      });
      if (!profiles.length) return memory;
      var activeId = profiles.some(function (profile) { return profile.id === parsed.activeId; }) ? parsed.activeId : profiles[0].id;
      return { activeId: activeId, profiles: profiles };
    } catch (e) {
      return memory;
    }
  }
  function writeStore(store) {
    memory = store;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* penyimpanan bisa diblokir */ }
  }
  function migrateLegacy(id) {
    LEGACY_KEYS.forEach(function (base) {
      try {
        var value = localStorage.getItem(base);
        if (value == null) return;
        var target = base + '.profile.' + id;
        if (localStorage.getItem(target) == null) localStorage.setItem(target, value);
        localStorage.removeItem(base);
      } catch (e) { /* abaikan */ }
    });
  }
  function ensure() {
    var store = readStore();
    if (store) return store;
    var id = makeId();
    store = { activeId: id, profiles: [{ id: id, name: 'Tamu', createdAt: now() }] };
    writeStore(store);
    migrateLegacy(id);
    return store;
  }
  function active() {
    var store = ensure();
    return store.profiles.filter(function (profile) { return profile.id === store.activeId; })[0] || store.profiles[0];
  }
  function list() { return ensure().profiles.slice(); }
  function storageKey(base) { return base + '.profile.' + ensure().activeId; }
  function create(name) {
    var clean = cleanName(name);
    if (!clean) return { ok: false, error: 'Nama profil tidak boleh kosong.' };
    var store = ensure();
    var duplicate = store.profiles.some(function (profile) { return profile.name.toLowerCase() === clean.toLowerCase(); });
    if (duplicate) return { ok: false, error: 'Nama profil sudah dipakai. Pilih nama lain.' };
    var profile = { id: makeId(), name: clean, createdAt: now() };
    store.profiles.push(profile);
    store.activeId = profile.id;
    switching = true;
    writeStore(store);
    return { ok: true, profile: profile };
  }
  function select(id) {
    var store = ensure();
    if (!store.profiles.some(function (profile) { return profile.id === id; })) return false;
    if (store.activeId === id) return true;
    store.activeId = id;
    switching = true;
    writeStore(store);
    return true;
  }
  function remove(id) {
    var store = ensure();
    if (store.profiles.length <= 1) return { ok: false, error: 'Minimal satu profil harus tetap ada.' };
    var target = store.profiles.filter(function (profile) { return profile.id === id; })[0];
    if (!target) return { ok: false, error: 'Profil tidak ditemukan.' };
    var wasActive = store.activeId === id;
    store.profiles = store.profiles.filter(function (profile) { return profile.id !== id; });
    if (wasActive) {
      store.activeId = store.profiles[0].id;
      switching = true;
    }
    writeStore(store);
    try {
      var suffix = '.profile.' + id;
      for (var i = localStorage.length - 1; i >= 0; i -= 1) {
        var key = localStorage.key(i);
        if (key && key.slice(-suffix.length) === suffix) localStorage.removeItem(key);
      }
    } catch (e) { /* abaikan */ }
    return { ok: true, activeId: store.activeId };
  }

  var button = null;
  var modal = null;
  var listEl = null;
  var formEl = null;
  var inputEl = null;
  var errorEl = null;
  var closeEl = null;

  function updateButton() {
    if (!button) return;
    var name = active().name;
    var label = button.querySelector('[data-profile-name]');
    if (label) label.textContent = name;
    button.setAttribute('aria-label', 'Profil pemain: ' + name + '. Ganti profil');
  }

  function ensureModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'jaksa-profile-modal';
    modal.id = 'jaksa-profile-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="jaksa-profile-card" role="dialog" aria-modal="true" aria-labelledby="jaksa-profile-title" tabindex="-1">' +
        '<div class="jaksa-profile-head">' +
          '<div><p class="jaksa-profile-kicker">Progres terpisah</p><h2 id="jaksa-profile-title">Profil Pemain</h2></div>' +
          '<button class="jaksa-profile-close" type="button" aria-label="Tutup">×</button>' +
        '</div>' +
        '<p class="jaksa-profile-lede">Setiap profil menyimpan progresnya sendiri di browser ini. Cocok saat satu perangkat dipakai bergantian.</p>' +
        '<div class="jaksa-profile-list" id="jaksa-profile-list"></div>' +
        '<form class="jaksa-profile-form" id="jaksa-profile-form">' +
          '<label for="jaksa-profile-input">Buat profil baru</label>' +
          '<div class="jaksa-profile-form-row">' +
            '<input id="jaksa-profile-input" maxlength="24" autocomplete="off" placeholder="Nama pemain" required>' +
            '<button class="jaksa-profile-submit" type="submit">Buat</button>' +
          '</div>' +
          '<p class="jaksa-profile-error" id="jaksa-profile-error" role="alert" hidden></p>' +
        '</form>' +
        '<p class="jaksa-profile-note">Progres disimpan di localStorage browser, bukan cookie. Data tetap hanya ada di perangkat ini.</p>' +
      '</div>';
    document.body.appendChild(modal);
    listEl = modal.querySelector('#jaksa-profile-list');
    formEl = modal.querySelector('#jaksa-profile-form');
    inputEl = modal.querySelector('#jaksa-profile-input');
    errorEl = modal.querySelector('#jaksa-profile-error');
    closeEl = modal.querySelector('.jaksa-profile-close');
    closeEl.addEventListener('click', close);
    modal.addEventListener('click', function (event) { if (event.target === modal) close(); });
    formEl.addEventListener('submit', function (event) {
      event.preventDefault();
      var result = create(inputEl.value);
      if (!result.ok) {
        errorEl.textContent = result.error;
        errorEl.hidden = false;
        inputEl.focus();
        return;
      }
      window.location.reload();
    });
    listEl.addEventListener('click', function (event) {
      var deleteButton = event.target.closest('[data-profile-delete]');
      if (deleteButton) {
        var deleteId = deleteButton.getAttribute('data-profile-delete');
        var profile = list().filter(function (item) { return item.id === deleteId; })[0];
        if (!profile) return;
        if (!window.confirm('Hapus profil "' + profile.name + '"? Progres profil ini akan hilang.')) return;
        var wasActive = active().id === deleteId;
        var result = remove(deleteId);
        if (!result.ok) {
          errorEl.textContent = result.error;
          errorEl.hidden = false;
          return;
        }
        if (wasActive) window.location.reload();
        else { renderList(); updateButton(); }
        return;
      }
      var selectButton = event.target.closest('[data-profile-id]');
      if (!selectButton) return;
      var id = selectButton.getAttribute('data-profile-id');
      if (active().id === id) { close(); return; }
      if (select(id)) window.location.reload();
    });
    modal.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { event.preventDefault(); close(); }
    });
  }

  function renderList() {
    ensureModal();
    listEl.innerHTML = '';
    var current = active();
    list().forEach(function (profile) {
      var row = document.createElement('div');
      row.className = 'jaksa-profile-row' + (profile.id === current.id ? ' is-active' : '');

      var selectButton = document.createElement('button');
      selectButton.type = 'button';
      selectButton.className = 'jaksa-profile-select';
      selectButton.setAttribute('data-profile-id', profile.id);

      var avatar = document.createElement('span');
      avatar.className = 'jaksa-profile-avatar';
      avatar.textContent = profile.name.charAt(0).toUpperCase();
      var meta = document.createElement('span');
      meta.className = 'jaksa-profile-meta';
      var name = document.createElement('strong');
      name.textContent = profile.name;
      var status = document.createElement('small');
      status.textContent = profile.id === current.id ? 'Profil aktif' : 'Pilih profil ini';
      meta.appendChild(name);
      meta.appendChild(status);
      var mark = document.createElement('span');
      mark.className = 'jaksa-profile-status';
      mark.textContent = profile.id === current.id ? '✓' : '→';
      selectButton.appendChild(avatar);
      selectButton.appendChild(meta);
      selectButton.appendChild(mark);
      row.appendChild(selectButton);

      if (list().length > 1) {
        var deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'jaksa-profile-delete';
        deleteButton.setAttribute('data-profile-delete', profile.id);
        deleteButton.setAttribute('aria-label', 'Hapus profil ' + profile.name);
        deleteButton.textContent = '×';
        row.appendChild(deleteButton);
      }
      listEl.appendChild(row);
    });
  }

  function open() {
    ensureModal();
    renderList();
    errorEl.hidden = true;
    inputEl.value = '';
    modal.hidden = false;
    document.body.classList.add('jaksa-profile-open');
    modal.querySelector('.jaksa-profile-card').focus();
  }
  function close() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('jaksa-profile-open');
    if (button) button.focus();
  }
  function mount(slotId) {
    var slot = document.getElementById(slotId);
    if (!slot || slot.getAttribute('data-profile-mounted') === 'true') return;
    slot.setAttribute('data-profile-mounted', 'true');
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'jaksa-profile-button';
    button.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.4 3.1-5.4 7-5.4s7 2 7 5.4"/>' +
      '</svg>' +
      '<span class="jaksa-profile-button-text"><small>Profil</small><strong data-profile-name></strong></span>' +
      '<span class="jaksa-profile-caret">Ganti</span>';
    button.addEventListener('click', open);
    slot.appendChild(button);
    updateButton();
    ensureModal();
    window.addEventListener('storage', function (event) {
      if (event.key === STORE_KEY) updateButton();
    });
  }
  function autoMount() {
    ['vn-profile-slot', 'classic-profile-slot'].forEach(function (slotId) {
      if (document.getElementById(slotId)) mount(slotId);
    });
  }

  window.JaksaProfiles = {
    ensure: ensure,
    active: active,
    list: list,
    create: create,
    select: select,
    remove: remove,
    storageKey: storageKey,
    isSwitching: function () { return switching; },
    mount: mount,
    open: open,
    close: close
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount);
  else autoMount();
}());
