import '../styles/site.css';
import '../styles/podbor.css';
import { services, imageFiles, servicePageHref } from './services.js';
import { initQuote } from './quote.js';
import { readOrder, writeOrder } from './order-store.js';
import { describeGlassZones, protectionPackage, readProtection } from './protection-selection.js';
import { describeMaintenance, readMaintenance } from './maintenance-selection.js';
import { readDechrome } from './dechrome-selection.js';

const base = import.meta.env.BASE_URL;
const steps = ['goal', 'vehicle', 'services', 'review'];
const goals = {
  protect: ['Защитить кузов и стёкла', 'direction-protect.webp', ['body-wrap', 'glass-protection', 'tint']],
  color: ['Изменить внешний вид', 'direction-color.webp', ['restyle', 'dechrome']],
  shine: ['Вернуть блеск и чистоту', 'direction-shine.webp', ['polish', 'wash', 'care']],
  interior: ['Ухаживать за салоном', 'direction-interior.webp', ['interior-clean', 'interior-film', 'care']],
};

const find = selector => document.querySelector(selector);
const stepPanels = [...document.querySelectorAll('[data-stage]')];
const goalList = find('.picker-goals');
const cards = find('.picker-service-list');
const vehicleForm = find('#picker-vehicle');
const reviewList = find('.picker-review-list');
const shortList = find('.picker-summary-list');
const reviewLink = find('.picker-review-link');
const send = find('.picker-send');
const status = find('.picker-status');
const undo = find('.picker-undo');
const openQuote = initQuote(services, imageFiles);
let order;
let removed;

// Import choices that were already saved by the previous service pages.
readProtection();
readMaintenance();
readDechrome();

const referrer = document.referrer && new URL(document.referrer);
const pickerPath = base + 'podbor/';
const fromSite = new URLSearchParams(location.search).get('from') === 'site'
  && referrer?.origin === location.origin && referrer.pathname.startsWith(base) && referrer.pathname !== pickerPath;
const close = find('.picker-close');
if (fromSite) close.textContent = 'Закрыть подбор';

function currentStep() {
  const step = location.hash.slice(1);
  return steps.includes(step) ? step : 'goal';
}

function currentGoal() {
  const goal = history.state?.pickerGoal;
  return Object.hasOwn(goals, goal) ? goal : 'all';
}

function rememberFocus(element) {
  if (element.id) history.replaceState({ ...history.state, pickerFocus: element.id }, '');
}

function go(step, triggeringElement) {
  if (step !== currentStep()) {
    if (triggeringElement) rememberFocus(triggeringElement);
    history.pushState({ pickerGoal: currentGoal(), pickerDepth: (history.state?.pickerDepth ?? 0) + 1 }, '', '#' + step);
  }
  render(true);
}

function text(tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  return element;
}

function image(src, className) {
  const photo = new Image();
  photo.src = src;
  photo.alt = '';
  if (className) photo.className = className;
  return photo;
}

for (const [id, [label, photo]] of Object.entries(goals)) {
  const option = document.createElement('button');
  option.type = 'button';
  option.id = 'picker-goal-' + id;
  option.className = 'picker-goal';
  option.dataset.goal = id;
  option.append(image(base + 'assets/photos/' + photo), text('span', label));
  goalList.append(option);
}

function serviceEditor(serviceId, label, prefix) {
  const link = text('a', label, 'button button-outline');
  link.href = servicePageHref(services.get(serviceId)) + '?from=podbor';
  link.id = prefix + serviceId;
  link.dataset.editor = '';
  return link;
}

function fillServiceList() {
  const visible = goals[currentGoal()]?.[2] ?? [...services.keys()];
  find('.picker-show-all').hidden = currentGoal() === 'all';
  const selected = new Set(order.draft.items.map(item => item.serviceId));
  cards.replaceChildren(...visible.map(id => {
    const service = services.get(id);
    const article = document.createElement('article');
    article.className = 'picker-service';
    const copy = document.createElement('div');
    copy.append(text('h3', service.title), text('p', service.description_editorial));
    const label = selected.has(id) ? 'Изменить' : 'Настроить';
    const edit = serviceEditor(id, label, 'choose-');
    edit.setAttribute('aria-label', label + ': ' + service.title);
    article.append(image(imageFiles[id]), copy, edit);
    return article;
  }));
}

function describeOrder() {
  const items = order.draft.items;
  const configs = new Map(items.map(item => [item.serviceId, item.options.config]));
  const coverage = protectionPackage(configs.get('body-wrap')?.packageId);
  const washType = configs.get('wash')?.washType ?? '';
  return items.map(item => {
    const { lines: saved, config } = item.options;
    const lines = [...saved];
    if (item.serviceId === 'glass-protection' && config.zones?.length) {
      const { labels, note } = describeGlassZones(config.zones, coverage);
      lines.length = 0;
      if (labels) lines.push('Зоны — ' + labels);
      if (note) lines.push(note);
    }
    if (item.serviceId === 'care') {
      const { review } = describeMaintenance({ washType, procedures: config.procedures ?? [] });
      if (review) lines.push(review);
    }
    const status = item.priceState === 'stale' ? 'Оценка для нового автомобиля'
      : item.selectionState === 'needs-review' ? 'Уточнить совместимость' : 'Оценит мастер';
    return { ...item, title: services.get(item.serviceId).title, lines, status };
  });
}

function fillSummary(step) {
  const items = describeOrder();
  const { brand, model, year } = order.draft.vehicle;
  const vehicle = [brand, model, year].filter(Boolean);
  find('#picker-car').textContent = vehicle.join(' ') || 'Уточнить с мастером';
  find('.picker-summary-empty').hidden = Boolean(items.length);
  find('.picker-price').hidden = !items.length;
  find('.picker-empty').hidden = Boolean(items.length);
  reviewLink.hidden = !items.length || step === 'review';
  send.hidden = !items.length || step !== 'review';
  shortList.hidden = step === 'review';
  shortList.replaceChildren(...items.map(item => text('li', item.title)));
  reviewList.replaceChildren(...items.map(item => {
    const row = document.createElement('li');
    const copy = document.createElement('div');
    copy.append(text('h3', item.title, 'picker-item-title'), text('p', item.status, 'picker-item-status'));
    for (const line of item.lines) copy.append(text('p', line));
    const actions = document.createElement('div');
    actions.className = 'picker-item-actions';
    const edit = serviceEditor(item.serviceId, 'Изменить', 'edit-');
    edit.setAttribute('aria-label', 'Изменить: ' + item.title);
    const remove = text('button', 'Убрать', 'button button-outline');
    remove.type = 'button';
    remove.dataset.remove = item.itemId;
    remove.setAttribute('aria-label', 'Убрать: ' + item.title);
    actions.append(edit, remove);
    row.append(copy, actions);
    return row;
  }));
}

function render(focus = false) {
  order = readOrder();
  const step = currentStep();
  for (const panel of stepPanels) panel.hidden = panel.dataset.stage !== step;
  for (const link of find('.picker-steps').children) {
    if (link.dataset.step === step) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  for (const button of goalList.children) button.setAttribute('aria-pressed', String(button.dataset.goal === currentGoal()));
  if (step === 'vehicle') {
    for (const field of ['brand', 'model', 'year']) vehicleForm.elements[field].value = order.draft.vehicle[field] ?? '';
  }
  if (step === 'services') fillServiceList();
  fillSummary(step);
  if (focus) find(`[data-stage="${step}"] h2`).focus();
}

function write(orderDraft) {
  if (!writeOrder(orderDraft)) status.textContent = 'Черновик доступен на этой странице. Сохранение в браузере отключено.';
}

function selectGoal(id) {
  history.replaceState({ ...history.state, pickerGoal: id }, '');
}

document.addEventListener('click', event => {
  const target = event.target.closest('a, button');
  if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (target.dataset.step) {
    event.preventDefault();
    go(target.dataset.step, target);
  } else if (target.dataset.goal) {
    selectGoal(target.dataset.goal);
    go('vehicle', target);
  } else if (target.hasAttribute('data-editor')) {
    rememberFocus(target);
  } else if (target.dataset.remove) {
    order = readOrder();
    const item = order.draft.items.find(item => item.itemId === target.dataset.remove);
    if (!item) return;
    removed = { item, priceContextRevision: order.draft.vehicle.priceContextRevision };
    order.remove(item.itemId);
    status.textContent = services.get(item.serviceId).title + ' убрана из расчёта.';
    write(order);
    undo.hidden = false;
    render();
    undo.focus();
  }
});

find('.picker-show-all').addEventListener('click', () => {
  selectGoal('all');
  render(true);
});

vehicleForm.elements.year.max = String(new Date().getFullYear() + 1);
vehicleForm.addEventListener('submit', event => {
  event.preventDefault();
  const { brand, model, year } = vehicleForm.elements;
  order = readOrder();
  order.changeVehicle({ brand: brand.value, model: model.value, year: year.value ? Number(year.value) : undefined });
  write(order);
  go('services');
});

undo.addEventListener('click', () => {
  order = readOrder();
  if (removed && order.restoreItem(removed.item, removed.priceContextRevision)) {
    status.textContent = 'Услуга возвращена в расчёт.';
    write(order);
  }
  undo.hidden = true;
  removed = undefined;
  render(true);
});

send.addEventListener('click', () => {
  order = readOrder();
  const { brand, model, year } = order.draft.vehicle;
  const vehicle = [brand, model, year].filter(Boolean).join(' ') || 'Уточнить с мастером';
  const items = describeOrder();
  if (!items.length) return;
  const lines = items.flatMap(item => ['— ' + item.title, ...item.lines]);
  openQuote({ order: { vehicle, lines } });
});

close.addEventListener('click', event => {
  if (!fromSite || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || history.length <= 1) return;
  event.preventDefault();
  history.go(-1 - (history.state?.pickerDepth ?? 0));
});

function restorePage() {
  render();
  if (!history.state?.pickerFocus) return;
  const { pickerFocus, ...rest } = history.state;
  history.replaceState(rest, '');
  document.getElementById(pickerFocus)?.focus({ preventScroll: true });
}

window.addEventListener('pageshow', restorePage);
window.addEventListener('popstate', restorePage);
render();
