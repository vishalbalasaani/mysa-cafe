export function smoothScrollToHash(hash: string) {
  if (typeof window === "undefined") return;

  const targetId = hash.replace(/^#/, "");
  const targetY =
    targetId === "home"
      ? 0
      : (() => {
          const el = document.getElementById(targetId);
          if (!el) return 0;
          const scrollMarginTop =
            parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0;
          return Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY - scrollMarginTop
          );
        })();

  const startY = window.scrollY;
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) {
    return;
  }

  const duration = Math.min(950, Math.max(580, Math.abs(distance) * 0.6));
  let startTime: number | null = null;

  // Cubic ease-in-out for a calm, weighted editorial scroll glide.
  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, "", `#${targetId}`);
    }
  };

  window.requestAnimationFrame(step);
}
