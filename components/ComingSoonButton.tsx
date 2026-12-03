"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

/**
 * A tile with no destination yet. Matches the sample behaviour: clicking opens
 * a small dialog explaining it's not available and offering a contact link.
 */
export function ComingSoonButton({
  className,
  title,
  contactUrl,
  children,
}: {
  className: string;
  title: string;
  contactUrl?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && (
        <div
          className="cs-overlay"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="cs-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cs-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="cs-title" className="cs-title">
              {title}
            </h3>
            <p className="cs-desc">
              This destination is not available yet. Please contact our team for
              assistance with your stay.
            </p>
            {contactUrl && (
              <a
                className="cs-action"
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} strokeWidth={1.6} /> Contact the team
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
