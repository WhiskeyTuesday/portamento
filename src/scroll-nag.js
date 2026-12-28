// ScrollNag controller: shared by <pt-scroll-nag>, Svelte, React, and plain JS.
// Waits `delay` ms, then shows while the page is scrollable and scrollY <= threshold.

export const SCROLL_NAG_KEYS = ["delay", "threshold", "label"];

const ARROW_DURATIONS = ["900ms", "800ms", "700ms"];

function parseDelay(value) {
  if (value == null || value === "") return 3000;
  if (typeof value === "number") return Number.isFinite(value) ? Math.max(0, value) : 3000;
  const s = String(value).trim();
  if (s.endsWith("ms")) {
    const n = parseFloat(s);
    return Number.isFinite(n) ? Math.max(0, n) : 3000;
  }
  if (s.endsWith("s")) {
    const n = parseFloat(s);
    return Number.isFinite(n) ? Math.max(0, n * 1000) : 3000;
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? Math.max(0, n) : 3000;
}

function parseThreshold(value) {
  if (value == null || value === "") return 0;
  const n = typeof value === "number" ? value : parseFloat(String(value));
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

export function scrollNag(node, initial = {}) {
  let delayMs = parseDelay(initial.delay);
  let threshold = parseThreshold(initial.threshold);
  let ready = false;
  let timer = null;
  let defaultLabelNode = null;

  node.classList.add("pt-scroll-nag");
  if (!node.hasAttribute("aria-hidden")) node.setAttribute("aria-hidden", "true");

  // Ensure cascading chevrons exist once.
  let arrowsWrap = node.querySelector(":scope > .pt-scroll-nag__arrows");
  if (!arrowsWrap) {
    arrowsWrap = document.createElement("span");
    arrowsWrap.className = "pt-scroll-nag__arrows";
    for (const dur of ARROW_DURATIONS) {
      const arrow = document.createElement("span");
      arrow.className = "pt-scroll-nag__arrow";
      arrow.style.setProperty("--_pt-arrow-duration", dur);
      arrowsWrap.append(arrow);
    }
    node.append(arrowsWrap);
  }

  function hasUserContent() {
    for (const child of node.childNodes) {
      if (child === arrowsWrap || child === defaultLabelNode) continue;
      if (child.nodeType === Node.TEXT_NODE && !child.textContent.trim()) continue;
      return true;
    }
    return false;
  }

  function syncLabel(label) {
    const explicit = label != null && String(label).trim() !== "" ? String(label) : null;
    if (explicit != null || !hasUserContent()) {
      if (!defaultLabelNode) {
        defaultLabelNode = document.createElement("span");
        defaultLabelNode.className = "pt-scroll-nag__label";
        node.insertBefore(defaultLabelNode, arrowsWrap);
      }
      defaultLabelNode.textContent = explicit ?? "Scroll";
    } else if (defaultLabelNode) {
      defaultLabelNode.remove();
      defaultLabelNode = null;
    }
  }

  function syncVisibility() {
    if (typeof window === "undefined") return;
    const scrollable = document.documentElement.scrollHeight > window.innerHeight;
    const visible = ready && scrollable && window.scrollY <= threshold;
    if (visible) node.setAttribute("data-pt-visible", "");
    else node.removeAttribute("data-pt-visible");
  }

  function schedule() {
    clearTimeout(timer);
    if (delayMs === 0) {
      ready = true;
      syncVisibility();
    } else {
      ready = false;
      syncVisibility();
      timer = setTimeout(() => {
        ready = true;
        syncVisibility();
      }, delayMs);
    }
  }

  syncLabel(initial.label);
  schedule();

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", syncVisibility, { passive: true });
    window.addEventListener("resize", syncVisibility, { passive: true });
  }

  return {
    update(next = {}) {
      const nextDelay = parseDelay(next.delay);
      threshold = parseThreshold(next.threshold);
      syncLabel(next.label);
      if (nextDelay !== delayMs) {
        delayMs = nextDelay;
        schedule();
      } else {
        syncVisibility();
      }
    },
    destroy() {
      clearTimeout(timer);
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", syncVisibility);
        window.removeEventListener("resize", syncVisibility);
      }
      node.removeAttribute("data-pt-visible");
      node.classList.remove("pt-scroll-nag");
      arrowsWrap?.remove();
      defaultLabelNode?.remove();
    },
  };
}
