import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/studio.css';
import './carkviz-dialog.js';
import './works-gallery.js';
import { initWorksVideo } from './works-video.js';
import { initHeroFilm } from './hero-film.js';
import { completeIntro } from './intro.js';
import { services, imageFiles, servicePageHref } from './services.js';
import { desktopNavigation, initNavigation } from './navigation.js';
import { initReveals } from './reveal.js';
import { initQuote } from './quote.js';
import { initServiceShowcase, readServiceHash, serviceGroups } from './service-showcase.js';

const $ = (selector) => document.querySelector(selector);
const compactHome = matchMedia('(max-width: 700px), (max-width: 1000px) and (orientation: landscape) and (pointer: coarse)');
const openQuote = initQuote(services, imageFiles, { beforeOpen: completeIntro });
const serviceCards = $('.service-cards');
const servicePanel = $('#service-panel');
const header = $('.site-header');
const hero = $('.hero');
const heroActions = $('.hero-bottom');
const serviceSummary = servicePanel.querySelector('.service-summary');
resetMobileReloadPosition();
const initialDirection = history.state?.homeDirection;
const openServiceFromMenu = initServiceShowcase(openQuote, {
  initialDirection: services.has(initialDirection) ? initialDirection : undefined,
  manageHash: true,
});
initNavigation(openServiceFromMenu);
let headerFrame;

function easedProgress(value) {
  const progress = Math.min(1, Math.max(0, value));
  return progress * progress * (3 - 2 * progress);
}

function syncHeader() {
  const compact = compactHome.matches;
  const headerHeight = header.offsetHeight;
  const headerEnd = headerHeight + (desktopNavigation.matches ? header.offsetTop : 0);
  const clearance = headerEnd + 8;
  const fadeDistance = headerHeight * 2.4;
  const fadeEnd = clearance + headerHeight + 34;
  const fadeStart = fadeEnd + fadeDistance;
  const heroBottom = hero.getBoundingClientRect().bottom;
  const heroFade = compact ? 0 : easedProgress((fadeStart - heroBottom) / fadeDistance);
  const panelFade = compact ? 0 : easedProgress((fadeStart - servicePanel.getBoundingClientRect().bottom) / fadeDistance);
  const actionsOpacity = compact ? 1 : Math.min(easedProgress((heroActions.getBoundingClientRect().top - clearance) / 40), 1 - easedProgress(heroFade * 1.8));
  hero.style.setProperty('--section-handoff', heroFade);
  hero.style.setProperty('--hero-actions-opacity', actionsOpacity);
  heroActions.inert = actionsOpacity === 0;
  servicePanel.style.setProperty('--section-handoff', panelFade);
  serviceSummary.inert = panelFade >= .5;
}

function scheduleHeaderSync() {
  if (headerFrame !== undefined) return;
  headerFrame = requestAnimationFrame(() => {
    headerFrame = undefined;
    syncHeader();
  });
}

window.addEventListener('scroll', scheduleHeaderSync, { passive: true });
window.addEventListener('resize', scheduleHeaderSync);
window.addEventListener('pageshow', scheduleHeaderSync);
document.fonts.ready.then(scheduleHeaderSync);

for (const [id, item] of services) {
  const card = document.createElement('a');
  const page = servicePageHref(item);
  card.href = page ?? 'mailto:tinting-msk@yandex.ru';
  if (!page) card.dataset.quote = '';
  card.setAttribute('aria-label', page ? item.title : item.title + ' — получить расчёт');
  card.className = 'service-card';
  card.dataset.service = id;
  card.dataset.reveal = 'card';
  const cover = document.createElement('div');
  cover.className = 'service-card-media';
  const image = new Image();
  image.loading = 'lazy';
  image.fetchPriority = 'low';
  image.src = imageFiles[id];
  image.alt = '';
  cover.append(image);
  const body = document.createElement('div');
  body.className = 'service-card-body';
  const title = document.createElement('h3');
  title.className = 'service-card-title';
  title.textContent = item.title;
  const arrow = document.createElement('span');
  arrow.className = 'service-card-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>';
  body.append(title, arrow);
  card.append(cover, body);
  serviceCards.append(card);
}

function resetMobileReloadPosition() {
  if (!compactHome.matches || performance.getEntriesByType('navigation')[0]?.type !== 'reload') return;
  const url = new URL(location.href);
  const direction = readServiceHash();
  const servicesAnchor = url.hash === '#services' || direction !== null;
  if (url.searchParams.has('podbor') || (url.hash && url.hash !== '#top' && !servicesAnchor)) return;

  if (servicesAnchor) {
    url.hash = '';
    history.replaceState({ ...history.state, homeDirection: direction }, '', url);
  }

  const restoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  window.scrollTo({ top: 0, behavior: 'instant' });
  window.addEventListener('pageshow', () => requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    history.scrollRestoration = restoration;
  }), { once: true });
}

const picker = $('.picker');
function filterServices(need) {
  for (const item of picker.children) item.setAttribute('aria-pressed', String(item.dataset.need === need));
  const ids = serviceGroups[need];
  for (const card of serviceCards.children) card.hidden = Boolean(ids && !ids.includes(card.dataset.service));
  picker.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  $('#selection-status').textContent = ids ? 'Подходящие услуги: ' + ids.map(id => services.get(id).title).join(', ') : 'Показаны все услуги';
}
picker.addEventListener('click', (event) => {
  const button = event.target.closest('[data-need]');
  if (button) filterServices(button.dataset.need);
});
document.querySelectorAll('[data-direction-filter]').forEach((link) => {
  link.addEventListener('click', () => filterServices(link.dataset.directionFilter));
});

const addressLink = $('.hero-address');
const addressUrl = new URL(addressLink.href);
const address = addressUrl.searchParams.get('text');
const previewUrl = new URL('/map-widget/v1/', addressUrl);
previewUrl.search = new URLSearchParams({ mode: 'search', text: address, z: '17', scroll: 'false' });
const mapPreview = $('.hero-map-preview iframe');
// The map shares bandwidth with the hero film. Keep the address and map button
// usable on compact screens and load the interactive map only when opened.
if (!compactHome.matches) {
  if (navigator.onLine) mapPreview.src = previewUrl.href;
  else window.addEventListener('online', () => { mapPreview.src = previewUrl.href; }, { once: true });
}

const mapDialog = $('#studio-map');
if (typeof mapDialog.showModal === 'function') {
  const routeUrl = new URL(addressUrl);
  routeUrl.search = new URLSearchParams({ mode: 'routes', rtext: `~${address}`, rtt: 'auto' });
  const routeEmbedUrl = new URL(previewUrl);
  routeEmbedUrl.search = routeUrl.search;
  const frame = mapDialog.querySelector('iframe');
  mapDialog.querySelector('.map-dialog-actions a').href = routeUrl.href;
  addressLink.setAttribute('aria-haspopup', 'dialog');
  addressLink.setAttribute('aria-controls', mapDialog.id);

  addressLink.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    mapDialog.showModal();
    if (!frame.hasAttribute('src')) frame.src = routeEmbedUrl.href;
  });
  mapDialog.querySelector('.dialog-close').addEventListener('click', () => mapDialog.close());
  mapDialog.addEventListener('click', (event) => {
    if (event.target === mapDialog) mapDialog.close();
  });
}

syncHeader();
initHeroFilm(hero);
initWorksVideo();
initReveals();
