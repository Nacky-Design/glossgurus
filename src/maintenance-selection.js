const storageKey = 'glossgurus.maintenance.v1';
const washLabels = { complex: 'комплексная мойка', detailing: 'детейлинг-мойка', consultation: 'подбор мойки' };
const careLabels = {
  'rain-treatment': 'антидождь',
  'leather-care': 'уход за кожей',
  'leather-ceramic': 'керамическая защита кожи',
  'dent-repair': 'удаление вмятин без покраски',
};

const leatherReview = 'Сверить уход за кожей с составом мойки. Совпавшие работы учесть один раз.';

function normalizeMaintenance(draft) {
  return {
    washType: Object.hasOwn(washLabels, draft?.washType) ? draft.washType : '',
    procedures: Array.isArray(draft?.procedures) ? Object.keys(careLabels).filter(id => draft.procedures.includes(id)) : [],
  };
}

export function readMaintenance() {
  try {
    return normalizeMaintenance(JSON.parse(sessionStorage.getItem(storageKey)));
  } catch {
    return normalizeMaintenance(null);
  }
}

export function saveMaintenance(draft) {
  const { washType, procedures } = normalizeMaintenance(draft);
  try {
    if (washType || procedures.length) sessionStorage.setItem(storageKey, JSON.stringify({ washType, procedures }));
    else sessionStorage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
}

export function describeMaintenance({ washType, procedures }) {
  return {
    wash: washLabels[washType] ?? '',
    care: procedures.map(id => careLabels[id]).join(', '),
    review: washType && procedures.includes('leather-care') ? leatherReview : '',
  };
}

export function maintenanceQuote(serviceId, draft) {
  const choice = normalizeMaintenance(draft);
  const { wash, care, review } = describeMaintenance(choice);
  const lines = [];
  if (choice.washType === 'consultation' || (serviceId === 'wash' && !wash && care)) {
    lines.push('Запрос — помощь с выбором мойки');
  } else if (wash) {
    lines.push('Предпочтение — ' + wash, 'Уточнить состав и стоимость мойки');
  }
  if (care) lines.push('Процедуры ухода — ' + care);
  else if (serviceId === 'care' && wash) lines.push('Уход — консультация по выбору процедур');
  if (review) lines.push(review);

  const summary = lines.map(line => line.endsWith('.') ? line : line + '.').join(' ');
  return { serviceId, selection: lines.length ? { summary, lines } : undefined };
}
