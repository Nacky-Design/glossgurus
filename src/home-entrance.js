import { completeIntro } from './intro.js';

const desktop = matchMedia('(min-width: 1101px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

export function initHomeEntrance(hero, intro) {
  const deepLink = location.hash && location.hash !== '#top';
  if (!desktop.matches || new URLSearchParams(location.search).has('podbor')) return;

  const { body } = document;
  const stages = ['film', 'interface', 'preview', 'complete'];
  const lastStep = stages.length - 1;
  let step = intro.hidden || window.scrollY > 0 || deepLink ? lastStep : 0;
  let lastWheel = -Infinity;
  const listeners = new AbortController();
  const { signal } = listeners;
  body.dataset.heroStage = stages[step];

  for (const target of [hero.querySelector('.hero-inner'), document.querySelector('.showcase-intro'), document.querySelector('.service-tabs')]) {
    target.removeAttribute('data-reveal');
  }

  function showStage(index) {
    step = index;
    body.dataset.heroStage = stages[step];
  }

  function finish() {
    showStage(lastStep);
  }

  function scrollStage(direction, newGesture) {
    if (!intro.hidden) return true;
    if (window.scrollY > 0 || (direction > 0 && step === lastStep)) return false;
    if (newGesture) showStage(Math.max(0, step + direction));
    return step < lastStep;
  }

  window.addEventListener('wheel', event => {
    if (event.ctrlKey || event.defaultPrevented || !event.cancelable || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (event.target.closest?.('dialog, .nav-service-links')) return;
    const newGesture = event.timeStamp - lastWheel > 160;
    lastWheel = event.timeStamp;
    if (scrollStage(Math.sign(event.deltaY), newGesture)) event.preventDefault();
  }, { passive: false, signal });

  document.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'End' || (event.key === 'Escape' && !intro.hidden)) {
      if (event.key !== 'Escape') completeIntro();
      finish();
      return;
    }
    if (event.target.closest?.('button, a, input, textarea, select, dialog, [contenteditable]')) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[event.key];
    if (direction && scrollStage(direction, !event.repeat)) event.preventDefault();
  }, { capture: true, signal });

  intro.querySelector('.intro-skip').addEventListener('click', finish, { capture: true, signal });
  document.addEventListener('click', event => {
    if (event.target.closest?.('a[href^="#"]')) finish();
  }, { capture: true, signal });
  desktop.addEventListener('change', () => {
    if (!desktop.matches) {
      delete body.dataset.heroStage;
      listeners.abort();
    }
  }, { signal });
  window.addEventListener('hashchange', finish, { signal });
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0 && step !== lastStep) finish();
  }, { passive: true, signal });
}
