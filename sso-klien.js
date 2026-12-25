/* SSO sisi aplikasi (akademi.donat.id): login dialihkan ke sso.donat.id, token diterima, sesi disimpan di sessionStorage.
   UJI COBA SAJA: token TIDAK bertanda tangan, jadi bisa dipalsukan. Jangan dipakai untuk data sungguhan.
   Login lokal tetap ada di ?auth/login/lokal. Dimuat setelah auth.js dan config.js. */
(function() {
    var S = window.appSso; if (!S) { return; }

    // sesi login hanya hidup selama tab terbuka
    var db = auth.db, get = db.get, set = db.set, del = db.del;
    db.get = function(k, def) {
        if (k !== 'auth_session') { return get(k, def); }
        try { var v = sessionStorage.getItem(db.kunci(k)); return v ? JSON.parse(v) : def; } catch (e) { return def; }
    };
    db.set = function(k, v) {
        if (k !== 'auth_session') { return set(k, v); }
        try { sessionStorage.setItem(db.kunci(k), JSON.stringify(v)); return true; } catch (e) { return false; }
    };
    db.del = function(k) {
        if (k !== 'auth_session') { return del(k); }
        try { sessionStorage.removeItem(db.kunci(k)); } catch (e) {}
    };
    del('auth_session'); // buang sesi lama di localStorage

    // token diambil lalu langsung dihapus dari alamat
    var masuk = /^#sso=([A-Za-z0-9_-]+)$/.exec(location.hash);
    if (masuk) { history.replaceState(null, '', location.pathname + location.search); }

    var gagal = function(pesan) {
        auth.shell('Login SSO gagal', ui.esc(pesan), '<p class="au-links"><a href="?auth/login/1">Coba lagi</a><a href="?auth/login/lokal">Login lokal</a></p>');
    };

    var formLokal = auth.controller.login;
    auth.controller.login = function(param) {
        if (param === 'lokal') { return formLokal(); }
        var state = auth.rand(16);
        try { sessionStorage.setItem('sso.state', state); } catch (e) { return formLokal(); }
        location.replace(S.server + '?auth/login/' + encodeURIComponent(S.slug) + '#state=' + state);
    };

    auth.controller.sso = function() {
        if (auth.session()) { return navigate(auth.rute.setelah); }
        var t, state;
        try {
            state = sessionStorage.getItem('sso.state'); sessionStorage.removeItem('sso.state');
            var b = atob(masuk[1].replace(/-/g, '+').replace(/_/g, '/'));
            t = JSON.parse(new TextDecoder().decode(Uint8Array.from(b, function(c) { return c.charCodeAt(0); })));
        } catch (e) { return gagal('Token tidak ada atau rusak.'); }
        masuk = null;
        if (!state || t.state !== state) { return gagal('Permintaan login tidak cocok.'); }
        if (t.iss !== new URL(S.server).origin || t.aud !== S.app) { return gagal('Token bukan untuk aplikasi ini.'); }
        if (!(t.exp > Date.now())) { return gagal('Token sudah kedaluwarsa.'); }
        var email = String(t.email || '').toLowerCase(), nama = String(t.nama || email);
        var baris = ui.baris(appAkses.tb).filter(function(r) { return String(r[appAkses.email]).toLowerCase() === email; })[0];
        if (!email) { return gagal('Token tanpa email.'); }
        if (baris && baris.status === 'Nonaktif') { return gagal('Akun ini dinonaktifkan.'); }
        // token tidak bertanda tangan: peran istimewa tidak boleh lewat SSO
        if (baris && (S.peranDitolak || []).indexOf(baris[appAkses.peran]) >= 0) { return gagal('Peran ' + baris[appAkses.peran] + ' harus memakai login lokal.'); }
        auth.buatPengguna(nama, email, function() {
            auth.db.set('auth_session', { email: email, name: nama, at: Date.now() });
            navigate(auth.izin('beranda', 'dashboard') ? auth.rute.setelah : auth.rute.beranda);
        });
    };

    // keluar sekaligus mengakhiri sesi SSO, lalu kembali ke aplikasi ini
    auth.logout = function() {
        auth.db.del('auth_session');
        location.assign(S.server + '?logout=' + encodeURIComponent(S.slug));
    };
})();
