import { initPicker } from './picker.js';

const stepParam = 'podbor';
const viewKey = 'glossgurus.picker-view';
const navigated = event => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

export function initPickerDialog(openQuote, beforeOpen) {
  const template = document.querySelector('#picker-template');
  if (!template || typeof template.content.firstElementChild.showModal !== 'function') return;

  let dialog;
  let controller;
  let origin;
  let closeTimer;
  let localView;

  function entry() {
    return history.state?.pickerDialogId ?? location.href;
  }

  function getView() {
    const current = entry();
    if (localView?.entry !== current) {
      try {
        const view = JSON.parse(sessionStorage.getItem(viewKey));
        if (view?.entry === current) localView = view;
      } catch { /* The current page can still use local state. */ }
    }
    const { pickerFocus, pickerScroll } = history.state ?? {};
    return { ...(localView?.entry === current ? localView : {}), pickerFocus, pickerScroll };
  }

  function setView(view) {
    const { pickerFocus, pickerScroll, ...selection } = view;
    localView = { ...selection, entry: entry() };
    history.replaceState({ ...history.state, pickerFocus, pickerScroll }, '');
    try { sessionStorage.setItem(viewKey, JSON.stringify(localView)); } catch { /* Keep the current page usable. */ }
  }

  function setStep(step) {
    const url = new URL(location.href);
    url.searchParams.set(stepParam, step);
    const { pickerFocus, pickerScroll, ...state } = history.state ?? {};
    if (state.pickerDialogId) {
      history.pushState({ ...state, pickerStepDepth: (state.pickerStepDepth ?? 0) + 1 }, '', url);
    } else {
      history.replaceState(state, '', url);
    }
  }

  function clearPickerUrl() {
    const url = new URL(location.href);
    url.searchParams.delete(stepParam);
    const { pickerDialogOrigin, pickerDialogId, pickerReturnEntry, pickerStepDepth, pickerFocus, pickerScroll, ...state } = history.state ?? {};
    history.replaceState(state, '', url);
  }

  function dismiss() {
    controller.closeEditor();
    dialog.close();
    const trigger = origin && document.getElementById(origin);
    if (trigger?.getClientRects().length && !trigger.closest('[inert]')) trigger.focus({ preventScroll: true });
    else if (origin && document.activeElement === document.body) document.querySelector('.menu-button')?.focus({ preventScroll: true });
    origin = undefined;
  }

  function closePicker() {
    if (!dialog?.open) return;
    dismiss();
    if (!history.state?.pickerDialogOrigin) {
      clearPickerUrl();
      return;
    }
    const previousEntry = history.state.pickerReturnEntry;
    closeTimer = window.setTimeout(() => {
      closeTimer = undefined;
      if (new URLSearchParams(location.search).has(stepParam)) clearPickerUrl();
    }, 280);
    if (previousEntry && typeof window.navigation?.traverseTo === 'function') {
      window.navigation.traverseTo(previousEntry).finished.catch(() => {});
    } else {
      history.go(-1 - (history.state.pickerStepDepth ?? 0));
    }
  }

  function mount() {
    dialog = template.content.firstElementChild.cloneNode(true);
    document.body.append(dialog);
    const close = dialog.querySelector('.picker-close');
    close.setAttribute('aria-label', 'Закрыть подбор');
    close.querySelector('span').textContent = 'Закрыть';
    close.setAttribute('autofocus', '');
    close.addEventListener('click', event => {
      event.preventDefault();
      closePicker();
    });
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      closePicker();
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) closePicker();
    });
    controller = initPicker(dialog.querySelector('.picker-shell'), {
      getStep: () => new URLSearchParams(location.search).get(stepParam),
      setStep,
      getView,
      setView,
      openQuote,
    });
  }

  function sync() {
    const hasPicker = new URLSearchParams(location.search).has(stepParam);
    if (closeTimer !== undefined) {
      clearTimeout(closeTimer);
      closeTimer = undefined;
      if (hasPicker) clearPickerUrl();
      return;
    }
    if (hasPicker) {
      if (!dialog) mount();
      origin = history.state?.pickerDialogOrigin;
      if (!dialog.open) {
        beforeOpen?.();
        dialog.showModal();
        controller.resetScroll();
      }
      controller.restore();
      return;
    }
    if (dialog?.open) dismiss();
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-picker-origin]');
    if (!trigger || event.defaultPrevented || !navigated(event)) return;
    event.preventDefault();
    if (closeTimer !== undefined) return;
    trigger.closest('dialog')?.close();
    const url = new URL(location.href);
    const current = new URL(trigger.href).hash.slice(1);
    url.searchParams.set(stepParam, current || 'goal');
    const pickerDialogId = globalThis.crypto?.randomUUID?.() ?? String(Date.now());
    const pickerReturnEntry = window.navigation?.currentEntry?.key;
    history.pushState({ ...history.state, pickerDialogOrigin: trigger.id, pickerDialogId, pickerReturnEntry }, '', url);
    sync();
  });

  document.addEventListener('keydown', event => {
    if (!dialog?.open || event.key !== 'Escape' || event.defaultPrevented || document.querySelector('#quote[open]')) return;
    event.preventDefault();
    closePicker();
  });

  window.addEventListener('popstate', sync);
  window.addEventListener('pageshow', sync);
  sync();
}
