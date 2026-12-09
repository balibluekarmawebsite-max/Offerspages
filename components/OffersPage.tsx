import type { CSSProperties } from "react";
import type { ResolvedPage } from "@/lib/types";
import { PageHeader, PageTopbar } from "./PageHeader";
import { LinkButton } from "./LinkButton";
import { SocialBar } from "./SocialBar";

export function OffersPage({ resolved }: { resolved: ResolvedPage }) {
  const { page, groups } = resolved;

  // Per-page theme overrides on top of the default glass system.
  const themeVars: CSSProperties & Record<string, string> = {};
  if (page.themePrimary) themeVars["--detail-gold"] = page.themePrimary;
  if (page.themeBg) themeVars["--backdrop-base"] = page.themeBg;

  // "Coming soon" tiles point guests to the first contact channel (WhatsApp).
  const contactUrl = page.socialLinks[0]?.url;

  // Running index for the staggered reveal across every tile on the page.
  let tileIndex = 0;

  return (
    <div className="offers-page" style={themeVars}>
      <div className="property-backdrop" aria-hidden="true">
        {page.backdrop && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={page.backdrop} alt="" fetchPriority="high" />
        )}
        <div className="property-shade" />
      </div>

      <PageTopbar page={page} />

      <main className="offers-main">
        <PageHeader page={page} />

        {page.gallery && page.gallery.length > 0 && (
          <section className="doc-booklet" aria-label="Guest directory">
            {page.gallery.map((src, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={i}
                src={src}
                alt={`Page ${i + 1}`}
                className="doc-page"
                loading={i < 2 ? "eager" : "lazy"}
              />
            ))}
            {page.pdfUrl && (
              <a
                className="doc-download"
                href={page.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download PDF
              </a>
            )}
          </section>
        )}

        {groups.map(({ section, buttons }) => (
          <section
            key={section.key}
            aria-labelledby={`sec-${section.key}`}
            className="link-section"
          >
            <div className="section-heading">
              <h2 id={`sec-${section.key}`}>{section.label}</h2>
              {section.tag && <span>{section.tag}</span>}
            </div>
            <div className="tile-list">
              {buttons.map((button) => {
                const i = tileIndex++;
                return (
                  <div
                    key={button.id}
                    className="reveal-tile"
                    style={{ ["--i" as string]: i }}
                  >
                    <LinkButton button={button} contactUrl={contactUrl} />
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <footer className="property-footer">
          {page.footerTitle && <p>{page.footerTitle}</p>}
          <SocialBar links={page.socialLinks} />
          {(page.footerLogo || page.footerCaption) && (
            <div className="footer-rule" />
          )}
          {page.footerLogo && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={page.footerLogo}
              alt="Dijiwa Sanctuaries"
              className="dijiwa-mark"
            />
          )}
          {page.footerCaption && (
            <span className="footer-caption">{page.footerCaption}</span>
          )}
        </footer>
      </main>
    </div>
  );
}
