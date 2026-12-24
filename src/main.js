import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/studio.css';
import '../styles/home-entrance.css';
import '../styles/home-editorial.css';
import '../styles/home-editorial-closing.css';
import './carkviz-dialog.js';
import './works-gallery.js';
import { initWorksVideo } from './works-video.js';
import { initHeroFilm } from './hero-film.js';
import { initHomeEntrance } from './home-entrance.js';
import { completeIntro } from './intro.js';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initReveals } from './reveal.js';
import { initStudioFigures } from './studio-figures.js';
import { initQuote } from './quote.js';
import { readServiceHash } from './service-showcase.js';
import { initHomeEditorial, serviceCategories } from './home-editorial.js';

const $ = (selector) => document.querySelector(selector);
const compactHome = matchMedia('(max-width: 700px), (max-width: 1000px) and (orientation: landscape) and (pointer: coarse)');
const openQuote = initQuote(services, imageFiles, { beforeOpen: completeIntro });
const hero = $('.hero');
resetMobileReloadPosition();
const openServiceFromMenu = initHomeEditorial(openQuote);
initNavigation(openServiceFromMenu, { serviceCategories });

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

initHomeEntrance(hero, $('.intro'));
initHeroFilm(hero);
initWorksVideo();
initReveals();
initStudioFigures($('.gg-about-stats'));
