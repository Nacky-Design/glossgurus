import coverageVariants from '../content/landings/body-wrap.json';
import { editorSession, readOrder, setOrderItems } from './order-store.js';

export { coverageVariants };

export const bodyProtectionZones = {
  hood: 'Капот',
  'front-bumper': 'Передний бампер',
  fenders: 'Передние крылья',
  mirrors: 'Корпуса зеркал',
  headlights: 'Фары',
  sills: 'Пороги',
};

const legacyKey = 'glossgurus.protection.v1';
const zoneLabels = {
  windshield: 'лобовое стекло',
  panorama: 'панорамная крыша',
  headlights: 'фары',
};

export function protectionPackage(id) {
  return coverageVariants.find(variant => variant.id === id);
}

export function protectionCoverage(draft) {
  return protectionPackage(draft?.packageId) ?? (draft?.bodyZones?.length ? {
    title: 'Отдельные детали',
    headlightScope: draft.bodyZones.includes('headlights') ? 'included' : 'excluded',
  } : undefined);
}

function normalizeProtection(draft) {
  const zones = Array.isArray(draft?.zones) ? Object.keys(zoneLabels).filter(id => draft.zones.includes(id)) : [];
  return {
    packageId: protectionPackage(draft?.packageId)?.id ?? '',
    bodyZones: Array.isArray(draft?.bodyZones) ? Object.keys(bodyProtectionZones).filter(id => draft.bodyZones.includes(id)) : [],
    zones,
    consultation: !zones.length && Boolean(draft?.consultation),
  };
}

export function readProtection() {
  const choices = readOrder().draft.items;
  const body = choices.find(item => item.serviceId === 'body-wrap');
  const glass = choices.find(item => item.serviceId === 'glass-protection');
  const current = { ...body?.options.config, ...glass?.options.config, consultation: Boolean(glass) };
  if (editorSession) return normalizeProtection(current);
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

export function saveProtection(draft) {
  const normalized = normalizeProtection(draft);
  const coverage = protectionPackage(normalized.packageId);
  const { zones, bodyZones } = normalized;
  return setOrderItems({
    'body-wrap': coverage ? {
      config: { packageId: coverage.id },
      parts: coverage.headlightScope === 'excluded' ? ['hood'] : ['body-paint', 'headlights'],
      lines: ['Пакет — ' + coverage.title],
    } : bodyZones.length ? {
      config: { bodyZones },
      parts: bodyZones,
      lines: ['Детали — ' + bodyZones.map(id => bodyProtectionZones[id]).join(', ')],
    } : null,
    'glass-protection': zones.length || normalized.consultation ? {
      config: { zones },
      parts: zones.length ? zones : undefined,
      lines: zones.length ? ['Зоны — ' + describeGlassZones(zones).labels] : ['Нужна консультация'],
    } : null,
  });
}

export function describeGlassZones(zones, coverage) {
  const headlightScope = coverage?.headlightScope;
  const separate = zones.filter(id => id !== 'headlights' || !headlightScope || headlightScope === 'excluded');
  const labels = separate.map(id => zoneLabels[id]).join(', ');
  let note = '';
  if (zones.includes('headlights')) {
    if (headlightScope === 'included' && coverage.title === 'Отдельные детали') note = 'Фары уже учтены в защите кузова';
    else if (headlightScope === 'included') note = `Фары учтены в пакете «${coverage.title}»`;
    if (headlightScope === 'review') note = `Защита фар — сверить с пакетом «${coverage.title}» и учесть один раз`;
  }
  return { labels, note };
}

export function protectionQuote(draft) {
  const normalized = normalizeProtection(draft);
  const { packageId, bodyZones, zones } = normalized;
  const coverage = protectionCoverage(normalized);
  const serviceId = coverage ? 'body-wrap' : 'glass-protection';
  if (!coverage && !zones.length) return { serviceId };

  const { labels, note } = describeGlassZones(zones, coverage);
  const lines = [];
  if (packageId) lines.push('Пакет — ' + coverage.title);
  else if (bodyZones.length) lines.push('Детали — ' + bodyZones.map(id => bodyProtectionZones[id]).join(', '));
  if (labels) lines.push((coverage ? 'Бронирование — ' : 'Зоны — ') + labels);
  if (note) lines.push(note);
  const summary = packageId && lines.length === 1 ? 'Выбранный пакет — ' + coverage.title : lines.join('. ') + '.';
  return { serviceId, selection: { summary, lines } };
}
