/**
 * ==========================================================================
 * SITE CONFIGURATION — Toko Busana Rina (Clothing Shop Config)
 * Customized for a fictional women's clothing shop.
 *
 * Supported tokens in any text or message string:
 *   {name}    -> business.name
 *   {address} -> business.address
 *   {city}    -> business.city
 *   {hours}   -> business.hours
 *   {phone}   -> business.phoneDisplay
 *   {tagline} -> business.tagline
 * ==========================================================================
 */

const SITE_CONFIG = {
  // ------------------------------------------------------------------------
  // 1. BUSINESS INFO (Master Values)
  // Controls: brand name, tagline, logo (leave '' for text initial fallback),
  // address, city, hours, phone, Google Maps link, and year founded.
  // ------------------------------------------------------------------------
  business: {
    name: 'Toko Busana Rina',
    tagline: 'Modis, Nyaman, & Harga Bersahabat.',
    logo: 'images/logo.svg',
    address: 'Jl. Kemang Raya No. 18, Mampang Prapatan, Jakarta Selatan 12730',
    city: 'Kemang, Jakarta Selatan',
    hours: 'Senin – Minggu: 09.00 – 21.00 WIB',
    hoursNote: 'Pengiriman setiap hari & melayani pembelian langsung di butik.',
    openStatusText: 'Buka Hari Ini',
    phoneDisplay: '+62 813-9876-5432',
    phoneLink: '6281398765432',
    mapsLink: 'https://maps.google.com/?q=Kemang+Raya+Jakarta+Selatan',
    yearFounded: 2020
  },

  // ------------------------------------------------------------------------
  // 2. WHATSAPP SETTINGS
  // Controls: the single WhatsApp number and all pre-filled message templates.
  // ------------------------------------------------------------------------
  whatsapp: {
    number: '6281398765432',
    headerButtonText: 'Chat via WhatsApp',
    floatingTooltip: 'Tanya Stok & Pesan via WhatsApp',
    messages: {
      header: '',
      generalOrder: 'Halo {name}, saya mau tanya koleksi baju dan pesan',
      schedulePickup: 'Halo {name}, saya mau janjian ambil pesanan di toko ({address})',
      help: 'Halo {name}, saya butuh bantuan pilih ukuran',
      ctaBanner: 'Halo {name}, ada koleksi terbaru apa hari ini?',
      floatingButton: 'Halo {name}'
    }
  },

  // ------------------------------------------------------------------------
  // 3. SEO & SOCIAL SHARING META TAGS
  // Controls: browser tab title, meta description/keywords, and Open Graph.
  // ------------------------------------------------------------------------
  seo: {
    title: '{name} — Busana Wanita Modis & Terjangkau di {city}',
    description: 'Belanja gamis, kemeja wanita, hijab pashmina, dan celana kulot berkualitas di {name}. Bisa tukar ukuran & kirim seluruh Indonesia.',
    keywords: 'butik wanita, gamis, kemeja wanita, hijab pashmina, celana kulot, {city}, {name}',
    author: '{name}',
    ogTitle: '{name} — {tagline}',
    ogDescription: 'Koleksi busana wanita kekinian dengan bahan adem & jahitan rapi. Pesan mudah via WhatsApp!',
    ogImage: 'images/clothing/hero-clothing.jpg'
  },

  // ------------------------------------------------------------------------
  // 4. NAVIGATION LABELS & ICONS
  // Controls: header/footer nav link text, mobile bottom tab labels, and
  // Material Symbols icon names.
  // ------------------------------------------------------------------------
  labels: {
    nav: {
      services: 'Katalog & Harga',
      howItWorks: 'Cara Pesan',
      gallery: 'Galeri',
      location: 'Lokasi',
      mobileHome: 'Beranda',
      mobileServices: 'Katalog',
      mobileTracking: 'Cara Pesan',
      mobileHelp: 'Bantuan'
    },
    icons: {
      mobileHome: 'storefront',
      mobileServices: 'checkroom',
      mobileTracking: 'shopping_bag',
      mobileHelp: 'support_agent',
      scheduleButton: 'storefront'
    }
  },

  // ------------------------------------------------------------------------
  // 5. HERO SECTION
  // Controls: top badge, main headline, description, CTA labels, trust stats,
  // hero image, and floating image badges.
  // ------------------------------------------------------------------------
  hero: {
    badge: {
      icon: 'checkroom',
      text: 'Koleksi Terbaru Busana Wanita'
    },
    headline: 'Tampil Anggun & Nyaman Setiap Hari bersama',
    headlineHighlight: '{name}',
    description: 'Temukan koleksi busana wanita kekinian dengan bahan premium yang adem, jahitan rapi, dan harga bersahabat. Pesan mudah lewat WhatsApp atau kunjungi butik kami di {city}.',
    primaryCtaText: 'Order via WhatsApp',
    secondaryCtaText: 'Lihat Koleksi & Harga',
    image: 'images/clothing/hero-clothing.jpg',
    imageAlt: 'Koleksi busana wanita {name} tertata rapi di butik',
    trustStats: [
      {
        icon: 'verified',
        colorClass: 'trust-icon--green',
        value: '1,000+',
        label: 'Pelanggan Puas'
      },
      {
        icon: 'star',
        colorClass: 'trust-icon--amber',
        value: '4.8/5',
        label: 'Rating Pelanggan'
      },
      {
        icon: 'swap_horiz',
        colorClass: 'trust-icon--blue',
        value: 'Bisa Tukar',
        label: 'Ukuran (7 Hari)'
      }
    ],
    floatingBadges: [
      {
        type: 'express',
        icon: 'local_offer',
        label: 'Promo Minggu Ini',
        value: 'Diskon s.d. 20%'
      },
      {
        type: 'delivery',
        icon: 'local_shipping',
        label: '',
        value: 'Kirim Seluruh Indonesia'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 6. PRODUCT CATALOG (4 clothing items)
  // Controls: section heading, product cards array, and extra note.
  // ------------------------------------------------------------------------
  services: {
    sectionLabel: 'Katalog Pilihan',
    sectionTitle: 'Koleksi Terlaris & Harga Terbaik',
    sectionDescription: 'Semua produk ready stock dengan pilihan ukuran lengkap (S–XXL). Hubungi {phone} untuk cek ketersediaan warna.',
    items: [
      {
        name: 'Gamis Premium',
        subtitle: 'Potongan flowy elegan berbahan ceruty babydoll lapis furing adem.',
        price: 'Rp 249.000',
        unit: '/ pcs',
        image: 'images/clothing/katalog-gamis-premium.jpg',
        icon: 'styler',
        iconColorClass: 'pricing-icon--amber',
        popular: true,
        popularBadgeText: 'Terlaris',
        features: [
          { icon: 'check_circle', text: 'Bahan Adem & Tidak Menerawang', highlight: true },
          { icon: 'check_circle', text: 'Busui & Wudhu Friendly', highlight: false },
          { icon: 'check_circle', text: 'Tersedia Ukuran S, M, L, XL', highlight: false }
        ],
        ctaText: 'Pesan Gamis Ini',
        whatsappMessage: 'Halo {name}, saya mau pesan Gamis Premium'
      },
      {
        name: 'Kemeja Wanita',
        subtitle: 'Kemeja kasual & kantor berbahan katun rayon premium anti gerah.',
        price: 'Rp 135.000',
        unit: '/ pcs',
        image: 'images/clothing/Katalog-kemeja-wanita.jpg',
        icon: 'checkroom',
        iconColorClass: 'pricing-icon--blue',
        popular: false,
        popularBadgeText: '',
        features: [
          { icon: 'check_circle', text: 'Katun Rayon Lembut & Jatuh', highlight: false },
          { icon: 'check_circle', text: 'Jahitan Rapi Standar Butik', highlight: false },
          { icon: 'check_circle', text: '6 Pilihan Warna Pastel', highlight: false }
        ],
        ctaText: 'Pesan Kemeja Ini',
        whatsappMessage: 'Halo {name}, saya mau pesan Kemeja Wanita'
      },
      {
        name: 'Hijab Pashmina',
        subtitle: 'Pashmina silk & ceruty mudah dibentuk, tegak di dahi, tanpa ribet.',
        price: 'Rp 55.000',
        unit: '/ pcs',
        image: 'images/clothing/katalog-jilbab-pasmina.jpg',
        icon: 'auto_awesome',
        iconColorClass: 'pricing-icon--gray',
        popular: false,
        popularBadgeText: '',
        features: [
          { icon: 'check_circle', text: 'Ukuran Panjang 180 × 75 cm', highlight: false },
          { icon: 'check_circle', text: 'Finishing Jahit Tepi Rapi', highlight: false },
          { icon: 'check_circle', text: 'Ringan & Nyaman Dipakai Seharian', highlight: false }
        ],
        ctaText: 'Pesan Hijab Ini',
        whatsappMessage: 'Halo {name}, saya mau pesan Hijab Pashmina'
      },
      {
        name: 'Celana Kulot',
        subtitle: 'Kulot high-waist berbahan scuba & linen blend yang nyaman bergerak.',
        price: 'Rp 145.000',
        unit: '/ pcs',
        image: 'images/clothing/katalog-celana-kulot.jpg',
        icon: 'apparel',
        iconColorClass: 'pricing-icon--blue',
        popular: false,
        popularBadgeText: '',
        features: [
          { icon: 'check_circle', text: 'Pinggang Karet Elastis Nyaman', highlight: false },
          { icon: 'check_circle', text: 'Saku Kanan & Kiri Fungsional', highlight: false },
          { icon: 'check_circle', text: 'Tersedia Ukuran M hingga XXL', highlight: false }
        ],
        ctaText: 'Pesan Kulot Ini',
        whatsappMessage: 'Halo {name}, saya mau pesan Celana Kulot'
      }
    ],
    extraNote: 'Pembelian grosir atau seragam keluarga minimal 6 pcs dapatkan harga spesial! Hubungi {phone}.'
  },

  // ------------------------------------------------------------------------
  // 7. HOW TO ORDER STEPS
  // ------------------------------------------------------------------------
  howItWorks: {
    sectionLabel: 'Cara Belanja',
    sectionTitle: '3 Langkah Mudah Pesan Baju',
    sectionDescription: 'Belanja praktis dari rumah, cukup pilih model dan kami kirim langsung ke alamat Anda.',
    steps: [
      {
        title: 'Pilih Model & Ukuran',
        description: 'Tentukan busana favorit Anda dari katalog {name} dan sesuaikan ukuran (S–XXL).',
        icon: 'checkroom',
        tagText: 'Panduan Ukuran Lengkap',
        tagColorClass: 'step-tag--blue'
      },
      {
        title: 'Konfirmasi & Bayar via WhatsApp',
        description: 'Chat admin kami di {phone} untuk cek stok warna, lalu selesaikan pembayaran via transfer atau QRIS.',
        icon: 'chat',
        tagText: 'Admin Fast Response',
        tagColorClass: 'step-tag--green'
      },
      {
        title: 'Terima di Rumah atau Ambil di Toko',
        description: 'Paket dikirim rapi via kurir ke rumah Anda, atau ambil langsung di {address} ({hours}).',
        icon: 'local_shipping',
        tagText: 'Garansi Tukar Ukuran',
        tagColorClass: 'step-tag--green'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 8. PHOTO GALLERY
  // ------------------------------------------------------------------------
  gallery: {
    sectionLabel: 'Galeri Butik',
    sectionTitle: 'Kualitas Bahan & Jahitan Pilihan',
    sectionDescription: 'Setiap koleksi {name} dipilih dengan cermat agar nyaman dipakai untuk acara santai maupun formal.',
    items: [
      {
        image: 'images/clothing/galery-1-koleksi-gamis.jpg',
        alt: 'Koleksi gamis dan atasan wanita terlipat rapi di {name}',
        title: 'Koleksi Gamis & Dress',
        caption: 'Beragam model anggun dengan bahan jatuh dan tidak menerawang.'
      },
      {
        image: 'images/clothing/galery-2-butik-nyaman.jpg',
        alt: 'Suasana interior butik {name} di {city}',
        title: 'Butik Nyaman & Rapi',
        caption: 'Kunjungi langsung butik kami di {city} untuk mencoba ukuran.'
      },
      {
        image: 'images/clothing/galery-3-qualiry-control.jpg',
        alt: 'Proses pengecekan kualitas jahitan di {name}',
        title: 'Quality Control Ketat',
        caption: 'Setiap pakaian diperiksa kerapian jahitan dan kebersihannya sebelum dikirim.'
      },
      {
        image: 'images/clothing/galery-4-pilihan-warna.jpg',
        alt: 'Pilihan warna hijab pashmina dan kemeja di {name}',
        title: 'Pilihan Warna Lengkap',
        caption: 'Mulai dari warna netral, earth tone, hingga pastel yang mudah dipadukan.'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 9. LOCATION & STORE DETAILS
  // ------------------------------------------------------------------------
  location: {
    mapImage: 'images/map-placeholder.svg',
    mapAlt: 'Peta lokasi {name} di {city}',
    pinTitle: 'Butik {name}',
    pinSubtitle: '{city}',
    radiusText: 'Bisa kirim instan (GoSend/Grab) area Jabodetabek',
    mapsLinkText: 'Buka di Google Maps',
    detailsTitle: 'Kunjungi Butik Kami',
    addressLabel: 'Alamat Butik',
    hoursLabel: 'Jam Buka',
    phoneLabel: 'Admin & Pemesanan',
    phoneSuffix: '(WhatsApp & Telepon)',
    scheduleButtonText: 'Janjian Ambil Pesanan di Toko'
  },

  // ------------------------------------------------------------------------
  // 10. CTA BANNER
  // ------------------------------------------------------------------------
  ctaBanner: {
    heading: 'Bingung Padu Padan Outfit Hari Ini?',
    text: 'Konsultasikan ukuran dan pilihan warna dengan tim {name} sekarang juga. Kami siap membantu!',
    buttonText: 'Chat Admin via WhatsApp'
  },

  // ------------------------------------------------------------------------
  // 11. SOCIAL LINKS
  // ------------------------------------------------------------------------
  social: {
    instagram: 'https://instagram.com/tokobusana.rina',
    facebook: '',
    tiktok: ''
  },

  // ------------------------------------------------------------------------
  // 12. THEME (WARM MAROON & SOFT GOLD)
  // ------------------------------------------------------------------------
  theme: {
    primary: '#7f1d1d',          // Deep Maroon
    primaryContainer: '#991b1b', // Rich Crimson Maroon
    primaryFixed: '#fee2e2',     // Soft Rose Blush (replaces pale blue)
    primaryFixedDim: '#fecaca',  // Warm Rose Dim (replaces lavender)
    onPrimaryFixed: '#450a0a',   // Deep Maroon Text
    secondary: '#15803d',        // Classic WhatsApp-friendly Green
    accent: '#fde68a',           // Soft Gold
    onAccent: '#78350f',         // Warm Amber-Brown Text
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
  }
};
