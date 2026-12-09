"use client";

import { useEffect, useRef, useState } from "react";
import type { PageFlip } from "page-flip";

/**
 * Page-flip book for a document gallery (e.g. a guest-directory PDF rendered to
 * one image per page). Swipe or drag the page corners on touch, click the
 * corners or the arrows on desktop. The library (page-flip / StPageFlip) is
 * imported lazily inside the effect so nothing touches the DOM during SSR.
 */
export function Flipbook({ pages, pdfUrl }: { pages: string[]; pdfUrl?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(pages.length);

  useEffect(() => {
    let destroyed = false;
    let pf: PageFlip | undefined;

    (async () => {
      const { PageFlip } = await import("page-flip");
      if (destroyed || !hostRef.current) return;

      pf = new PageFlip(hostRef.current, {
        width: 440,
        height: 606,
        size: "stretch",
        minWidth: 300,
        maxWidth: 520,
        minHeight: 413,
        maxHeight: 716,
        drawShadow: true,
        maxShadowOpacity: 0.5,
        showCover: true,
        mobileScrollSupport: true,
        useMouseEvents: true,
        flippingTime: 700,
      });

      pf.loadFromImages(pages);
      pf.on("flip", (e) => setPage(e.data as number));
      pf.on("init", () => setTotal(pf!.getPageCount()));
      flipRef.current = pf;
    })();

    return () => {
      destroyed = true;
      try {
        pf?.destroy();
      } catch {
        /* no-op */
      }
      flipRef.current = null;
    };
  }, [pages]);

  return (
    <div className="flipbook">
      <div className="flipbook-book" ref={hostRef} />
      <div className="flipbook-controls">
        <button
          type="button"
          className="flip-nav"
          onClick={() => flipRef.current?.flipPrev()}
          aria-label="Previous page"
        >
          ‹
        </button>
        <span className="flip-counter">
          {Math.min(page + 1, total)} / {total}
        </span>
        <button
          type="button"
          className="flip-nav"
          onClick={() => flipRef.current?.flipNext()}
          aria-label="Next page"
        >
          ›
        </button>
      </div>
      {pdfUrl && (
        <a
          className="doc-download"
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Download PDF
        </a>
      )}
    </div>
  );
}
