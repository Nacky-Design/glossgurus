import '../styles/interior-film.css';
import { initServiceCarStatus } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import { actionLabel, confirmService, savedSelection } from './selection-entry.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('#interior-film-config');
const options = [...form.querySelectorAll('[name="part"]')];
const other = form.elements.other;
const requestLabel = form.querySelector('.service-selection-request span');
const visual = document.querySelector('#interior-film-visual');
const scenes = [...visual.querySelectorAll('[data-interior-scene]')];
const views = [...document.querySelectorAll('[data-interior-view]')];
const zones = [...visual.querySelectorAll('[data-interior-zone]')];
const showStatus = initServiceCarStatus(visual, {
  display: ['screen', 'Экран мультимедиа'],
  console: ['console', 'Центральная консоль'],
  'door-trim': ['door', 'Вставки на дверях'],
  other: ['shield', 'Другая деталь салона'],
});

const preview = history.state?.interiorFilmPreview ?? savedSelection(serviceId);
for (const option of options) option.checked = preview?.parts?.includes(option.value) ?? false;
other.value = preview?.other ?? '';
const visibleScene = part => part === 'door-trim' ? 'door' : 'dashboard';
const selectedParts = () => options.filter(option => option.checked).map(option => option.value);
let scene = scenes.some(item => item.dataset.interiorScene === preview?.scene)
  ? preview.scene
  : visibleScene(selectedParts()[0]);

function renderPreview() {
  const parts = selectedParts();
  for (const zone of zones) zone.toggleAttribute('data-selected', parts.includes(zone.dataset.interiorZone));
  for (const item of scenes) item.hidden = item.dataset.interiorScene !== scene;
  for (const button of views) button.setAttribute('aria-pressed', String(button.dataset.interiorView === scene));
  showStatus([...parts, other.value.trim() && 'other']);
}

function updateRequest() {
  requestLabel.textContent = actionLabel(options.some(option => option.checked) || other.value.trim()
    ? 'Запросить расчёт'
    : 'Запросить консультацию');
}

function savePreview() {
  const interiorFilmPreview = { parts: selectedParts(), other: other.value, scene };
  history.replaceState({ ...history.state, interiorFilmPreview }, '');
}

for (const button of views) button.addEventListener('click', () => {
  scene = button.dataset.interiorView;
  renderPreview();
  savePreview();
});
form.addEventListener('input', event => {
  if (event.target.name === 'part' && event.target.checked) scene = visibleScene(event.target.value);
  updateRequest();
  renderPreview();
});
form.addEventListener('change', savePreview);
form.addEventListener('submit', event => {
  event.preventDefault();
  const selected = options.filter(option => option.checked).map(option => option.nextElementSibling.firstElementChild.textContent.toLowerCase());
  const custom = other.value.trim();
  const lines = [];
  if (selected.length) lines.push('Детали — ' + selected.join(', '));
  if (custom) lines.push('Другая деталь — ' + custom);
  if (lines.length) lines.push('Проверить совместимость плёнки с деталями автомобиля');
  savePreview();
  const config = { parts: selectedParts(), other: custom };
  confirmService(openQuote, { serviceId, selection: lines.length ? { summary: lines.join('. ') + '.', lines } : undefined }, config);
});

updateRequest();
renderPreview();
form.hidden = false;
