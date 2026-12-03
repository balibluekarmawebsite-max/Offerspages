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

type SeedEntry = { page: Page; buttons: Button[] };

const SEED: Record<string, SeedEntry> = {
  [seminyak.slug]: { page: seminyak, buttons: seminyakButtons },
};

export function getSeedEntry(slug: string): SeedEntry | null {
  return SEED[slug] ?? null;
}

export function getSeedSlugs(): string[] {
  return Object.values(SEED)
    .filter((e) => e.page.status === "published")
    .map((e) => e.page.slug);
}
