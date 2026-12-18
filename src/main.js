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
import { formatRussianText } from './typography.js';
import { directionOptions } from './direction-options.js';

const $ = (selector) => document.querySelector(selector);
const compactHome = matchMedia('(max-width: 700px), (max-width: 1000px) and (orientation: landscape) and (pointer: coarse)');
const photoPath = import.meta.env.BASE_URL + 'assets/photos/';
const subject = {
  'body-wrap': 'Нанесение прозрачной защитной плёнки на капот',
  restyle: 'Нанесение цветной виниловой плёнки на дверь',
  tint: 'Тонировочная плёнка на боковом стекле',
  'glass-protection': 'Защитная плёнка на лобовом стекле',
  wash: 'Ручная мойка кузова',
  'interior-clean': 'Чистка обивки сиденья экстрактором',
  polish: 'Полировка переднего крыла роторной машинкой',
  'interior-film': 'Оклейка центральной консоли прозрачной плёнкой',
  dechrome: 'Оклейка хромированной окантовки чёрной плёнкой',
  care: 'Нанесение средства для ухода за кожей',
};
const groups = {
  protect: ['body-wrap'],
  color: ['restyle', 'dechrome'],
  shine: ['polish', 'wash', 'care'],
  interior: ['interior-clean', 'interior-film'],
  glass: ['tint', 'glass-protection'],
  care: ['wash', 'interior-clean', 'polish', 'interior-film', 'care'],
};
const serviceIcons = {
  shield: '<path d="M12 3c2.6 2 5.3 2.8 8 3v5.2c0 4.5-3 7.6-8 9.8-5.2-2.2-8-5.3-8-9.8V6c2.7-.2 5.4-1 8-3Z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
  sparkle: '<path d="M9 2c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6Zm8 9c0 3-1.5 4.5-4.5 4.5 3 0 4.5 1.5 4.5 4.5 0-3 1.5-4.5 4.5-4.5-3 0-4.5-1.5-4.5-4.5ZM5 16v5m-2.5-2.5h5"/>',
  seat: '<path d="M8 4a2 2 0 1 1 4 0v2a2 2 0 1 1-4 0Zm-1 6 2 5h7a3 3 0 0 1 3 3v2H9a2 2 0 0 1-2-2l-2-6a1.6 1.6 0 0 1 2-2Z"/><path d="M5 20h15"/>',
  car: '<path d="M3 16v3m18-3v3M4 11l1.6-4.4A2 2 0 0 1 7.5 5h9a2 2 0 0 1 1.9 1.6L20 11M3 17h18v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Zm3-3h2m8 0h2"/>',
  glass: '<path d="m5 5-3 13h20L19 5H5Z"/><path d="m6 15 5-6m3 5 3-3"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18h1a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1-2.6H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"/><path d="M7 10h.01M10 7h.01M15 7h.01M18 11h.01" stroke-width="2.6"/>',
  trim: '<path d="M8 4h9l3 5v5l-6 6H7l-3-3v-7Z"/><path d="m3 21 18-18"/>',
  drop: '<path d="M12 3c-2.5 3.7-6 7.3-6 11a6 6 0 1 0 12 0c0-3.7-3.5-7.3-6-11Z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
  brush: '<path d="m13 10 6-6a1.4 1.4 0 0 1 2 2l-6 6m-2-2 2 2-3 3-3-3Z"/><path d="M10 12a4 4 0 0 0-4 4c0 1.5-.7 2.7-2 4h5a5 5 0 0 0 4-5"/>',
};
const directions = [
  {
    id: 'body-wrap', need: 'protect', title: 'Защитить кузов', photo: photoPath + 'direction-protect.webp', icon: 'shield',
    description: ['Плёнка защищает кузов', 'от сколов и царапин.'],
    highlights: [['shield', 'Зоны риска'], ['car', 'Весь кузов'], ['glass', 'Защита стёкол']],
  },
  {
    id: 'restyle', need: 'color', title: 'Изменить цвет', photo: photoPath + 'direction-color.webp', icon: 'layers',
    description: ['Плёнки для смены цвета.', 'Подберём оттенок и финиш.'],
    highlights: [['palette', 'Цветная плёнка'], ['layers', 'Матовый финиш'], ['trim', 'Антихром']],
  },
  {
    id: 'polish', need: 'shine', title: 'Вернуть блеск', photo: photoPath + 'direction-shine.webp', icon: 'sparkle',
    description: ['Вернём блеск кузову.', 'Подберём полировку и уход.'],
    highlights: [['sparkle', 'Полировка'], ['drop', 'Детейлинг-мойка'], ['shield', 'Керамика']],
  },
  {
    id: 'interior-clean', need: 'interior', title: 'Освежить салон', photo: photoPath + 'direction-interior.webp', icon: 'seat',
    description: ['Очистим обивку и детали.', 'Подберём защиту салона.'],
    highlights: [['brush', 'Химчистка'], ['seat', 'Уход за кожей'], ['layers', 'Оклейка салона']],
  },
];

const serviceTabs = $('.service-tabs');
const serviceCards = $('.service-cards');
const serviceImage = $('#service-image');
const servicePanel = $('#service-panel');
const serviceDescription = $('#service-description');
const serviceHighlights = $('.service-highlights');
const openQuote = initQuote(services, imageFiles, { beforeOpen: completeIntro });
const header = $('.site-header');
const hero = $('.hero');
const heroActions = $('.hero-bottom');
const serviceSummary = servicePanel.querySelector('.service-summary');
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

function serviceIcon(icon) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + serviceIcons[icon] + '</svg>';
}

for (const { id, title, icon } of directions) {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'button button-outline';
  tab.id = 'tab-' + id;
  tab.dataset.direction = id;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'service-panel');
  tab.setAttribute('aria-haspopup', 'dialog');
  const label = document.createElement('span');
  label.textContent = formatRussianText(title);
  tab.innerHTML = serviceIcon(icon);
  tab.append(label);
  serviceTabs.append(tab);
}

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

function selectDirection(id) {
  const featured = directions.find((direction) => direction.id === id);
  const isGlass = groups.glass.includes(id);
  const direction = featured ?? (isGlass ? directions[0] : directions.find(({ need }) => groups[need].includes(id)));
  if (!direction) return;

  for (const tab of serviceTabs.children) {
    const selected = tab.dataset.direction === direction.id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  servicePanel.setAttribute('aria-labelledby', 'tab-' + direction.id);
  servicePanel.toggleAttribute('data-featured', Boolean(featured));
  serviceImage.src = featured ? featured.photo : imageFiles[id];
  serviceImage.alt = subject[id];
  $('#service-title').textContent = featured ? formatRussianText(direction.title) : services.get(id).title;
  if (featured) {
    serviceDescription.replaceChildren(formatRussianText(direction.description[0]), document.createElement('br'), formatRussianText(direction.description[1]));
  } else {
    serviceDescription.textContent = services.get(id).description_editorial;
  }
  serviceHighlights.hidden = !featured;
  serviceHighlights.replaceChildren(...(featured?.highlights ?? []).map(([icon, label]) => {
    const item = document.createElement('li');
    item.innerHTML = serviceIcon(icon);
    item.append(formatRussianText(label));
    return item;
  }));
  const current = String(directions.indexOf(direction) + 1).padStart(2, '0');
  $('#direction-step').firstChild.textContent = current + ' ';
}

function readServiceHash() {
  const match = location.hash.match(/^#services\/([a-z-]+)$/);
  return match && services.has(match[1]) ? match[1] : null;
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

function showDirection(id) {
  const hash = '#services/' + id;
  if (location.hash !== hash) history.pushState(null, '', new URL(hash, location.href));
  selectDirection(id);
}

serviceTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[role=tab]');
  if (!tab) return;
  const id = tab.dataset.direction;
  showDirection(id);
  requestServiceQuote(id, tab);
});
serviceTabs.addEventListener('keydown', (event) => {
  const tabs = [...serviceTabs.children];
  const index = tabs.indexOf(event.target);
  if (index === -1) return;
  const previous = (index + tabs.length - 1) % tabs.length;
  const following = (index + 1) % tabs.length;
  const next = { ArrowRight: following, ArrowDown: following, ArrowLeft: previous, ArrowUp: previous, Home: 0, End: tabs.length - 1 }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  showDirection(tabs[next].dataset.direction);
  tabs[next].focus({ preventScroll: true });
});

function restoreDirection() {
  const id = readServiceHash();
  if (!id) return;
  selectDirection(id);
  $('#services').scrollIntoView();
}
window.addEventListener('hashchange', restoreDirection);
resetMobileReloadPosition();
const initialDirection = history.state?.homeDirection;
selectDirection(services.has(initialDirection) ? initialDirection : 'body-wrap');
restoreDirection();

function requestServiceQuote(serviceId, opener) {
  const direction = directions.find(({ id }) => id === serviceId);
  if (direction) {
    openQuote({ opener, detail: { title: direction.title, ...directionOptions[direction.need] } });
    return;
  }

  const service = services.get(serviceId);
  if (!service) return;
  openQuote({
    opener,
    detail: {
      title: service.title,
      options: [{ id: serviceId, service: serviceId, title: service.title, description: service.description_editorial }],
    },
  });
}

const picker = $('.picker');
function filterServices(need) {
  for (const item of picker.children) item.setAttribute('aria-pressed', String(item.dataset.need === need));
  const ids = groups[need];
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

function openServiceFromMenu(id) {
  showDirection(id);
  $('#services').scrollIntoView();
  servicePanel.focus({ preventScroll: true });
  requestServiceQuote(id, servicePanel);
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

syncHeader();
initHeroFilm(hero);
initWorksVideo();
initReveals();
