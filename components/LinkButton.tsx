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
  const className = `offer-tile${button.featured ? " offer-tile-featured" : ""}${
    button.display ? " offer-tile-static" : ""
  }`;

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
        {button.display ? (
          button.value && <span className="tile-value">{button.value}</span>
        ) : button.url ? (
          <ArrowUpRight aria-hidden="true" strokeWidth={1.4} />
        ) : (
          <span className="soon-label">Coming soon</span>
        )}
      </span>
    </>
  );

  // Display-only tile (e.g. a phone extension): non-interactive, no link.
  if (button.display) {
    return <div className={className}>{inner}</div>;
  }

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
