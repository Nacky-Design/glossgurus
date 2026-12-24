import { services, imageFiles, servicePageHref } from './services.js';
import { readServiceHash } from './service-showcase.js';
import { formatRussianText } from './typography.js';

export const serviceCategories = [
  { title: 'Кузов', ids: ['body-wrap', 'restyle', 'polish', 'dechrome'] },
  { title: 'Стёкла', ids: ['tint', 'glass-protection'] },
  { title: 'Салон', ids: ['interior-clean', 'interior-film'] },
  { title: 'Уход', ids: ['wash', 'care'] },
];

const examples = {
  paint: {
    photo: 'green-gloss',
    alt: 'BMW в зелёном глянце',
    heading: 'Цвет и финиш',
    description: 'Сравните оттенки плёнки и выберите глянец, сатин или мат.',
  },
  wheels: {
    photo: 'green-black-wheels',
    alt: 'Зелёная BMW с чёрными дисками',
    heading: 'Диски',
    description: 'Посмотрите, как тёмные диски сочетаются с выбранным цветом кузова.',
  },
  trim: {
    photo: 'black-gloss-trim',
    alt: 'Тёмная BMW с чёрной окантовкой',
    heading: 'Антихром',
    description: 'Примерьте чёрную отделку декоративных деталей.',
  },
};

const descriptions = {
  'body-wrap': 'Антигравийная плёнка от сколов',
  restyle: 'Смена цвета и финиша кузова',
  polish: 'Восстановление блеска лакокрасочного покрытия',
  dechrome: 'Тёмная отделка декоративных деталей',
  tint: 'Плёнка для снижения светопропускания',
  'glass-protection': 'Прозрачная защитная плёнка',
  'interior-clean': 'Глубокая очистка обивки и поверхностей',
  'interior-film': 'Плёнка для экранов и декора',
  wash: 'Очистка кузова, колёс и арок',
  care: 'Уход за кожей, стёклами и кузовом',
};

function initCarPreview() {
  const car = document.querySelector('.editorial-car');
  const image = car.querySelector('img');
  const hotspots = car.querySelectorAll('[data-preview]');
  const heading = document.querySelector('.editorial-car-detail h3');
  const description = document.querySelector('.editorial-car-detail p');
  let revision = 0;

  for (const hotspot of hotspots) {
    hotspot.addEventListener('click', async () => {
      const example = examples[hotspot.dataset.preview];
      const change = ++revision;
      const next = new Image();
      next.src = import.meta.env.BASE_URL + 'carkviz-demo/photos/' + example.photo + '.webp';
      try {
        await next.decode();
      } catch {
        return;
      }
      if (change !== revision) return;
      image.src = next.src;
      image.alt = formatRussianText(example.alt);
      heading.textContent = formatRussianText(example.heading);
      description.textContent = formatRussianText(example.description);
      for (const button of hotspots) button.setAttribute('aria-pressed', String(button === hotspot));
    });
  }
}

function initCatalogue(openQuote) {
  const groups = document.querySelector('.editorial-catalog-groups');
  const image = document.querySelector('.editorial-catalog-scene img');
  const rows = new Map();

  function request(id, opener) {
    const service = services.get(id);
    openQuote({ opener, detail: { title: service.title, options: [
      { id, service: id, title: service.title, description: service.description_editorial },
    ] } });
  }

  for (const { title, ids } of serviceCategories) {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    const list = document.createElement('ul');
    section.className = 'editorial-catalog-group';
    heading.textContent = title;

    for (const id of ids) {
      const item = document.createElement('li');
      const service = services.get(id);
      const link = document.createElement('a');
      const label = document.createElement('strong');
      const description = document.createElement('small');
      const arrow = document.createElement('span');
      const href = servicePageHref(service);
      link.id = 'service-link-' + id;
      link.className = 'editorial-service-link';
      link.dataset.service = id;
      link.href = href ?? 'mailto:tinting-msk@yandex.ru';
      label.textContent = service.title;
      description.textContent = formatRussianText(descriptions[id]);
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      link.append(label, description, arrow);
      if (window.matchMedia('(hover: hover)').matches) {
        function showPhoto() {
          image.src = imageFiles[id];
        }
        link.addEventListener('pointerenter', showPhoto);
        link.addEventListener('focus', showPhoto);
      }
      if (!href) link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        request(id, link);
      });
      item.append(link);
      list.append(item);
      rows.set(id, link);
    }
    section.append(heading, list);
    groups.append(section);
  }

  function followLegacyAnchor() {
    const id = readServiceHash();
    if (id) rows.get(id)?.scrollIntoView({ block: 'center' });
    if (location.hash === '#carkviz-banner-title') {
      document.querySelector('#services').scrollIntoView();
    }
  }

  window.addEventListener('hashchange', followLegacyAnchor);
  window.addEventListener('pageshow', followLegacyAnchor);

  return (id) => {
    const opener = rows.get(id);
    opener?.scrollIntoView({ block: 'center' });
    request(id, opener);
  };
}

export function initHomeEditorial(openQuote) {
  initCarPreview();
  return initCatalogue(openQuote);
}
