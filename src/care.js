import { initServiceCarPreview } from './service-car-preview.js';
import { initServicePage } from './service-page.js';
import '../styles/maintenance.css';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { editorSession } from './order-store.js';
import { describeMaintenance, maintenanceQuote, readMaintenance, saveMaintenance } from './maintenance-selection.js';

const serviceId = document.body.dataset.service;
const openQuote = initServicePage(serviceId);

const form = document.querySelector('#care-config');
const options = [...form.querySelectorAll('[name="procedure"]')];
const request = form.querySelector('.service-selection-request');
const related = form.querySelector('.maintenance-related');
const reviewNote = form.querySelector('.maintenance-review');
const relatedLink = form.querySelector('.maintenance-summary a');
const remove = form.querySelector('.maintenance-remove');
const status = form.querySelector('.maintenance-status');
let committed = readMaintenance();

function checkedProcedures() {
  return options.filter(option => option.checked).map(option => option.value);
}

function restoreProcedures(procedures) {
  for (const option of options) option.checked = procedures.includes(option.value);
}

function savePreview() {
  const carePreview = { procedures: checkedProcedures(), base: JSON.stringify(committed.procedures) };
  history.replaceState({ ...history.state, carePreview }, '');
}

function hasNewCareChoice(procedures) {
  return procedures.length > 0 && JSON.stringify(procedures) !== JSON.stringify(committed.procedures);
}

function render() {
  const procedures = checkedProcedures();
  const { wash, review } = describeMaintenance({ ...committed, procedures });
  related.hidden = !wash;
  related.textContent = wash ? 'В расчёте — ' + wash : '';
  reviewNote.hidden = !review;
  reviewNote.textContent = review;
  remove.hidden = !wash;
  relatedLink.textContent = hasNewCareChoice(procedures) ? 'Добавить мойку к выбранному уходу' : (wash ? 'Изменить мойку' : 'Подобрать мойку');
  const calculate = wash ? 'Рассчитать мойку и уход' : 'Запросить расчёт';
  const clearsProcedures = fromPicker && committed.procedures.length && !procedures.length;
  request.firstElementChild.textContent = clearsProcedures ? 'Убрать уход из расчёта'
    : actionLabel(procedures.length ? calculate : 'Запросить консультацию');
}

function commit(draft, target = serviceId) {
  if (!saveMaintenance(draft, target)) return false;
  committed = draft;
  render();
  savePreview();
  status.textContent = '';
  return true;
}

function restorePreview() {
  committed = readMaintenance();
  const preview = history.state?.carePreview;
  restoreProcedures(preview?.base === JSON.stringify(committed.procedures) ? preview.procedures : committed.procedures);
  status.textContent = '';
  render();
}

restorePreview();
form.hidden = false;

// Reapply the current draft after the browser has restored its form controls.
window.addEventListener('pageshow', () => requestAnimationFrame(restorePreview));

form.addEventListener('change', () => {
  render();
  savePreview();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = { ...readMaintenance(), procedures: checkedProcedures(), careConsultation: fromPicker && !committed.procedures.length };
  finishSelection(openQuote, maintenanceQuote(serviceId, draft), undefined, commit(draft));
});

relatedLink.addEventListener('click', event => {
  const procedures = checkedProcedures();
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !hasNewCareChoice(procedures)) return;
  if (commit({ ...readMaintenance(), procedures })) {
    if (editorSession) {
      event.preventDefault();
      editorSession.openRelated('wash', true);
    }
    return;
  }
  event.preventDefault();
  status.textContent = 'Не получилось перенести уход. Расчёт можно запросить здесь.';
});

remove.addEventListener('click', () => {
  const draft = { ...readMaintenance(), washType: '' };
  if (!commit(draft, 'wash')) {
    status.textContent = 'Не получилось обновить расчёт.';
    return;
  }
  status.textContent = 'Мойка убрана из расчёта.';
  request.focus();
});

initServiceCarPreview(form, serviceId);
