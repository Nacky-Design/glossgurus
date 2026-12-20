import '../styles/coverage.css';
import { bodyZoneOpacity, createCarZonePreview, detailZoneOpacity } from './car-zone-preview.js';
import {
  bodyProtectionZones, coverageVariants, protectionCoverage,
  protectionPackage, protectionQuote, readProtection, saveProtection,
} from './protection-selection.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { initServiceCarStatus } from './service-car-preview.js';
import { initServicePage } from './service-page.js';

const custom = { id: 'custom', title: 'Отдельные детали' };
const glassOnly = { id: 'none', title: 'Без защиты кузова' };
const packageZoneLabels = {
  'front-pillars': 'Передние стойки',
  'roof-leading-edge': 'Кромка крыши',
  'front-section': 'Передняя часть',
  doors: 'Двери',
  'rear-fenders': 'Задние крылья',
  'rear-bumper': 'Задний бампер',
  'roof-and-pillars': 'Крыша и стойки',
  'trunk-lid': 'Крышка багажника',
};

function checked(options) {
  return options.filter(input => input.checked).map(input => input.value);
}

function restoreOptions(options, checkedValues) {
  for (const input of options) input.checked = checkedValues.includes(input.value);
}

export function initProtectionForm(serviceId) {
  const openQuote = initServicePage(serviceId);
  const bodyPage = serviceId === 'body-wrap';
  const form = document.querySelector('.protection-config');
  form.querySelector(':scope > fieldset > legend').className = 'sr-only';
  const controls = form.querySelector('.coverage-options');
  const zonePicker = form.querySelector('.coverage-zones');
  const zoneTitle = zonePicker.querySelector('legend');
  const zoneOptions = form.querySelector('.coverage-zone-options');
  const headlightsNote = form.querySelector('#glass-headlights-note');
  const request = form.querySelector('.config-action');
  const glassOptions = [...form.querySelectorAll('[name="zone"]')];
  const headlights = glassOptions.find(input => input.value === 'headlights');

  const previewZones = new Set([
    ...Object.keys(bodyProtectionZones),
    ...coverageVariants.flatMap(variant => variant.previewZones),
    ...glassOptions.map(input => input.value),
  ]);
  const figure = form.closest('section').querySelector('.service-media-frame');
  const visual = figure.querySelector('img');
  const diagram = createCarZonePreview('front', previewZones);
  diagram.element.removeAttribute('aria-hidden');
  diagram.element.querySelector('img').alt = 'Зелёная BMW M4 CSL';
  visual.replaceWith(diagram.element);
  const showStatus = initServiceCarStatus(figure, {
    body: ['shield', 'Защита кузова'],
    glass: ['glass', 'Защита стёкол'],
    headlights: ['headlights', 'Защита фар'],
  });

  const variants = [...coverageVariants, custom];
  if (!bodyPage) variants.push(glassOnly);
  const fallback = bodyPage ? protectionPackage('risk-areas') : glassOnly;
  let variant;
  let committed;
  let bodyZones = [];

  const variantButtons = variants.map(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'service-choice';
    button.dataset.variant = option.id;
    button.textContent = option.title;
    button.addEventListener('click', () => {
      showVariant(option);
      remember();
    });
    controls.append(button);
    return button;
  });

  function readSelection() {
    return {
      packageId: protectionPackage(variant.id)?.id ?? '',
      bodyZones: variant === custom ? bodyZones : [],
      zones: checked(glassOptions),
    };
  }

  function render() {
    const choice = readSelection();
    const coverage = protectionCoverage(choice);
    const selectedBody = new Set(coverage?.previewZones ?? choice.bodyZones);
    const headlightsIncluded = coverage?.headlightScope === 'included';
    const selectedGlass = new Set(choice.zones);
    if (headlightsIncluded) selectedGlass.delete('headlights');
    const bodyOpacity = variant.id === 'full-body' ? bodyZoneOpacity : detailZoneOpacity;
    for (const zone of previewZones) {
      const opacity = selectedGlass.has(zone) ? .68 : selectedBody.has(zone) ? bodyOpacity : 0;
      diagram.show(zone, opacity);
    }
    showStatus([
      selectedBody.size > 0 && 'body',
      (selectedGlass.has('windshield') || selectedGlass.has('panorama')) && 'glass',
      (selectedGlass.has('headlights') || choice.bodyZones.includes('headlights')) && 'headlights',
    ]);
    headlights.disabled = headlightsIncluded;
    headlightsNote.textContent = headlightsIncluded ? 'Уже входят в защиту кузова'
      : coverage?.headlightScope === 'review' ? 'Мастер уточнит, входит ли защита фар в пакет' : 'Защита наружной поверхности оптики';
    request.disabled = variant === custom && !choice.bodyZones.length;
    request.firstElementChild.textContent = actionLabel(coverage || choice.zones.length ? 'Запросить расчёт' : 'Запросить консультацию');
  }

  function showZoneGrid(option) {
    const included = new Set(option.zoneIds ?? option.previewZones);
    const grouped = new Set(option.groupedZones);
    const selectable = Object.keys(bodyProtectionZones).filter(id => !included.has(id) && !grouped.has(id));
    zonePicker.disabled = option !== custom;
    zoneTitle.textContent = option === custom ? 'Выберите детали' : included.size ? 'Что входит в пакет' : 'Зоны кузова';
    zoneOptions.replaceChildren(...[...included, ...selectable].map(id => {
      const label = document.createElement('label');
      label.className = 'service-choice';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'bodyZone';
      input.value = id;
      input.checked = option === custom ? bodyZones.includes(id) : included.has(id);
      label.append(input, bodyProtectionZones[id] ?? packageZoneLabels[id]);
      return label;
    }));
  }

  function showVariant(option) {
    variant = option;
    for (const button of variantButtons) button.setAttribute('aria-pressed', String(button.dataset.variant === option.id));
    showZoneGrid(option);
    render();
  }

  function remember() {
    history.replaceState({
      ...history.state,
      protectionPreview: {
        base: JSON.stringify(committed),
        variant: variant.id,
        bodyZones,
        zones: checked(glassOptions),
      },
    }, '');
  }

  function restore() {
    committed = readProtection();
    const { protectionPreview, coveragePreview, glassPreview } = history.state ?? {};
    let draft = { ...committed, variant: committed.bodyZones.length ? 'custom' : committed.packageId };
    if (protectionPreview?.base === JSON.stringify(committed)) {
      draft = protectionPreview;
    } else if (!protectionPreview && bodyPage && coveragePreview) {
      draft.variant = coveragePreview.id ?? coveragePreview;
      draft.bodyZones = coveragePreview.bodyZones ?? draft.bodyZones;
    } else if (!protectionPreview && glassPreview?.base === JSON.stringify(committed.zones)) {
      draft.zones = glassPreview.zones;
    }
    bodyZones = draft.bodyZones;
    restoreOptions(glassOptions, draft.zones);
    showVariant(variants.find(option => option.id === draft.variant) ?? fallback);
  }

  form.addEventListener('change', ({ target }) => {
    if (target.name === 'bodyZone') {
      bodyZones = [...zoneOptions.querySelectorAll('input:checked')].map(input => input.value);
    }
    render();
    remember();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (request.disabled) return;
    const choice = readSelection();
    const noWork = !protectionCoverage(choice) && !choice.zones.length;
    const firstGlassRequest = !bodyPage && fromPicker && !protectionCoverage(committed) && !committed.zones.length;
    const consultation = committed.consultation || (firstGlassRequest && noWork);
    const saved = saveProtection({ ...choice, consultation });
    if (saved) {
      committed = readProtection();
      remember();
    }
    finishSelection(openQuote, protectionQuote(choice), undefined, saved);
  });

  restore();
  form.hidden = false;
  window.addEventListener('pageshow', () => requestAnimationFrame(restore));
}
