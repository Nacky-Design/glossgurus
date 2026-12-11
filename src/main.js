import '../styles/site.css';
import './works-gallery.js';
import { initWorksVideo } from './works-video.js';
import { initReveals } from './reveal.js';
import { initQuote } from './quote.js';
import { directionOptions } from './direction-options.js';
import catalogue from '../content/services-candidate.json';

const $ = (selector) => document.querySelector(selector);
const services = new Map(catalogue.services.map((service) => [service.id, service]));
const imageFiles = {
  'body-wrap': '/assets/photos/body-wrap.webp',
  restyle: '/assets/photos/restyle.webp',
  tint: '/assets/photos/tint.webp',
  'glass-protection': '/assets/photos/glass-protection.webp',
  wash: '/assets/photos/wash.webp',
  'interior-clean': '/assets/photos/interior-clean.webp',
  polish: '/assets/photos/polish.webp',
  'interior-film': '/assets/photos/interior-film.webp',
  dechrome: '/assets/photos/dechrome.webp',
  care: '/assets/photos/care.webp',
};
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
const directions = [
  { id: 'body-wrap', need: 'protect', title: 'Защитить кузов', photo: '/assets/photos/direction-protect.webp', description: 'Плёнка защищает лакокрасочное покрытие от сколов, царапин и дорожных воздействий.', icon: '<path d="M12 3c2.6 2 5.3 2.8 8 3v5.2c0 4.5-3 7.6-8 9.8-5-2.2-8-5.3-8-9.8V6c2.7-.2 5.4-1 8-3Z"/><path d="M12 7.5v8"/>' },
  { id: 'restyle', need: 'color', title: 'Изменить цвет', photo: '/assets/photos/direction-color.webp', description: 'Цветные и матовые плёнки для кузова. Подберём оттенок и финиш под ваш автомобиль.', icon: '<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>' },
  { id: 'polish', need: 'shine', title: 'Вернуть блеск', photo: '/assets/photos/direction-shine.webp', description: 'Полировка помогает восстановить блеск кузова. Подберём уход по состоянию покрытия.', icon: '<path d="M9 2c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6Zm8 9c0 3-1.5 4.5-4.5 4.5 3 0 4.5 1.5 4.5 4.5 0-3 1.5-4.5 4.5-4.5-3 0-4.5-1.5-4.5-4.5ZM5 16v5m-2.5-2.5h5"/>' },
  { id: 'interior-clean', need: 'interior', title: 'Освежить салон', photo: '/assets/photos/direction-interior.webp', description: 'Глубокая очистка обивки и уход за поверхностями салона с учётом материалов.', icon: '<path d="M10 6a2 2 0 1 1 4 0v1h-4V6Zm2 3c2 0 3 1.6 3 4v2h2a2 2 0 0 1 2 2v3H5v-3a2 2 0 0 1 2-2h2v-2c0-2.4 1-4 3-4Zm-3 6v5m6-5v5"/>' },
];

const serviceTabs = $('.service-tabs');
const serviceCards = $('.service-cards');
const serviceImage = $('#service-image');
const servicePanel = $('#service-panel');
const servicePick = $('#service-pick');
const openQuote = initQuote(services, imageFiles);
const nav = $('.site-nav');
const menu = $('.menu-button');
const header = $('.site-header');
const headerLogo = header.querySelector('.wordmark');
const headerBooking = header.querySelector('.header-booking');
const desktopHeader = matchMedia('(min-width: 701px)');
const hero = $('.hero');
const heroTitle = $('#hero-title');
const heroActions = $('.hero-bottom');
const serviceSummary = servicePanel.querySelector('.service-summary');
let headerFrame;

function easedProgress(value) {
  const progress = Math.min(1, Math.max(0, value));
  return progress * progress * (3 - 2 * progress);
}

function syncHeader() {
  const desktop = desktopHeader.matches;
  const headerHeight = header.offsetHeight;
  const headerEnd = header.offsetTop + headerHeight;
  const clearance = headerEnd + 8;
  const fadeDistance = headerHeight * 2.4;
  const fadeEnd = clearance + headerHeight + 34;
  const fadeStart = fadeEnd + fadeDistance;
  const heroBottom = hero.getBoundingClientRect().bottom;
  const heroFade = easedProgress((fadeStart - heroBottom) / fadeDistance);
  const panelFade = easedProgress((fadeStart - servicePanel.getBoundingClientRect().bottom) / fadeDistance);
  const actionsOpacity = Math.min(easedProgress((heroActions.getBoundingClientRect().top - clearance) / 40), 1 - easedProgress(heroFade * 1.8));
  // The menu and the returning hero photo use separate, reversible scroll ranges.
  const navOpacity = desktop && heroTitle.getBoundingClientRect().bottom <= 0
    ? easedProgress((fadeEnd - heroBottom) / (headerHeight * .65))
    : 0;
  const showNav = navOpacity > 0;
  const logoScroll = desktop && !showNav ? window.scrollY : 0;

  if (!showNav && header.hasAttribute('data-scrolled') && desktop && nav.contains(document.activeElement)) {
    headerBooking.focus({ preventScroll: true });
  }
  header.toggleAttribute('data-scrolled', showNav);
  header.style.setProperty('--navigation-opacity', navOpacity);
  headerLogo.style.setProperty('--logo-scroll', `${-logoScroll}px`);
  headerLogo.style.setProperty('--logo-opacity', showNav ? navOpacity : 1);
  headerLogo.inert = logoScroll >= headerEnd;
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

for (const { id, title, icon } of directions) {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'button button-outline';
  tab.id = 'tab-' + id;
  tab.dataset.direction = id;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'service-panel');
  const label = document.createElement('span');
  label.textContent = title;
  tab.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + icon + '</svg>';
  tab.append(label);
  serviceTabs.append(tab);
}

for (const [id, item] of services) {
  const card = document.createElement('a');
  card.href = 'mailto:tinting-msk@yandex.ru';
  card.dataset.quote = '';
  card.setAttribute('aria-label', item.title + ' — получить расчёт');
  card.className = 'service-card';
  card.dataset.service = id;
  card.dataset.reveal = 'card';
  const cover = document.createElement('div');
  cover.className = 'service-card-media';
  const image = new Image();
  image.src = imageFiles[id];
  image.alt = '';
  image.loading = 'lazy';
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
  $('#service-title').textContent = featured ? direction.title : services.get(id).title;
  $('#service-description').textContent = featured ? direction.description : services.get(id).description_editorial;
  servicePick.dataset.service = id;
  const current = String(directions.indexOf(direction) + 1).padStart(2, '0');
  $('#direction-step').firstChild.textContent = current + ' ';
}

function readServiceHash() {
  const match = location.hash.match(/^#services\/([a-z-]+)$/);
  return match && services.has(match[1]) ? match[1] : null;
}

function showDirection(id) {
  const hash = '#services/' + id;
  if (location.hash !== hash) history.pushState(null, '', new URL(hash, location.href));
  selectDirection(id);
}

serviceTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[role=tab]');
  if (tab) showDirection(tab.dataset.direction);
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
selectDirection('body-wrap');
restoreDirection();

servicePick.addEventListener('click', () => {
  const serviceId = servicePick.dataset.service;
  const direction = directions.find(({ id }) => id === serviceId);
  if (direction) {
    openQuote({ detail: { title: direction.title, ...directionOptions[direction.need] } });
    return;
  }

  const service = services.get(serviceId);
  if (!service) return;
  openQuote({
    detail: {
      title: service.title,
      description: 'Отметьте услугу для расчёта или уточните детали в комментарии.',
      options: [{ id: serviceId, service: serviceId, title: service.title, description: service.description_editorial }],
    },
  });
});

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

function setMenu(open) {
  nav.toggleAttribute('data-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setMenu(!nav.hasAttribute('data-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.hasAttribute('data-open')) {
    setMenu(false);
    menu.focus();
  }
});

const gloss = $('.hero-gloss');
const glossEnabled = matchMedia('(min-width: 701px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
hero.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || !glossEnabled.matches) return;
  const rect = gloss.getBoundingClientRect();
  const x = (event.clientX - rect.x) / rect.width;
  const y = (event.clientY - rect.y) / rect.height;
  const active = x >= .22 && x <= .81 && y >= .52 && y <= .84;
  hero.toggleAttribute('data-gloss', active);
  if (!active) return;
  gloss.style.setProperty('--gloss-x', (x * 100).toFixed(2) + '%');
  gloss.style.setProperty('--gloss-y', (y * 100).toFixed(2) + '%');
}, { passive: true });
hero.addEventListener('pointerleave', () => hero.removeAttribute('data-gloss'));
glossEnabled.addEventListener('change', () => hero.removeAttribute('data-gloss'));

const addressLink = $('.hero-address');
const addressUrl = new URL(addressLink.href);
const address = addressUrl.searchParams.get('text');
const previewUrl = new URL('/map-widget/v1/', addressUrl);
previewUrl.search = new URLSearchParams({ mode: 'search', text: address, z: '17', scroll: 'false' });
const mapPreview = $('.hero-map-preview iframe');
if (navigator.onLine) {
  mapPreview.src = previewUrl.href;
} else {
  window.addEventListener('online', () => { mapPreview.src = previewUrl.href; }, { once: true });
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
initWorksVideo();
initReveals();
