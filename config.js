/**
 * ==========================================================================
 * SITE CONFIGURATION — Single Source of Truth
 * Edit this file to customize the landing page for any business.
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
    name: 'Laundry Maqil',
    tagline: 'Fast, fresh, and reliable garment care.',
    logo: 'images/laundry/logo.svg',
    address: 'Jl. Melati Raya No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12150',
    city: 'Tamalate 4, Sulawesi Selatan',
    hours: 'Senin – Minggu: 07.00 – 21.00 WIB',
    hoursNote: 'Layanan jemput pakaian aktif setiap jam kerja.',
    openStatusText: 'Buka Hari Ini',
    phoneDisplay: '+62 88705917045',
    phoneLink: '6288705917045', // Digits only for tel: links
    mapsLink: 'https://maps.google.com/?q=Tamalate+4+Sulawesi+Selatan',
    yearFounded: 2026
  },

  // ------------------------------------------------------------------------
  // 2. WHATSAPP SETTINGS
  // Controls: the single WhatsApp number and all pre-filled message
  // templates used across buttons on the page.
  // ------------------------------------------------------------------------
  whatsapp: {
    number: '6288705917045', // Digits only (no + or spaces)
    headerButtonText: 'Chat via WhatsApp',
    floatingTooltip: 'Pesan Cepat via WhatsApp',
    messages: {
      header: '', // Empty string = open chat without pre-filled text
      generalOrder: 'Halo {name}, saya mau order laundry',
      schedulePickup: 'Halo {name}, mohon jadwalkan penjemputan',
      help: 'Halo {name}, saya butuh bantuan',
      ctaBanner: 'Halo {name}, saya butuh jemput cucian segera',
      floatingButton: 'Halo {name}'
    }
  },

  // ------------------------------------------------------------------------
  // 3. SEO & SOCIAL SHARING META TAGS
  // Controls: browser tab title, meta description/keywords, and Open Graph.
  // ------------------------------------------------------------------------
  seo: {
    title: '{name} — Layanan Cuci Kiloan & Setrika Antar Jemput Gratis',
    description: 'Layanan laundry cuci kiloan dan satuan higienis dari {name} dengan gratis antar-jemput. 1 mesin 1 pelanggan, deterjen ramah lingkungan, dan garansi tepat waktu.',
    keywords: 'laundry, cuci kiloan, setrika, antar jemput, {city}, {name}',
    author: '{name}',
    ogTitle: '{name} — Pakaian Bersih, Wangi, & Rapi Tepat Waktu',
    ogDescription: 'Layanan cuci kiloan higienis dengan gratis antar-jemput. Order via WhatsApp sekarang!',
    ogImage: 'images/laundry/hero-laundry.jpg'
  },

  // ------------------------------------------------------------------------
  // 4. NAVIGATION LABELS & ICONS
  // Controls: header/footer nav link text, mobile bottom tab labels, and
  // Material Symbols icon names so any business type fits naturally.
  // ------------------------------------------------------------------------
  labels: {
    nav: {
      services: 'Services & Pricing',
      howItWorks: 'How to Order',
      gallery: 'Gallery',
      location: 'Location',
      mobileHome: 'Home',
      mobileServices: 'Services',
      mobileTracking: 'Tracking',
      mobileHelp: 'Help'
    },
    icons: {
      mobileHome: 'local_laundry_service',
      mobileServices: 'dry_cleaning',
      mobileTracking: 'track_changes',
      mobileHelp: 'support_agent',
      scheduleButton: 'local_shipping'
    }
  },

  // ------------------------------------------------------------------------
  // 5. HERO SECTION
  // Controls: top badge, main headline, description, CTA labels, trust stats,
  // hero image, and floating image badges.
  // ------------------------------------------------------------------------
  hero: {
    badge: {
      icon: 'local_laundry_service',
      text: 'Layanan Laundry No. 1 Pilihan Keluarga'
    },
    headline: 'Pakaian Bersih, Wangi, & Rapi',
    headlineHighlight: 'Tepat Waktu',
    description: 'Layanan cuci kiloan dan satuan higienis dengan gratis antar-jemput langsung ke rumah Anda. 1 mesin 1 pelanggan, deterjen ramah lingkungan, dan jaminan garansi tepat waktu.',
    primaryCtaText: 'Order via WhatsApp',
    secondaryCtaText: 'Lihat Daftar Harga',
    image: 'images/laundry/hero-laundry.jpg',
    imageAlt: 'Tumpukan cucian bersih {name} terlipat rapi di meja kayu dengan tanaman hijau dan mesin cuci modern di latar belakang',
    trustStats: [
      {
        icon: 'verified',
        colorClass: 'trust-icon--green',
        value: '5,000+ Kg',
        label: 'Dicuci / Bulan'
      },
      {
        icon: 'star',
        colorClass: 'trust-icon--amber',
        value: '4.9/5',
        label: 'Rating Google'
      },
      {
        icon: 'security',
        colorClass: 'trust-icon--blue',
        value: 'Garansi',
        label: 'Cuci Ulang'
      }
    ],
    floatingBadges: [
      {
        type: 'express',
        icon: 'bolt',
        label: 'Layanan Kilat',
        value: 'Siap dalam 6 Jam'
      },
      {
        type: 'delivery',
        icon: 'local_shipping',
        label: '',
        value: 'Gratis Jemput & Antar'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 6. SERVICES & PRICING
  // Controls: section heading, pricing cards array, and the extra note.
  // Optional "image" field shows a photo at the top of the card when set.
  // ------------------------------------------------------------------------
  services: {
    sectionLabel: 'Daftar Paket',
    sectionTitle: 'Pilihan Layanan & Harga Terjangkau',
    sectionDescription: 'Harga transparan per kilogram, tanpa biaya tersembunyi, dan sudah termasuk gratis antar-jemput area sekitar Anda.',
    items: [
      {
        name: 'Cuci Komplit Reguler',
        subtitle: 'Pilihan cerdas pakaian harian keluarga bersih paripurna.',
        price: 'Rp 8.000',
        unit: '/ kg',
        image: '', // Leave empty to show icon box instead of photo
        icon: 'water_drop',
        iconColorClass: 'pricing-icon--blue',
        popular: false,
        popularBadgeText: '',
        features: [
          { icon: 'check_circle', text: 'Cuci + Kering Putar 100%', highlight: false },
          { icon: 'check_circle', text: 'Setrika Uap Presisi Anti Kusut', highlight: false },
          { icon: 'check_circle', text: 'Parfum Floral & Lipat Rapi', highlight: false },
          { icon: 'check_circle', text: 'Estimasi Selesai 2 Hari', highlight: false }
        ],
        ctaText: 'Order Layanan Ini',
        whatsappMessage: 'Halo {name}, saya mau order Cuci Komplit Reguler'
      },
      {
        name: 'Cuci Kilat Express',
        subtitle: 'Saat darurat atau butuh pakaian bersih instan di hari yang sama.',
        price: 'Rp 12.000',
        unit: '/ kg',
        image: '',
        icon: 'electric_bolt',
        iconColorClass: 'pricing-icon--amber',
        popular: true,
        popularBadgeText: 'Paling Populer',
        features: [
          { icon: 'schedule', text: 'Selesai Cepat 6–8 Jam', highlight: true },
          { icon: 'check_circle', text: 'Antrian Prioritas Utama', highlight: false },
          { icon: 'check_circle', text: 'Setrika Uap & Kemas Eksklusif', highlight: false },
          { icon: 'check_circle', text: 'Aroma Segar Tahan Lama', highlight: false }
        ],
        ctaText: 'Order Layanan Ini (WhatsApp)',
        whatsappMessage: 'Halo {name}, saya mau order Cuci Kilat Express'
      },
      {
        name: 'Setrika Saja (Ironing)',
        subtitle: 'Sudah cuci sendiri di rumah? Serahkan urusan menyetrika pada kami.',
        price: 'Rp 5.000',
        unit: '/ kg',
        image: '',
        icon: 'iron',
        iconColorClass: 'pricing-icon--gray',
        popular: false,
        popularBadgeText: '',
        features: [
          { icon: 'check_circle', text: 'Setrika Uap Boiler Garment', highlight: false },
          { icon: 'check_circle', text: 'Aman Untuk Pakaian Berbahan Halus', highlight: false },
          { icon: 'check_circle', text: 'Rapi Siap Masuk Lemari / Hanger', highlight: false },
          { icon: 'check_circle', text: 'Selesai 1 Hari Kerja', highlight: false }
        ],
        ctaText: 'Order Layanan Ini',
        whatsappMessage: 'Halo {name}, saya mau order Setrika Saja'
      }
    ],
    extraNote: 'Tersedia juga cuci selimut, bed cover, dan sepatu. Chat kami di {phone} untuk info harga khusus!'
  },

  // ------------------------------------------------------------------------
  // 7. HOW TO ORDER STEPS
  // Controls: section heading and the 3-step ordering process cards.
  // ------------------------------------------------------------------------
  howItWorks: {
    sectionLabel: 'Proses Cepat',
    sectionTitle: '3 Langkah Mudah Tanpa Repot',
    sectionDescription: 'Pakaian bersih harum kembali ke tangan Anda cukup dengan satu pesan WhatsApp.',
    steps: [
      {
        title: 'Pesan via WhatsApp',
        description: 'Kirim pesan singkat berisi jenis layanan laundry dan share location alamat penjemputan Anda.',
        icon: 'chat',
        tagText: 'Respon Cepat < 5 Menit',
        tagColorClass: 'step-tag--green'
      },
      {
        title: 'Kurir Timbang di Tempat',
        description: 'Kurir kami datang membawa timbangan digital bersertifikasi dan langsung memberikan nota digital resmi.',
        icon: 'scale',
        tagText: 'Timbangan Akurat & Transparan',
        tagColorClass: 'step-tag--blue'
      },
      {
        title: 'Antar Bersih & Wangi',
        description: 'Pakaian dicuci terpisah per pelanggan, disetrika rapi, dan diantar tepat waktu langsung ke depan pintu Anda.',
        icon: 'done_all',
        tagText: 'Garansi Wangi Tahan Lama',
        tagColorClass: 'step-tag--green'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 8. PHOTO GALLERY
  // Controls: section heading and gallery cards (image, alt text, title, caption).
  // ------------------------------------------------------------------------
  gallery: {
    sectionLabel: 'Fasilitas & Kualitas',
    sectionTitle: 'Dikerjakan dengan Standar Higienis Terbaik',
    sectionDescription: 'Kami memadukan mesin modern, proses sterilisasi air murni, dan kehati-hatian tim profesional kami.',
    items: [
      {
        image: 'images/laundry/galery-1-pakaian-bersih.jpg',
        alt: 'Tumpukan pakaian bersih {name} terlipat rapi dengan warna pastel di atas meja kayu',
        title: 'Pakaian Bersih & Terlipat Rapi',
        caption: 'Lipatan presisi siap langsung disimpan ke dalam lemari tanpa kusut.'
      },
      {
        image: 'images/laundry/galery-2-mesin-modern.jpg',
        alt: 'Interior {name} dengan deretan mesin cuci front-load stainless steel',
        title: 'Mesin Modern & Higienis',
        caption: 'Sistem satu mesin satu pelanggan untuk jaminan kebersihan maksimal.'
      },
      {
        image: 'images/laundry/galery-3-setrika-uap.jpg',
        alt: 'Staf {name} menggunakan setrika uap industri untuk merapikan kemeja putih formal',
        title: 'Setrika Uap Boiler',
        caption: 'Uap bertekanan tinggi yang aman untuk kain sutra, katun, hingga jas formal.'
      },
      {
        image: 'images/laundry/galery-4-bahan-ramah.jpg',
        alt: 'Rak kayu rapi berisi deterjen ramah lingkungan dan handuk katun alami di {name}',
        title: 'Bahan Ramah Serat',
        caption: 'Deterjen hypoallergenic dan pewangi tahan lama bersertifikasi aman.'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // 9. LOCATION & WORKSHOP DETAILS
  // Controls: map preview image, floating pin label, radius text, and card labels.
  // Address, hours, phone, and Google Maps link come from business.* above.
  // ------------------------------------------------------------------------
  location: {
    mapImage: 'images/map-placeholder.svg',
    mapAlt: 'Peta lokasi {name} di {city}',
    pinTitle: '{name} Workshop',
    pinSubtitle: '{city}',
    radiusText: 'Radius gratis jemput & antar hingga 5 km',
    mapsLinkText: 'Buka di Google Maps',
    detailsTitle: 'Kunjungi Workshop Kami',
    addressLabel: 'Alamat Utama',
    hoursLabel: 'Jam Operasional',
    phoneLabel: 'Customer Service & Hotline',
    phoneSuffix: '(WhatsApp & Call)',
    scheduleButtonText: 'Jadwalkan Penjemputan Sekarang'
  },

  // ------------------------------------------------------------------------
  // 10. CTA BANNER
  // Controls: bottom call-to-action strip heading, text, and button label.
  // ------------------------------------------------------------------------
  ctaBanner: {
    heading: 'Tumpukan Cucian Menggunung?',
    text: 'Santai saja, biar kami yang selesaikan. Kurir {name} siap menjemput pakaian kotor Anda sekarang juga.',
    buttonText: 'Chat CS via WhatsApp'
  },

  // ------------------------------------------------------------------------
  // 11. SOCIAL LINKS
  // Controls: optional social media URLs (rendered as icon buttons in footer).
  // Leave empty ('') to hide.
  // ------------------------------------------------------------------------
  social: {
    instagram: '',
    facebook: '',
    tiktok: ''
  },

  // ------------------------------------------------------------------------
  // 12. THEME (COLORS & FONT)
  // Controls: CSS custom properties applied at page load.
  // primaryFixed, primaryFixedDim, and onPrimaryFixed are derived
  // automatically from primary if omitted.
  // ------------------------------------------------------------------------
  theme: {
    primary: '#00288e',
    primaryContainer: '#1e40af',
    primaryFixed: '#dde1ff',
    primaryFixedDim: '#b8c4ff',
    onPrimaryFixed: '#001453',
    secondary: '#006d2f',
    accent: '#ffddb8',
    onAccent: '#2a1700',
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
  }
};
