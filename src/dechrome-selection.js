import { existingSelection, setOrderItems } from './order-store.js';

const legacyKey = 'glossgurus.dechrome.v1';
const modes = new Set(['selected-parts', 'all-trim-quote', 'consultation']);
const partsById = {
  'window-trim': 'окантовка стёкол',
  'door-trim': 'молдинги дверей',
  grille: 'декор решётки',
  badges: 'эмблемы и шильдики',
};
const finishById = { gloss: 'глянец', satin: 'сатин', matte: 'мат' };

export function normalizeDechrome(draft) {
  if (!modes.has(draft?.mode)) return null;
  const parts = draft.mode === 'selected-parts' && Array.isArray(draft.parts)
    ? Object.keys(partsById).filter(id => draft.parts.includes(id))
    : [];
  if (draft.mode === 'selected-parts' && !parts.length) return null;
  return { mode: draft.mode, parts, finish: Object.hasOwn(finishById, draft.finish) ? draft.finish : '' };
}

export function readDechrome() {
  const current = existingSelection('dechrome');
  if (current) return normalizeDechrome(current);
  try {
    const legacy = normalizeDechrome(JSON.parse(sessionStorage.getItem(legacyKey)));
    if (legacy && writeDechrome(legacy)) sessionStorage.removeItem(legacyKey);
    return legacy;
  } catch {
    return null;
  }
}

export function writeDechrome(selection) {
  return setOrderItems({ dechrome: selection ? dechromeOrderSelection(selection) : null });
}

export function dechromeOrderSelection(selection) {
  return {
    config: selection,
    lines: ['Отделка — ' + describeDechrome(selection)],
  };
}

export function describeDechrome({ mode, parts, finish }) {
  const scope = mode === 'selected-parts'
    ? parts.map(id => partsById[id]).join(', ')
    : mode === 'all-trim-quote' ? 'оценить всю хромированную отделку' : 'помощь с выбором деталей';
  return finish ? `${scope} · ${finishById[finish]}` : scope;
}
