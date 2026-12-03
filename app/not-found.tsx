import Link from "next/link";

export default function NotFound() {
  return (
    <div className="offers-page">
      <div className="property-backdrop" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/seminyak-pool.webp" alt="" />
        <div className="property-shade" />
      </div>
      <main className="offers-main" style={{ paddingTop: 120, textAlign: "center" }}>
        <header className="property-heading">
          <h1>
            Not here <span>Page unavailable</span>
          </h1>
          <div className="heading-rule" />
          <p>This offers page doesn&apos;t exist or isn&apos;t published yet.</p>
        </header>
        <div className="tile-list" style={{ maxWidth: 260, margin: "8px auto 0" }}>
          <Link className="offer-tile offer-tile-featured" href="/" style={{ justifyContent: "center" }}>
            <span className="tile-text" style={{ textAlign: "center" }}>
              <span className="tile-title">Back to Blue Karma</span>
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
