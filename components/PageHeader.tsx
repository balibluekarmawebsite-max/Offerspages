import { MapPin } from "lucide-react";
import type { Page } from "@/lib/types";

export function PageTopbar({ page }: { page: Page }) {
  return (
    <nav className="page-topbar" aria-label="Property location">
      <span className="topbar-brand">
        {page.brandName}
        {page.brandSuffix && <span>{page.brandSuffix}</span>}
      </span>
      {page.location && (
        <span className="location-label">
          <MapPin size={13} strokeWidth={1.5} /> {page.location}
        </span>
      )}
    </nav>
  );
}

export function PageHeader({ page }: { page: Page }) {
  return (
    <header className="property-heading">
      {page.logo && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={page.logo}
          alt={`${page.title} brand mark`}
          className="property-mark reveal-logo"
        />
      )}
      <h1 className="reveal-up" style={{ ["--d" as string]: "80ms" }}>
        {page.title} <span>{page.subtitle}</span>
      </h1>
      <div className="heading-rule reveal-up" style={{ ["--d" as string]: "140ms" }} />
      {page.tagline && (
        <p className="reveal-up" style={{ ["--d" as string]: "200ms" }}>
          {page.tagline}
        </p>
      )}
    </header>
  );
}
