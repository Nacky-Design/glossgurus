import { services, imageFiles } from './services.js';
import { directionOptions } from './direction-options.js';
import { formatRussianText } from './typography.js';
import { serviceIcon } from './service-icons.js';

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
    tryOn.hidden = !featured;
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
