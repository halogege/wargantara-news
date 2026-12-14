/* WANTARA: identitas pembaca (cookie wg-reader) dan tema terang/gelap. */
(function () {
  var COOKIE = 'wg-reader';
  var LABEL = { manusia: 'Manusia', perbatasan: 'Perbatasan', entitas: 'Entitas' };
  var root = document.documentElement;

  function getRole() {
    var m = document.cookie.match(/(?:^|;\s*)wg-reader=([^;]+)/);
    if (m && LABEL[m[1]]) return m[1];
    try { var v = localStorage.getItem(COOKIE); if (LABEL[v]) return v; } catch (e) {}
    return null;
  }
  function saveRole(r) {
    var exp = new Date(); exp.setFullYear(exp.getFullYear() + 1);
    document.cookie = COOKIE + '=' + r + '; expires=' + exp.toUTCString() + '; path=/; SameSite=Lax';
    try { localStorage.setItem(COOKIE, r); } catch (e) {}
  }

  var who = document.getElementById('who');
  var dlg = document.getElementById('who-dlg');

  function render(role) {
    // CSS di style.css membuka/menutup rubrik Gaib berdasarkan atribut ini.
    root.setAttribute('data-role', role);
    root.removeAttribute('data-role-unset');
    who.innerHTML = '<span class="pre">Membaca sebagai: </span>' + LABEL[role];
  }
  function ask(first) {
    dlg.dataset.first = first ? '1' : '';
    if (!dlg.open) dlg.showModal();
  }

  dlg.addEventListener('cancel', function (e) { if (dlg.dataset.first) e.preventDefault(); });
  dlg.querySelectorAll('[data-role]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = b.getAttribute('data-role');
      saveRole(r); render(r); dlg.dataset.first = ''; dlg.close();
    });
  });
  who.addEventListener('click', function () { ask(false); });
  document.querySelectorAll('[data-open-identity]').forEach(function (b) {
    b.addEventListener('click', function () { ask(false); });
  });

  var role = getRole();
  if (role) { render(role); }
  else { render('manusia'); who.textContent = 'Identitas'; ask(true); }

  // Tema
  var th = document.getElementById('theme');
  function themeLabel() { th.textContent = root.getAttribute('data-theme') === 'dark' ? 'Day Mode' : 'Night Mode'; }
  themeLabel();
  th.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('wg-theme', next); } catch (e) {}
    themeLabel();
  });

  // Tanggal hari ini, diperbarui di browser (halaman statis hanya tahu tanggal build)
  try {
    var t = document.getElementById('tgl');
    if (t) t.textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) {}
})();
