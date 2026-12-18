import { readOrder } from './order-store.js';
import { fromPicker, pickerPath, returnToPicker } from './selection-entry.js';
import { initPickerDialog } from './picker-dialog.js';

import { formatRussianText } from './typography.js';

export function initQuote(services, imageFiles, { beforeOpen, defaultService = '' } = {}) {
  const dialog = document.querySelector('#quote');
  const form = dialog.querySelector('.quote-form');
  const title = form.querySelector('#dialog-title');
  const description = form.querySelector('.quote-description');
  const options = form.querySelector('.quote-options');
  const optionList = options.querySelector('.quote-option-list');
  const service = form.elements.service;
  const serviceField = form.querySelector('.quote-service-field');
  const contactTitle = form.querySelector('#quote-contact-title');
  const email = form.querySelector('.quote-email');
  const hint = form.querySelector('.quote-hint');
  const car = form.elements.car;
  const orderLink = form.querySelector('.quote-order-link');
  let activeDetail;
  let activeSelection;
  let activeOrder;
  let returnFocusTo;

  for (const [id, entry] of services) service.add(new Option(entry.title, id));

  const breadcrumbs = document.querySelector('.crumbs');
  if (fromPicker && breadcrumbs) {
    const back = document.createElement('a');
    back.href = pickerPath + '#review';
    back.textContent = 'Вернуться к подбору';
    back.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      returnToPicker();
    });
    breadcrumbs.prepend(back);
  }

  function resetDraft() {
    email.hidden = true;
    email.removeAttribute('href');
    hint.textContent = '';
    hint.hidden = true;
  }

  function renderOption(option) {
    const label = document.createElement('label');
    label.className = 'quote-option';

    const photo = new Image();
    photo.alt = '';
    photo.src = option.photo ?? imageFiles[option.service];

    const copy = document.createElement('span');
    copy.className = 'quote-option-copy';
    const name = document.createElement('strong');
    name.id = `quote-work-${option.id}`;
    name.textContent = option.title;
    const help = document.createElement('span');
    help.id = `${name.id}-description`;
    help.textContent = formatRussianText(option.description);
    copy.append(name, help);

    const choice = document.createElement('input');
    choice.type = 'checkbox';
    choice.name = 'work';
    choice.value = option.id;
    choice.setAttribute('aria-labelledby', name.id);
    choice.setAttribute('aria-describedby', help.id);
    if (option.group) choice.dataset.group = option.group;

    label.append(photo, copy, choice);
    return label;
  }

  function openQuote({ serviceId = defaultService, detail, selection, order, opener } = {}) {
    if (dialog.open || typeof dialog.showModal !== 'function') return;
    beforeOpen?.();

    activeDetail = detail;
    returnFocusTo = opener;
    activeSelection = selection ? { serviceId, lines: [...selection.lines] } : null;
    if (order) car.value = order.vehicle;
    else if (activeOrder) car.value = '';
    car.readOnly = Boolean(order);
    car.required = !order;
    activeOrder = order ? { ...order, lines: [...order.lines] } : null;
    const hasDetail = Boolean(detail);
    dialog.toggleAttribute('data-direction-form', hasDetail);
    title.textContent = detail?.title ?? 'Запросить расчёт';
    description.hidden = !activeSelection && !activeOrder;
    description.textContent = formatRussianText(selection?.summary ?? (order ? 'Мастер оценит выбранные работы и согласует стоимость.' : ''));
    contactTitle.hidden = !hasDetail;
    options.hidden = !hasDetail;
    optionList.replaceChildren(...(detail?.options ?? []).map(renderOption));
    service.disabled = hasDetail || Boolean(activeSelection) || Boolean(activeOrder);
    serviceField.hidden = service.disabled;
    service.value = serviceId;
    orderLink.hidden = Boolean(activeOrder) || !readOrder().draft.items.length;
    resetDraft();

    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({ preventScroll: true });
  }

  optionList.addEventListener('change', ({ target }) => {
    const group = target.dataset.group;
    if (!group || !target.checked) return;
    for (const input of optionList.querySelectorAll('input:checked')) {
      if (input !== target && input.dataset.group === group) input.checked = false;
    }
  });

  initPickerDialog(openQuote, beforeOpen);

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const picker = event.target.closest('[data-picker-origin]');
    if (picker && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      history.replaceState({ ...history.state, pickerOrigin: picker.id }, '');
    }
    const trigger = event.target.closest('[data-quote]');
    if (!trigger || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    openQuote({ serviceId: trigger.dataset.service });
  });

  window.addEventListener('pageshow', () => {
    if (!history.state?.pickerOrigin) return;
    const { pickerOrigin, ...rest } = history.state;
    history.replaceState(rest, '');
    const trigger = document.getElementById(pickerOrigin);
    const fallback = document.querySelector('.menu-button');
    (trigger?.getClientRects().length ? trigger : fallback)?.focus({ preventScroll: true });
  });

  function restoreQuote() {
    if (location.hash === '#quote' && !document.querySelector('.picker-dialog[open]')) openQuote();
  }
  window.addEventListener('hashchange', restoreQuote);
  restoreQuote();

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    returnFocusTo?.focus({ preventScroll: true });
    returnFocusTo = undefined;
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  form.addEventListener('input', () => {
    if (!email.hidden) resetDraft();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const selection = new Set(fields.getAll('work'));
    const selectedTitles = activeDetail?.options.filter(option => selection.has(option.id)).map(option => option.title) ?? [];
    const scope = activeOrder ? ['Работы для расчёта', ...activeOrder.lines] : activeDetail
      ? [
          'Направление — ' + activeDetail.title,
          ...(selectedTitles.length ? ['Выбранные работы', ...selectedTitles.map(name => '— ' + name)] : ['Нужна консультация по составу работ.']),
        ]
      : [
          'Услуга — ' + (services.get(activeSelection?.serviceId ?? fields.get('service'))?.title ?? 'Нужна консультация'),
          ...(activeSelection?.lines ?? []),
        ];
    const message = [
      'Здравствуйте! Хочу запросить расчёт.',
      '',
      'Автомобиль — ' + String(fields.get('car')).trim(),
      ...scope,
      'Как связаться — ' + String(fields.get('contact')).trim(),
    ];
    const comment = String(fields.get('comment')).trim();
    if (comment) message.push('Комментарий — ' + comment);

    email.href = 'mailto:tinting-msk@yandex.ru?subject=' + encodeURIComponent('Запрос расчёта · GlossGurus') + '&body=' + encodeURIComponent(message.join('\n'));
    email.hidden = false;
    hint.hidden = false;
    hint.textContent = 'Письмо готово.';
    email.focus();
  });

  return openQuote;
}
