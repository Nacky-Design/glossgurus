import { editorSession, existingSelection, setOrderItems } from './order-store.js';

export const pickerPath = import.meta.env.BASE_URL + 'podbor/';
export const fromPicker = new URLSearchParams(location.search).get('from') === 'podbor';

if (editorSession) {
  document.body.classList.add('embedded-service');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      editorSession.cancel();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('main button[aria-controls="quote"]')) {
      button.removeAttribute('aria-haspopup');
      button.removeAttribute('aria-controls');
    }
    editorSession.ready();
  }, { once: true });
}

export function actionLabel(label) {
  return fromPicker ? 'Сохранить в расчёте' : label;
}

export function savedSelection(serviceId) {
  return existingSelection(serviceId);
}

export function returnToPicker() {
  if (editorSession) return editorSession.save();
  const origin = document.referrer && new URL(document.referrer);
  const fromSitePicker = origin?.pathname.startsWith(import.meta.env.BASE_URL) && origin.searchParams.has('podbor');
  if (origin?.origin === location.origin && (origin.pathname === pickerPath || fromSitePicker) && history.length > 1) history.back();
  else location.assign(pickerPath + '#review');
}

export function finishSelection(openQuote, quote, changes, persisted = true) {
  const saved = changes ? setOrderItems(changes) : persisted;
  if (fromPicker && saved) {
    returnToPicker();
    return;
  }
  openQuote(quote);
}

export function confirmService(openQuote, quote, config, parts) {
  const lines = quote.selection?.lines ?? ['Нужна консультация'];
  finishSelection(openQuote, quote, { [quote.serviceId]: { config, lines, parts } });
}
