/**
 * Data model for the Offers / Linktree pages.
 *
 * This mirrors the Directus collections described in PROJECT_PLAN.md §3
 * (`pages` + `buttons`), extended with a few presentation fields the glass
 * design needs (button `subtitle`, `section`, `featured`; page `sections`,
 * `location`, `tagline`, `backdrop`). These extensions become extra columns
 * in the Directus schema — see lib/directus.ts for the mapping.
 */

export type IconName =
  | "book"
  | "concierge"
  | "calendar"
  | "sparkles"
  | "contact"
  | "globe"
  | "restaurant"
  | "spa"
  | "experiences"
  | "magazine"
  | "map"
  | "phone";

export type SocialType =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "map"
  | "email"
  | "phone";

export type SocialLink = {
  type: SocialType;
  url: string;
  label?: string;
};

/** A labelled group of buttons on a page (e.g. "A STAY TO REMEMBER"). */
export type Section = {
  key: string;
  label: string;
  /** Optional gold tag shown on the right, e.g. "EXCLUSIVE TO YOU". */
  tag?: string;
};

/** `buttons` collection. */
export type Button = {
  id: string;
  /** Which section (by key) this button belongs to. */
  section: string;
  label: string;
  subtitle?: string;
  /** Destination. When absent the button renders as "Coming soon". */
  url?: string;
  icon: IconName;
  /** Drag-to-order within its section (ascending). */
  sort: number;
  /** Toggle visible without deleting. */
  active: boolean;
  /** Inverted cream "hero" tile treatment. */
  featured?: boolean;
  /** Non-interactive info tile: no link, no chevron, not clickable. Used for
   * directory rows like in-room phone extensions. Pair with `value`. */
  display?: boolean;
  /** Value shown on the right of a `display` tile (e.g. an extension number). */
  value?: string;
  /** Optional schedule window (ISO strings). */
  startsAt?: string | null;
  endsAt?: string | null;
};

/** `pages` collection. */
export type Page = {
  id: string;
  /** Unique slug → /at/<slug>. */
  slug: string;
  /** Large serif display line, e.g. "Blue Karma". */
  title: string;
  /** Small uppercase line under the title, e.g. "Seminyak". */
  subtitle: string;
  /** Top-bar brand wordmark (bold part), e.g. "BLUE KARMA". */
  brandName: string;
  /** Top-bar brand wordmark (light part), e.g. "SECRETS". */
  brandSuffix?: string;
  /** Top-bar location, e.g. "SEMINYAK, BALI". */
  location: string;
  /** Welcoming line under the heading rule. */
  tagline?: string;
  /** Header brand mark image (path or URL). */
  logo: string;
  /** Edge-to-edge background photo (path or URL). */
  backdrop: string;
  /** Footer serif line, e.g. "Stay a little closer". */
  footerTitle?: string;
  /** Footer logo, e.g. Dijiwa (path or URL). */
  footerLogo?: string;
  /** Small footer caption under the footer logo. */
  footerCaption?: string;
  /** Per-page accent override (hex) → gold details. */
  themePrimary?: string;
  /** Per-page background shade override (hex). */
  themeBg?: string;
  /** SEO <title> override. Falls back to the generated "<name> — Exclusive
   * Offers & Guest Directory" default (hotel-oriented) when absent. */
  metaTitle?: string;
  /** SEO meta + social description override. Falls back to the generated
   * hotel-oriented default when absent. Useful for non-hotel pages
   * (restaurants, spas) where "guest directory / spa / experiences" is wrong. */
  metaDescription?: string;
  status: "draft" | "published";
  sections: Section[];
  socialLinks: SocialLink[];
  /** Document-booklet pages (e.g. a guest-directory PDF rendered to one image
   * per page): ordered image URLs. When set, the page renders them as a
   * scrollable booklet under the header, in place of button sections. */
  gallery?: string[];
  /** Optional source PDF, offered as a "Download PDF" action under a gallery. */
  pdfUrl?: string;
};

/** A page with its buttons already filtered + grouped for rendering. */
export type ResolvedPage = {
  page: Page;
  /** Visible buttons grouped by section key, in section order. */
  groups: { section: Section; buttons: Button[] }[];
};
