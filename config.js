// Konfigurasi Global Sistem Manajemen Hotel Bintang 5
window.HOTEL_CONFIG = {
    HOTEL_NAME: "THE GRAND ROYAL YOGYAKARTA",
    HOTEL_TAGLINE: "Five-Star Luxury Hospitality & Resort",
    HOTEL_ADDRESS: "Jl. Malioboro No. 115, Yogyakarta",
    HOTEL_PHONE: "089653135369",
    CURRENCY: "IDR",
    TAX_RATE: 0.11,           // PB1 / PPN 11%
    SERVICE_CHARGE_RATE: 0.10, // Service Charge Hotel Bintang 5 (10%)

    // Kredensial Supabase (Ganti dengan URL & Anon Key project Supabase Anda)
    SUPABASE_URL: "https://mmyjvmlmfljiltunbzpq.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_X6Dhonb5DO_-cYLNLe9DDw_zNWPV7jo",

    // PIN Akses Halaman Direktur / Pemilik (bos.html)
    BOS_ACCESS_PIN: "889900",

    // Mode Demo Otomatis (Jika SUPABASE_URL belum diisi, aplikasi otomatis memakai LocalStorage)
    ENABLE_LOCAL_FALLBACK: true
};
