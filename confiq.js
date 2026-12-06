// ============================================================================
// PUGUH-JOGJA — KONFIGURASI
// ============================================================================
// CARA MENGISI:
//   1. Supabase Dashboard → Settings → API
//   2. Copy "Project URL" → SUPABASE_URL
//   3. Copy "anon public" → SUPABASE_ANON_KEY
//   4. Save, hard refresh (Ctrl+Shift+R)
// ============================================================================

window.PUGUH_CONFIG = {
  SUPABASE_URL: 'https://pstujcgdqotbicclnaub.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_86T_FoKCLDmpyizDJZGqZw_BjtWNA1j',
  APP_NAME: 'PUGUH-JOGJA',
  HOTEL_NAME: 'Puguh Jogja Resort',
  HOTEL_LOCATION: 'Yogyakarta'
};

// Validasi diri — log warning ke console jika masih placeholder
(function validateSelf() {
  const c = window.PUGUH_CONFIG;
  const issues = [];
  if(!c || typeof c !== 'object') { issues.push('window.PUGUH_CONFIG tidak terdefinisi'); }
  else {
    if(!c.SUPABASE_URL || c.SUPABASE_URL.includes('YOUR-PROJECT')) issues.push('SUPABASE_URL masih placeholder');
    if(!c.SUPABASE_ANON_KEY || c.SUPABASE_ANON_KEY === 'YOUR-ANON-KEY') issues.push('SUPABASE_ANON_KEY masih placeholder');
  }
  if(issues.length) {
    console.error('%c[PUGUH-JOGJA config.js] ISI DULU FILE INI:', 'color:#dc2626;font-weight:bold;font-size:14px');
    issues.forEach(i => console.error('  • ' + i));
  } else {
    console.log('%c[PUGUH-JOGJA config.js] OK', 'color:#059669;font-weight:bold');
  }
})();
