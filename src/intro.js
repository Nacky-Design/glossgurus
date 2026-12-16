const $ = (selector) => document.querySelector(selector);
const compact = matchMedia('(max-width: 700px)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const heroAction = $('.hero-quote');
const intro = $('.intro');
const introSkip = $('.intro-skip');
const introLogo = $('.intro-logo');
let introStarted = 0;
let introRequested = false;
let introTimer;
let readyTimer;
let introLayers = null;

export function completeIntro() {
  if (intro.hidden) return;
  clearTimeout(introTimer);
  clearTimeout(readyTimer);
  intro.hidden = true;
  intro.removeAttribute('data-opening');
  try { sessionStorage.setItem('gg-intro-seen', '1'); } catch { /* Session storage can be disabled. */ }
  intro.dispatchEvent(new Event('introcomplete'));
}

function revealIntro() {
  if (intro.hidden || intro.hasAttribute('data-opening')) return;
  clearTimeout(readyTimer);
  const holdRemaining = (compact.matches ? 400 : 760) - (performance.now() - introStarted);
  if (holdRemaining > 0) {
    clearTimeout(introTimer);
    introTimer = setTimeout(revealIntro, holdRemaining);
    return;
  }
  if (introLayers) introLogo.replaceChildren(introLayers);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (intro.hidden) return;
    intro.setAttribute('data-opening', '');
    introTimer = setTimeout(completeIntro, compact.matches ? 700 : 1160);
  }));
}

function requestIntroReveal() {
  if (intro.hidden || introRequested) return;
  introRequested = true;
  revealIntro();
}

function beginIntro() {
  let seen = false;
  try { seen = sessionStorage.getItem('gg-intro-seen') === '1'; } catch { /* Optional persistence. */ }
  const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  const deepLink = location.hash && location.hash !== '#top';
  if (reduceMotion.matches || (!reloaded && (seen || deepLink))) return;
  intro.hidden = false;
  introStarted = performance.now();
  readyTimer = setTimeout(requestIntroReveal, compact.matches ? 560 : 1250);
  fetch(import.meta.env.BASE_URL + 'assets/brand/glossgurus-animation-layers.svg').then((response) => {
    if (!response.ok) return '';
    return response.text();
  }).then((svg) => {
    if (!svg) return;
    introLayers = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
    introLayers.setAttribute('role', 'img');
    introLayers.setAttribute('aria-label', 'GlossGurus Detailing');
  }).catch(() => { /* The original logo remains the reveal artwork. */ });
}

introSkip.addEventListener('click', () => {
  completeIntro();
  heroAction.focus({ preventScroll: true });
});
let gesture = 0;
window.addEventListener('wheel', (event) => {
  if (intro.hidden || event.ctrlKey) return;
  gesture += Math.abs(event.deltaY) * (event.deltaMode === 1 ? 16 : 1);
  if (gesture >= 30) requestIntroReveal();
}, { passive: true });

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !intro.hidden) {
    completeIntro();
    heroAction.focus({ preventScroll: true });
  }
});
window.addEventListener('scroll', () => {
  if (scrollY >= 30) requestIntroReveal();
}, { passive: true });
beginIntro();
