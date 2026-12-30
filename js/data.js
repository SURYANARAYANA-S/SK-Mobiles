/* ============================================================
   SK Mobiles Demo — Single Data & Config File (data.js)
   Edit SHOP and OFFER here to update the entire site.
   All images are offline SVG data URIs (no external requests).
   ============================================================ */

const SHOP = {
  name: "SK Mobiles",
  tagline: "Genuine Smartphones, Best Local Prices & Instant EMI",
  heroKicker: "Your Trusted Mobile Store",
  quote: "Great phones deserve honest prices and real after-sales care.",
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappNumber: "919000000000", // placeholder
  email: "hello@example.com",
  instagramUrl: "https://instagram.com/skmobiles-placeholder",
  address: "123 Main Bazaar Road, Near Bus Stand, Chennai - 600001 (Placeholder)",
  hours: "Open daily: 10:00 AM to 9:00 PM",
  mapUrl: "https://maps.google.com/?q=Chennai+Placeholder",
  copyright: "© 2026 SK Mobiles. Demo build with sample data.",
  aboutText:
    "SK Mobiles is your neighbourhood destination for genuine, brand-new smartphones from top brands. We offer transparent pricing, easy bank EMI options, exchange support, and friendly in-store service so you can buy with confidence.",
  aboutText2:
    "Every device comes with official brand warranty, sealed packaging, and help transferring your contacts and data before you step out of the shop.",
};

// Live Offer Configuration (easy to edit)
const OFFER = {
  title: "New Year Offer",
  tagline: "Up to 10% off on selected phones",
  startsAt: "2026-12-25T00:00:00+05:30",
  endsAt: "2027-01-05T23:59:59+05:30",
  active: true,
};

/* ---------------- Offline SVG Placeholder Generators ---------------- */
function svgToUri(svg) {
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function makePhoneSvg(label, brand, accent1, accent2, angleLabel) {
  const angleText = angleLabel ? `<text x="200" y="276" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="11" font-weight="700" fill="#555">${angleLabel}</text>` : "";
  const isBack = angleLabel === "Back View";
  const isSide = angleLabel === "Side View";
  const phoneBody = isSide
    ? `<rect x="184" y="42" width="32" height="206" rx="10" fill="#181818" stroke="#444" stroke-width="2"/>
       <rect x="214" y="88" width="4" height="32" rx="2" fill="#888"/>
       <rect x="214" y="130" width="4" height="20" rx="2" fill="#888"/>`
    : isBack
    ? `<rect x="132" y="34" width="136" height="218" rx="22" fill="${accent1}" stroke="#111" stroke-width="4"/>
       <rect x="148" y="50" width="44" height="62" rx="12" fill="rgba(0,0,0,0.45)" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
       <circle cx="170" cy="68" r="10" fill="#111" stroke="#666" stroke-width="2"/>
       <circle cx="170" cy="94" r="10" fill="#111" stroke="#666" stroke-width="2"/>
       <circle cx="198" cy="70" r="4" fill="#FFF8DC"/>
       <text x="200" y="220" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" font-weight="800" fill="rgba(255,255,255,0.85)" letter-spacing="2">${brand.toUpperCase()}</text>`
    : `<rect x="132" y="34" width="136" height="218" rx="22" fill="#111" stroke="#333" stroke-width="3"/>
       <rect x="140" y="44" width="120" height="198" rx="15" fill="url(#g)"/>
       <circle cx="200" cy="56" r="4" fill="#111"/>
       <rect x="160" y="96" width="80" height="4" rx="2" fill="rgba(255,255,255,0.7)"/>
       <rect x="172" y="108" width="56" height="4" rx="2" fill="rgba(255,255,255,0.45)"/>
       <text x="200" y="158" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">${brand.toUpperCase()}</text>
       <text x="200" y="178" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="10" font-weight="700" fill="rgba(255,255,255,0.9)">${label.slice(0, 18)}</text>
       <rect x="178" y="228" width="44" height="4" rx="2" fill="rgba(255,255,255,0.75)"/>`;

  return svgToUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accent1}"/>
          <stop offset="100%" stop-color="${accent2}"/>
        </linearGradient>
        <radialGradient id="bg" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#EAEAEA"/>
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg)"/>
      <ellipse cx="200" cy="256" rx="68" ry="10" fill="rgba(0,0,0,0.12)"/>
      ${phoneBody}
      ${angleText}
    </svg>`
  );
}

function makeBannerSvg(title, subtitle, bg1, bg2, badgeText) {
  return svgToUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 500" width="1200" height="500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#bg)"/>
      <circle cx="1060" cy="90" r="220" fill="#FFD400" opacity="0.14"/>
      <circle cx="140" cy="430" r="180" fill="#FFFFFF" opacity="0.08"/>
      <rect x="860" y="90" width="190" height="320" rx="30" fill="#111" stroke="#FFD400" stroke-width="6"/>
      <rect x="876" y="110" width="158" height="280" rx="18" fill="${bg2}" opacity="0.85"/>
      <circle cx="955" cy="128" r="6" fill="#111"/>
      <rect x="920" y="210" width="70" height="8" rx="4" fill="#FFD400"/>
      <rect x="905" y="232" width="100" height="6" rx="3" fill="#FFFFFF" opacity="0.7"/>
      <text x="955" y="340" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">5G</text>
      <rect x="70" y="130" width="190" height="36" rx="18" fill="#FFD400"/>
      <text x="165" y="154" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="16" font-weight="900" fill="#111111">${badgeText}</text>
      <text x="70" y="250" font-family="Segoe UI,Arial,sans-serif" font-size="62" font-weight="900" fill="#FFFFFF">${title}</text>
      <text x="70" y="308" font-family="Segoe UI,Arial,sans-serif" font-size="28" font-weight="600" fill="#F0F0F0">${subtitle}</text>
      <text x="70" y="370" font-family="Segoe UI,Arial,sans-serif" font-size="18" font-weight="700" fill="#FFD400">Available at SK Mobiles — Sample Demo Banner</text>
    </svg>`
  );
}

function makeStoreSvg(title, sub) {
  return svgToUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="1200" height="680">
      <defs>
        <linearGradient id="st" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#111111"/>
          <stop offset="100%" stop-color="#2B2B2B"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="680" fill="url(#st)"/>
      <rect x="0" y="0" width="1200" height="120" fill="#FFD400"/>
      <text x="600" y="78" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="56" font-weight="900" fill="#111111" stroke="#000" stroke-width="1">SK MOBILES SHOWROOM</text>
      <rect x="90" y="180" width="1020" height="360" rx="18" fill="#1A1A1A" stroke="#FFD400" stroke-width="4"/>
      <rect x="140" y="240" width="200" height="240" rx="12" fill="#292929" stroke="#555" stroke-width="2"/>
      <rect x="380" y="240" width="200" height="240" rx="12" fill="#292929" stroke="#555" stroke-width="2"/>
      <rect x="620" y="240" width="200" height="240" rx="12" fill="#292929" stroke="#555" stroke-width="2"/>
      <rect x="860" y="240" width="200" height="240" rx="12" fill="#292929" stroke="#555" stroke-width="2"/>
      <circle cx="240" cy="340" r="36" fill="#FFD400" opacity="0.9"/>
      <circle cx="480" cy="340" r="36" fill="#1565C0" opacity="0.9"/>
      <circle cx="720" cy="340" r="36" fill="#1B8A3A" opacity="0.9"/>
      <circle cx="960" cy="340" r="36" fill="#D32F2F" opacity="0.9"/>
      <text x="600" y="595" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="30" font-weight="800" fill="#FFFFFF">${title}</text>
      <text x="600" y="635" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="20" fill="#FFD400">${sub}</text>
    </svg>`
  );
}

const STORE_IMAGES = {
  hero: "https://images.unsplash.com/photo-1641440615796-5302077ce9fe?auto=format&fit=crop&w=1600&q=80",
  heroExterior: "https://images.unsplash.com/photo-1761668773454-b7148726cae2?auto=format&fit=crop&w=900&q=80",
  about: "https://images.unsplash.com/photo-1758467700917-3517eb11ec8c?auto=format&fit=crop&w=1200&q=80",
};

// Real official GSMArena product photos (with graceful SVG fallback if offline)
const REAL_PHONE_IMAGES = {
  "samsung-a55": "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg",
  "redmi-note-13-pro": "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-5g.jpg",
  "vivo-v30": "https://fdn2.gsmarena.com/vv/bigpic/vivo-v30.jpg",
  "oppo-reno-11": "https://fdn2.gsmarena.com/vv/bigpic/oppo-reno11.jpg",
  "realme-12-pro": "https://fdn2.gsmarena.com/vv/bigpic/realme-12-pro.jpg",
  "oneplus-nord-ce4": "https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-ce4.jpg",
  "iphone-15": "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg",
  "poco-x6-pro": "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6-pro.jpg",
  "moto-g84": "https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g84.jpg",
  "iqoo-z9": "https://fdn2.gsmarena.com/vv/bigpic/vivo-iqoo-z9.jpg",
  "infinix-gt-20-pro": "https://fdn2.gsmarena.com/vv/bigpic/infinix-gt-20-pro.jpg",
  "tecno-pova-6-pro": "https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-6-pro.jpg",
};

const NEW_YEAR_BANNER_IMG =
  "https://images.unsplash.com/photo-1610587487092-28d35b6d1d8f?auto=format&fit=crop&w=1400&q=80";

/* ---------------- 12 Sample Phones ---------------- */
const PHONES = [
  {
    id: "samsung-a55",
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    variants: ["8/128", "8/256"],
    mrp: 39999,
    price: 36999,
    offerPct: 10,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 1248,
    colours: [
      { name: "Awesome Iceblue", hex: "#9EC5E6", filter: "hue-rotate(0deg)" },
      { name: "Awesome Navy", hex: "#1F2A44", filter: "hue-rotate(25deg) brightness(0.9)" },
      { name: "Awesome Lilac", hex: "#B9A7D6", filter: "hue-rotate(70deg)" },
    ],
    display: '6.6" FHD+ Super AMOLED, 120Hz',
    camera: "50MP OIS + 12MP UW + 5MP Macro | 32MP Selfie",
    battery: "5000mAh, 25W fast charging",
    processor: "Exynos 1480 (4nm)",
    os: "Android 14 (One UI 6.1)",
    highlights: [
      "Premium metal frame with Gorilla Glass Victus+ protection",
      "50MP main camera with OIS for steady night photos",
      "6.6-inch 120Hz Super AMOLED display, vivid outdoors",
      "IP67 water and dust resistance rating",
      "4 years of OS upgrades & 5 years of security updates",
    ],
    images: [
      makePhoneSvg("Galaxy A55 5G", "Samsung", "#1565C0", "#42A5F5", "Front View"),
      makePhoneSvg("Galaxy A55 5G", "Samsung", "#1565C0", "#42A5F5", "Back View"),
      makePhoneSvg("Galaxy A55 5G", "Samsung", "#1565C0", "#42A5F5", "Side View"),
      makePhoneSvg("Galaxy A55 5G", "Samsung", "#1F2A44", "#3949AB", "Display Angle"),
    ],
  },
  {
    id: "redmi-note-13-pro",
    name: "Redmi Note 13 Pro 5G",
    brand: "Redmi",
    variants: ["8/256", "12/256"],
    mrp: 29999,
    price: 27999,
    offerPct: 10,
    stock: "In stock",
    rating: 4.4,
    ratingCount: 2890,
    colours: [
      { name: "Midnight Black", hex: "#222222", filter: "saturate(0.3)" },
      { name: "Arctic White", hex: "#F2F2F2", filter: "brightness(1.08)" },
      { name: "Coral Purple", hex: "#9575CD", filter: "hue-rotate(60deg)" },
    ],
    display: '6.67" 1.5K AMOLED, 120Hz',
    camera: "200MP OIS + 8MP UW + 2MP | 16MP Selfie",
    battery: "5100mAh, 67W Turbo Charge",
    processor: "Snapdragon 7s Gen 2",
    os: "Android 14 (HyperOS)",
    highlights: [
      "Flagship 200MP main camera with optical image stabilisation",
      "1.5K CrystalRes AMOLED display with Dolby Vision",
      "67W charger included in the box (full charge ~44 mins)",
      "In-display fingerprint sensor and dual stereo speakers",
      "Gorilla Glass Victus protection on the front",
    ],
    images: [
      makePhoneSvg("Note 13 Pro 5G", "Redmi", "#6A1B9A", "#AB47BC", "Front View"),
      makePhoneSvg("Note 13 Pro 5G", "Redmi", "#6A1B9A", "#AB47BC", "Back View"),
      makePhoneSvg("Note 13 Pro 5G", "Redmi", "#6A1B9A", "#AB47BC", "Side View"),
      makePhoneSvg("Note 13 Pro 5G", "Redmi", "#333333", "#616161", "Display Angle"),
    ],
  },
  {
    id: "vivo-v30",
    name: "Vivo V30 5G",
    brand: "Vivo",
    variants: ["8/256", "12/256"],
    mrp: 36999,
    price: 34999,
    offerPct: 5,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 932,
    colours: [
      { name: "Peacock Green", hex: "#00796B", filter: "hue-rotate(0deg)" },
      { name: "Andaman Blue", hex: "#0288D1", filter: "hue-rotate(30deg)" },
      { name: "Classic Black", hex: "#1E1E1E", filter: "saturate(0.2)" },
    ],
    display: '6.78" 1.5K Curved AMOLED, 120Hz',
    camera: "50MP OIS + 50MP UW | 50MP AF Selfie",
    battery: "5000mAh, 80W FlashCharge",
    processor: "Snapdragon 7 Gen 3",
    os: "Android 14 (Funtouch OS 14)",
    highlights: [
      "Ultra-slim 7.45mm curved 3D AMOLED design",
      "Studio-quality Smart Aura Light for portrait photography",
      "Triple 50MP cameras including 50MP autofocus selfie",
      "80W FlashCharge powers up the 5000mAh battery fast",
      "Bright 2800 nits peak brightness display",
    ],
    images: [
      makePhoneSvg("Vivo V30 5G", "Vivo", "#00695C", "#26A69A", "Front View"),
      makePhoneSvg("Vivo V30 5G", "Vivo", "#00695C", "#26A69A", "Back View"),
      makePhoneSvg("Vivo V30 5G", "Vivo", "#00695C", "#26A69A", "Side View"),
      makePhoneSvg("Vivo V30 5G", "Vivo", "#0277BD", "#29B6F6", "Display Angle"),
    ],
  },
  {
    id: "oppo-reno-11",
    name: "Oppo Reno 11 5G",
    brand: "Oppo",
    variants: ["8/256", "12/256"],
    mrp: 31999,
    price: 29999,
    offerPct: 5,
    stock: "Only 2 left",
    rating: 4.2,
    ratingCount: 745,
    colours: [
      { name: "Wave Green", hex: "#2E7D32", filter: "hue-rotate(0deg)" },
      { name: "Rock Grey", hex: "#546E7A", filter: "saturate(0.3)" },
    ],
    display: '6.7" Curved AMOLED, 120Hz',
    camera: "50MP OIS + 32MP Telephoto + 8MP UW | 32MP Selfie",
    battery: "5000mAh, 67W SuperVOOC",
    processor: "MediaTek Dimensity 7050",
    os: "Android 14 (ColorOS 14)",
    highlights: [
      "32MP 2x telephoto portrait lens for natural bokeh",
      "Sleek curved display with 120Hz smooth scrolling",
      "67W SuperVOOC fast charging in the box",
      "Lightweight 182g build with wave-textured finish",
      "IR blaster and fast in-display fingerprint unlock",
    ],
    images: [
      makePhoneSvg("Reno 11 5G", "Oppo", "#2E7D32", "#66BB6A", "Front View"),
      makePhoneSvg("Reno 11 5G", "Oppo", "#2E7D32", "#66BB6A", "Back View"),
      makePhoneSvg("Reno 11 5G", "Oppo", "#2E7D32", "#66BB6A", "Side View"),
      makePhoneSvg("Reno 11 5G", "Oppo", "#455A64", "#78909C", "Display Angle"),
    ],
  },
  {
    id: "realme-12-pro",
    name: "Realme 12 Pro 5G",
    brand: "Realme",
    variants: ["8/128", "8/256"],
    mrp: 28999,
    price: 26999,
    offerPct: 10,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 1560,
    colours: [
      { name: "Submarine Blue", hex: "#0D47A1", filter: "hue-rotate(0deg)" },
      { name: "Navigator Beige", hex: "#C8B89E", filter: "hue-rotate(180deg) brightness(1.05)" },
    ],
    display: '6.7" Curved Vision AMOLED, 120Hz',
    camera: "50MP OIS + 32MP 2x Telephoto + 8MP UW | 16MP Selfie",
    battery: "5000mAh, 67W SuperVOOC",
    processor: "Snapdragon 6 Gen 1",
    os: "Android 14 (Realme UI 5.0)",
    highlights: [
      "Luxury watch-inspired camera ring and vegan leather back",
      "Sony IMX882 50MP OIS camera with 2x telephoto portrait",
      "IP65 dust and water splash resistance",
      "67W SuperVOOC charging reaches 50% in 19 minutes",
      "Dolby Atmos dual speakers for rich audio",
    ],
    images: [
      makePhoneSvg("Realme 12 Pro", "Realme", "#0D47A1", "#42A5F5", "Front View"),
      makePhoneSvg("Realme 12 Pro", "Realme", "#0D47A1", "#42A5F5", "Back View"),
      makePhoneSvg("Realme 12 Pro", "Realme", "#0D47A1", "#42A5F5", "Side View"),
      makePhoneSvg("Realme 12 Pro", "Realme", "#8D6E63", "#BCAAA4", "Display Angle"),
    ],
  },
  {
    id: "oneplus-nord-ce4",
    name: "OnePlus Nord CE4",
    brand: "OnePlus",
    variants: ["8/128", "8/256"],
    mrp: 24999,
    price: 23999,
    offerPct: 5,
    stock: "In stock",
    rating: 4.4,
    ratingCount: 3120,
    colours: [
      { name: "Celadon Marble", hex: "#80CBC4", filter: "hue-rotate(0deg)" },
      { name: "Dark Chrome", hex: "#263238", filter: "saturate(0.2)" },
    ],
    display: '6.7" FHD+ Fluid AMOLED, 120Hz',
    camera: "50MP Sony LYT-600 OIS + 8MP UW | 16MP Selfie",
    battery: "5500mAh, 100W SUPERVOOC",
    processor: "Snapdragon 7 Gen 3",
    os: "Android 14 (OxygenOS 14)",
    highlights: [
      "Massive 5500mAh battery with blazing 100W SUPERVOOC",
      "Full charge from 1 to 100% in just ~29 minutes",
      "Fast and clean OxygenOS 14 experience",
      "Aqua Touch display works even with wet fingers",
      "Expandable storage via microSD up to 1TB",
    ],
    images: [
      makePhoneSvg("Nord CE4 5G", "OnePlus", "#00897B", "#80CBC4", "Front View"),
      makePhoneSvg("Nord CE4 5G", "OnePlus", "#00897B", "#80CBC4", "Back View"),
      makePhoneSvg("Nord CE4 5G", "OnePlus", "#00897B", "#80CBC4", "Side View"),
      makePhoneSvg("Nord CE4 5G", "OnePlus", "#263238", "#546E7A", "Display Angle"),
    ],
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    variants: ["6/128", "6/256"],
    mrp: 69900,
    price: 64900,
    offerPct: 0,
    stock: "Only 2 left",
    rating: 4.6,
    ratingCount: 4820,
    colours: [
      { name: "Black", hex: "#1B1B1B", filter: "saturate(0.1)" },
      { name: "Blue", hex: "#B3CBE3", filter: "hue-rotate(0deg)" },
      { name: "Pink", hex: "#F2C6CE", filter: "hue-rotate(130deg)" },
    ],
    display: '6.1" Super Retina XDR OLED',
    camera: "48MP Main + 12MP Ultra Wide | 12MP TrueDepth",
    battery: "All-day battery, USB-C charging",
    processor: "Apple A16 Bionic",
    os: "iOS 17 (upgradable)",
    highlights: [
      "Dynamic Island for live alerts, calls, and music controls",
      "48MP main camera with crisp 2x optical-quality telephoto",
      "Durable colour-infused glass and aerospace aluminium",
      "Universal USB-C port for charging and accessories",
      "IP68 water resistance and Apple official warranty",
    ],
    images: [
      makePhoneSvg("iPhone 15", "Apple", "#37474F", "#78909C", "Front View"),
      makePhoneSvg("iPhone 15", "Apple", "#37474F", "#78909C", "Back View"),
      makePhoneSvg("iPhone 15", "Apple", "#37474F", "#78909C", "Side View"),
      makePhoneSvg("iPhone 15", "Apple", "#111111", "#455A64", "Display Angle"),
    ],
  },
  {
    id: "poco-x6-pro",
    name: "Poco X6 Pro 5G",
    brand: "Poco",
    variants: ["8/256", "12/512"],
    mrp: 26999,
    price: 24999,
    offerPct: 0,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 1980,
    colours: [
      { name: "Poco Yellow", hex: "#FFD400", filter: "hue-rotate(0deg)" },
      { name: "Spectre Black", hex: "#212121", filter: "saturate(0.15)" },
    ],
    display: '6.67" 1.5K AMOLED, 120Hz',
    camera: "64MP OIS + 8MP UW + 2MP | 16MP Selfie",
    battery: "5000mAh, 67W Turbo Charge",
    processor: "Dimensity 8300-Ultra",
    os: "Android 14 (HyperOS)",
    highlights: [
      "Flagship-grade Dimensity 8300-Ultra for smooth gaming",
      "1.5K 120Hz Flow AMOLED display with thin bezels",
      "WildBoost 2.0 gaming optimisation & liquid cooling",
      "64MP OIS triple camera for crisp action shots",
      "Stereo speakers with Dolby Atmos support",
    ],
    images: [
      makePhoneSvg("Poco X6 Pro", "Poco", "#E65100", "#FFB300", "Front View"),
      makePhoneSvg("Poco X6 Pro", "Poco", "#E65100", "#FFB300", "Back View"),
      makePhoneSvg("Poco X6 Pro", "Poco", "#E65100", "#FFB300", "Side View"),
      makePhoneSvg("Poco X6 Pro", "Poco", "#212121", "#616161", "Display Angle"),
    ],
  },
  {
    id: "moto-g84",
    name: "Moto G84 5G",
    brand: "Motorola",
    variants: ["12/256", "12/512"],
    mrp: 22999,
    price: 19999,
    offerPct: 0,
    stock: "In stock",
    rating: 4.2,
    ratingCount: 1120,
    colours: [
      { name: "Viva Magenta", hex: "#BB2649", filter: "hue-rotate(0deg)" },
      { name: "Midnight Blue", hex: "#1A237E", filter: "hue-rotate(200deg)" },
    ],
    display: '6.55" FHD+ pOLED, 120Hz',
    camera: "50MP OIS + 8MP UW/Macro | 16MP Selfie",
    battery: "5000mAh, 33W TurboPower",
    processor: "Snapdragon 695 5G",
    os: "Android 14 (Clean MyUX)",
    highlights: [
      "Clean, bloat-free Android experience with zero ads",
      "12GB RAM + 256GB storage standard at a great price",
      "Slim 7.6mm vegan leather design with IP54 rating",
      "10-bit pOLED display with 1300 nits brightness",
      "Stereo speakers with Dolby Atmos & Moto Spatial Sound",
    ],
    images: [
      makePhoneSvg("Moto G84 5G", "Motorola", "#AD1457", "#EC407A", "Front View"),
      makePhoneSvg("Moto G84 5G", "Motorola", "#AD1457", "#EC407A", "Back View"),
      makePhoneSvg("Moto G84 5G", "Motorola", "#AD1457", "#EC407A", "Side View"),
      makePhoneSvg("Moto G84 5G", "Motorola", "#1A237E", "#3F51B5", "Display Angle"),
    ],
  },
  {
    id: "iqoo-z9",
    name: "iQOO Z9 5G",
    brand: "iQOO",
    variants: ["8/128", "8/256"],
    mrp: 21999,
    price: 19999,
    offerPct: 0,
    stock: "Out of stock",
    rating: 4.3,
    ratingCount: 865,
    colours: [
      { name: "Brushed Green", hex: "#2E7D32", filter: "hue-rotate(0deg)" },
      { name: "Graphene Blue", hex: "#1565C0", filter: "hue-rotate(90deg)" },
    ],
    display: '6.67" FHD+ AMOLED, 120Hz',
    camera: "50MP Sony IMX882 OIS + 2MP | 16MP Selfie",
    battery: "5000mAh, 44W FlashCharge",
    processor: "MediaTek Dimensity 7200",
    os: "Android 14 (Funtouch OS 14)",
    highlights: [
      "Segment-leading Dimensity 7200 4nm processor",
      "Sony IMX882 sensor with OIS for sharp low-light shots",
      "1800 nits bright AMOLED display with 120Hz refresh",
      "Dual stereo speakers & IP54 splash protection",
      "Ultra-slim 7.83mm body with fast 44W charging",
    ],
    images: [
      makePhoneSvg("iQOO Z9 5G", "iQOO", "#1B5E20", "#4CAF50", "Front View"),
      makePhoneSvg("iQOO Z9 5G", "iQOO", "#1B5E20", "#4CAF50", "Back View"),
      makePhoneSvg("iQOO Z9 5G", "iQOO", "#1B5E20", "#4CAF50", "Side View"),
      makePhoneSvg("iQOO Z9 5G", "iQOO", "#0D47A1", "#2196F3", "Display Angle"),
    ],
  },
  {
    id: "infinix-gt-20-pro",
    name: "Infinix GT 20 Pro",
    brand: "Infinix",
    variants: ["12/256", "12/512"],
    mrp: 24999,
    price: 22999,
    offerPct: 0,
    stock: "Coming soon",
    rating: 4.1,
    ratingCount: 412,
    colours: [
      { name: "Mecha Orange", hex: "#EF6C00", filter: "hue-rotate(0deg)" },
      { name: "Mecha Silver", hex: "#90A4AE", filter: "saturate(0.2)" },
      { name: "Mecha Blue", hex: "#1565C0", filter: "hue-rotate(170deg)" },
    ],
    display: '6.78" FHD+ AMOLED, 144Hz',
    camera: "108MP OIS + 2MP + 2MP | 32MP Selfie",
    battery: "5000mAh, 45W Fast Charge",
    processor: "Dimensity 8200 Ultimate",
    os: "Android 14 (XOS for GT)",
    highlights: [
      "144Hz bezel-less AMOLED display built for esports",
      "Dedicated Pixelworks X5 Turbo gaming display chip",
      "Cyber Mecha design with customisable RGB LED strip",
      "108MP OIS main camera & JBL-tuned dual speakers",
      "Bypass charging keeps phone cool while gaming",
    ],
    images: [
      makePhoneSvg("GT 20 Pro", "Infinix", "#E65100", "#FF9800", "Front View"),
      makePhoneSvg("GT 20 Pro", "Infinix", "#E65100", "#FF9800", "Back View"),
      makePhoneSvg("GT 20 Pro", "Infinix", "#E65100", "#FF9800", "Side View"),
      makePhoneSvg("GT 20 Pro", "Infinix", "#1565C0", "#42A5F5", "Display Angle"),
    ],
  },
  {
    id: "tecno-pova-6-pro",
    name: "Tecno Pova 6 Pro",
    brand: "Tecno",
    variants: ["8/256", "12/256"],
    mrp: 21999,
    price: 19999,
    offerPct: 0,
    stock: "In stock",
    rating: 4.0,
    ratingCount: 530,
    colours: [
      { name: "Comet Green", hex: "#00C853", filter: "hue-rotate(0deg)" },
      { name: "Meteorite Grey", hex: "#455A64", filter: "saturate(0.2)" },
    ],
    display: '6.78" FHD+ AMOLED, 120Hz',
    camera: "108MP Main + 2MP | 32MP Dual-Tone Selfie",
    battery: "6000mAh, 70W Ultra Charge",
    processor: "Dimensity 6080 5G",
    os: "Android 14 (HiOS 14)",
    highlights: [
      "Huge 6000mAh battery for up to 2 days of heavy use",
      "70W Ultra Charge with 10W reverse wired charging",
      "Dynamic mini-LED light interface on the back",
      "108MP rear camera with 3x in-sensor lossless zoom",
      "Dolby Atmos dual speakers & 3.5mm headphone jack",
    ],
    images: [
      makePhoneSvg("Pova 6 Pro", "Tecno", "#2E7D32", "#00E676", "Front View"),
      makePhoneSvg("Pova 6 Pro", "Tecno", "#2E7D32", "#00E676", "Back View"),
      makePhoneSvg("Pova 6 Pro", "Tecno", "#2E7D32", "#00E676", "Side View"),
      makePhoneSvg("Pova 6 Pro", "Tecno", "#37474F", "#607D8B", "Display Angle"),
    ],
  },
];

/* ---------------- Brand Shortcuts ---------------- */
const BRAND_SHORTCUTS = ["Samsung", "Redmi", "Vivo", "Oppo", "Realme", "OnePlus", "Apple"];

/* ---------------- 5 Bank EMI Partners (real logos + text fallback) ---------------- */
const BANKS = [
  {
    name: "HDFC Bank",
    color: "#004C8F",
    tag: "Instant EMI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg",
  },
  {
    name: "ICICI Bank",
    color: "#B02A30",
    tag: "Card & Cardless",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg",
  },
  {
    name: "SBI",
    color: "#1F4E9E",
    tag: "Easy Monthly",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg",
  },
  {
    name: "Bajaj Finserv",
    color: "#0066B3",
    tag: "No-Cost EMI",
    logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Bajaj_Finserv_Logo.svg",
  },
  {
    name: "TVS Credit",
    color: "#1B8A3A",
    tag: "Quick Approval",
    logo: "https://cdn.brandfetch.io/tvscredit.com/w/400/h/120/logo",
  },
];

/* ---------------- 3 Past Special Offers ---------------- */
const PAST_OFFERS = [
  {
    title: "Diwali Offer",
    period: "Oct – Nov 2026",
    details: "Festive discounts up to ₹4,000 off plus free tempered glass and back cover on every smartphone purchase.",
    image: "https://images.unsplash.com/photo-1605292356183-a77d0a9c9d1d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Pongal Offer",
    period: "Jan 2026",
    details: "Special harvest celebration pricing, extra exchange bonus, and zero down payment EMI on popular models.",
    image: "https://images.unsplash.com/photo-1636012740834-c8f6712f4f0b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Independence Day Offer",
    period: "Aug 2026",
    details: "Freedom Sale with up to 12% instant discount and bundled wireless earbuds on selected 5G phones.",
    image: "https://images.unsplash.com/photo-1764936510362-972aac624532?auto=format&fit=crop&w=1000&q=80",
  },
];

/* ---------------- Live Offer Card Image (Landing Page) ---------------- */
const LIVE_OFFER_IMAGE = NEW_YEAR_BANNER_IMG;

/* ---------------- 6 Sample Reviews ---------------- */
const REVIEWS = [
  {
    name: "Arjun K.",
    rating: 5,
    phone: "Redmi Note 13 Pro 5G",
    comment: "Got a genuine sealed piece at a better price than online. Staff transferred all my data within 15 minutes.",
  },
  {
    name: "Priya M.",
    rating: 5,
    phone: "Vivo V30 5G",
    comment: "Bajaj Finserv EMI was approved quickly with minimal paperwork. Friendly explanation of warranty and service.",
  },
  {
    name: "Karthik R.",
    rating: 4,
    phone: "Samsung Galaxy A55 5G",
    comment: "Clean shop and good stock of latest 5G phones. Happy with the New Year discount.",
  },
  {
    name: "Divya S.",
    rating: 5,
    phone: "OnePlus Nord CE4",
    comment: "Picked up my phone straight from the store. Fast service and honest advice on which model fits my budget.",
  },
  {
    name: "Suresh V.",
    rating: 4,
    phone: "Realme 12 Pro 5G",
    comment: "Good after-sales help when I needed help setting up my backup. Recommended local mobile store.",
  },
  {
    name: "Meena L.",
    rating: 5,
    phone: "iPhone 15",
    comment: "Best local quote for iPhone 15 and easy card EMI. Smooth and trustworthy buying experience.",
  },
];

/* ---------------- 7 Auto-slide Carousel Items ---------------- */
const SLIDES = [
  {
    phoneId: "samsung-a55",
    alt: "Samsung Galaxy A55 5G — 10% New Year Off",
    badge: "10% OFF",
    title: "Samsung Galaxy A55 5G",
    sub: "50MP OIS • 120Hz Super AMOLED",
    image: REAL_PHONE_IMAGES["samsung-a55"],
  },
  {
    phoneId: "redmi-note-13-pro",
    alt: "Redmi Note 13 Pro 5G — 200MP Camera",
    badge: "10% OFF",
    title: "Redmi Note 13 Pro 5G",
    sub: "200MP OIS Camera • 67W Charge",
    image: REAL_PHONE_IMAGES["redmi-note-13-pro"],
  },
  {
    phoneId: "vivo-v30",
    alt: "Vivo V30 5G — Smart Aura Light",
    badge: "NEW ARRIVAL",
    title: "Vivo V30 5G",
    sub: "Curved AMOLED • 80W FlashCharge",
    image: REAL_PHONE_IMAGES["vivo-v30"],
  },
  {
    phoneId: "oneplus-nord-ce4",
    alt: "OnePlus Nord CE4 — 100W SUPERVOOC",
    badge: "BESTSELLER",
    title: "OnePlus Nord CE4",
    sub: "5500mAh Battery • 100W Charge",
    image: REAL_PHONE_IMAGES["oneplus-nord-ce4"],
  },
  {
    phoneId: "realme-12-pro",
    alt: "Realme 12 Pro 5G — Telephoto Portrait",
    badge: "10% OFF",
    title: "Realme 12 Pro 5G",
    sub: "Luxury Design • 2x Telephoto",
    image: REAL_PHONE_IMAGES["realme-12-pro"],
  },
  {
    phoneId: "iphone-15",
    alt: "iPhone 15 — Dynamic Island & 48MP",
    badge: "ONLY 2 LEFT",
    title: "iPhone 15",
    sub: "48MP Main • USB-C • Easy EMI",
    image: REAL_PHONE_IMAGES["iphone-15"],
  },
  {
    phoneId: "infinix-gt-20-pro",
    alt: "Infinix GT 20 Pro — Coming Soon",
    badge: "COMING SOON",
    title: "Infinix GT 20 Pro",
    sub: "144Hz Gaming Display • RGB Back",
    image: REAL_PHONE_IMAGES["infinix-gt-20-pro"],
  },
];

/* ---------------- 3 Seed Notifications ---------------- */
const SEED_NOTIFICATIONS = [
  {
    id: "seed-1",
    title: "New Year Offer is live",
    body: "Save up to 10% on selected 5G smartphones until Jan 5, 2027.",
    time: "Just now",
    read: false,
  },
  {
    id: "seed-2",
    title: "New arrival: Infinix GT 20 Pro (coming soon)",
    body: "Tap 'Notify me' on the phone page to get alerted when it lands in store.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "seed-3",
    title: "Back in stock: Redmi Note 13 Pro",
    body: "8/256 and 12/256 variants are now available for store pickup.",
    time: "Today",
    read: false,
  },
];

/* ---------------- Utility Helpers ---------------- */
function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function getPhoneById(id) {
  return PHONES.find((p) => p.id === id) || null;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "⯪" : "") + "☆".repeat(empty);
}

// Upgrade all phones to use real online photos for gallery thumbnails (keep SVG fallback if offline)
PHONES.forEach((p) => {
  p.category = p.category || "Phones";
  const realUrl = REAL_PHONE_IMAGES[p.id];
  if (realUrl) {
    p.fallbackImage = p.images[0];
    p.images = [realUrl, realUrl, realUrl, realUrl];
    p.imageViews = [
      { label: "Full View", transform: "scale(1)", position: "center center" },
      { label: "Back Camera", transform: "scale(1.55)", position: "25% 22%" },
      { label: "Front Display", transform: "scale(1.45)", position: "78% 45%" },
      { label: "Bottom Edge", transform: "scale(1.5)", position: "50% 88%" },
    ];
  }
});

/* ---------------- Audio Accessories (Earbuds, Neckbands, Wired Earphones) ---------------- */
const AUDIO_PRODUCTS = [
  {
    id: "oneplus-nord-buds-3",
    name: "OnePlus Nord Buds 3",
    brand: "OnePlus",
    category: "Earbuds",
    variants: ["Standard", "Pro ANC"],
    mrp: 2799,
    price: 2299,
    offerPct: 10,
    stock: "In stock",
    rating: 4.4,
    ratingCount: 2410,
    colours: [
      { name: "Harmonic Gray", hex: "#9E9E9E", filter: "saturate(0.3)" },
      { name: "Melodic White", hex: "#F5F5F5", filter: "brightness(1.05)" },
    ],
    display: "32dB Active Noise Cancellation",
    camera: "Dual Mic AI Clear Calls",
    battery: "43 hrs total playback, Fast Charge",
    processor: "12.4mm Titanized Dynamic Driver",
    os: "Bluetooth 5.4 (Dual Pairing)",
    highlights: [
      "Up to 32dB Active Noise Cancellation for clear listening",
      "12.4mm titanized drivers with BassWave 2.0 punchy bass",
      "Up to 43 hours total battery life with charging case",
      "10-minute charge delivers up to 11 hours of music",
      "IP55 dust and sweat resistance for daily workouts",
    ],
    images: [
      "https://images.unsplash.com/flagged/photo-1585667302888-4ecfebf2d680?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/flagged/photo-1585667302888-4ecfebf2d680?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/flagged/photo-1585667302888-4ecfebf2d680?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/flagged/photo-1585667302888-4ecfebf2d680?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("Nord Buds 3", "OnePlus", "#424242", "#9E9E9E", "Earbuds"),
  },
  {
    id: "realme-buds-air-6",
    name: "Realme Buds Air 6",
    brand: "Realme",
    category: "Earbuds",
    variants: ["Standard", "Pro Hi-Res"],
    mrp: 3999,
    price: 3299,
    offerPct: 5,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 1620,
    colours: [
      { name: "Flame Silver", hex: "#CFD8DC", filter: "saturate(0.3)" },
      { name: "Forest Green", hex: "#2E7D32", filter: "hue-rotate(90deg)" },
    ],
    display: "50dB Smart ANC, Hi-Res Audio",
    camera: "6-Mic ENC Clear Call Noise Reduction",
    battery: "40 hrs total playback, Dart Charge",
    processor: "12.4mm Deep Bass Driver",
    os: "Bluetooth 5.3 (55ms Low Latency)",
    highlights: [
      "50dB Smart Active Noise Cancellation blocks commute noise",
      "LHDC 5.0 Hi-Res Audio certification for studio clarity",
      "55ms ultra-low latency mode built for mobile gaming",
      "40-hour total playback with rapid 10-min fast charge",
      "IP55 water & sweat resistant ergonomic fit",
    ],
    images: [
      "https://images.unsplash.com/photo-1574016775261-f0466706e4da?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1574016775261-f0466706e4da?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1574016775261-f0466706e4da?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1574016775261-f0466706e4da?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("Buds Air 6", "Realme", "#00695C", "#4DB6AC", "Earbuds"),
  },
  {
    id: "oneplus-bullets-z2",
    name: "OnePlus Bullets Wireless Z2",
    brand: "OnePlus",
    category: "Neckbands",
    variants: ["Standard", "ANC Edition"],
    mrp: 2299,
    price: 1799,
    offerPct: 10,
    stock: "In stock",
    rating: 4.5,
    ratingCount: 5340,
    colours: [
      { name: "Magico Black", hex: "#1B1B1B", filter: "saturate(0.1)" },
      { name: "Beam Blue", hex: "#1976D2", filter: "hue-rotate(190deg)" },
    ],
    display: "Magnetic Quick Switch Earbuds",
    camera: "AI Call Noise Cancellation Mic",
    battery: "30 hrs playback, 10 min = 20 hrs",
    processor: "12.4mm Large Bass Driver",
    os: "Bluetooth 5.0 (IP55 Rated)",
    highlights: [
      "12.4mm bass driver delivers deep, booming stereo sound",
      "Warp Charge: 10-minute charge gives 20 hours of playback",
      "Up to 30 hours of uninterrupted battery life on a single charge",
      "Magnetic clip-on earbuds auto play/pause your music",
      "Sweat & splash resistant IP55 build for daily travel",
    ],
    images: [
      "https://images.unsplash.com/photo-1535468665140-8af0686eb464?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1535468665140-8af0686eb464?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1535468665140-8af0686eb464?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1535468665140-8af0686eb464?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("Bullets Z2", "OnePlus", "#111111", "#424242", "Neckband"),
  },
  {
    id: "boat-rockerz-255-pro-plus",
    name: "boAt Rockerz 255 Pro+",
    brand: "boAt",
    category: "Neckbands",
    variants: ["Standard"],
    mrp: 1999,
    price: 1299,
    offerPct: 5,
    stock: "Only 2 left",
    rating: 4.2,
    ratingCount: 4120,
    colours: [
      { name: "Active Black", hex: "#212121", filter: "saturate(0.1)" },
      { name: "Teal Green", hex: "#00897B", filter: "hue-rotate(150deg)" },
    ],
    display: "Dual Pairing Neckband Design",
    camera: "Built-in HD Mic with Voice Assistant",
    battery: "60 hrs playback, ASAP Charge",
    processor: "10mm Dynamic Bass Driver",
    os: "Bluetooth 5.2 (IPX7 Waterproof)",
    highlights: [
      "Up to 60 hours of massive battery backup on a full charge",
      "ASAP Charge: 10 mins gives up to 10 hours of music",
      "IPX7 water and sweat resistance for gym and rain",
      "Dual device pairing connects laptop and phone together",
      "Lightweight magnetic earbuds with tangle-free silicone band",
    ],
    images: [
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("Rockerz 255", "boAt", "#D32F2F", "#111111", "Neckband"),
  },
  {
    id: "apple-earpods-usbc",
    name: "Apple EarPods (USB-C)",
    brand: "Apple",
    category: "Wired Earphones",
    variants: ["USB-C", "3.5mm"],
    mrp: 2000,
    price: 1899,
    offerPct: 0,
    stock: "In stock",
    rating: 4.5,
    ratingCount: 3810,
    colours: [{ name: "White", hex: "#FFFFFF", filter: "none" }],
    display: "Ergonomic In-Ear Wired Fit",
    camera: "In-line Remote & Clear Mic",
    battery: "Zero Charging Needed (Plug & Play)",
    processor: "Apple Engineered Acoustic Driver",
    os: "USB-C (iPhone 15 & Android Compatible)",
    highlights: [
      "Universal USB-C connector works with iPhone 15 & Android",
      "Crystal clear microphone for calls and voice notes",
      "Built-in inline remote to adjust volume and playback",
      "Zero latency, zero charging — instant plug and play",
      "100% genuine Apple sealed retail packaging",
    ],
    images: [
      "https://images.unsplash.com/photo-1511025998370-7d59f82e9c8f?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511025998370-7d59f82e9c8f?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511025998370-7d59f82e9c8f?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511025998370-7d59f82e9c8f?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("EarPods USB-C", "Apple", "#757575", "#E0E0E0", "Wired"),
  },
  {
    id: "jbl-c100si-wired",
    name: "JBL C100SI Wired Earphones",
    brand: "JBL",
    category: "Wired Earphones",
    variants: ["3.5mm"],
    mrp: 999,
    price: 649,
    offerPct: 10,
    stock: "In stock",
    rating: 4.3,
    ratingCount: 6250,
    colours: [
      { name: "Black", hex: "#1B1B1B", filter: "saturate(0.2)" },
      { name: "Red", hex: "#D32F2F", filter: "hue-rotate(0deg)" },
    ],
    display: "Lightweight Angled Comfort Tips",
    camera: "One-Button Universal Remote w/ Mic",
    battery: "Zero Charging Needed (3.5mm Jack)",
    processor: "9mm JBL Pure Bass Driver",
    os: "3.5mm Audio Jack (1.2m Cable)",
    highlights: [
      "Signature JBL Pure Bass sound with crisp vocals",
      "Noise-cancelling microphone for clear hands-free calls",
      "Includes 3 ear tip sizes (S, M, L) for a snug fit",
      "One-button remote works with both Android and iOS",
      "Lightweight durable cable with 1-year JBL warranty",
    ],
    images: [
      "https://images.unsplash.com/photo-1584947114153-e9a2a9ec1501?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1584947114153-e9a2a9ec1501?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1584947114153-e9a2a9ec1501?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1584947114153-e9a2a9ec1501?auto=format&fit=crop&w=700&q=80",
    ],
    fallbackImage: makePhoneSvg("JBL C100SI", "JBL", "#D32F2F", "#FF7043", "Wired"),
  },
];

// Include audio accessories inside the unified catalog so shop, search, results, compare & product pages all work
PHONES.push(...AUDIO_PRODUCTS);
