import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/tint.css';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
document.querySelector('.site-header').setAttribute('data-scrolled', '');
initNavigation();

const simulator = document.querySelector('#simulator');
const find = selector => simulator.querySelector(selector);
const all = selector => simulator.querySelectorAll(selector);

// Opacity values are illustrative and calibrated against Anton's source photos.
const shades = [
  { value: 'clear', label: 'Без плёнки', outside: 0, inside: 0, swatch: '#fff' },
  { value: '70', label: '70%', outside: .26, inside: .14, swatch: '#d3d9db' },
  { value: '50', label: '50%', outside: .49, inside: .26, swatch: '#a1aaaf' },
  { value: '35', label: '35%', outside: .66, inside: .39, swatch: '#666e73' },
  { value: '20', label: '20%', outside: .81, inside: .56, swatch: '#333b41' },
  { value: '5', label: '5%', outside: .945, inside: .78, swatch: '#0d0f11' },
];
const zones = { front: 'Передние боковые стёкла', rear: 'Задняя полусфера' };
const shadeByValue = new Map(shades.map(shade => [shade.value, shade]));
const params = new URLSearchParams(location.search);
const saved = history.state?.tintPreview;
const committed = savedSelection(serviceId);
const initialShade = zone => shadeByValue.get(saved?.[zone] ?? params.get(zone) ?? committed?.[zone])?.value ?? 'clear';
const initialSplit = saved?.split ?? params.get('split');
const position = initialSplit === null || initialSplit === '' ? NaN : Number(initialSplit);
const state = {
  front: initialShade('front'),
  rear: initialShade('rear'),
  view: (saved?.view ?? params.get('view')) === 'inside' ? 'inside' : 'outside',
  light: (saved?.light ?? params.get('time')) === 'evening' ? 'evening' : 'day',
  compare: saved?.compare ?? (params.has('split') && Number.isFinite(position)),
  split: Number.isFinite(position) ? Math.round(Math.min(100, Math.max(0, position))) : 50,
};

const preview = find('.tint-visual');
const compare = find('.tint-compare');
const split = find('.tint-split');
const range = split.querySelector('input');
const caption = find('.tint-caption');
const result = find('.tint-result');
const quote = find('.tint-quote');
const share = find('.tint-share');
const message = find('.tint-message');
const urlField = find('.tint-url');
const insideFrames = all('[data-scene="inside"] .tint-frame');

function savePreview() {
  history.replaceState({ ...history.state, tintPreview: { ...state } }, '');
}

function chosenZones() {
  return Object.entries(zones).filter(([zone]) => state[zone] !== 'clear');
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
  for (const view of all('[data-view]')) view.setAttribute('aria-pressed', String(view.dataset.view === state.view));
  for (const scene of all('[data-scene]')) scene.hidden = scene.dataset.scene !== state.view;
  for (const light of all('[data-light]')) light.setAttribute('aria-pressed', String(light.dataset.light === state.light));
  find('.tint-light').hidden = !inside;
  insideFrames[0].hidden = state.light !== 'day';
  insideFrames[1].hidden = state.light !== 'evening';

  find('.tint-front').style.opacity = front.outside;
  find('.tint-rear').style.opacity = rear.outside;
  find('.tint-interior').style.opacity = front.inside;
  compare.disabled = inside ? front.value === 'clear' : !chosenZones().length;
  split.hidden = !state.compare || compare.disabled;
  compare.setAttribute('aria-pressed', String(!split.hidden));
  range.value = state.split;
  caption.hidden = !split.hidden;
  result.textContent = inside
    ? `Переднее стекло · ${front.label.toLowerCase()}`
    : `Спереди ${front.label.toLowerCase()} · сзади ${rear.label.toLowerCase()}`;
  quote.firstElementChild.textContent = actionLabel(chosenZones().length ? 'Рассчитать этот вариант' : 'Запросить консультацию');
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

  for (const shade of shades) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    const labelText = document.createElement('span');
    input.type = 'radio';
    input.name = zone;
    input.value = shade.value;
    input.checked = state[zone] === shade.value;
    input.style.setProperty('--swatch', shade.swatch);
    input.setAttribute('aria-label', shade.label);
    labelText.textContent = shade.value === 'clear' ? 'Без' : shade.label;
    label.append(input, labelText);
    scale.append(label);
  }

  scale.addEventListener('change', event => {
    state[zone] = event.target.value;
    if (state.split > 95) state.split = 50;
    commitPreview();
  });
}

for (const button of all('[data-view]')) button.addEventListener('click', () => {
  state.view = button.dataset.view;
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
  const lines = chosenZones().map(([zone, label]) => `${label} — ${shadeByValue.get(state[zone]).label}`);
  const parts = chosenZones().map(([zone]) => zone === 'front' ? 'front-side-glass' : 'rear-glass');
  confirmService(openQuote, {
    serviceId,
    selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined,
  }, { front: state.front, rear: state.rear }, parts.length ? parts : undefined);
});
share.addEventListener('click', async () => {
  const link = new URL(location.pathname, location.origin);
  link.search = new URLSearchParams({
    front: state.front, rear: state.rear, view: state.view, time: state.light,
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
