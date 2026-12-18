import { completeIntro } from './intro.js';

const desktop = matchMedia('(min-width: 1101px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

export function initHomeEntrance(hero, intro) {
  const deepLink = location.hash && location.hash !== '#top';
  if (!desktop.matches || intro.hidden || window.scrollY > 0 || deepLink || new URLSearchParams(location.search).has('podbor')) return;

  const { body } = document;
  const stages = ['film', 'interface', 'preview'];
  let step = 0;
  let lastWheel = -Infinity;
  const listeners = new AbortController();
  const { signal } = listeners;
  body.dataset.heroStage = stages[step];

  // The first two gestures control the entrance. The rest of the page uses native scrolling.
  for (const target of [hero.querySelector('.hero-inner'), document.querySelector('.showcase-intro'), document.querySelector('.service-tabs')]) {
    target.removeAttribute('data-reveal');
  }

  function finish() {
    body.dataset.heroStage = 'complete';
    listeners.abort();
  }

  function skip() {
    delete body.dataset.heroStage;
    listeners.abort();
  }

  function next() {
    step += 1;
    if (step === stages.length) finish();
    else body.dataset.heroStage = stages[step];
  }

  window.addEventListener('wheel', event => {
    if (event.ctrlKey || event.defaultPrevented || !event.cancelable || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (event.target.closest?.('dialog, .nav-service-links')) return;
    const newGesture = event.timeStamp - lastWheel > 160;
    lastWheel = event.timeStamp;
    if (!intro.hidden || !newGesture || event.deltaY <= 0) {
      event.preventDefault();
      return;
    }
    next();
    if (step < stages.length) event.preventDefault();
  }, { passive: false, signal });

  document.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'End' || (event.key === 'Escape' && !intro.hidden)) {
      if (event.key !== 'Escape') completeIntro();
      skip();
      return;
    }
    if (!intro.hidden || event.target.closest?.('button, a, input, textarea, select, dialog, [contenteditable]')) return;
    if (!['ArrowDown', 'PageDown', ' '].includes(event.key) || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    if (!event.repeat) next();
    if (step < stages.length) event.preventDefault();
  }, { capture: true, signal });

  intro.querySelector('.intro-skip').addEventListener('click', skip, { capture: true, signal });
  document.addEventListener('click', event => {
    if (event.target.closest?.('a[href^="#"]')) skip();
  }, { capture: true, signal });
  desktop.addEventListener('change', skip, { signal });
  window.addEventListener('hashchange', skip, { signal });
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) skip();
  }, { passive: true, signal });
}
