import '../styles/maintenance.css';
import { initServicePage } from './service-page.js';
import { initServiceCarPreview } from './service-car-preview.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { maintenanceQuote, readMaintenance, saveMaintenance } from './maintenance-selection.js';

function hasCare(choice) {
  return Boolean(choice.careConsultation || choice.procedures.length);
}

export function initMaintenanceForm(serviceId) {
  const openQuote = initServicePage(serviceId);
  const onWashPage = serviceId === 'wash';
  const form = document.querySelector('#' + serviceId + '-config');
  const wash = form.querySelector('[data-maintenance-group="wash"]');
  const care = form.querySelector('[data-maintenance-group="care"]');
  const washOptions = [...wash.querySelectorAll('input')];
  const careOptions = [...care.querySelectorAll('input')];
  const request = form.querySelector('.service-selection-request');
  const updateCar = initServiceCarPreview(form, 'maintenance');
  let committed;
  let washConsultation;
  let careConsultation;

  const primary = onWashPage ? wash : care;
  primary.querySelector('legend').className = 'sr-only';
  if (onWashPage) wash.querySelector('[data-maintenance-clear]').textContent = 'Сбросить выбор';

  function readSelection() {
    return {
      washType: form.elements.washType.value || (washConsultation ? 'consultation' : ''),
      procedures: careOptions.filter(input => input.checked).map(input => input.value),
      careConsultation,
    };
  }

  function applySelection(choice) {
    for (const input of washOptions) input.checked = input.value === choice.washType;
    for (const input of careOptions) input.checked = choice.procedures.includes(input.value);
    washConsultation = choice.washType === 'consultation';
    careConsultation = choice.careConsultation;
  }

  function render() {
    const choice = readSelection();
    const packageChosen = Boolean(form.elements.washType.value);
    const proceduresChosen = choice.procedures.length > 0;
    wash.disabled = !onWashPage && !proceduresChosen && !choice.washType && !committed.washType;
    care.disabled = onWashPage && !packageChosen && !hasCare(choice) && !hasCare(committed);
    wash.querySelector('.maintenance-availability').textContent = wash.disabled
      ? 'Доступно после выбора ухода'
      : washConsultation ? 'Выбор мойки с мастером' : '';
    care.querySelector('.maintenance-availability').textContent = care.disabled
      ? 'Доступно после выбора мойки'
      : careConsultation ? 'Выбор процедур с мастером' : '';
    wash.querySelector('[data-maintenance-clear]').disabled = !choice.washType;
    care.querySelector('[data-maintenance-clear]').disabled = !hasCare(choice);
    const label = onWashPage && !packageChosen ? 'Помогите подобрать'
      : packageChosen || proceduresChosen ? 'Запросить расчёт' : 'Запросить консультацию';
    request.firstElementChild.textContent = actionLabel(label);
    updateCar();
  }

  function remember() {
    history.replaceState({
      ...history.state,
      maintenancePreview: { base: JSON.stringify(committed), selection: readSelection() },
    }, '');
  }

  function restore() {
    committed = readMaintenance();
    const { maintenancePreview, washPreview, carePreview } = history.state ?? {};
    const choice = { ...committed };
    if (maintenancePreview?.base === JSON.stringify(committed)) {
      Object.assign(choice, maintenancePreview.selection);
    } else if (!maintenancePreview) {
      if (typeof washPreview === 'string') choice.washType = washPreview;
      else if (washPreview?.base === committed.washType) choice.washType = washPreview.value;
      if (carePreview?.base === JSON.stringify(committed.procedures)) {
        choice.procedures = carePreview.procedures;
        choice.careConsultation = !choice.procedures.length && choice.careConsultation;
      }
    }
    applySelection(choice);
    render();
  }

  form.addEventListener('change', ({ target }) => {
    if (target.name === 'washType') washConsultation = false;
    if (target.name === 'procedure') careConsultation = false;
    render();
    remember();
  });

  for (const group of [wash, care]) {
    group.querySelector('[data-maintenance-clear]').addEventListener('click', () => {
      const choice = readSelection();
      if (group === wash) choice.washType = '';
      else Object.assign(choice, { procedures: [], careConsultation: false });
      applySelection(choice);
      render();
      remember();
      (group.querySelector('input:enabled') ?? request).focus({ preventScroll: true });
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const choice = readSelection();
    if (onWashPage && !choice.washType) choice.washType = 'consultation';
    if (!onWashPage && fromPicker && !hasCare(committed) && !choice.procedures.length) {
      choice.careConsultation = true;
    }
    const saved = saveMaintenance(choice);
    if (saved) {
      committed = readMaintenance();
      applySelection(committed);
      render();
      remember();
    }
    const quoteService = !onWashPage && choice.washType && !hasCare(choice) ? 'wash' : serviceId;
    finishSelection(openQuote, maintenanceQuote(quoteService, choice), undefined, saved);
  });

  restore();
  form.hidden = false;
  window.addEventListener('pageshow', () => requestAnimationFrame(restore));
}
