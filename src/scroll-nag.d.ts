export interface ScrollNagOptions {
  /** Time to wait before showing if still at the top (`3000`, `"3s"`, `"1500ms"`). Defaults to `3000`. */
  delay?: number | string;
  /** Maximum `window.scrollY` (px) still considered "at the top". Defaults to `0`. */
  threshold?: number | string;
  /** Label text when no children are provided. Defaults to `"Scroll"`. */
  label?: string;
}

export const SCROLL_NAG_KEYS: readonly string[];

export function scrollNag(
  node: HTMLElement,
  options?: ScrollNagOptions,
): {
  update(next?: ScrollNagOptions): void;
  destroy(): void;
};
