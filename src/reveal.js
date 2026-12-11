export function initReveals() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('main [data-reveal]');
  const intro = document.querySelector('.intro');
  const observer = new IntersectionObserver((entries) => {
    let cardIndex = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || target.dataset.revealState !== 'pending') continue;
      if (target.dataset.reveal === 'card') {
        target.style.setProperty('--reveal-delay', `${Math.min(cardIndex++, 4) * 45}ms`);
      }
      target.dataset.revealState = 'shown';
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -48px 0px' });

  for (const target of targets) target.dataset.revealState = 'pending';
  document.addEventListener('focusin', ({ target }) => {
    const reveal = target.closest('[data-reveal-state]');
    if (!reveal) return;
    observer.unobserve(reveal);
    delete reveal.dataset.revealState;
  });

  function observeTargets() {
    for (const target of targets) {
      if (target.dataset.revealState === 'pending') observer.observe(target);
    }
  }

  if (intro.hidden || intro.hasAttribute('data-opening')) {
    observeTargets();
    return;
  }

  const introObserver = new MutationObserver(() => {
    if (!intro.hidden && !intro.hasAttribute('data-opening')) return;
    introObserver.disconnect();
    observeTargets();
  });
  introObserver.observe(intro, { attributeFilter: ['hidden', 'data-opening'] });
}
