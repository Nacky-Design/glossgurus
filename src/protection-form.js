import '../styles/coverage.css';
import { bodyZoneOpacity, createCarZonePreview, detailZoneOpacity } from './car-zone-preview.js';
import {
  bodyProtectionZones, coverageVariants, describeGlassZones, protectionCoverage,
  protectionPackage, protectionQuote, readProtection, saveProtection,
} from './protection-selection.js';
import { actionLabel, finishSelection, fromPicker } from './selection-entry.js';
import { initServicePage } from './service-page.js';
import { formatRussianText } from './typography.js';

const custom = { id: 'custom', title: 'Отдельные детали' };
const glassOnly = { id: 'none', title: 'Без защиты кузова' };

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
  const details = form.querySelector('.coverage-details');
  const description = form.querySelector('.coverage-description');
  const parts = form.querySelector('.coverage-parts');
  const zonePicker = form.querySelector('.coverage-zones');
  const zoneOptions = form.querySelector('.coverage-zone-options');
  const zoneNote = form.querySelector('#coverage-zones-note');
  const headlightsNote = form.querySelector('#glass-headlights-note');
  const request = form.querySelector('.config-action');
  const glassOptions = [...form.querySelectorAll('[name="zone"]')];
  const headlights = glassOptions.find(input => input.value === 'headlights');

  const bodyOptions = Object.entries(bodyProtectionZones).map(([id, title]) => {
    const label = document.createElement('label');
    label.className = 'service-choice';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = id;
    label.append(input, title);
    zoneOptions.append(label);
    return input;
  });
  const previewZones = new Set([
    ...Object.keys(bodyProtectionZones),
    ...coverageVariants.flatMap(variant => variant.previewZones),
    ...glassOptions.map(input => input.value),
  ]);
  const visual = form.closest('section').querySelector('.service-media-frame > img');
  const diagram = createCarZonePreview('front', previewZones);
  diagram.element.removeAttribute('aria-hidden');
  diagram.element.querySelector('img').alt = visual.alt;
  visual.replaceWith(diagram.element);

  const variants = [...coverageVariants, custom];
  if (!bodyPage) variants.push(glassOnly);
  const fallback = bodyPage ? protectionPackage('risk-areas') : glassOnly;
  let variant;
  let committed;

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
      bodyZones: variant === custom ? checked(bodyOptions) : [],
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
    headlights.disabled = headlightsIncluded;
    const { note } = describeGlassZones(['headlights'], coverage);
    headlightsNote.textContent = note || 'Защита наружной поверхности оптики';
    request.disabled = variant === custom && !choice.bodyZones.length;
    request.firstElementChild.textContent = actionLabel(coverage || choice.zones.length ? 'Запросить расчёт' : 'Запросить консультацию');
  }

  function showVariant(option) {
    variant = option;
    for (const button of variantButtons) button.setAttribute('aria-pressed', String(button.dataset.variant === option.id));
    zonePicker.disabled = option !== custom;
    zoneNote.textContent = zonePicker.disabled ? 'Доступны при выборе «Отдельные детали».' : 'Отметьте нужные детали.';
    details.hidden = !option.description;
    description.textContent = formatRussianText(option.description ?? '');
    parts.replaceChildren(...(option.parts ?? []).map(part => {
      const item = document.createElement('li');
      item.textContent = part;
      return item;
    }));
    render();
  }

  function remember() {
    history.replaceState({
      ...history.state,
      protectionPreview: {
        base: JSON.stringify(committed),
        variant: variant.id,
        bodyZones: checked(bodyOptions),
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
    restoreOptions(bodyOptions, draft.bodyZones);
    restoreOptions(glassOptions, draft.zones);
    showVariant(variants.find(option => option.id === draft.variant) ?? fallback);
  }

  form.addEventListener('change', () => {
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
