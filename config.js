/* =====================================================================
   PUGUH-JOGJA — config.js
   1) MODE LIVE : isi SUPABASE_URL dan SUPABASE_ANON_KEY (Project Settings > API).
   2) MODE DEMO : biarkan kosong -> data tersimpan di browser (localStorage).
   Bagian bawah file ini adalah lapisan data & utilitas bersama
   untuk index.html dan bos.html. (Anon key aman dipublikasikan;
   keamanan data dijaga oleh Row Level Security di scheme.sql.)
   ===================================================================== */
window.PUGUH_CONFIG = {
  APP_NAME: 'PUGUH-JOGJA',
  SUPABASE_URL: 'https://lwfxrsixvrgjvqavymsy.supabase.co',        // contoh: 'https://abcdxyz.supabase.co'
  SUPABASE_ANON_KEY: 'sb_publishable_d-t7yAg1cNelFLvvLRc--Q_EFl2ba0u',   // contoh: 'eyJhbGciOi...'
  EDGE_FUNCTION: 'puguh-api', // nama Edge Function (isi dari index.ts)
  // Akun untuk MODE DEMO saja (tidak dipakai saat LIVE)
  DEMO_USERS: [] // akun demo dihapus: aplikasi memakai akun Supabase (Authentication > Users)
};

/* ===================== LAPISAN DATA BERSAMA ===================== */
(function () {
  'use strict';
  const C = window.PUGUH_CONFIG;
  const live = !!(C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase);
  const sb = live ? window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY) : null;
  // Kunci Supabase sudah diisi tetapi pustaka supabase-js gagal dimuat (internet/CDN diblokir) -> jangan diam-diam masuk mode demo
  if (C.SUPABASE_URL && C.SUPABASE_ANON_KEY && !window.supabase) {
    const warn = () => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#b91c1c;color:#fff;padding:10px 14px;font:600 13px Arial;text-align:center'; d.textContent = 'Pustaka Supabase gagal dimuat (cek internet / blokir CDN jsdelivr). Aplikasi berjalan di MODE DEMO, bukan database Supabase Anda.'; document.body.appendChild(d); };
    if (document.body) warn(); else document.addEventListener('DOMContentLoaded', warn);
  }
  const K = 'puguh_';
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  const ls = {
    get: t => { try { return JSON.parse(localStorage.getItem(K + t)) || []; } catch (e) { return []; } },
    set: (t, v) => localStorage.setItem(K + t, JSON.stringify(v))
  };
  const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 6e4); return z.toISOString().slice(0, 10); };

  const DOC_CSS = '.pgdoc{font-family:Inter,Arial,sans-serif;color:#111;font-size:12px;line-height:1.45}.pgdoc table{width:100%;border-collapse:collapse;margin:8px 0}.pgdoc th,.pgdoc td{border:1px solid #cfd6e6;padding:6px 8px;text-align:left}.pgdoc th{background:#eef2fb}.pgdoc .r{text-align:right}.pgdoc,.pgdoc *{box-sizing:border-box}.pgdoc{overflow-wrap:anywhere}.pgdoc .dh{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;padding-top:2px}.pgdoc .dh>div{min-width:0;flex:1 1 55%}.pgdoc .dh>.r{flex:0 1 40%;text-align:right}.pgdoc table{page-break-inside:auto}.pgdoc tr{page-break-inside:avoid}.pgdoc h2,.pgdoc h3{margin:0 0 4px}.pgdoc hr{border:0;border-top:2px solid #3b5bdb;margin:10px 0}.pgdoc .ft{color:#777;font-size:10px;margin-top:18px}.pgdoc .tot td{font-weight:700;background:#f6f8fd}.pgdoc .big{font-size:18px;font-weight:700}';

  const PG = {
    live, sb, config: C, user: null, iso, uid,
    TABLES: ['company', 'rooms', 'guests', 'reservations', 'transactions', 'rates', 'channels', 'housekeeping', 'employees', 'attendance', 'leaves', 'payroll', 'kpis', 'candidates', 'leads', 'tickets', 'profiles', 'roles', 'audit_logs',
      'branches', 'member_tiers', 'member_program', 'members', 'member_points', 'rewards', 'vouchers', 'member_promos', 'member_messages',
      'channel_mappings', 'channel_ical', 'channel_sync_log'],

    /* ---------- utilitas ---------- */
    today() { return iso(new Date()); },
    addDays(s, n) { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return iso(d); },
    nights(a, b) { return Math.max(0, Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5)); },
    esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    rp(n) { return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID'); },
    short(n) { n = Number(n) || 0; const a = Math.abs(n); return (n < 0 ? '-' : '') + (a >= 1e9 ? +(a / 1e9).toFixed(1) + 'M' : a >= 1e6 ? +(a / 1e6).toFixed(1) + 'jt' : a >= 1e3 ? Math.round(a / 1e3) + 'rb' : Math.round(a)); },
    rpShort(n) { const s = PG.short(n); return s[0] === '-' ? '-Rp ' + s.slice(1) : 'Rp ' + s; },
    fdate(s) { if (!s) return '-'; const d = new Date(String(s).slice(0, 10) + 'T00:00:00'); return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }); },
    months(n) { const d = new Date(); const a = []; for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); a.push(x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0')); } return a; },
    mlabel(k, noYear) { const p = k.split('-'); const m = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][+p[1] - 1]; return noYear ? m : m + " '" + p[0].slice(2); },
    download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); },

    /* ---------- data (Supabase / localStorage) ---------- */
    async list(t) {
      if (live) {
        // Supabase membatasi ~1000 baris per permintaan -> ambil bertahap (paginasi) sampai habis
        const out = [], page = 1000;
        for (let from = 0; from < 200000; from += page) {
          const { data, error } = await sb.from(t).select('*').order('created_at', { ascending: false }).order('id').range(from, from + page - 1);
          if (error) throw error;
          out.push(...(data || []));
          if (!data || data.length < page) break;
        }
        return out;
      }
      return ls.get(t).slice().reverse();
    },
    async insert(t, row) {
      if (live) { const { data, error } = await sb.from(t).insert(row).select().single(); if (error) throw error; return data; }
      const r = { ...row, id: uid(), created_at: new Date().toISOString() }; const a = ls.get(t); a.push(r); ls.set(t, a); return r;
    },
    async update(t, id, patch) {
      if (live) { const { data, error } = await sb.from(t).update(patch).eq('id', id).select().single(); if (error) throw error; return data; }
      const a = ls.get(t); const i = a.findIndex(x => x.id === id); if (i < 0) throw new Error('Data tidak ditemukan');
      a[i] = { ...a[i], ...patch }; ls.set(t, a); return a[i];
    },
    async remove(t, id) {
      if (live) { const { error } = await sb.from(t).delete().eq('id', id); if (error) throw error; return; }
      ls.set(t, ls.get(t).filter(x => x.id !== id));
    },
    async clear(t) {
      if (live) { const { error } = await sb.from(t).delete().not('id', 'is', null); if (error) throw error; return; }
      ls.set(t, []);
    },
    async bulk(t, rows, upsert) {
      if (!rows || !rows.length) return;
      if (live) { for (let i = 0; i < rows.length; i += 400) { const part = rows.slice(i, i + 400); const q = upsert ? sb.from(t).upsert(part) : sb.from(t).insert(part); const { error } = await q; if (error) throw error; } return; }
      const a = ls.get(t); const base = Date.now();
      rows.forEach((r, i) => a.push({ id: uid(), created_at: new Date(base + i).toISOString(), ...r }));
      ls.set(t, a);
    },

    /* ---------- autentikasi ---------- */
    async login(email, pw) {
      email = String(email).trim().toLowerCase();
      if (live) { const { data, error } = await sb.auth.signInWithPassword({ email, password: pw }); if (error) throw error; return PG._profile(data.user); }
      let u = C.DEMO_USERS.find(x => x.email === email && x.password === pw);
      if (!u) { // akun yang dibuat admin di mode demo
        let m = {}; try { m = JSON.parse(localStorage.getItem(K + 'demo_pw')) || {}; } catch (e) { m = {}; }
        const p = ls.get('profiles').find(x => String(x.email).toLowerCase() === email);
        if (p && m[email] && m[email] === pw) { if (p.status === 'Nonaktif') throw new Error('Akun dinonaktifkan. Hubungi admin.'); u = { email, name: p.name, role: p.role }; }
      }
      if (!u) throw new Error(C.DEMO_USERS.length ? 'Email atau kata sandi salah' : 'Aplikasi belum terhubung ke Supabase. Isi SUPABASE_URL dan SUPABASE_ANON_KEY di config.js.');
      const pf = ls.get('profiles').find(x => String(x.email).toLowerCase() === email);
      PG.user = { id: 'demo-' + u.email, email: u.email, name: u.name, role: u.role, branch: (pf && pf.branch) || '' };
      localStorage.setItem(K + 'session', JSON.stringify(PG.user));
      return PG.user;
    },
    async _profile(au) {
      let p = null;
      try { const r = await sb.from('profiles').select('*').eq('id', au.id).maybeSingle(); p = r.data; } catch (e) { /* abaikan */ }
      if (p && p.status === 'Nonaktif') { await sb.auth.signOut(); throw new Error('Akun dinonaktifkan. Hubungi admin.'); }
      PG.user = { id: au.id, email: au.email, name: (p && p.name) || au.email, role: (p && p.role) || 'staf', branch: (p && p.branch) || '' };
      return PG.user;
    },
    // Daftarkan akun login baru TANPA memutus sesi admin & TANPA Edge Function (klien sementara, tanpa simpan sesi)
    async signUpUser(email, pw, name) {
      if (!live) throw new Error('Butuh koneksi Supabase');
      const tmp = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
      const { data, error } = await tmp.auth.signUp({ email, password: pw, options: { data: { name } } });
      if (error) throw error;
      if (!data.user || (data.user.identities && data.user.identities.length === 0)) throw new Error('Email sudah terdaftar di Supabase Authentication');
      return data.user;
    },
    setDemoPw(email, pw) { let m = {}; try { m = JSON.parse(localStorage.getItem(K + 'demo_pw')) || {}; } catch (e) { m = {}; } m[String(email).toLowerCase()] = pw; localStorage.setItem(K + 'demo_pw', JSON.stringify(m)); },
    async restore() {
      if (live) { const { data } = await sb.auth.getSession(); return data.session ? PG._profile(data.session.user) : null; }
      try { PG.user = JSON.parse(localStorage.getItem(K + 'session')); } catch (e) { PG.user = null; }
      return PG.user;
    },
    async logout() { try { if (live) await sb.auth.signOut(); } catch (e) { /* abaikan */ } localStorage.removeItem(K + 'session'); PG.user = null; },
    async log(action, entity, detail) { try { await PG.insert('audit_logs', { user_email: PG.user ? PG.user.email : '-', action, entity, detail: detail || '' }); } catch (e) { /* abaikan */ } },
    async api(action, payload) {
      if (!live) throw new Error('Mode demo: fitur ini membutuhkan Supabase + Edge Function.');
      const s = (await sb.auth.getSession()).data.session;
      const tok = s ? s.access_token : C.SUPABASE_ANON_KEY;
      let r;
      try { r = await fetch(C.SUPABASE_URL + '/functions/v1/' + C.EDGE_FUNCTION, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok, apikey: C.SUPABASE_ANON_KEY },
        body: JSON.stringify({ action, ...(payload || {}) })
      }); } catch (e) { throw new Error('Edge Function "' + C.EDGE_FUNCTION + '" tidak terjangkau. Fitur ini (hapus/undang pengguna, sinkron channel, pembayaran member) butuh index.ts di-deploy: supabase functions deploy puguh-api'); }
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      return j;
    },

    /* ---------- perhitungan keuangan (dipakai Laporan & Bos) ---------- */
    calc(tx, res, rooms, from, to) {
      const inR = d => d >= from && d <= to;
      const t = tx.filter(x => inR(String(x.tx_date).slice(0, 10)));
      const sum = a => a.reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const inc = t.filter(x => x.type === 'Pemasukan'), exp = t.filter(x => x.type === 'Pengeluaran');
      const grp = a => { const m = {}; a.forEach(x => { const k = x.category || 'Lainnya'; m[k] = (m[k] || 0) + (Number(x.amount) || 0); }); return Object.entries(m).sort((p, q) => q[1] - p[1]); };
      const monthly = {};
      t.forEach(x => { const k = String(x.tx_date).slice(0, 7); const m = monthly[k] || (monthly[k] = { income: 0, expense: 0 }); m[x.type === 'Pemasukan' ? 'income' : 'expense'] += Number(x.amount) || 0; });
      const days = PG.nights(from, to) + 1, avail = rooms.length * days, end = PG.addDays(to, 1);
      let sold = 0; const src = {};
      res.forEach(r => {
        if (r.status === 'Check-in' || r.status === 'Check-out') { const a = r.check_in > from ? r.check_in : from, b = r.check_out < end ? r.check_out : end; sold += PG.nights(a, b); }
        if (r.status !== 'Dibatalkan' && inR(r.check_in)) { const k = r.source || 'Langsung'; src[k] = (src[k] || 0) + (Number(r.total) || 0); }
      });
      const roomRev = sum(inc.filter(x => x.category === 'Kamar'));
      return {
        income: sum(inc), expense: sum(exp), profit: sum(inc) - sum(exp),
        incomeBy: grp(inc), expenseBy: grp(exp), monthly, sold, avail,
        occupancy: avail ? sold / avail : 0, adr: sold ? roomRev / sold : 0, revpar: avail ? roomRev / avail : 0,
        roomRev, bySource: Object.entries(src).sort((p, q) => q[1] - p[1]), txCount: t.length
      };
    },

    /* ---------- grafik SVG ---------- */
    smooth(p) {
      if (p.length < 2) return p.length ? 'M' + p[0][0] + ',' + p[0][1] : '';
      let d = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1);
      for (let i = 0; i < p.length - 1; i++) {
        const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
        const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        d += ' C' + c1[0].toFixed(1) + ',' + c1[1].toFixed(1) + ' ' + c2[0].toFixed(1) + ',' + c2[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
      }
      return d;
    },
    lineChart(labels, series) {
      const W = 600, H = 230, L = 44, R = 14, T = 16, B = 28, n = labels.length;
      const all = series.flatMap(s => s.data), mx = Math.max(1, ...all), mn = Math.min(0, ...all), rg = (mx - mn) || 1;
      const X = i => L + (W - L - R) * (n > 1 ? i / (n - 1) : .5), Y = v => T + (H - T - B) * (1 - (v - mn) / rg);
      const id = 'g' + Math.random().toString(36).slice(2, 7), base = Y(Math.max(mn, 0));
      let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block" role="img"><defs>' +
        series.map((q, i) => '<linearGradient id="' + id + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + q.color + '" stop-opacity=".28"/><stop offset="1" stop-color="' + q.color + '" stop-opacity="0"/></linearGradient>').join('') + '</defs>';
      for (let i = 0; i <= 4; i++) { const v = mn + rg * i / 4, y = Y(v); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="#c9d3ea" stroke-dasharray="3 4" stroke-width=".8"/><text x="' + (L - 6) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" fill="#7b86a3">' + PG.short(v) + '</text>'; }
      labels.forEach((l, i) => { s += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="9.5" fill="#7b86a3">' + PG.esc(l) + '</text>'; });
      series.forEach((q, i) => {
        const pts = q.data.map((v, j) => [X(j), Y(v)]), d = PG.smooth(pts);
        s += '<path d="' + d + ' L' + X(n - 1) + ',' + base + ' L' + X(0) + ',' + base + 'Z" fill="url(#' + id + i + ')"/><path d="' + d + '" fill="none" stroke="' + q.color + '" stroke-width="2.2" stroke-linecap="round"/>';
        pts.forEach((p, j) => { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#fff" stroke="' + q.color + '" stroke-width="1.8"><title>' + PG.esc(q.name) + ' ' + PG.esc(labels[j]) + ': ' + (q.fmt || PG.rp)(q.data[j]) + '</title></circle>'; });
      });
      return s + '</svg>';
    },
    barChart(labels, series) {
      const W = 600, H = 230, L = 44, R = 10, T = 14, B = 28, n = labels.length, k = series.length;
      const mx = Math.max(1, ...series.flatMap(s => s.data)), Y = v => T + (H - T - B) * (1 - v / mx), gw = (W - L - R) / n, bw = Math.min(24, gw * .7 / k);
      let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block" role="img">';
      for (let i = 0; i <= 4; i++) { const v = mx * i / 4, y = Y(v); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '" stroke="#c9d3ea" stroke-dasharray="3 4" stroke-width=".8"/><text x="' + (L - 6) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" fill="#7b86a3">' + PG.short(v) + '</text>'; }
      labels.forEach((l, i) => {
        s += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="9.5" fill="#7b86a3">' + PG.esc(l) + '</text>';
        series.forEach((q, j) => { const x = L + gw * i + (gw - bw * k) / 2 + bw * j, y = Y(Math.max(0, q.data[i])); s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + Math.max(0, H - B - y) + '" rx="4" fill="' + q.color + '"><title>' + PG.esc(q.name) + ' ' + PG.esc(l) + ': ' + (q.fmt || PG.rp)(q.data[i]) + '</title></rect>'; });
      });
      return s + '</svg>';
    },

    /* ---------- dokumen: cetak, PDF, kirim WhatsApp ---------- */
    docWrap(co, title, body) {
      co = co || {};
      return '<div class="pgdoc"><div class="dh"><div><h2>' + PG.esc(co.name || C.APP_NAME) + '</h2><div>' + PG.esc(co.address || '') + '<br>' + PG.esc(co.phone || '') + (co.email ? ' · ' + PG.esc(co.email) : '') + '</div></div><div class="r"><h3>' + PG.esc(title) + '</h3><div>Dicetak: ' + new Date().toLocaleString('id-ID') + '</div></div></div><hr>' + body + '<div class="ft">Dokumen ini dihasilkan oleh ' + PG.esc(C.APP_NAME) + '.</div></div>';
    },
    printHtml(title, html) {
      const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(f);
      const d = f.contentWindow.document; d.open();
      d.write('<html><head><title>' + PG.esc(title) + '</title><style>@page{margin:12mm}body{margin:0}' + DOC_CSS + '</style></head><body>' + html + '</body></html>'); d.close();
      setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 3000); }, 350);
    },
    async pdf(title, html, landscape) {
      if (!window.html2pdf) throw new Error('Pustaka PDF belum termuat (cek koneksi internet).');
      const width = landscape ? 1050 : 760;
      // Wadah harus berada di area dokumen (bukan fixed/negatif) agar html2canvas tidak memotong bagian atas (header)
      const w = document.createElement('div');
      w.style.cssText = 'position:absolute;left:0;top:0;z-index:-1;width:' + width + 'px;background:#fff;padding:24px;box-sizing:border-box';
      w.innerHTML = '<style>' + DOC_CSS + '</style>' + html; document.body.appendChild(w);
      const fname = (title || 'dokumen').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') + '.pdf';
      const sx = window.scrollX, sy = window.scrollY; window.scrollTo(0, 0);
      try {
        await new Promise(r => setTimeout(r, 60));
        const blob = await window.html2pdf().set({
          margin: [10, 8, 12, 8], filename: fname, image: { type: 'jpeg', quality: .95 },
          html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0, x: 0, y: 0, windowWidth: width + 48, backgroundColor: '#ffffff' },
          pagebreak: { mode: ['css', 'legacy'], avoid: ['tr', '.dh', 'h2', 'h3'] },
          jsPDF: { unit: 'mm', format: 'a4', orientation: landscape ? 'landscape' : 'portrait' }
        }).from(w).outputPdf('blob');
        return { blob, fname };
      } finally { w.remove(); window.scrollTo(sx, sy); }
    },
    async shareWA(title, html, phone, landscape) {
      const { blob, fname } = await PG.pdf(title, html, landscape);
      const file = new File([blob], fname, { type: 'application/pdf' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title, text: title + ' — ' + C.APP_NAME }); return 'shared'; } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
      }
      PG.download(blob, fname);
      const ph = String(phone || '').replace(/\D/g, '').replace(/^0/, '62');
      window.open('https://wa.me/' + ph + '?text=' + encodeURIComponent('Halo, berikut dokumen "' + title + '" dari ' + C.APP_NAME + '. (File PDF terlampir)'), '_blank');
      return 'wa';
    },
    docDialog(title, html, o) {
      o = o || {};
      if (!document.getElementById('pgdoc-css')) {
        const st = document.createElement('style'); st.id = 'pgdoc-css';
        st.textContent = DOC_CSS + '.pgo{position:fixed;top:0;left:0;right:0;bottom:0;height:100vh;height:100dvh;background:rgba(20,30,60,.5);backdrop-filter:blur(4px);z-index:99999;display:flex;align-items:flex-start;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 10px max(12px,env(safe-area-inset-bottom));overflow:auto;box-sizing:border-box}.pgd{margin:auto;background:#fff;border-radius:18px;max-width:900px;width:100%;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35)}.pgd header{display:flex;gap:8px;align-items:center;padding:12px 16px;border-bottom:1px solid #e6eaf3;flex-wrap:wrap}.pgd header b{flex:1;min-width:150px;font-family:Inter,Arial,sans-serif;color:#1c2340}.pgd .bd{overflow:auto;padding:20px;background:#fff}.pgd .pgb{border:0;border-radius:10px;padding:9px 14px;font:600 13px Inter,Arial,sans-serif;cursor:pointer;background:linear-gradient(135deg,#3b5bdb,#7c5ce0);color:#fff}.pgd .pgb.g{background:#eef1fa;color:#2a3566}.pgd .pgb.w{background:#22a755}.pgd input{border:1px solid #cfd6e6;border-radius:10px;padding:8px 10px;font:13px Inter,Arial,sans-serif;width:150px}@media(max-width:640px){.pgd header{padding:10px 12px;gap:6px}.pgd header b{flex:1 1 100%;min-width:0}.pgd input{flex:1 1 100%;width:auto;min-width:0}.pgd .pgb{flex:1 1 auto;padding:9px 10px}.pgd .bd{padding:14px}.pgdoc table{font-size:11px}.pgdoc .dh{flex-wrap:wrap}.pgdoc .dh>div,.pgdoc .dh>.r{flex:1 1 100%;text-align:left}}';
        document.head.appendChild(st);
      }
      const ov = document.createElement('div'); ov.className = 'pgo';
      ov.innerHTML = '<div class="pgd"><header><b>' + PG.esc(title) + '</b><input placeholder="No. WhatsApp (opsional)" value="' + PG.esc(o.phone || '') + '" inputmode="tel"><button class="pgb g" data-k="p">🖨 Cetak</button><button class="pgb g" data-k="d">⭳ PDF</button><button class="pgb w" data-k="w">WhatsApp</button><button class="pgb g" data-k="x">✕</button></header><div class="bd">' + html + '</div></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', async e => {
        if (e.target === ov) return ov.remove();
        const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
        if (k === 'x') return ov.remove();
        if (k === 'p') return PG.printHtml(title, html);
        const old = b.textContent; b.textContent = 'Memproses…'; b.disabled = true;
        try {
          if (k === 'd') { const r = await PG.pdf(title, html, o.landscape); PG.download(r.blob, r.fname); }
          else { const r = await PG.shareWA(title, html, ov.querySelector('input').value, o.landscape); if (r === 'wa') alert('PDF sudah diunduh. Lampirkan file tersebut pada chat WhatsApp yang terbuka.'); }
        } catch (err) { alert(err.message || err); }
        b.textContent = old; b.disabled = false;
      });
    }
  };
  window.PG = PG;
})();
