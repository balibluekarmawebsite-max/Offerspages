import type { Button, Page } from "./types";

/**
 * Local seed data — used when DIRECTUS_URL is not set (see lib/directus.ts).
 * This is the "Blue Karma Seminyak" page from the approved sample, expressed
 * in the pages + buttons model. Each entry here maps 1:1 to a Directus row,
 * so seeding the CMS later is a straight copy.
 */

const propertyUrl =
  "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmaseminyak";
const bookingUrl = "https://booking.dijiwasanctuaries.com/offers?hotel=BKDS";
const whatsappUrl =
  "https://api.whatsapp.com/send/?phone=6281990071888&text&type=phone_number&app_absent=0";

const seminyak: Page = {
  id: "page-bluekarmaseminyak",
  slug: "bluekarmaseminyak",
  title: "Blue Karma",
  subtitle: "Seminyak",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "SEMINYAK, BALI",
  tagline: "A little escape. A deeper connection.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/seminyak-pool.webp",
  footerTitle: "Stay a little closer",
  status: "published",
  sections: [
    { key: "featured", label: "A STAY TO REMEMBER", tag: "EXCLUSIVE TO YOU" },
    { key: "guest", label: "MAKE YOURSELF AT HOME" },
    { key: "discover", label: "A LITTLE MORE TO DISCOVER" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: whatsappUrl },
    { type: "instagram", label: "Instagram", url: "https://instagram.com/bluekarmaseminyak" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmadijiwaseminyak" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/Eo9LiZUBEuT1Ba9P6" },
    { type: "email", label: "Email us", url: "mailto:reservation.seminyak@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361737898" },
  ],
};

const seminyakButtons: Button[] = [
  // A STAY TO REMEMBER
  {
    id: "book-direct",
    section: "featured",
    label: "Book Direct & Save More",
    subtitle: "Your next escape, with exclusive benefits",
    icon: "calendar",
    url: bookingUrl,
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "limited-deal",
    section: "featured",
    label: "Limited Time Deal",
    subtitle: "Discover our latest exclusive offers",
    icon: "sparkles",
    url: `${propertyUrl}#special-offers`,
    sort: 2,
    active: true,
  },
  // MAKE YOURSELF AT HOME
  {
    id: "directory",
    section: "guest",
    label: "Guest Directory",
    subtitle: "The little details of your stay",
    icon: "book",
    sort: 1,
    active: true,
  },
  {
    id: "concierge",
    section: "guest",
    label: "Mobile Concierge",
    subtitle: "A personal touch, wherever you are",
    icon: "concierge",
    sort: 2,
    active: true,
  },
  {
    id: "contact",
    section: "guest",
    label: "Contact Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: `${propertyUrl}/contact-us`,
    sort: 3,
    active: true,
  },
  {
    id: "website",
    section: "guest",
    label: "Visit Our Website",
    subtitle: "Step inside our Seminyak sanctuary",
    icon: "globe",
    url: propertyUrl,
    sort: 4,
    active: true,
  },
  // A LITTLE MORE TO DISCOVER
  {
    id: "restaurant",
    section: "discover",
    label: "BKeto Bali Restaurant",
    subtitle: "Good food. Beautiful moments.",
    icon: "restaurant",
    url: `${propertyUrl}#facilities`,
    sort: 1,
    active: true,
  },
  {
    id: "spa",
    section: "discover",
    label: "Mudara Spa",
    subtitle: "A moment to restore and reconnect",
    icon: "spa",
    url: `${propertyUrl}#facilities`,
    sort: 2,
    active: true,
  },
  {
    id: "experiences",
    section: "discover",
    label: "Our Experiences",
    subtitle: "Find your own rhythm in Bali",
    icon: "experiences",
    url: `${propertyUrl}#experiences`,
    sort: 3,
    active: true,
  },
  {
    id: "magazine",
    section: "discover",
    label: "Read Our Magazine",
    subtitle: "Stories from our world",
    icon: "magazine",
    sort: 4,
    active: true,
  },
];

/**
 * Blue Karma Ubud — the second live property, built on the same template as
 * Seminyak: same brand, sections and default gold/navy theme; its own slug,
 * hero photo (an aerial of the rice-paddy villas), guest-directory flipbook
 * and links.
 *
 * This seed mirrors the live Directus row created by
 * scripts/create-ubud-page.py, so the page renders identically whether it is
 * served from the CMS or from this fallback.
 */
const ubudUrl = "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmaubud";

const ubud: Page = {
  id: "page-bluekarmaubud",
  slug: "bluekarmaubud",
  title: "Blue Karma",
  subtitle: "Ubud",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "Where the jungle breathes a little slower.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/ubud-aerial.webp",
  footerTitle: "Stay a little closer",
  status: "published",
  sections: [
    { key: "featured", label: "A STAY TO REMEMBER", tag: "EXCLUSIVE TO YOU" },
    { key: "guest", label: "MAKE YOURSELF AT HOME" },
    { key: "discover", label: "A LITTLE MORE TO DISCOVER" },
  ],
  socialLinks: [
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://api.whatsapp.com/send/?phone=6281990071888",
    },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmaubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmaubud.official/" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+623619081383" },
  ],
};

const ubudButtons: Button[] = [
  // A STAY TO REMEMBER
  {
    id: "ubud-book-direct",
    section: "featured",
    label: "Book Direct & Save More",
    subtitle: "Your next escape, with exclusive benefits",
    icon: "calendar",
    url: "https://booking.dijiwasanctuaries.com/en/offers?hotel=BKUB&utm_source=bkroomqr",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "ubud-limited-deal",
    section: "featured",
    label: "Limited Time Deal",
    subtitle: "Discover our latest exclusive offers",
    icon: "sparkles",
    url: "https://booking.dijiwasanctuaries.com/en/offers_promo?hotel=BKUB&room_id=RYV&rt=&utm_source=bkroomqr",
    sort: 2,
    active: true,
  },
  // MAKE YOURSELF AT HOME
  {
    id: "ubud-directory",
    section: "guest",
    label: "Guest Directory",
    subtitle: "The little details of your stay",
    icon: "book",
    url: "https://offers.bluekarmasecrets.com/at/guest-directory-blue-karma-ubud",
    sort: 1,
    active: true,
  },
  {
    id: "ubud-concierge",
    section: "guest",
    label: "Mobile Concierge",
    subtitle: "A personal touch, wherever you are",
    icon: "concierge",
    url: "https://bluekarmaubud.gokai.co/",
    sort: 2,
    active: true,
  },
  {
    id: "ubud-contact",
    section: "guest",
    label: "Contact Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 3,
    active: true,
  },
  {
    id: "ubud-website",
    section: "guest",
    label: "Visit Our Website",
    subtitle: "Step inside our Ubud sanctuary",
    icon: "globe",
    url: ubudUrl,
    sort: 4,
    active: true,
  },
  // A LITTLE MORE TO DISCOVER
  {
    id: "ubud-botanist",
    section: "discover",
    label: "Botanist Restaurant Ubud",
    subtitle: "Good food. Beautiful moments.",
    icon: "restaurant",
    url: `${ubudUrl}/facility/botanist-restaurant-ubud`,
    sort: 1,
    active: true,
  },
  {
    id: "ubud-bamboo-spa",
    section: "discover",
    label: "Flying Bamboo Spa",
    subtitle: "A moment to restore and reconnect",
    icon: "spa",
    url: `${ubudUrl}/facility/flying-bamboo-spa`,
    sort: 2,
    active: true,
  },
  {
    id: "ubud-wellness",
    section: "discover",
    label: "Wellness Experiences",
    subtitle: "Find your own rhythm in Bali",
    icon: "experiences",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-wellness",
    sort: 3,
    active: true,
  },
  {
    id: "ubud-magazine",
    section: "discover",
    label: "Read Our Magazine",
    subtitle: "Stories from our world",
    icon: "magazine",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/magazine",
    sort: 4,
    active: true,
  },
];

/**
 * Blue Karma Village — a Japanese-Balinese sanctuary in Umalas, on the same
 * template as the others: its own slug, dusk-pool hero, guest-directory
 * flipbook and links. Mirrors the live Directus row created by
 * scripts/create-village-page.py.
 */
const villageUrl = "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmavillage";

const village: Page = {
  id: "page-bluekarmavillage",
  slug: "bluekarmavillage",
  title: "Blue Karma",
  subtitle: "Village",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "Where East meets West, and time slows.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/village-pool.webp",
  footerTitle: "Stay a little closer",
  status: "published",
  sections: [
    { key: "featured", label: "A STAY TO REMEMBER", tag: "EXCLUSIVE TO YOU" },
    { key: "guest", label: "MAKE YOURSELF AT HOME" },
    { key: "discover", label: "A LITTLE MORE TO DISCOVER" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmavillage/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmavillage" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/ju3Kq9dEsfYtntKZ6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361736823" },
  ],
};

const villageButtons: Button[] = [
  // A STAY TO REMEMBER
  {
    id: "village-book-direct",
    section: "featured",
    label: "Book Direct & Save More",
    subtitle: "Your next escape, with exclusive benefits",
    icon: "calendar",
    url: "https://booking.dijiwasanctuaries.com/en/offers?hotel=TBVU&utm_source=bkroomqr",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "village-limited-deal",
    section: "featured",
    label: "Limited Time Deal",
    subtitle: "Discover our latest exclusive offers",
    icon: "sparkles",
    url: "https://booking.dijiwasanctuaries.com/en/offers_promo?hotel=TBVU&room_id=RYV&rt=&utm_source=bkroomqr",
    sort: 2,
    active: true,
  },
  // MAKE YOURSELF AT HOME
  {
    id: "village-directory",
    section: "guest",
    label: "Guest Directory",
    subtitle: "The little details of your stay",
    icon: "book",
    url: "https://offers.bluekarmasecrets.com/at/guest-directory-blue-karma-village",
    sort: 1,
    active: true,
  },
  {
    id: "village-concierge",
    section: "guest",
    label: "Mobile Concierge",
    subtitle: "A personal touch, wherever you are",
    icon: "concierge",
    url: "https://bluekarmavillage.gokai.co/",
    sort: 2,
    active: true,
  },
  {
    id: "village-contact",
    section: "guest",
    label: "Contact Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 3,
    active: true,
  },
  {
    id: "village-website",
    section: "guest",
    label: "Visit Our Website",
    subtitle: "Step inside our Umalas sanctuary",
    icon: "globe",
    url: villageUrl,
    sort: 4,
    active: true,
  },
  // A LITTLE MORE TO DISCOVER
  {
    id: "village-hiiragi",
    section: "discover",
    label: "Hiiragi Restaurant",
    subtitle: "Good food. Beautiful moments.",
    icon: "restaurant",
    url: `${villageUrl}/facility/hiiragi-restaurant`,
    sort: 1,
    active: true,
  },
  {
    id: "village-heiwa",
    section: "discover",
    label: "Heiwa Spa",
    subtitle: "A moment to restore and reconnect",
    icon: "spa",
    url: `${villageUrl}/facility/heiwa-spa`,
    sort: 2,
    active: true,
  },
  {
    id: "village-wellness",
    section: "discover",
    label: "Wellness Experiences",
    subtitle: "Find your own rhythm in Bali",
    icon: "experiences",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-wellness",
    sort: 3,
    active: true,
  },
  {
    id: "village-magazine",
    section: "discover",
    label: "Read Our Magazine",
    subtitle: "Stories from our world",
    icon: "magazine",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/magazine",
    sort: 4,
    active: true,
  },
];

/**
 * BKeto Bali — the group's restaurant at Blue Karma Seminyak. A lighter,
 * restaurant-style page on the same glass template: reservations, menu and
 * experiences rather than a hotel's guest directory. Custom SEO (metaTitle /
 * metaDescription) so search/social copy reads as a restaurant, not a hotel.
 * Mirrors the live Directus row created by scripts/create-bketo-page.py.
 */
const bketo: Page = {
  id: "page-bketo-bali",
  slug: "bketo-bali",
  title: "BKeto",
  subtitle: "Bali",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "SEMINYAK, BALI",
  tagline: "Good food. Beautiful moments.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/bketo-hero.webp",
  footerTitle: "A seat at our table",
  metaTitle: "BKeto Bali — Reservations, Menu & Offers in Seminyak",
  metaDescription:
    "Good food. Beautiful moments. Reserve your table, browse the menu and book dining & cooking-class experiences at BKeto Bali, Seminyak.",
  status: "published",
  sections: [
    { key: "reserve", label: "RESERVE YOUR TABLE", tag: "DINE WITH US" },
    { key: "explore", label: "TASTE & EXPLORE" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bketobali/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bketobali" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/yvyCtyzaAXBb88ju6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
};

const bketoButtons: Button[] = [
  // RESERVE YOUR TABLE
  {
    id: "bketo-reservation",
    section: "reserve",
    label: "Online Reservation",
    subtitle: "Book your table in a few taps",
    icon: "calendar",
    url: "https://www.chope.co/bali-restaurants/restaurant/bketo-bali-seminyak",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "bketo-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 2,
    active: true,
  },
  // TASTE & EXPLORE
  {
    id: "bketo-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Explore our dishes & drinks",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/bketo-menu",
    sort: 1,
    active: true,
  },
  {
    id: "bketo-klook",
    section: "explore",
    label: "Klook",
    subtitle: "Dining & cooking-class experiences",
    icon: "experiences",
    url: "https://www.klook.com/en-US/activity/113667-dining-and-cooking-class-experience-at-bketo-seminyak-bali/",
    sort: 2,
    active: true,
  },
];

/**
 * Botanist Ubud — the group's restaurant at Blue Karma Dijiwa Ubud. A
 * health-focused, globally-inspired kitchen (local superfoods like moringa &
 * matcha, smoothie bowls, salads) in a breezy, open-sided jungle space. Same
 * restaurant-style page as BKeto, on the same glass template.
 * Mirrors the live Directus row created by scripts/create-botanist-page.py.
 */
const botanist: Page = {
  id: "page-botanist-ubud",
  slug: "botanist-ubud",
  title: "Botanist",
  subtitle: "Ubud",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "Nourished by nature, in the heart of Ubud.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/botanist-hero.webp",
  footerTitle: "A table in the garden",
  metaTitle: "Botanist Ubud — Reservations, Menu & Offers in Ubud",
  metaDescription:
    "Nourished by nature in the heart of Ubud. Reserve your table, browse the menu and book dining & cooking-class experiences at Botanist Restaurant, Blue Karma Dijiwa Ubud.",
  status: "published",
  sections: [
    { key: "reserve", label: "RESERVE YOUR TABLE", tag: "DINE WITH US" },
    { key: "explore", label: "TASTE & EXPLORE" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/botanistubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/botanistubud" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/vwR9ejdDXaKXDqZY6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
};

const botanistButtons: Button[] = [
  // RESERVE YOUR TABLE
  {
    id: "botanist-reservation",
    section: "reserve",
    label: "Online Reservation",
    subtitle: "Book your table in a few taps",
    icon: "calendar",
    url: "https://www.chope.co/bali-restaurants/restaurant/botanist-restaurant-blue-karma-dijiwa-ubud",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "botanist-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 2,
    active: true,
  },
  // TASTE & EXPLORE
  {
    id: "botanist-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Explore our dishes & drinks",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/botanist-menu",
    sort: 1,
    active: true,
  },
  {
    id: "botanist-klook",
    section: "explore",
    label: "Klook",
    subtitle: "Dining & cooking-class experiences",
    icon: "experiences",
    url: "https://www.klook.com/en-US/activity/113658-dining-and-cooking-class-experience-at-botanist-restaurant-ubud/",
    sort: 2,
    active: true,
  },
];

/**
 * Hiiragi Fusion — the group's restaurant at Blue Karma Village, Umalas. A
 * Nikkei (Japanese–Peruvian) kitchen set in a hidden garden; signature
 * ceviches & tiraditos alongside Japanese dishes. Same restaurant-style page
 * as BKeto / Botanist, on the glass template.
 * Mirrors the live Directus row created by scripts/create-hiiragi-page.py.
 */
const hiiragi: Page = {
  id: "page-hiiragi-fusion",
  slug: "hiiragi-fusion",
  title: "Hiiragi",
  subtitle: "Fusion",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "Where Japan meets Peru, in a hidden garden.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/hiiragi-hero.webp",
  footerTitle: "A seat in the garden",
  metaTitle: "Hiiragi Fusion — Japanese-Peruvian Dining, Menu & Reservations in Umalas",
  metaDescription:
    "Japanese–Peruvian (Nikkei) cuisine in a hidden garden at Blue Karma Village, Umalas. Reserve your table, browse the menu and book dining & cooking-class experiences at Hiiragi.",
  status: "published",
  sections: [
    { key: "reserve", label: "RESERVE YOUR TABLE", tag: "DINE WITH US" },
    { key: "explore", label: "TASTE & EXPLORE" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/hiiragifusion/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/hiiragifusion" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/qs2jpDc29f4FxzW88" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
};

const hiiragiButtons: Button[] = [
  // RESERVE YOUR TABLE
  {
    id: "hiiragi-reservation",
    section: "reserve",
    label: "Online Reservation",
    subtitle: "Book your table in a few taps",
    icon: "calendar",
    url: "https://www.chope.co/bali-restaurants/restaurant/hiiragi-restaurant-the-bk-village-seminyak",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "hiiragi-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 2,
    active: true,
  },
  // TASTE & EXPLORE
  {
    id: "hiiragi-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Explore our dishes & drinks",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/hiiragi-menu",
    sort: 1,
    active: true,
  },
  {
    id: "hiiragi-klook",
    section: "explore",
    label: "Klook",
    subtitle: "Dining & cooking-class experiences",
    icon: "experiences",
    url: "https://www.klook.com/en-US/activity/113677-dining-and-cooking-class-experience-at-hiiragi-restaurant-umalas-bali/",
    sort: 2,
    active: true,
  },
];

/**
 * Mudara Spa — the group's spa at Blue Karma Dijiwa Seminyak. A spa, not a
 * restaurant: "book your treatment" instead of "reserve your table", the spa
 * (leaf) icon, and wellness copy. Holistic Balinese treatments — massage,
 * Boreh wraps, rituals — in a calm Seminyak retreat.
 * Mirrors the live Directus row created by scripts/create-mudara-page.py.
 */
const mudara: Page = {
  id: "page-mudara-spa",
  slug: "mudara-spa",
  title: "Mudara",
  subtitle: "Spa",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "SEMINYAK, BALI",
  tagline: "A haven of calm in the heart of Seminyak.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/mudara-hero.webp",
  footerTitle: "Time to unwind",
  metaTitle: "Mudara Spa Seminyak — Massage, Treatments & Booking at Blue Karma",
  metaDescription:
    "A haven of calm at Blue Karma Dijiwa Seminyak. Book Balinese massage, body treatments and holistic spa rituals, browse the spa menu, or reserve your treatment at Mudara Spa.",
  status: "published",
  sections: [
    { key: "reserve", label: "BOOK YOUR TREATMENT", tag: "UNWIND WITH US" },
    { key: "explore", label: "TREATMENTS" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/mudaraspaseminyak/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/mudaraspaseminyak" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/x3gQxbntUWHWwhsZ7" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361737898" },
  ],
};

const mudaraButtons: Button[] = [
  // BOOK YOUR TREATMENT
  {
    id: "mudara-reservation",
    section: "reserve",
    label: "Reservation",
    subtitle: "Book your treatment in a few taps",
    icon: "calendar",
    url: "https://www.fresha.com/book-now/heiwa-spa-mhq8gp2b/all-offer?id=2752668&share=true&pId=943911",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "mudara-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    sort: 2,
    active: true,
  },
  // TREATMENTS
  {
    id: "mudara-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Browse our treatments & rituals",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/mudara-spa-menu",
    sort: 1,
    active: true,
  },
];

/**
 * Flying Bamboo Spa — the group's spa at Blue Karma Dijiwa Ubud. A hidden
 * wellness retreat: Balinese massage, reflexology, Kobido facial and the
 * signature Flying Bamboo foot ritual. Same spa template as Mudara.
 * Mirrors the live Directus row created by scripts/create-flying-bamboo-page.py.
 */
const flyingBamboo: Page = {
  id: "page-flying-bamboo-spa",
  slug: "flying-bamboo-spa",
  title: "Flying Bamboo",
  subtitle: "Spa",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "A hidden wellness retreat in Ubud.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/flying-bamboo-hero.webp",
  footerTitle: "Your moment of calm",
  metaTitle: "Flying Bamboo Spa Ubud — Massage, Treatments & Booking at Blue Karma",
  metaDescription:
    "A hidden wellness retreat at Blue Karma Dijiwa Ubud. Book Balinese massage, reflexology, the signature Flying Bamboo foot ritual and holistic treatments, browse the spa menu, or reserve at Flying Bamboo Spa.",
  status: "published",
  sections: [
    { key: "reserve", label: "BOOK YOUR TREATMENT", tag: "UNWIND WITH US" },
    { key: "explore", label: "TREATMENTS" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/flyingbamboospaubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/flyingbamboospaubud" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/qsuFE19adgqj3o8P7" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
};

const flyingBambooButtons: Button[] = [
  // BOOK YOUR TREATMENT
  {
    id: "flying-bamboo-reservation",
    section: "reserve",
    label: "Reservation",
    subtitle: "Book your treatment in a few taps",
    icon: "calendar",
    url: "https://www.fresha.com/book-now/heiwa-spa-mhq8gp2b/all-offer?id=2752666&share=true&pId=943911",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "flying-bamboo-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://wa.me/6281990071888",
    sort: 2,
    active: true,
  },
  // TREATMENTS
  {
    id: "flying-bamboo-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Browse our treatments & rituals",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/flying-bamboo-spa-menu",
    sort: 1,
    active: true,
  },
];

/**
 * Heiwa Spa — the group's spa at Blue Karma Village, Umalas. "Heiwa" is
 * Japanese for peace: a Zen-inspired oasis blending Balinese and Japanese
 * treatments (Boreh wrap, Kobido facial, infrared sauna). Same spa template
 * as Mudara / Flying Bamboo.
 * Mirrors the live Directus row created by scripts/create-heiwa-page.py.
 */
const heiwa: Page = {
  id: "page-heiwa-spa",
  slug: "heiwa-spa",
  title: "Heiwa",
  subtitle: "Spa",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "A Zen sanctuary in the heart of Umalas.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/heiwa-hero.webp",
  footerTitle: "Find your peace",
  metaTitle: "Heiwa Spa Umalas — Massage, Treatments & Booking at Blue Karma Village",
  metaDescription:
    "A Zen sanctuary at Blue Karma Village, Umalas. Book Balinese and Japanese-inspired treatments — massage, Boreh wraps, Kobido facial and the new infrared sauna — browse the spa menu, or reserve at Heiwa Spa.",
  status: "published",
  sections: [
    { key: "reserve", label: "BOOK YOUR TREATMENT", tag: "UNWIND WITH US" },
    { key: "explore", label: "TREATMENTS" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/heiwaspa.umalas/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/heiwaspaumalas" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/coYyib5pQpAh6UFj8" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6282139385513" },
  ],
};

const heiwaButtons: Button[] = [
  // BOOK YOUR TREATMENT
  {
    id: "heiwa-reservation",
    section: "reserve",
    label: "Reservation",
    subtitle: "Book your treatment in a few taps",
    icon: "calendar",
    url: "https://www.fresha.com/book-now/heiwa-spa-mhq8gp2b/all-offer?id=996241&share=true&pId=943911",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "heiwa-chat",
    section: "reserve",
    label: "Chat with Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    url: "https://wa.me/6281990071888",
    sort: 2,
    active: true,
  },
  // TREATMENTS
  {
    id: "heiwa-menu",
    section: "explore",
    label: "Our Menu",
    subtitle: "Browse our treatments & rituals",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/heiwa-spa-menu",
    sort: 1,
    active: true,
  },
];

/**
 * Blue Karma Wellness — the group's wellness hub spanning the Ubud and Umalas
 * studios: "Bali's sanctuary for reconnection and renewal". Yoga, sound
 * healing, reiki, detox retreats, sacred Bali experiences and elixirs, plus
 * retreat hosting and venue rental. This is a multi-section hub (more buttons
 * than a single property/outlet), organised into Book & Events, Programs &
 * Healing, Retreats & Venues, and Find Us.
 * Mirrors the live Directus row created by scripts/create-blue-karma-wellness-page.py.
 */
const wellness: Page = {
  id: "page-blue-karma-wellness",
  slug: "blue-karma-wellness",
  title: "Blue Karma",
  subtitle: "Wellness",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD & UMALAS, BALI",
  tagline: "Bali's sanctuary for reconnection and renewal.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/blue-karma-wellness-hero.webp",
  footerTitle: "Begin your healing journey",
  metaTitle:
    "Blue Karma Wellness — Yoga, Healing, Retreats & Events in Ubud & Umalas, Bali",
  metaDescription:
    "Blue Karma Wellness — Bali's sanctuary for reconnection and renewal. Join yoga, sound healing, reiki and detox retreats at our Ubud and Umalas studios, book wellness events, explore our healing programs and elixir menu, or host your retreat with us.",
  status: "published",
  sections: [
    { key: "reserve", label: "BOOK & EVENTS", tag: "JOIN US" },
    { key: "explore", label: "PROGRAMS & HEALING" },
    { key: "partner", label: "RETREATS & VENUES", tag: "WITH US" },
    { key: "visit", label: "FIND US" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmawellness/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecretswellness" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
};

const wellnessButtons: Button[] = [
  // BOOK & EVENTS
  {
    id: "wellness-book",
    section: "reserve",
    label: "Book Now via WhatsApp",
    subtitle: "Reserve your session or program",
    icon: "contact",
    url: "https://api.whatsapp.com/send/?phone=6281990071888",
    featured: true,
    sort: 1,
    active: true,
  },
  {
    id: "wellness-events-ubud",
    section: "reserve",
    label: "Our Wellness Events — Ubud",
    subtitle: "What's on at our Ubud studio",
    icon: "calendar",
    url: "https://www.eventbrite.co.uk/o/bk-wellness-studio-ubud-by-blue-karma-secrets-121518383676",
    sort: 2,
    active: true,
  },
  {
    id: "wellness-events-umalas",
    section: "reserve",
    label: "Our Wellness Events — Umalas",
    subtitle: "What's on at our Umalas studio",
    icon: "calendar",
    url: "https://www.eventbrite.co.uk/o/bk-wellness-studio-umalas-by-blue-karma-secrets-121518379648",
    sort: 3,
    active: true,
  },
  // PROGRAMS & HEALING
  {
    id: "wellness-programs",
    section: "explore",
    label: "Discover our Wellness Programs",
    subtitle: "Retreats, detox & renewal journeys",
    icon: "sparkles",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-healing-programs",
    sort: 1,
    active: true,
  },
  {
    id: "wellness-healing",
    section: "explore",
    label: "Explore our Healing Sessions",
    subtitle: "Reiki, sound healing & energy work",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-healing-paths",
    sort: 2,
    active: true,
  },
  {
    id: "wellness-sacred",
    section: "explore",
    label: "Sacred Bali Experiences",
    subtitle: "Ceremonies, rituals & sacred journeys",
    icon: "experiences",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/sacred-bali-experiences-catalogue",
    sort: 3,
    active: true,
  },
  {
    id: "wellness-elixir",
    section: "explore",
    label: "Our Elixir & Wellness Drinks",
    subtitle: "Tonics, elixirs & healthy sips",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/elixir-menu",
    sort: 4,
    active: true,
  },
  {
    id: "wellness-spas",
    section: "explore",
    label: "Blue Karma SPAs",
    subtitle: "Discover our spa sanctuaries",
    icon: "concierge",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-secrets-spa",
    sort: 5,
    active: true,
  },
  // RETREATS & VENUES
  {
    id: "wellness-retreat-host",
    section: "partner",
    label: "Host your Retreat with Us",
    subtitle: "Partner with us for your retreat",
    icon: "concierge",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-retreat-host",
    sort: 1,
    active: true,
  },
  {
    id: "wellness-venue",
    section: "partner",
    label: "Venue Rental",
    subtitle: "Spaces for events & gatherings",
    icon: "globe",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-venue-rental",
    sort: 2,
    active: true,
  },
  // FIND US
  {
    id: "wellness-visit-ubud",
    section: "visit",
    label: "Visit us in Ubud",
    subtitle: "Find our Ubud studio on the map",
    icon: "map",
    url: "https://share.google/7vjORXs5OYldrdgef",
    sort: 1,
    active: true,
  },
  {
    id: "wellness-visit-umalas",
    section: "visit",
    label: "Visit us in Umalas",
    subtitle: "Find our Umalas studio on the map",
    icon: "map",
    url: "https://share.google/F2Q7Nf0KItZsNod46",
    sort: 2,
    active: true,
  },
];

/**
 * Blue Karma Secrets — the master brand hub. The top-level landing page that
 * ties the whole collection together: the three Bali sanctuaries (Seminyak,
 * Ubud, Village/Umalas) plus the Oracle Yacht. Uses the flagship Seminyak
 * aerial as its backdrop and the brand's own "Ethnic · Ethic · Chic" voice.
 * Mirrors the live Directus row created by scripts/create-blue-karma-secrets-page.py.
 */
const secrets: Page = {
  id: "page-blue-karma-secrets",
  slug: "blue-karma-secrets",
  title: "Blue Karma",
  subtitle: "Secrets",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "BALI, INDONESIA",
  tagline: "Experience the essence of Bali.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/seminyak-pool.webp",
  footerTitle: "Bali, as a gentle exhale",
  metaTitle:
    "Blue Karma Secrets — Boutique Sanctuaries & Yacht in Bali (Seminyak, Ubud & Umalas)",
  metaDescription:
    "Blue Karma Secrets — a collection of boutique sanctuaries across Bali. Discover Blue Karma Seminyak, Ubud and Village (Umalas), set sail aboard the Oracle Yacht, and experience the essence of Bali.",
  status: "published",
  sections: [
    { key: "stays", label: "OUR SANCTUARIES", tag: "STAY WITH US" },
    { key: "sail", label: "SET SAIL", tag: "BEYOND BALI" },
  ],
  socialLinks: [
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmasecrets/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecrets" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
  ],
};

const secretsButtons: Button[] = [
  // OUR SANCTUARIES
  {
    id: "secrets-seminyak",
    section: "stays",
    label: "Blue Karma Seminyak",
    subtitle: "Our Seminyak sanctuary",
    icon: "concierge",
    url: "https://offers.bluekarmasecrets.com/at/bluekarmaseminyak",
    sort: 1,
    active: true,
  },
  {
    id: "secrets-ubud",
    section: "stays",
    label: "Blue Karma Ubud",
    subtitle: "Our Ubud sanctuary",
    icon: "concierge",
    url: "https://offers.bluekarmasecrets.com/at/bluekarmaubud",
    sort: 2,
    active: true,
  },
  {
    id: "secrets-village",
    section: "stays",
    label: "Blue Karma Village",
    subtitle: "Our Umalas village · One MICHELIN Key",
    icon: "concierge",
    url: "https://offers.bluekarmasecrets.com/at/bluekarmavillage",
    sort: 3,
    active: true,
  },
  // SET SAIL
  {
    id: "secrets-oracle",
    section: "sail",
    label: "Oracle Yacht",
    subtitle: "Sail the Indonesian seas",
    icon: "experiences",
    url: "https://oracleyacht.com/",
    sort: 1,
    active: true,
  },
];

/**
 * Blue Karma Secrets Spas — the spa collection hub. Links the group's three
 * spa sanctuaries: Mudara (Seminyak), Heiwa (Umalas) and Flying Bamboo (Ubud).
 * This is the new-site home for the old "Blue Karma SPAs" directory link.
 * Mirrors the live Directus row created by scripts/create-blue-karma-secrets-spa-page.py.
 */
const spas: Page = {
  id: "page-blue-karma-secrets-spa",
  slug: "blue-karma-secrets-spa",
  title: "Blue Karma",
  subtitle: "Spas",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "BALI, INDONESIA",
  tagline: "Three sanctuaries of calm, across Bali.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/heiwa-hero.webp",
  footerTitle: "Unwind with us",
  metaTitle:
    "Blue Karma Secrets Spas — Mudara, Heiwa & Flying Bamboo | Bali Spa & Massage",
  metaDescription:
    "Blue Karma Secrets spa collection — three sanctuaries of calm across Bali. Book Balinese and Japanese-inspired treatments at Mudara Spa (Seminyak), Heiwa Spa (Umalas) and Flying Bamboo Spa (Ubud).",
  status: "published",
  sections: [{ key: "spas", label: "OUR SPAS", tag: "UNWIND WITH US" }],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmasecrets/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecrets" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
  ],
};

const spasButtons: Button[] = [
  // OUR SPAS
  {
    id: "spas-mudara",
    section: "spas",
    label: "Mudara Spa",
    subtitle: "Balinese rituals in Seminyak",
    icon: "spa",
    url: "https://offers.bluekarmasecrets.com/at/mudara-spa",
    sort: 1,
    active: true,
  },
  {
    id: "spas-heiwa",
    section: "spas",
    label: "Heiwa Spa",
    subtitle: "A Zen sanctuary in Umalas",
    icon: "spa",
    url: "https://offers.bluekarmasecrets.com/at/heiwa-spa",
    sort: 2,
    active: true,
  },
  {
    id: "spas-flying-bamboo",
    section: "spas",
    label: "Flying Bamboo Spa",
    subtitle: "Jungle calm in Ubud",
    icon: "spa",
    url: "https://offers.bluekarmasecrets.com/at/flying-bamboo-spa",
    sort: 3,
    active: true,
  },
];

/**
 * Blue Karma Secrets Restaurants — the dining collection hub. Links the group's
 * three restaurants: BKeto Bali (Seminyak), Botanist (Ubud) and Hiiragi (Umalas,
 * where Japan meets Peru). Same hub pattern as blue-karma-secrets /
 * blue-karma-secrets-spa: each button opens that restaurant's own offers page on
 * this site. Mirrors the live Directus row created by scripts/create-bkrestaurants-page.py.
 */
const bkRestaurants: Page = {
  id: "page-bkrestaurants",
  slug: "bkrestaurants",
  title: "Blue Karma",
  subtitle: "Restaurants",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "BALI, INDONESIA",
  tagline: "A seat at every table, across Bali.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/bketo-hero.webp",
  footerTitle: "A seat at our table",
  metaTitle:
    "Blue Karma Secrets Restaurants — BKeto, Botanist & Hiiragi | Dining in Bali",
  metaDescription:
    "Blue Karma Secrets dining collection — three restaurants across Bali. Reserve a table and explore the menus at BKeto Bali (Seminyak), Botanist (Ubud) and Hiiragi (Umalas).",
  status: "published",
  sections: [{ key: "restaurants", label: "OUR RESTAURANTS", tag: "DINE WITH US" }],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmasecrets/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecrets" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
  ],
};

const bkRestaurantsButtons: Button[] = [
  // OUR RESTAURANTS
  {
    id: "bkrestaurants-bketo",
    section: "restaurants",
    label: "BKeto Bali Restaurant",
    subtitle: "Seminyak · Good food, beautiful moments",
    icon: "restaurant",
    url: "https://offers.bluekarmasecrets.com/at/bketo-bali",
    sort: 1,
    active: true,
  },
  {
    id: "bkrestaurants-botanist",
    section: "restaurants",
    label: "Botanist Restaurant Ubud",
    subtitle: "Ubud · Nourished by nature",
    icon: "restaurant",
    url: "https://offers.bluekarmasecrets.com/at/botanist-ubud",
    sort: 2,
    active: true,
  },
  {
    id: "bkrestaurants-hiiragi",
    section: "restaurants",
    label: "Hiiragi Restaurant",
    subtitle: "Umalas · Where Japan meets Peru",
    icon: "restaurant",
    url: "https://offers.bluekarmasecrets.com/at/hiiragi-fusion",
    sort: 3,
    active: true,
  },
];

/**
 * In-room telephone extension directory for Blue Karma Ubud. Non-interactive:
 * every tile is `display: true` (no link, no chevron) and shows the extension
 * number in a badge on the right — it is a reference card a guest reads from
 * their room phone, not a set of links. Slug preserves the original (misspelled
 * "extention") URL from the old Dijiwa site so existing QR codes/links survive.
 */
const extension: Page = {
  id: "page-bkubud-extension",
  slug: "blue-karma-ubud-extention-number",
  title: "Blue Karma",
  subtitle: "Ubud",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "Using the telephone in your room, you may reach:",
  logo: "/assets/blue-karma-mark.png",
  // Brass praying-hands incense holder — a quiet, spiritual Bali still life.
  backdrop: "/assets/ubud-extension-hero.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Ubud — In-Room Telephone Extensions",
  metaDescription:
    "Dial from the telephone in your room. In-room extension directory for Blue Karma Ubud — front office, restaurant and guest services at your fingertips.",
  status: "published",
  sections: [{ key: "service", label: "AT YOUR SERVICE" }],
  socialLinks: [
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://api.whatsapp.com/send/?phone=6281990071888",
    },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmaubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmaubud.official/" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+623619081383" },
  ],
};

const extensionButtons: Button[] = [
  {
    id: "ext-front-office",
    section: "service",
    label: "Front Office",
    subtitle: "Reception & guest services",
    icon: "concierge",
    display: true,
    value: "0",
    sort: 1,
    active: true,
  },
  {
    id: "ext-restaurant",
    section: "service",
    label: "Restaurant",
    subtitle: "Dining, room service & reservations",
    icon: "restaurant",
    display: true,
    value: "120",
    sort: 2,
    active: true,
  },
];

/**
 * Blue Karma Ubud guest directory ("guest preference") hub — the in-room
 * landing page that points guests to menus, wellness, the experience book,
 * activity schedule, hotel map and the room-phone extensions. Mirrors the
 * main Ubud page's look (same backdrop + socials); links out to the Dijiwa
 * doc viewer for the PDF-style menus/books.
 */
const guestPref: Page = {
  id: "page-bkubud-guest-preference",
  slug: "blue-karma-ubud-guest-preference",
  title: "Blue Karma",
  subtitle: "Ubud",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "Everything your stay needs, in one place.",
  logo: "/assets/blue-karma-mark.png",
  // Canopy-draped bed — soft, editorial in-room shot.
  backdrop: "/assets/ubud-guest-hero.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Ubud — Guest Directory, Menus & Hotel Info",
  metaDescription:
    "Your Blue Karma Ubud guest directory — breakfast and restaurant menus, spa and wellness, the experience book, in-house activities, the hotel map and room phone extensions, all in one place.",
  status: "published",
  sections: [
    { key: "dining", label: "FOOD & DRINK" },
    { key: "wellness", label: "WELLNESS & SPA" },
    { key: "stay", label: "DURING YOUR STAY" },
  ],
  socialLinks: [
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://api.whatsapp.com/send/?phone=6281990071888",
    },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmaubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmaubud.official/" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+623619081383" },
  ],
};

const guestPrefButtons: Button[] = [
  // FOOD & DRINK
  {
    id: "gp-breakfast-menu",
    section: "dining",
    label: "Breakfast Menu",
    subtitle: "A fresh start to every morning",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/botanist-breakfast-menu",
    sort: 1,
    active: true,
  },
  {
    id: "gp-botanist-menu",
    section: "dining",
    label: "Botanist Restaurant Menu",
    subtitle: "Good food. Beautiful moments.",
    icon: "book",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/botanist-menu",
    sort: 2,
    active: true,
  },
  // WELLNESS & SPA
  {
    id: "gp-spa-menu",
    section: "wellness",
    label: "Spa Menu",
    subtitle: "Treatments at Flying Bamboo Spa",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/flying-bamboo-spa-menu",
    sort: 1,
    active: true,
  },
  {
    id: "gp-wellness-menu",
    section: "wellness",
    label: "Wellness Menu",
    subtitle: "Rituals, healing & wellness drinks",
    icon: "sparkles",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-wellness",
    sort: 2,
    active: true,
  },
  // DURING YOUR STAY
  {
    id: "gp-experience-book",
    section: "stay",
    label: "Experience Book",
    subtitle: "The island, beautifully curated",
    icon: "experiences",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/experience-blue-karma-ubud",
    sort: 1,
    active: true,
  },
  {
    id: "gp-activity-schedule",
    section: "stay",
    label: "In-House Activity Schedule",
    subtitle: "What's on during your stay",
    icon: "calendar",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/inhouse-activity-blue-karma-ubud",
    sort: 2,
    active: true,
  },
  {
    id: "gp-hotel-map",
    section: "stay",
    label: "Around Hotel Map",
    subtitle: "Find your way around the sanctuary",
    icon: "map",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/hotel-map-blue-karma-ubud",
    sort: 3,
    active: true,
  },
  {
    id: "gp-extensions",
    section: "stay",
    label: "Phone Extensions",
    subtitle: "Front office & restaurant, from your room",
    icon: "phone",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-ubud-extention-number",
    sort: 4,
    active: true,
  },
];

/**
 * In-room telephone extension directory for Blue Karma Village (Umalas) —
 * same non-clickable display-tile card as the Ubud extension page, with
 * Village's own socials/backdrop. Slug keeps the original "extention"
 * spelling from the old Dijiwa URL.
 */
const villageExtension: Page = {
  id: "page-bkvillage-extension",
  slug: "blue-karma-village-extention-number",
  title: "Blue Karma",
  subtitle: "Village",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "Using the telephone in your room, you may reach:",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/village-pool.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Village — In-Room Telephone Extensions",
  metaDescription:
    "Dial from the telephone in your room. In-room extension directory for Blue Karma Village, Umalas — front office and restaurant at your fingertips.",
  status: "published",
  sections: [{ key: "service", label: "AT YOUR SERVICE" }],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmavillage/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmavillage" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/ju3Kq9dEsfYtntKZ6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361736823" },
  ],
};

const villageExtensionButtons: Button[] = [
  {
    id: "vext-front-office",
    section: "service",
    label: "Front Office",
    subtitle: "Reception & guest services",
    icon: "concierge",
    display: true,
    value: "0",
    sort: 1,
    active: true,
  },
  {
    id: "vext-restaurant",
    section: "service",
    label: "Restaurant",
    subtitle: "Dining, room service & reservations",
    icon: "restaurant",
    display: true,
    value: "101",
    sort: 2,
    active: true,
  },
];

/**
 * Blue Karma Village guest directory ("guest preference") hub — Village (Umalas)
 * counterpart to the Ubud guest directory. Same three-section layout; links to
 * the Village outlets (Hiiragi restaurant, Heiwa spa) and the Village extension
 * card. Mirrors the main Village page's look (same pool backdrop + socials).
 */
const villageGuestPref: Page = {
  id: "page-bkvillage-guest-preference",
  slug: "blue-karma-village-guest-preference",
  title: "Blue Karma",
  subtitle: "Village",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "Everything your stay needs, in one place.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/village-pool.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Village — Guest Directory, Menus & Hotel Info",
  metaDescription:
    "Your Blue Karma Village guest directory — breakfast and Hiiragi restaurant menus, Heiwa spa and wellness, the experience book, in-house activities, the hotel map and room phone extensions, all in one place.",
  status: "published",
  sections: [
    { key: "dining", label: "FOOD & DRINK" },
    { key: "wellness", label: "WELLNESS & SPA" },
    { key: "stay", label: "DURING YOUR STAY" },
  ],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmavillage/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmavillage" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/ju3Kq9dEsfYtntKZ6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361736823" },
  ],
};

const villageGuestPrefButtons: Button[] = [
  // FOOD & DRINK
  {
    id: "vgp-breakfast-menu",
    section: "dining",
    label: "Breakfast Menu",
    subtitle: "A fresh start to every morning",
    icon: "restaurant",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/breakfast-hiiragi",
    sort: 1,
    active: true,
  },
  {
    id: "vgp-hiiragi-menu",
    section: "dining",
    label: "Hiiragi Restaurant Menu",
    subtitle: "Japanese flavours, Balinese soul",
    icon: "book",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/hiiragi-menu",
    sort: 2,
    active: true,
  },
  // WELLNESS & SPA
  {
    id: "vgp-spa-menu",
    section: "wellness",
    label: "Spa Menu",
    subtitle: "Treatments at Heiwa Spa",
    icon: "spa",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/heiwa-spa-menu",
    sort: 1,
    active: true,
  },
  {
    id: "vgp-wellness-menu",
    section: "wellness",
    label: "Wellness Menu",
    subtitle: "Rituals, healing & wellness drinks",
    icon: "sparkles",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-wellness",
    sort: 2,
    active: true,
  },
  // DURING YOUR STAY
  {
    id: "vgp-experience-book",
    section: "stay",
    label: "Experience Book",
    subtitle: "The island, beautifully curated",
    icon: "experiences",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/experience-blue-karma-village",
    sort: 1,
    active: true,
  },
  {
    id: "vgp-activity-schedule",
    section: "stay",
    label: "In-House Activity Schedule",
    subtitle: "What's on during your stay",
    icon: "calendar",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/inhouse-activity-blue-karma-village",
    sort: 2,
    active: true,
  },
  {
    id: "vgp-hotel-map",
    section: "stay",
    label: "Around Hotel Map",
    subtitle: "Find your way around the sanctuary",
    icon: "map",
    url: "https://bluekarmasecrets.dijiwasanctuaries.com/doc/hotel-map-blue-karma-village",
    sort: 3,
    active: true,
  },
  {
    id: "vgp-extensions",
    section: "stay",
    label: "Phone Extensions",
    subtitle: "Front office & restaurant, from your room",
    icon: "phone",
    url: "https://offers.bluekarmasecrets.com/at/blue-karma-village-extention-number",
    sort: 4,
    active: true,
  },
];

/**
 * Blue Karma Dijiwa Seminyak guest directory — a single 12-page booklet (the
 * original PDF rendered to one image per page) shown as a scrollable stack, in
 * place of a button list. The source PDF is offered as a download. This is the
 * old flipbook page, rebuilt in the house style.
 */
const seminyakGuestDir: Page = {
  id: "page-seminyak-guest-directory",
  slug: "guest-directory-blue-karma-seminyak",
  title: "Blue Karma",
  subtitle: "Seminyak",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "SEMINYAK, BALI",
  tagline: "Your guest directory — everything for your stay.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/seminyak-pool.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Dijiwa Seminyak — Guest Directory",
  metaDescription:
    "The Blue Karma Dijiwa Seminyak guest directory — welcome letter, services, dining, spa, experiences and hotel information for your stay.",
  status: "published",
  sections: [],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: whatsappUrl },
    { type: "instagram", label: "Instagram", url: "https://instagram.com/bluekarmaseminyak" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmadijiwaseminyak" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/Eo9LiZUBEuT1Ba9P6" },
    { type: "email", label: "Email us", url: "mailto:reservation.seminyak@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361737898" },
  ],
  gallery: [
    "/docs/seminyak-guest-directory/01.webp",
    "/docs/seminyak-guest-directory/02.webp",
    "/docs/seminyak-guest-directory/03.webp",
    "/docs/seminyak-guest-directory/04.webp",
    "/docs/seminyak-guest-directory/05.webp",
    "/docs/seminyak-guest-directory/06.webp",
    "/docs/seminyak-guest-directory/07.webp",
    "/docs/seminyak-guest-directory/08.webp",
    "/docs/seminyak-guest-directory/09.webp",
    "/docs/seminyak-guest-directory/10.webp",
    "/docs/seminyak-guest-directory/11.webp",
    "/docs/seminyak-guest-directory/12.webp",
  ],
  pdfUrl: "/docs/guest-directory-seminyak.pdf",
};

const seminyakGuestDirButtons: Button[] = [];

/**
 * Blue Karma Dijiwa Ubud guest directory — the Ubud counterpart to the Seminyak
 * booklet: a 16-page PDF rendered to one image per page and shown as a page-flip
 * book, with the source PDF offered as a download.
 */
const ubudGuestDir: Page = {
  id: "page-ubud-guest-directory",
  slug: "guest-directory-blue-karma-ubud",
  title: "Blue Karma",
  subtitle: "Ubud",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD, BALI",
  tagline: "Your guest directory — everything for your stay.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/ubud-aerial.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Dijiwa Ubud — Guest Directory",
  metaDescription:
    "The Blue Karma Dijiwa Ubud guest directory — welcome letter, services, dining, spa, experiences and hotel information for your stay.",
  status: "published",
  sections: [],
  socialLinks: [
    {
      type: "whatsapp",
      label: "WhatsApp",
      url: "https://api.whatsapp.com/send/?phone=6281990071888",
    },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmaubud/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmaubud.official/" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+623619081383" },
  ],
  gallery: Array.from(
    { length: 16 },
    (_, i) => `/docs/ubud-guest-directory/${String(i + 1).padStart(2, "0")}.webp`,
  ),
  pdfUrl: "/docs/guest-directory-ubud.pdf",
};

const ubudGuestDirButtons: Button[] = [];

/**
 * Blue Karma Village guest directory — the Village (Umalas) booklet: a 12-page
 * PDF rendered to one image per page and shown as a page-flip book, with the
 * source PDF offered as a download. Slug matches the original URL (no "dijiwa").
 */
const villageGuestDir: Page = {
  id: "page-village-guest-directory",
  slug: "guest-directory-blue-karma-village",
  title: "Blue Karma",
  subtitle: "Village",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UMALAS, BALI",
  tagline: "Your guest directory — everything for your stay.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/village-pool.webp",
  footerTitle: "Stay a little closer",
  metaTitle: "Blue Karma Village — Guest Directory",
  metaDescription:
    "The Blue Karma Village guest directory — welcome letter, services, dining, spa, experiences and hotel information for your stay in Umalas.",
  status: "published",
  sections: [],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmavillage/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmavillage" },
    { type: "map", label: "Find us on the map", url: "https://maps.app.goo.gl/ju3Kq9dEsfYtntKZ6" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+62361736823" },
  ],
  gallery: Array.from(
    { length: 12 },
    (_, i) => `/docs/village-guest-directory/${String(i + 1).padStart(2, "0")}.webp`,
  ),
  pdfUrl: "/docs/guest-directory-village.pdf",
};

const villageGuestDirButtons: Button[] = [];

/**
 * One Coffee, One Smile — the Blue Karma Children Foundation campaign booklet.
 * An 8-page page-flip presentation (A4) with a Download PDF button. Uses the
 * Blue Karma Secrets logo and the shared site icon, matching the guest
 * directories. Mirrors the live Directus row created by
 * scripts/create-one-coffee-one-smile-page.py.
 */
const oneCoffeeOneSmile: Page = {
  id: "page-one-coffee-one-smile",
  slug: "one-coffee-one-smile-blue-karma-secrets",
  title: "One Coffee",
  subtitle: "One Smile",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "BALI, INDONESIA",
  tagline: "One cup of coffee — one child's smile.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/one-coffee-one-smile-hero.webp",
  footerTitle: "Together, one cup at a time",
  metaTitle: "One Coffee, One Smile — Blue Karma Children Foundation",
  metaDescription:
    "One Coffee, One Smile — the Blue Karma Children Foundation campaign. Every cup shared helps bring a smile to a child in Bali. Read the presentation and download the PDF.",
  status: "published",
  sections: [],
  socialLinks: [
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmasecrets/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecrets" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
  ],
  gallery: Array.from(
    { length: 8 },
    (_, i) => `/docs/one-coffee-one-smile/${String(i + 1).padStart(2, "0")}.webp`,
  ),
  pdfUrl: "/docs/one-coffee-one-smile.pdf",
};

const oneCoffeeOneSmileButtons: Button[] = [];

/**
 * Oracle Yacht — the collection's private phinisi. A single-link landing page:
 * one "Visit Our Website" tile plus the yacht's own contact channels. Its own
 * enso brand mark and a photo of "The Oracle" at anchor. Mirrors the live
 * Directus row created by scripts/create-oracle-yacht-page.py.
 */
const oracleYacht: Page = {
  id: "page-oracle-yacht",
  slug: "oracleyacht",
  title: "Oracle",
  subtitle: "Yacht",
  brandName: "ORACLE",
  brandSuffix: "YACHT",
  location: "BALI, INDONESIA",
  tagline: "Sail the Indonesian seas aboard a private phinisi.",
  logo: "/assets/oracle-yacht-mark.png",
  backdrop: "/assets/oracle-yacht-hero.webp",
  footerTitle: "Your voyage begins here",
  metaTitle: "Oracle Yacht — Private Phinisi Charter in Indonesia",
  metaDescription:
    "Oracle Yacht — a private phinisi sailing Bali, Komodo and the Indonesian seas. Visit the website and get in touch to plan your cruise.",
  status: "published",
  sections: [{ key: "visit", label: "SET SAIL" }],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://wa.me/6282210164955?text=Hello%20Oracle%20Yacht.%20I%20am%20interested%20in%20a%20cruise.%20Can%20you%20please%20share%20some%20more%20information%20with%20me?" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/oracleyacht/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/oracleyacht" },
    { type: "email", label: "Email us", url: "mailto:info@oracleyacht.com" },
    { type: "phone", label: "Call us", url: "tel:+62361737898" },
  ],
};

const oracleYachtButtons: Button[] = [
  {
    id: "oracle-website",
    section: "visit",
    label: "Visit Our Website",
    subtitle: "oracleyacht.com",
    icon: "globe",
    url: "https://oracleyacht.com/",
    sort: 1,
    active: true,
  },
];

/**
 * Blue Karma Wellness — À la Carte Sessions. A 16-page page-flip booklet of
 * the holistic healing & wellness activities menu (Balinese healing, sound
 * healing, breathwork, chakra balancing, water-temple purification, …) with a
 * Download PDF button. Wellness branding + the shared Blue Karma Secrets icon.
 * Mirrors the live Directus row created by scripts/create-wellness-alacarte-page.py.
 */
const wellnessAlacarte: Page = {
  id: "page-wellness-alacarte",
  slug: "wellness-alacarte-bk",
  title: "Wellness",
  subtitle: "À la carte",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD & UMALAS, BALI",
  tagline: "Holistic healing & wellness activities.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/blue-karma-wellness-hero.webp",
  footerTitle: "Begin your healing journey",
  metaTitle: "Blue Karma Wellness — À la Carte Sessions",
  metaDescription:
    "Blue Karma Wellness à la carte — holistic healing and wellness sessions including Balinese healing, sound healing, breathwork, chakra balancing and water-temple purification. Browse the menu and download the PDF.",
  status: "published",
  sections: [],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmawellness/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecretswellness" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
  gallery: Array.from(
    { length: 16 },
    (_, i) => `/docs/wellness-alacarte/${String(i + 1).padStart(2, "0")}.webp`,
  ),
  pdfUrl: "/docs/wellness-alacarte.pdf",
};

const wellnessAlacarteButtons: Button[] = [];

/**
 * Blue Karma Wellness — Retreat Group Sessions & Workshops. An 8-page page-flip
 * booklet of the collective sessions menu (Balinese blessing ceremonies,
 * cultural workshops with a traditional healer, group healing, …) with a
 * Download PDF button. Wellness branding + the shared Blue Karma Secrets icon.
 * Mirrors the live Directus row created by scripts/create-wellness-retreat-group-page.py.
 */
const wellnessRetreatGroup: Page = {
  id: "page-wellness-retreat-group",
  slug: "wellness-retreat-group-bk",
  title: "Group Sessions",
  subtitle: "& Workshops",
  brandName: "BLUE KARMA",
  brandSuffix: "SECRETS",
  location: "UBUD & UMALAS, BALI",
  tagline: "Collective rituals, healing ceremonies & cultural workshops.",
  logo: "/assets/blue-karma-mark.png",
  backdrop: "/assets/blue-karma-wellness-hero.webp",
  footerTitle: "Begin your healing journey",
  metaTitle: "Blue Karma Wellness — Retreat Group Sessions & Workshops",
  metaDescription:
    "Blue Karma Wellness retreat group sessions & workshops — collective Balinese blessing ceremonies, group healing and cultural workshops with a traditional healer. Browse the menu and download the PDF.",
  status: "published",
  sections: [],
  socialLinks: [
    { type: "whatsapp", label: "WhatsApp", url: "https://api.whatsapp.com/send/?phone=6281990071888" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/bluekarmawellness/" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/bluekarmasecretswellness" },
    { type: "email", label: "Email us", url: "mailto:reservation@bluekarmasecrets.com" },
    { type: "phone", label: "Call us", url: "tel:+6281990071888" },
  ],
  gallery: Array.from(
    { length: 8 },
    (_, i) => `/docs/wellness-retreat-group/${String(i + 1).padStart(2, "0")}.webp`,
  ),
  pdfUrl: "/docs/wellness-retreat-group.pdf",
};

const wellnessRetreatGroupButtons: Button[] = [];

type SeedEntry = { page: Page; buttons: Button[] };

const SEED: Record<string, SeedEntry> = {
  [seminyak.slug]: { page: seminyak, buttons: seminyakButtons },
  [ubud.slug]: { page: ubud, buttons: ubudButtons },
  [village.slug]: { page: village, buttons: villageButtons },
  [bketo.slug]: { page: bketo, buttons: bketoButtons },
  [botanist.slug]: { page: botanist, buttons: botanistButtons },
  [hiiragi.slug]: { page: hiiragi, buttons: hiiragiButtons },
  [mudara.slug]: { page: mudara, buttons: mudaraButtons },
  [flyingBamboo.slug]: { page: flyingBamboo, buttons: flyingBambooButtons },
  [heiwa.slug]: { page: heiwa, buttons: heiwaButtons },
  [wellness.slug]: { page: wellness, buttons: wellnessButtons },
  [secrets.slug]: { page: secrets, buttons: secretsButtons },
  [spas.slug]: { page: spas, buttons: spasButtons },
  [bkRestaurants.slug]: { page: bkRestaurants, buttons: bkRestaurantsButtons },
  [extension.slug]: { page: extension, buttons: extensionButtons },
  [guestPref.slug]: { page: guestPref, buttons: guestPrefButtons },
  [villageExtension.slug]: { page: villageExtension, buttons: villageExtensionButtons },
  [villageGuestPref.slug]: { page: villageGuestPref, buttons: villageGuestPrefButtons },
  [seminyakGuestDir.slug]: { page: seminyakGuestDir, buttons: seminyakGuestDirButtons },
  [ubudGuestDir.slug]: { page: ubudGuestDir, buttons: ubudGuestDirButtons },
  [villageGuestDir.slug]: { page: villageGuestDir, buttons: villageGuestDirButtons },
  [oneCoffeeOneSmile.slug]: { page: oneCoffeeOneSmile, buttons: oneCoffeeOneSmileButtons },
  [oracleYacht.slug]: { page: oracleYacht, buttons: oracleYachtButtons },
  [wellnessAlacarte.slug]: { page: wellnessAlacarte, buttons: wellnessAlacarteButtons },
  [wellnessRetreatGroup.slug]: { page: wellnessRetreatGroup, buttons: wellnessRetreatGroupButtons },
};

export function getSeedEntry(slug: string): SeedEntry | null {
  return SEED[slug] ?? null;
}

export function getSeedSlugs(): string[] {
  return Object.values(SEED)
    .filter((e) => e.page.status === "published")
    .map((e) => e.page.slug);
}
