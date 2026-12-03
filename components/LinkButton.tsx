import { ArrowUpRight } from "lucide-react";
import { tileIcons } from "@/lib/icons";
import type { Button } from "@/lib/types";
import { ComingSoonButton } from "./ComingSoonButton";

export function LinkButton({
  button,
  contactUrl,
}: {
  button: Button;
  contactUrl?: string;
}) {
  const Icon = tileIcons[button.icon];
  const className = `offer-tile${button.featured ? " offer-tile-featured" : ""}`;

  const inner = (
    <>
      <span className="tile-icon">
        <Icon strokeWidth={1.4} aria-hidden="true" />
      </span>
      <span className="tile-text">
        <span className="tile-title">{button.label}</span>
        {button.subtitle && (
          <span className="tile-subtitle">{button.subtitle}</span>
        )}
      </span>
      <span className="tile-end">
        {button.url ? (
          <ArrowUpRight aria-hidden="true" strokeWidth={1.4} />
        ) : (
          <span className="soon-label">Coming soon</span>
        )}
      </span>
    </>
  );

  if (button.url) {
    return (
      <a
        className={className}
        href={button.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {inner}
      </a>
    );
  }

  return (
    <ComingSoonButton
      className={className}
      title={button.label}
      contactUrl={contactUrl}
    >
      {inner}
    </ComingSoonButton>
  );
}
