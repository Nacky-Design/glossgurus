export function initStudioFigures(figures) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const counters = [...figures.querySelectorAll('[data-count]')].map(element => ({
    element,
    total: Number(element.textContent),
  }));
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const startedAt = performance.now();

    function count(now) {
      const progress = reducedMotion.matches ? 1 : Math.min(1, (now - startedAt) / 1200);
      const eased = 1 - (1 - progress) ** 3;
      for (const { element, total } of counters) {
        element.textContent = Math.floor(eased * total);
      }
      if (progress < 1) requestAnimationFrame(count);
    }

    count(startedAt);
  }, { threshold: .25 });
  observer.observe(figures);
}
