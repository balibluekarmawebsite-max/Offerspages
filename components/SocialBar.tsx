import { Globe2 } from "lucide-react";
import { socialIcons } from "@/lib/icons";
import type { SocialLink } from "@/lib/types";

export function SocialBar({ links }: { links: SocialLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className="social-links">
      {links.map((item) => {
        const Icon = socialIcons[item.type] ?? Globe2;
        const external = item.url.startsWith("https:") || item.url.startsWith("http:");
        return (
          <a
            key={item.type + item.url}
            className="social-button"
            href={item.url}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={item.label ?? item.type}
            title={item.label ?? item.type}
          >
            <Icon strokeWidth={1.5} />
          </a>
        );
      })}
    </div>
  );
}
