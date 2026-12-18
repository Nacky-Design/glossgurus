import { services, imageFiles } from './services.js';
import { directionOptions } from './direction-options.js';
import { formatRussianText } from './typography.js';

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
export const serviceGroups = {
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
    description: ['Примерьте новый цвет, диски', 'и антихром до визита в студию.'],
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

function serviceIcon(icon) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + serviceIcons[icon] + '</svg>';
}

function directionForService(id) {
  return directions.find(({ need }) => serviceGroups[need].includes(id)) ?? directions[0];
}

export function readServiceHash() {
  const match = location.hash.match(/^#services\/([a-z-]+)$/);
  return match && services.has(match[1]) ? match[1] : null;
}

export function initServiceShowcase(openQuote, {
  serviceId,
  initialDirection = directionForService(serviceId).id,
  manageHash = false,
} = {}) {
  const section = document.querySelector('#services');
  const serviceTabs = section.querySelector('.service-tabs');
  const servicePanel = section.querySelector('.service-panel');
  const serviceImage = section.querySelector('#service-image');
  const title = section.querySelector('#service-title');
  const step = section.querySelector('#direction-step');
  const serviceDescription = section.querySelector('#service-description');
  const serviceHighlights = section.querySelector('.service-highlights');
  const tryOn = section.querySelector('#carkviz-launch');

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

  function selectDirection(id) {
    const featured = directions.find((direction) => direction.id === id);
    const direction = featured ?? directionForService(id);

    for (const tab of serviceTabs.children) {
      const selected = tab.dataset.direction === direction.id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    servicePanel.setAttribute('aria-labelledby', 'tab-' + direction.id);
    servicePanel.toggleAttribute('data-featured', Boolean(featured));
    serviceImage.src = featured ? featured.photo : imageFiles[id];
    serviceImage.alt = subject[id];
    title.textContent = featured ? formatRussianText(direction.title) : services.get(id).title;
    if (featured) {
      serviceDescription.replaceChildren(formatRussianText(direction.description[0]), document.createElement('br'), formatRussianText(direction.description[1]));
    } else {
      serviceDescription.textContent = services.get(id).description_editorial;
    }
    tryOn.hidden = featured?.id !== 'restyle';
    serviceHighlights.hidden = !featured;
    serviceHighlights.replaceChildren(...(featured?.highlights ?? []).map(([icon, label]) => {
      const item = document.createElement('li');
      item.innerHTML = serviceIcon(icon);
      item.append(formatRussianText(label));
      return item;
    }));
    const current = String(directions.indexOf(direction) + 1).padStart(2, '0');
    step.firstChild.textContent = current + ' ';
  }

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

  function showDirection(id) {
    const hash = '#services/' + id;
    if (manageHash && location.hash !== hash) history.pushState(null, '', new URL(hash, location.href));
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
    if (location.hash === '#carkviz-launch' || location.hash === '#carkviz-banner-title') {
      selectDirection('restyle');
      tryOn.scrollIntoView();
      return;
    }

    const id = readServiceHash();
    if (!id) return;
    selectDirection(id);
    section.scrollIntoView();
  }

  window.addEventListener('hashchange', restoreDirection);
  selectDirection(initialDirection);
  restoreDirection();

  return function openServiceFromMenu(id) {
    showDirection(id);
    section.scrollIntoView();
    servicePanel.focus({ preventScroll: true });
    requestServiceQuote(id, servicePanel);
  };
}
