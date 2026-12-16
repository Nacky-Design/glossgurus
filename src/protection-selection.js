import coverageVariants from '../content/landings/body-wrap.json';

export { coverageVariants };

const storageKey = 'glossgurus.protection.v1';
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
  try {
    return normalizeProtection(JSON.parse(sessionStorage.getItem(storageKey)));
  } catch {
    return normalizeProtection(null);
  }
}

export function saveProtection(draft) {
  const normalized = normalizeProtection(draft);
  try {
    if (normalized.packageId || normalized.zones.length) sessionStorage.setItem(storageKey, JSON.stringify(normalized));
    else sessionStorage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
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
