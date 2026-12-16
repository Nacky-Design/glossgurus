import '../styles/podbor.css';
import { mountEditor } from './picker-editor.js';
import { initPhotoPreview } from './photo-preview.js';
import { services } from './services.js';
import { readOrder, writeOrder } from './order-store.js';
import { describeGlassZones, protectionCoverage, readProtection } from './protection-selection.js';
import { describeMaintenance, readMaintenance } from './maintenance-selection.js';
import { readDechrome } from './dechrome-selection.js';
import { formatRussianText } from './typography.js';

const base = import.meta.env.BASE_URL;
const steps = ['goal', 'vehicle', 'services', 'review', 'photo'];
const goals = {
  protect: ['Защитить кузов и стёкла', 'direction-protect.webp', ['body-wrap', 'glass-protection', 'tint']],
  color: ['Изменить внешний вид', 'direction-color.webp', ['restyle', 'dechrome']],
  shine: ['Вернуть блеск и чистоту', 'direction-shine.webp', ['polish', 'wash', 'care']],
  interior: ['Ухаживать за салоном', 'direction-interior.webp', ['interior-clean', 'interior-film', 'care']],
};

export function initPicker(shell, {
  getStep, setStep, openQuote,
  getView = () => history.state ?? {},
  setView = view => history.replaceState(view, ''),
}) {
  const find = selector => shell.querySelector(selector);
  const scrollRegion = shell.closest('.picker-dialog') ? find('.picker-body') : document.scrollingElement;
  const photoLabel = find('.picker-photo-label');
  const stepPanels = [...shell.querySelectorAll('[data-stage]')];
  const goalList = find('.picker-goals');
  const cards = find('.picker-service-list');
  const vehicleForm = find('#picker-vehicle');
  const workspace = find('.picker-workspace');
  const editorSlot = find('.picker-editor-slot');
  const photoInput = find('.picker-photo input');
  const photoImage = find('.picker-photo-image');
  const photoRemove = find('.picker-photo-remove');
  const photoStatus = find('.picker-photo-status');
  const photoPanel = find('.picker-photo');
  const photoLink = find('.picker-open-photo');
  const photoContinue = find('.picker-photo-continue');
  const setPreviewImage = initPhotoPreview(find('.photo-preview'), color => {
    photoColor = color;
    openService('restyle');
  });
  const reviewList = find('.picker-review-list');
  const summary = find('.picker-summary');
  const reviewLink = find('.picker-review-link');
  const send = find('.picker-send');
  const status = find('.picker-status');
  const undo = find('.picker-undo');
  let order;
  let removed;
  let restoredFocus;
  let editor;
  let editingButton;
  let photoUrl;
  let photoAttempt = 0;
  let renderedStep;
  let photoColor;

  // Import choices that were already saved by the previous service pages.
  readProtection();
  readMaintenance();
  readDechrome();

  function currentStep() {
    const step = getStep();
    return steps.includes(step) ? step : 'goal';
  }

  function currentGoal() {
    const goal = getView().pickerGoal;
    return Object.hasOwn(goals, goal) ? goal : 'all';
  }

  function rememberFocus(element) {
    if (!element.id) return;
    restoredFocus = undefined;
    setView({ ...getView(), pickerFocus: element.id, pickerScroll: scrollRegion.scrollTop });
  }

  function closeEditor(restoreFocus = false) {
    if (!editor) return;
    editor.remove();
    editor = undefined;
    editorSlot.hidden = true;
    workspace.removeAttribute('data-editing');
    editingButton.setAttribute('aria-expanded', 'false');
    editingButton.removeAttribute('aria-controls');
    if (restoreFocus) {
      editingButton.focus({ preventScroll: true });
      editingButton.scrollIntoView({ block: 'nearest' });
    }
    editingButton = undefined;
  }

  function go(step, triggeringElement) {
    if (currentStep() === 'vehicle' && step !== 'vehicle') {
      if (step !== 'goal' && !vehicleForm.reportValidity()) return;
      if (vehicleForm.checkValidity()) saveVehicle();
    }
    closeEditor();
    if (step !== currentStep()) {
      if (triggeringElement) rememberFocus(triggeringElement);
      setStep(step);
    }
    render(true);
  }

  function text(tag, value, className) {
    const element = document.createElement(tag);
    element.textContent = formatRussianText(value);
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
    const copy = text('span', label, 'picker-goal-label');
    const indicator = text('span', '→', 'picker-goal-arrow');
    indicator.setAttribute('aria-hidden', 'true');
    const caption = text('span', '', 'picker-goal-caption');
    caption.append(copy, indicator);
    option.append(image(base + 'assets/photos/' + photo), caption);
    goalList.append(option);
  }

  function serviceEditor(serviceId, label, prefix) {
    const button = text('button', label, 'button button-outline');
    button.type = 'button';
    button.id = prefix + serviceId;
    button.dataset.editor = serviceId;
    button.setAttribute('aria-expanded', 'false');
    return button;
  }

  function openService(id) {
    closeEditor();
    if (currentStep() !== 'services') go('services');
    if (!find('#choose-' + id)) {
      selectGoal('all');
      render();
    }
    find('#choose-' + id).click();
  }

  function fillServiceList() {
    const visible = goals[currentGoal()]?.[2] ?? [...services.keys()];
    find('.picker-show-all').hidden = currentGoal() === 'all';
    const selected = new Set(order.draft.items.map(item => item.serviceId));
    cards.replaceChildren(...visible.map(id => {
      const service = services.get(id);
      const saved = selected.has(id);
      const action = saved ? 'Изменить' : 'Настроить';
      const edit = serviceEditor(id, '', 'choose-');
      edit.className = 'picker-service';
      edit.append(text('span', service.title, 'picker-service-title'),
        text('span', saved ? 'В расчёте' : 'Настроить', 'picker-service-action'));
      edit.toggleAttribute('data-saved', saved);
      edit.setAttribute('aria-label', action + ': ' + service.title);
      return edit;
    }));
  }

  function describeOrder() {
    const items = order.draft.items;
    const configs = new Map(items.map(item => [item.serviceId, item.options.config]));
    const coverage = protectionCoverage(configs.get('body-wrap'));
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
    find('#picker-car').textContent = vehicle.join(' ') || 'Данные не указаны';
    find('.picker-edit-car').textContent = vehicle.length ? 'Изменить данные автомобиля' : 'Указать автомобиль';
    const hasItems = items.length > 0;
    find('.picker-review-photo').hidden = !photoUrl || !hasItems;
    find('.picker-empty').hidden = hasItems;
    find('.picker-review-hint').hidden = !hasItems;
    summary.hidden = !hasItems || !['services', 'review'].includes(step);
    const serviceCount = { one: 'услуга', few: 'услуги', many: 'услуг' };
    const form = new Intl.PluralRules('ru').select(items.length);
    find('.picker-summary-count').textContent = items.length + ' ' + serviceCount[form] + ' в расчёте';
    reviewLink.hidden = step === 'review';
    send.hidden = step !== 'review';
    if (step !== 'review') return;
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
    const photoSlot = find(step === 'photo' ? '.picker-visual-photo' : '.picker-vehicle-photo');
    if (photoPanel.parentElement !== photoSlot) photoSlot.append(photoPanel);
    const notice = undo.parentElement;
    const noticeSlot = find(step === 'services' ? '.picker-services-notice' : '.picker-review-notice');
    if (notice.parentElement !== noticeSlot) noticeSlot.append(notice);
    for (const panel of stepPanels) panel.hidden = panel.dataset.stage !== step;
    for (const link of find('.picker-steps').children) {
      if (link.dataset.step === step) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    }
    for (const button of goalList.children) button.setAttribute('aria-pressed', String(button.dataset.goal === currentGoal()));
    if (step === 'vehicle') {
      for (const field of ['brand', 'model', 'year']) vehicleForm.elements[field].value = order.draft.vehicle[field] ?? '';
      find('.picker-vehicle-notice').hidden = !order.draft.items.length;
    }
    if (step === 'services') fillServiceList();
    fillSummary(step);
    if (focus) {
      resetScroll();
      find(`[data-stage="${step}"] h2`).focus({ preventScroll: true });
    }
    renderedStep = step;
  }

  function write(orderDraft) {
    if (!writeOrder(orderDraft)) status.textContent = 'Черновик доступен на этой странице. Сохранение в браузере отключено.';
  }

  function selectGoal(id) {
    setView({ ...getView(), pickerGoal: id });
  }

  function removeItem(itemId) {
    closeEditor();
    order = readOrder();
    const item = order.draft.items.find(item => item.itemId === itemId);
    if (!item) return;
    removed = { item, priceContextRevision: order.draft.vehicle.priceContextRevision };
    order.remove(item.itemId);
    status.textContent = services.get(item.serviceId).title + ' убрана из расчёта.';
    write(order);
    undo.hidden = false;
    render();
    undo.focus();
  }

  shell.addEventListener('click', event => {
    const target = event.target.closest('a, button');
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target.dataset.step) {
      event.preventDefault();
      go(target.dataset.step, target);
    } else if (target.dataset.goal) {
      selectGoal(target.dataset.goal);
      go('vehicle', target);
    } else if (target.dataset.editor) {
      const service = services.get(target.dataset.editor);
      const reopening = editingButton === target;
      closeEditor(reopening);
      if (reopening) return;

      editingButton = target;
      target.setAttribute('aria-expanded', 'true');
      target.setAttribute('aria-controls', 'picker-editor');
      const onServicesStep = currentStep() === 'services';
      const previous = order.draft.items.find(item => item.serviceId === service.id);
      const priceContextRevision = order.draft.vehicle.priceContextRevision;
      if (onServicesStep) {
        editorSlot.hidden = false;
        workspace.setAttribute('data-editing', '');
      }
      editor = mountEditor(onServicesStep ? editorSlot : target.closest('li'), service, {
        photoUrl,
        photoColor,
        cancel: () => closeEditor(true),
        openRelated: openService,
        remove: removeItem,
        save(persisted) {
          closeEditor();
          removed = undefined;
          undo.hidden = true;
          render();
          if (previous && !order.draft.items.some(item => item.itemId === previous.itemId)) {
            removed = { item: previous, priceContextRevision };
            status.textContent = service.title + ' убрана из расчёта.';
            undo.hidden = false;
            undo.focus();
            return;
          }
          const message = persisted ? service.title + ' — выбор сохранён.' : 'Выбор доступен до перезагрузки страницы.';
          (onServicesStep ? find('.picker-editor-status') : status).textContent = message;
          const updated = find('#' + CSS.escape(target.id));
          updated?.focus({ preventScroll: true });
          updated?.scrollIntoView({ block: 'nearest' });
        },
      });
      photoColor = undefined;
    } else if (target.dataset.remove) {
      removeItem(target.dataset.remove);
    }
  });

  shell.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !editor) return;
    event.preventDefault();
    closeEditor(true);
  });

  photoInput.addEventListener('change', async () => {
    const [file] = photoInput.files;
    if (!file) return;
    photoInput.value = '';
    const attempt = ++photoAttempt;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 15 * 1024 * 1024) {
      photoStatus.textContent = 'Выберите JPG, PNG или WebP до 15 МБ.';
      return;
    }
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
      if (attempt !== photoAttempt) return;
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = url;
      photoImage.src = url;
      photoImage.hidden = false;
      photoRemove.hidden = false;
      photoLink.hidden = false;
      photoLabel.textContent = 'Заменить фото';
      photoStatus.textContent = 'Фото добавлено.';
      photoContinue.textContent = 'Перейти к услугам';
      setPreviewImage(image);
      if (currentStep() === 'photo') {
        const canvas = find('.photo-preview-canvas');
        canvas.focus({ preventScroll: true });
        canvas.scrollIntoView({ block: 'nearest' });
      }
    } catch {
      if (attempt === photoAttempt) photoStatus.textContent = 'Фото не открылось. Попробуйте другой файл.';
    } finally {
      if (url !== photoUrl) URL.revokeObjectURL(url);
    }
  });

  photoRemove.addEventListener('click', () => {
    photoAttempt++;
    URL.revokeObjectURL(photoUrl);
    photoUrl = undefined;
    photoImage.removeAttribute('src');
    photoImage.hidden = true;
    photoRemove.hidden = true;
    photoLink.hidden = true;
    photoLabel.textContent = 'Добавить фото';
    photoStatus.textContent = 'Фото убрано.';
    photoContinue.textContent = 'Продолжить без фото';
    setPreviewImage();
    photoInput.focus();
  });

  find('.picker-show-all').addEventListener('click', () => {
    closeEditor();
    selectGoal('all');
    render(true);
  });

  vehicleForm.elements.year.max = String(new Date().getFullYear() + 1);
  function saveVehicle() {
    const { brand, model, year } = vehicleForm.elements;
    order = readOrder();
    order.changeVehicle({ brand: brand.value, model: model.value, year: year.value ? Number(year.value) : undefined });
    write(order);
  }

  vehicleForm.addEventListener('submit', event => {
    event.preventDefault();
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
    closeEditor();
    openQuote({ order: { vehicle, lines, hasPhoto: Boolean(photoUrl) } });
  });

  function resetScroll() { scrollRegion.scrollTop = 0; }

  function restorePage() {
    closeEditor();
    if (renderedStep === 'vehicle' && currentStep() !== 'vehicle' && vehicleForm.checkValidity()) saveVehicle();
    const active = shell.contains(document.activeElement) ? document.activeElement.id : '';
    const { pickerFocus, pickerScroll } = getView();
    const returning = pickerFocus && pickerFocus !== restoredFocus;
    restoredFocus = pickerFocus;
    render(!returning && renderedStep !== currentStep());
    if (returning && pickerScroll !== undefined) scrollRegion.scrollTo(0, pickerScroll);
    const focusId = returning ? pickerFocus : active;
    if (focusId) shell.querySelector('#' + CSS.escape(focusId))?.focus({ preventScroll: true });
  }

  render();
  return { restore: restorePage, closeEditor, resetScroll };
}
