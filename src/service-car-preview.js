import { bodyZoneOpacity, createCarZonePreview, detailZoneOpacity } from './car-zone-preview.js';
import { serviceIcon } from './service-icons.js';

const trimZones = ['window-trim', 'door-trim', 'grille', 'badges'];
const finishLabels = { gloss: 'Глянец', satin: 'Сатин', matte: 'Мат' };

const previews = {
  maintenance: {
    zones: ['bodywork', 'wheels', 'arches', 'windshield', 'front-side-glass'],
    icons: {
      vacuum: ['vacuum', 'Пылесос'],
      wet: ['drop', 'Влажная уборка'],
      wheels: ['wheel', 'Диски и арки'],
      'rain-treatment': ['drop', 'Антидождь'],
      'leather-care': ['seat', 'Уход за кожей'],
      'leather-ceramic': ['shield', 'Защита кожи'],
      'dent-repair': ['inspect', 'Работа с вмятинами'],
    },
    selection(form) {
      const type = form.elements.washType.value;
      const detailing = type === 'detailing';
      const procedures = checked(form, 'procedure');
      const glass = procedures.includes('rain-treatment') ? .58 : 0;
      const wheel = detailing ? detailZoneOpacity : 0;
      const bodywork = detailing ? .20 : type === 'complex' || procedures.includes('dent-repair') ? bodyZoneOpacity : 0;
      const washIcons = { complex: ['vacuum', 'wet'], detailing: ['wheels'] };
      return {
        zones: { bodywork, wheels: wheel, arches: wheel, windshield: glass, 'front-side-glass': glass },
        icons: [...(washIcons[type] ?? []), ...procedures],
        gloss: Boolean(type),
      };
    },
  },
  polish: {
    zones: ['bodywork'],
    icons: {
      shine: ['sparkle', 'Вернуть блеск'],
      inspection: ['inspect', 'Оценить царапины'],
      ceramic: ['shield', 'Керамическое покрытие'],
    },
    selection(form) {
      const { goal, ceramic } = form.elements;
      const gloss = goal.value === 'restore-shine';
      const inspection = goal.value === 'defect-correction';
      return {
        gloss,
        zones: { bodywork: inspection || ceramic.checked ? bodyZoneOpacity : 0 },
        icons: [gloss && 'shine', inspection && 'inspection', ceramic.checked && 'ceramic'],
      };
    },
  },
  dechrome: {
    zones: trimZones,
    icons: {
      gloss: ['sparkle', finishLabels.gloss],
      satin: ['layers', finishLabels.satin],
      matte: ['layers', finishLabels.matte],
    },
    selection(form) {
      const { mode, finish } = form.elements;
      const allTrim = mode.value === 'all-trim-quote' || finish.value;
      const selected = mode.value === 'selected-parts' ? checked(form, 'parts') : allTrim ? trimZones : [];
      const opacity = { gloss: .38, satin: detailZoneOpacity, matte: .22 }[finish.value] ?? detailZoneOpacity;
      return { zones: Object.fromEntries(selected.map(zone => [zone, opacity])), icons: [finish.value] };
    },
  },
  'interior-clean': {
    icons: {
      seats: ['seat', 'Сиденья'],
      floor: ['floor', 'Пол и коврики'],
      doors: ['door', 'Дверные карты'],
      headliner: ['roof', 'Потолок'],
      trunk: ['trunk', 'Багажник'],
    },
    selection(form) {
      if (form.elements.scope.value === 'whole-interior') return { icons: Object.keys(this.icons) };
      if (form.elements.scope.value === 'specific-parts') return { icons: checked(form, 'part') };
      return {};
    },
  },
  'interior-film': {
    icons: {
      display: ['screen', 'Экран мультимедиа'],
      console: ['console', 'Центральная консоль'],
      'door-trim': ['door', 'Вставки на дверях'],
      other: ['shield', 'Другая деталь салона'],
    },
    selection(form) {
      return { icons: [...checked(form, 'part'), form.elements.other.value.trim() && 'other'] };
    },
  },
};

function checked(form, name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
}

export function initServiceCarStatus(figure, entries, labeledMarkers = false) {
  const summary = document.createElement('figcaption');
  summary.className = 'service-car-status';
  const icons = new Map(Object.entries(entries).map(([id, [symbol, label]]) => {
    const marker = document.createElement('span');
    marker.className = 'service-car-marker';
    marker.title = label;
    marker.dataset.carMarker = id;
    marker.setAttribute('aria-hidden', 'true');
    marker.innerHTML = serviceIcon(symbol);
    if (labeledMarkers) {
      const caption = document.createElement('span');
      caption.textContent = label;
      marker.append(caption);
    }
    summary.append(marker);
    return [id, marker];
  }));
  const announce = document.createElement('span');
  announce.className = 'sr-only';
  announce.setAttribute('role', 'status');
  summary.append(announce);
  figure.append(summary);

  return function showStatus(selected) {
    for (const [id, marker] of icons) {
      const enabled = selected.includes(id);
      marker.hidden = !enabled;
      marker.toggleAttribute('data-active', enabled);
    }
    const labels = selected.filter(id => icons.has(id)).map(id => icons.get(id).title).join(', ');
    if (announce.textContent !== labels) announce.textContent = labels;
    if (labeledMarkers) summary.hidden = !labels;
  };
}

export function initServiceCarPreview(form, serviceId) {
  const preview = previews[serviceId];
  const labeledMarkers = serviceId === 'maintenance';
  const figure = form.closest('section').querySelector('[data-service-car-preview]');
  const originalImage = figure.querySelector('img');
  const original = originalImage.src;
  const zones = preview.zones ?? [];
  const diagram = createCarZonePreview('front', zones);
  const image = diagram.element.querySelector('img');
  const glossFrame = new URL('../vinyl/green-gloss.webp', original).href;
  diagram.element.removeAttribute('aria-hidden');
  image.alt = originalImage.alt;
  originalImage.replaceWith(diagram.element);
  const showStatus = initServiceCarStatus(figure, preview.icons, labeledMarkers);

  function render() {
    const { zones: active = {}, icons: selected = [], gloss } = preview.selection(form);
    const frame = gloss ? glossFrame : original;
    if (image.src !== frame) image.src = frame;
    for (const zone of zones) diagram.show(zone, active[zone] ?? 0);
    showStatus(selected);
  }

  if (!labeledMarkers) {
    form.addEventListener('change', render);
    form.addEventListener('input', event => {
      if (event.target.name === 'other') render();
    });
    form.addEventListener('reset', () => requestAnimationFrame(render));
    window.addEventListener('pageshow', render);
  }
  render();
  return render;
}
