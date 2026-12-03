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
  footerLogo: "/assets/dijiwa-logo.webp",
  footerCaption: "A COLLECTION OF MEANINGFUL JOURNEYS",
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
 * Second property — a TEMPLATE example that proves the multi-property flow:
 * its own slug, its own content, and a per-page theme override (warmer gold +
 * backdrop base) on top of the same glass system. External links are left as
 * "Coming soon" placeholders for staff to fill in — real URLs are not invented.
 *
 * NOTE: replace the backdrop image and fill in real links/contacts before
 * publishing this property for real.
 */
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
  backdrop: "/assets/seminyak.webp", // placeholder — swap for a real Ubud photo
  footerTitle: "Stay a little closer",
  footerLogo: "/assets/dijiwa-logo.webp",
  footerCaption: "A COLLECTION OF MEANINGFUL JOURNEYS",
  // Per-page theme override: a warmer champagne-rose accent + deeper base,
  // to visibly demonstrate that each property can shift palette.
  themePrimary: "#D8A25A",
  themeBg: "#1A1410",
  status: "published",
  sections: [
    { key: "featured", label: "A STAY TO REMEMBER", tag: "EXCLUSIVE TO YOU" },
    { key: "guest", label: "MAKE YOURSELF AT HOME" },
    { key: "discover", label: "A LITTLE MORE TO DISCOVER" },
  ],
  socialLinks: [],
};

const ubudButtons: Button[] = [
  {
    id: "ubud-book-direct",
    section: "featured",
    label: "Book Direct & Save More",
    subtitle: "Your next escape, with exclusive benefits",
    icon: "calendar",
    featured: true,
    sort: 1,
    active: true, // link to be filled in → renders as "Coming soon"
  },
  {
    // Demonstrates SCHEDULING: starts in the future, so the visibility rule
    // hides it today. It will appear automatically from the start date.
    id: "ubud-nyepi-offer",
    section: "featured",
    label: "Nyepi Season Offer",
    subtitle: "A seasonal escape — opens soon",
    icon: "sparkles",
    sort: 2,
    active: true,
    startsAt: "2027-01-01T00:00:00.000Z",
  },
  {
    id: "ubud-directory",
    section: "guest",
    label: "Guest Directory",
    subtitle: "The little details of your stay",
    icon: "book",
    sort: 1,
    active: true,
  },
  {
    id: "ubud-contact",
    section: "guest",
    label: "Contact Us",
    subtitle: "We would love to hear from you",
    icon: "contact",
    sort: 2,
    active: true,
  },
  {
    id: "ubud-spa",
    section: "discover",
    label: "Jungle Spa",
    subtitle: "A moment to restore and reconnect",
    icon: "spa",
    sort: 1,
    active: true,
  },
  {
    // Demonstrates the ACTIVE toggle: switched off, so it is hidden without
    // being deleted. Flip active → true to show it.
    id: "ubud-magazine",
    section: "discover",
    label: "Read Our Magazine",
    subtitle: "Stories from our world",
    icon: "magazine",
    sort: 2,
    active: false,
  },
];

type SeedEntry = { page: Page; buttons: Button[] };

const SEED: Record<string, SeedEntry> = {
  [seminyak.slug]: { page: seminyak, buttons: seminyakButtons },
  [ubud.slug]: { page: ubud, buttons: ubudButtons },
};

export function getSeedEntry(slug: string): SeedEntry | null {
  return SEED[slug] ?? null;
}

export function getSeedSlugs(): string[] {
  return Object.values(SEED)
    .filter((e) => e.page.status === "published")
    .map((e) => e.page.slug);
}
