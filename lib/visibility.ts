import type { Button, Page, ResolvedPage } from "./types";

/**
 * Visibility rule (PROJECT_PLAN.md §3): show a button when
 *   active === true
 *   AND (startsAt is null OR now >= startsAt)
 *   AND (endsAt is null OR now <= endsAt)
 * ordered by `sort` ascending, within each section.
 */
export function isButtonVisible(button: Button, now: Date = new Date()): boolean {
  if (!button.active) return false;
  if (button.startsAt && now < new Date(button.startsAt)) return false;
  if (button.endsAt && now > new Date(button.endsAt)) return false;
  return true;
}

/** Group a page's visible buttons by section, in the page's section order. */
export function resolvePage(
  page: Page,
  buttons: Button[],
  now: Date = new Date(),
): ResolvedPage {
  const visible = buttons.filter((b) => isButtonVisible(b, now));
  const groups = page.sections
    .map((section) => ({
      section,
      buttons: visible
        .filter((b) => b.section === section.key)
        .sort((a, b) => a.sort - b.sort),
    }))
    .filter((group) => group.buttons.length > 0);
  return { page, groups };
}
