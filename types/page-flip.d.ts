/** Minimal ambient types for the `page-flip` (StPageFlip) library — only the
 * surface we use. The published package ships no .d.ts for its browser build. */
declare module "page-flip" {
  export class PageFlip {
    constructor(element: HTMLElement, settings: Record<string, unknown>);
    loadFromImages(images: string[]): void;
    loadFromHTML(items: NodeListOf<Element> | HTMLElement[]): void;
    on(event: "flip" | "changeState" | "init" | "changeOrientation", cb: (e: { data: unknown }) => void): void;
    flipNext(corner?: "top" | "bottom"): void;
    flipPrev(corner?: "top" | "bottom"): void;
    getPageCount(): number;
    getCurrentPageIndex(): number;
    destroy(): void;
    update(): void;
  }
}
