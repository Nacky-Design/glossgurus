import { OrderDraft } from './domain/order-draft.js';

const storageKey = 'glossgurus.order-draft.v3';
let unsavedDraft;

// A picker session owns a private draft until explicit confirmation.
export const editorSession = globalThis.frameElement?.pickerSession;

export function readOrder() {
  if (editorSession) return OrderDraft.restore(structuredClone(editorSession.draft));
  if (unsavedDraft) return OrderDraft.restore(unsavedDraft);
  try {
    const snapshot = sessionStorage.getItem(storageKey);
    if (snapshot) return OrderDraft.restore(JSON.parse(snapshot));
  } catch {
    // A blocked or invalid store can still be replaced by a new draft.
  }
  const id = globalThis.crypto?.randomUUID?.() ?? 'draft-' + Math.random().toString(36).slice(2);
  return new OrderDraft(id);
}

export function writeOrder(order) {
  if (editorSession) {
    editorSession.draft = order.draft;
    return true;
  }
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(order.draft));
    unsavedDraft = undefined;
    return true;
  } catch {
    unsavedDraft = order.draft;
    return false;
  }
}

export function orderItem(serviceId) {
  return readOrder().draft.items.find(item => item.serviceId === serviceId);
}

export function setOrderItems(changes) {
  const order = readOrder();
  for (const [serviceId, selection] of Object.entries(changes)) {
    const current = order.draft.items.find(item => item.serviceId === serviceId);
    if (!selection) {
      if (current) order.remove(current.itemId);
      continue;
    }
    if (current) order.edit(current.itemId);
    else order.openService(serviceId);
    const { config, lines, parts = ['request-' + serviceId] } = selection;
    order.stage({
      composition: [{ procedureId: serviceId, partIds: parts }],
      options: { config, lines },
    });
    order.commit({ replaceScope: true });
    order.closeService();
  }
  return writeOrder(order);
}

export function existingSelection(serviceId) {
  return orderItem(serviceId)?.options.config;
}
