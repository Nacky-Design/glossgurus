import { initServicePage } from './service-page.js';
import { services, servicePageHref } from './services.js';
import '../styles/tint.css';
import { createCarZonePreview } from './car-zone-preview.js';
import { initServiceCarStatus } from './service-car-preview.js';
import { actionLabel, confirmService, finishSelection, fromPicker, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const simulator = document.querySelector('#simulator');
const find = selector => simulator.querySelector(selector);
const all = selector => simulator.querySelectorAll(selector);

// Opacity values are illustrative and calibrated against Anton's source photos.
const shades = [
  { value: 'clear', label: 'Без плёнки', outside: 0, inside: 0, swatch: '#fff' },
  { value: '90', label: '90%', outside: .12, inside: .05, swatch: '#f2f4f4' },
  { value: '80', label: '80%', outside: .19, inside: .09, swatch: '#e3e8e9' },
  { value: '70', label: '70%', outside: .26, inside: .14, swatch: '#d3d9db' },
  { value: '50', label: '50%', outside: .49, inside: .26, swatch: '#a1aaaf' },
  { value: '35', label: '35%', outside: .66, inside: .39, swatch: '#666e73' },
  { value: '20', label: '20%', outside: .81, inside: .56, swatch: '#333b41' },
  { value: '5', label: '5%', outside: .945, inside: .78, swatch: '#0d0f11' },
];
const zones = {
  front: { label: 'Передние боковые стёкла', part: 'front-side-glass', values: ['clear', '70', '50', '35', '20', '5'] },
  rear: { label: 'Задняя полусфера', part: 'rear-glass', values: ['clear', '70', '50', '35', '20', '5'] },
  windshield: { label: 'Лобовое стекло', part: 'windshield', values: ['clear', '90', '80'] },
};
const shadeByValue = new Map(shades.map(shade => [shade.value, shade]));
const params = new URLSearchParams(location.search);
const saved = history.state?.tintPreview;
const committed = savedSelection(serviceId);
const initialShade = zone => {
  const value = saved?.[zone] ?? params.get(zone) ?? committed?.[zone];
  return zones[zone].values.includes(value) ? value : 'clear';
};
const initialSplit = saved?.split ?? params.get('split');
const position = initialSplit === null || initialSplit === '' ? NaN : Number(initialSplit);
const views = ['front-car', 'rear-car', 'outside', 'inside'];
const initialView = saved?.view ?? params.get('view');
const state = {
  front: initialShade('front'),
  rear: initialShade('rear'),
  windshield: initialShade('windshield'),
  view: views.includes(initialView) ? initialView : 'front-car',
  light: (saved?.light ?? params.get('time')) === 'evening' ? 'evening' : 'day',
  compare: saved?.compare ?? (params.has('split') && Number.isFinite(position)),
  split: Number.isFinite(position) ? Math.round(Math.min(100, Math.max(0, position))) : 50,
};

const preview = find('.tint-visual');
const showStatus = initServiceCarStatus(preview, {
  tint: ['glass', 'Тонировка стёкол'],
});
const compare = find('.tint-compare');
const split = find('.tint-split');
const range = split.querySelector('input');
const caption = find('.tint-caption');
const result = find('.tint-result');
const quote = find('.tint-quote');
const share = find('.tint-share');
const message = find('.tint-message');
const urlField = find('.tint-url');
const lighting = find('.tint-light');
const viewControls = all('button[data-view]');
const viewSelect = find('.tint-view-select');
const carDiagrams = {
  'front-car': { diagram: createCarZonePreview('front', ['windshield', 'front-side-glass', 'rear-glass']), zones: ['windshield', 'front', 'rear'] },
  'rear-car': { diagram: createCarZonePreview('rear', ['front-side-glass', 'rear-glass']), zones: ['front', 'rear'] },
};
for (const [view, { diagram }] of Object.entries(carDiagrams)) {
  find(`[data-scene="${view}"]`).append(diagram.element);
}
const insideFrames = all('[data-scene="inside"] .tint-frame');

function savePreview() {
  history.replaceState({ ...history.state, tintPreview: { ...state } }, '');
}

function chosenZones() {
  return Object.entries(zones).filter(([zone]) => state[zone] !== 'clear');
}

function clearsTint() {
  return fromPicker && !chosenZones().length && Object.keys(zones).some(zone => committed?.[zone] && committed[zone] !== 'clear');
}

function updateDivider() {
  const position = range.valueAsNumber;
  preview.style.setProperty('--cut', (split.hidden ? 0 : position) + '%');
  find('.tint-before').hidden = position < 28;
  find('.tint-after').hidden = position > 72;
  range.setAttribute('aria-valuetext', `${position}% кадра без плёнки, ${100 - position}% с плёнкой`);
}

function renderPreview() {
  const front = shadeByValue.get(state.front);
  const rear = shadeByValue.get(state.rear);
  const inside = state.view === 'inside';
  const car = carDiagrams[state.view];
  preview.dataset.view = state.view;
  for (const { diagram, zones: visibleZones } of Object.values(carDiagrams)) {
    for (const zone of visibleZones) diagram.show(zones[zone].part, shadeByValue.get(state[zone]).outside);
  }
  for (const view of viewControls) view.setAttribute('aria-pressed', String(view.dataset.view === state.view));
  viewSelect.value = state.view;
  for (const scene of all('[data-scene]')) scene.hidden = scene.dataset.scene !== state.view;
  for (const light of all('[data-light]')) light.setAttribute('aria-pressed', String(light.dataset.light === state.light));
  lighting.disabled = !inside;
  insideFrames[0].hidden = state.light !== 'day';
  insideFrames[1].hidden = state.light !== 'evening';

  find('.tint-front').style.opacity = front.outside;
  find('.tint-rear').style.opacity = rear.outside;
  find('.tint-interior').style.opacity = front.inside;
  const comparisonZones = car?.zones ?? (inside ? ['front'] : ['front', 'rear']);
  compare.disabled = !comparisonZones.some(zone => state[zone] !== 'clear');
  split.hidden = !state.compare || compare.disabled;
  compare.setAttribute('aria-pressed', String(!split.hidden));
  range.value = state.split;
  caption.hidden = !split.hidden;
  const labels = comparisonZones.filter(zone => state[zone] !== 'clear')
    .map(zone => `${zones[zone].label} ${state[zone]}%`);
  showStatus(labels.length ? ['tint'] : []);
  result.textContent = labels.join(' · ') || 'Без плёнки в этом ракурсе';
  quote.firstElementChild.textContent = clearsTint() ? 'Убрать тонировку из расчёта'
    : actionLabel(chosenZones().length ? 'Запросить расчёт' : 'Запросить консультацию');
  message.textContent = '';
  urlField.hidden = true;
  updateDivider();
}

function commitPreview() {
  renderPreview();
  savePreview();
}

for (const field of all('[data-windows]')) {
  const zone = field.dataset.windows;
  const scale = field.querySelector('.tint-scale');

  for (const shade of shades.filter(option => zones[zone].values.includes(option.value))) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const labelText = document.createElement('span');
    label.className = 'service-choice';
    input.type = 'radio';
    input.name = zone;
    input.value = shade.value;
    input.checked = state[zone] === shade.value;
    label.style.setProperty('--swatch', shade.swatch);
    input.setAttribute('aria-label', shade.label);
    labelText.textContent = shade.value === 'clear' ? 'Без' : shade.label;
    label.append(input, labelText);
    scale.append(label);
  }

  scale.addEventListener('change', event => {
    state[zone] = event.target.value;
    if (zone === 'windshield') state.view = 'front-car';
    else if (zone === 'rear' && state.view !== 'outside') state.view = 'rear-car';
    else if (zone === 'front' && carDiagrams[state.view]) state.view = 'front-car';
    if (state.split > 95) state.split = 50;
    commitPreview();
  });
}

for (const button of viewControls) button.addEventListener('click', () => {
  state.view = button.dataset.view;
  commitPreview();
});
viewSelect.addEventListener('change', () => {
  state.view = viewSelect.value;
  commitPreview();
});
for (const button of all('[data-light]')) button.addEventListener('click', () => {
  state.light = button.dataset.light;
  commitPreview();
});
compare.addEventListener('click', () => {
  state.compare = !state.compare;
  commitPreview();
});
range.addEventListener('input', () => {
  state.split = range.valueAsNumber;
  message.textContent = '';
  urlField.hidden = true;
  updateDivider();
});
range.addEventListener('change', savePreview);

quote.addEventListener('click', () => {
  if (clearsTint()) {
    finishSelection(openQuote, { serviceId }, { [serviceId]: null });
    return;
  }
  const lines = chosenZones().map(([zone, { label }]) => `${label} — ${shadeByValue.get(state[zone]).label}${zone === 'windshield' ? ' (атермальная плёнка)' : ''}`);
  const parts = chosenZones().map(([, { part }]) => part);
  confirmService(openQuote, {
    serviceId,
    selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined,
  }, { front: state.front, rear: state.rear, windshield: state.windshield }, parts.length ? parts : undefined);
});
share.addEventListener('click', async () => {
  const link = new URL(servicePageHref(services.get(serviceId)), location.origin);
  link.search = new URLSearchParams({
    front: state.front, rear: state.rear, windshield: state.windshield, view: state.view, time: state.light,
    split: state.compare ? String(state.split) : 'off',
  });
  try {
    await navigator.clipboard.writeText(link.href);
    message.textContent = 'Ссылка скопирована';
  } catch {
    urlField.hidden = false;
    urlField.value = link.href;
    urlField.select();
    message.textContent = 'Скопируйте ссылку на вариант';
  }
});

renderPreview();
quote.hidden = false;
share.hidden = false;
