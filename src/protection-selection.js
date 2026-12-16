import coverageVariants from '../content/landings/body-wrap.json';
import { readOrder, setOrderItems } from './order-store.js';

export { coverageVariants };

const legacyKey = 'glossgurus.protection.v1';
const zoneLabels = {
  windshield: 'лобовое стекло',
  panorama: 'панорамная крыша',
  headlights: 'фары',
};

export function protectionPackage(id) {
  return coverageVariants.find(variant => variant.id === id);
}

function normalizeProtection(draft) {
  return {
    packageId: protectionPackage(draft?.packageId)?.id ?? '',
    zones: Array.isArray(draft?.zones) ? Object.keys(zoneLabels).filter(id => draft.zones.includes(id)) : [],
  };
}

export function readProtection() {
  const choices = readOrder().draft.items;
  const body = choices.find(item => item.serviceId === 'body-wrap');
  const glass = choices.find(item => item.serviceId === 'glass-protection');
  const current = { ...body?.options.config, ...glass?.options.config };
  try {
    const legacy = sessionStorage.getItem(legacyKey);
    if (legacy) {
      const merged = normalizeProtection({ ...JSON.parse(legacy), ...current });
      if (saveProtection(merged)) sessionStorage.removeItem(legacyKey);
      return merged;
    }
  } catch {
    // Unavailable legacy storage does not change the current draft.
  }
  return normalizeProtection(current);
}

export function saveProtection(draft, serviceId) {
  const normalized = normalizeProtection(draft);
  const coverage = protectionPackage(normalized.packageId);
  const { zones } = normalized;
  const changes = {
    'body-wrap': coverage ? {
      config: { packageId: coverage.id },
      parts: coverage.headlightScope === 'excluded' ? ['hood'] : ['body-paint', 'headlights'],
      lines: ['Пакет — ' + coverage.title],
    } : null,
    'glass-protection': zones.length || draft.consultation ? {
      config: { zones },
      parts: zones.length ? zones : undefined,
      lines: zones.length ? ['Зоны — ' + describeGlassZones(zones).labels] : ['Нужна консультация'],
    } : null,
  };
  return setOrderItems(serviceId ? { [serviceId]: changes[serviceId] } : changes);
}

export function describeGlassZones(zones, coverage) {
  const headlightScope = coverage?.headlightScope;
  const separate = zones.filter(id => id !== 'headlights' || !headlightScope || headlightScope === 'excluded');
  const labels = separate.map(id => zoneLabels[id]).join(', ');
  let note = '';
  if (zones.includes('headlights')) {
    if (headlightScope === 'included') note = `Фары учтены в пакете «${coverage.title}»`;
    if (headlightScope === 'review') note = `Защита фар — сверить с пакетом «${coverage.title}» и учесть один раз`;
  }
  return { labels, note };
}

export function protectionQuote(draft) {
  const { packageId, zones } = normalizeProtection(draft);
  const coverage = protectionPackage(packageId);
  const serviceId = coverage ? 'body-wrap' : 'glass-protection';
  if (!coverage && !zones.length) return { serviceId };

  const { labels, note } = describeGlassZones(zones, coverage);
  const lines = [];
  if (coverage) lines.push('Пакет — ' + coverage.title);
  if (labels) lines.push((coverage ? 'Бронирование — ' : 'Зоны — ') + labels);
  if (note) lines.push(note);
  const summary = coverage && lines.length === 1 ? 'Выбранный пакет — ' + coverage.title : lines.join('. ') + '.';
  return { serviceId, selection: { summary, lines } };
}
