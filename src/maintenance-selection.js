import { readOrder, setOrderItems } from './order-store.js';

const legacyKey = 'glossgurus.maintenance.v1';
const washLabels = { complex: 'комплексная мойка', detailing: 'детейлинг-мойка', consultation: 'подбор мойки' };
const careLabels = {
  'rain-treatment': 'антидождь',
  'leather-care': 'уход за кожей',
  'leather-ceramic': 'керамическая защита кожи',
  'dent-repair': 'удаление вмятин без покраски',
};

const leatherReview = 'Сверить уход за кожей с составом мойки. Совпавшие работы учесть один раз.';

function normalizeMaintenance(draft) {
  const procedures = Array.isArray(draft?.procedures) ? Object.keys(careLabels).filter(id => draft.procedures.includes(id)) : [];
  return {
    washType: Object.hasOwn(washLabels, draft?.washType) ? draft.washType : '',
    procedures,
    careConsultation: !procedures.length && Boolean(draft?.careConsultation),
  };
}

export function readMaintenance() {
  const choices = readOrder().draft.items;
  const wash = choices.find(item => item.serviceId === 'wash');
  const care = choices.find(item => item.serviceId === 'care');
  const current = { ...wash?.options.config, ...care?.options.config, careConsultation: Boolean(care) };
  try {
    const legacy = sessionStorage.getItem(legacyKey);
    if (legacy) {
      const merged = normalizeMaintenance({ ...JSON.parse(legacy), ...current });
      if (saveMaintenance(merged)) sessionStorage.removeItem(legacyKey);
      return merged;
    }
  } catch {
    // Unavailable legacy storage does not change the current draft.
  }
  return normalizeMaintenance(current);
}

export function saveMaintenance(draft) {
  const { washType, procedures, careConsultation } = normalizeMaintenance(draft);
  return setOrderItems({
    wash: washType ? {
      config: { washType },
      lines: maintenanceQuote('wash', { washType }).selection.lines,
    } : null,
    care: procedures.length || careConsultation ? {
      config: { procedures },
      lines: procedures.length ? maintenanceQuote('care', { procedures }).selection.lines : ['Нужна консультация'],
      parts: procedures.length ? procedures : undefined,
    } : null,
  });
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
  else if (choice.careConsultation) lines.push('Уход — консультация по выбору процедур');

  const summary = lines.map(line => line.endsWith('.') ? line : line + '.').join(' ');
  if (review) lines.push(review);
  return { serviceId, selection: lines.length ? { summary, lines } : undefined };
}
