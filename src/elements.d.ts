export { filmstrip, FILMSTRIP_KEYS } from "./filmstrip.js";
export type { FilmstripOptions } from "./filmstrip.js";
export { scrollNag, SCROLL_NAG_KEYS } from "./scroll-nag.js";
export type { ScrollNagOptions } from "./scroll-nag.js";

/** Defines <pt-frame>, <pt-row>, <pt-layer>, <pt-anim>, <pt-filmstrip> and <pt-scroll-nag>. Runs on import. */
export function defineElements(): void;

declare global {
  interface HTMLElementTagNameMap {
    "pt-frame": HTMLElement;
    "pt-row": HTMLElement;
    "pt-layer": HTMLElement;
    "pt-anim": HTMLElement;
    "pt-filmstrip": HTMLElement;
    "pt-scroll-nag": HTMLElement;
  }
}

/**
 * Names your own widths for fluid stops and breakpoints, e.g. `defineWidths({ phone: 700 })`
 * and then `cols="body @phone:1..6"` or `stackBelow="phone"`. Call before rendering.
 */
export function defineWidths(widths: Record<string, number>): void;
