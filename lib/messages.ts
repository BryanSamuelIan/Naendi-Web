export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

export const LOCALE_COOKIE = "locale";

const en = {
  nav: {
    home: "Home",
    about: "About",
    privacy: "Privacy Policy",
  },

  hero: {
    badge: "Available Now on iOS",
    title_1: "Discover Better Places,",
    title_accent: "Make Better Decisions",
    subtitle:
      "Naendi is your all-in-one place discovery app for Surabaya. Explore, compare, and choose the perfect spot every time.",
    cta_primary: "About Naendi",
    cta_secondary: "Privacy Policy",
  },

  trailer: {
    label: "Watch the Trailer",
    title: "See Naendi",
    title_accent: "in Action",
    desc: "A quick look at how Naendi helps you explore, compare, and decide where to go next.",
    video_title: "Naendi app trailer",
  },

  features: {
    label: "What We Offer",
    title: "Everything You Need to",
    title_accent: "Find Your Perfect Place",
    desc: "From discovery to decision, Naendi brings all the tools you need into one beautifully designed app.",
    cards: [
      {
        icon: "🔍",
        title: "Explore",
        desc: "Discover restaurants, cafés, street food, bakery and drink spots across Surabaya tailored to your preferences.",
      },
      {
        icon: "⚖️",
        title: "Compare",
        desc: "Side-by-side comparisons to help you make informed and confident decisions.",
      },
      {
        icon: "✅",
        title: "Decide",
        desc: "Choose with confidence based on budget, atmosphere, location, ratings, and more.",
      },
      {
        icon: "📍",
        title: "Nearby",
        desc: "Find places close to you with GPS-powered location-based discovery.",
      },
      {
        icon: "⭐",
        title: "Personalized",
        desc: "Tailored recommendations that match your unique preferences and style.",
      },
      {
        icon: "🤝",
        title: "Community",
        desc: "User reports keep place information fresh, accurate, and reliable.",
      },
    ],
  },

  cta: {
    label: "Get the App",
    title: "Ready to Discover",
    title_accent: "Surabaya?",
    desc: "Start finding places that truly fit you. Naendi is available on the App Store.",
    btn: "Available on the App Store",
    tagline: "Free to download",
  },

  footer: {
    tagline: "Your all-in-one place discovery app for Surabaya.",
    pages_title: "Pages",
    legal_title: "Legal",
    contact_title: "Contact",
    contact_email: "satriyahandha1577@gmail.com",
    copyright: "© 2026 Naendi Developers. All rights reserved.",
  },
};

const id: typeof en = {
  nav: {
    home: "Beranda",
    about: "Tentang",
    privacy: "Kebijakan Privasi",
  },

  hero: {
    badge: "Tersedia di iOS",
    title_1: "Temukan Tempat yang Tepat,",
    title_accent: "Buat Keputusan yang Lebih Baik",
    subtitle:
      "Naendi adalah aplikasi all-in-one untuk menemukan tempat di Surabaya. Jelajahi, bandingkan, dan pilih tempat terbaik setiap saat.",
    cta_primary: "Tentang Naendi",
    cta_secondary: "Kebijakan Privasi",
  },

  trailer: {
    label: "Tonton Trailer",
    title: "Lihat Naendi",
    title_accent: "Beraksi",
    desc: "Cuplikan singkat bagaimana Naendi membantu Anda menjelajahi, membandingkan, dan memutuskan tempat tujuan berikutnya.",
    video_title: "Trailer aplikasi Naendi",
  },

  features: {
    label: "Yang Kami Tawarkan",
    title: "Semua yang Anda Butuhkan untuk",
    title_accent: "Menemukan Tempat yang Tepat",
    desc: "Dari pencarian hingga keputusan, Naendi membawa semua alat yang Anda butuhkan dalam satu aplikasi yang indah.",
    cards: [
      {
        icon: "🔍",
        title: "Jelajahi",
        desc: "Temukan restoran, kafe, PKL, bakery dan tempat minum di Surabaya yang sesuai preferensi Anda.",
      },
      {
        icon: "⚖️",
        title: "Bandingkan",
        desc: "Perbandingan berdampingan untuk membantu Anda membuat keputusan yang tepat dengan percaya diri.",
      },
      {
        icon: "✅",
        title: "Putuskan",
        desc: "Pilih dengan percaya diri berdasarkan harga, suasana, lokasi, rating, dan lainnya.",
      },
      {
        icon: "📍",
        title: "Terdekat",
        desc: "Temukan tempat di sekitar Anda dengan fitur pencarian berbasis GPS.",
      },
      {
        icon: "⭐",
        title: "Personal",
        desc: "Rekomendasi yang disesuaikan dengan preferensi dan gaya Anda.",
      },
      {
        icon: "🤝",
        title: "Komunitas",
        desc: "Laporan pengguna menjaga informasi tempat tetap segar, akurat, dan terpercaya.",
      },
    ],
  },

  cta: {
    label: "Unduh Aplikasi",
    title: "Siap Menjelajahi",
    title_accent: "Surabaya?",
    desc: "Mulai menemukan tempat yang benar-benar sesuai untuk Anda. Naendi tersedia di App Store.",
    btn: "Tersedia di App Store",
    tagline: "Gratis diunduh",
  },

  footer: {
    tagline: "Aplikasi all-in-one untuk menemukan tempat di Surabaya.",
    pages_title: "Halaman",
    legal_title: "Legal",
    contact_title: "Kontak",
    contact_email: "satriyahandha1577@gmail.com",
    copyright: "© 2026 Naendi Developers. Semua hak dilindungi.",
  },
};

export const messages = { en, id };

export function isLocale(v: string | undefined): v is Locale {
  return v === "en" || v === "id";
}
