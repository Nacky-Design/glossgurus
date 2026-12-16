import { readOrder, writeOrder } from './order-store.js';
import { OrderDraft } from './domain/order-draft.js';
import { servicePageHref } from './services.js';

// Isolate service-specific styles and preview state while sharing the same
// configurator code with the standalone landing page.
export function openEditor(service, onSave) {
  const dialog = document.createElement('dialog');
  dialog.className = 'picker-dialog picker-editor';
  dialog.setAttribute('aria-labelledby', 'editor-title');
  dialog.innerHTML = `
    <header>
      <h2 id="editor-title"></h2>
      <button type="button" class="button button-outline" autofocus>Отмена</button>
    </header>
    <p role="status">Загружаем настройки…</p>
    <iframe></iframe>`;
  dialog.querySelector('h2').textContent = service.title;
  const frame = dialog.querySelector('iframe');
  const status = dialog.querySelector('[role=status]');
  frame.title = service.title;
  frame.src = servicePageHref(service) + '?from=podbor';
  const cancel = () => dialog.close();
  const session = {
    draft: readOrder().draft,
    save() {
      if (!dialog.open) return;
      const persisted = writeOrder(OrderDraft.restore(structuredClone(session.draft)));
      dialog.close();
      onSave(persisted);
    },
    cancel,
    ready() {
      status.hidden = true;
      frame.style.visibility = 'visible';
    },
  };
  frame.pickerSession = session;
  frame.addEventListener('load', () => {
    if (!status.hidden) status.textContent = 'Не удалось открыть настройки. Закройте окно и попробуйте снова.';
  });
  dialog.querySelector('button').addEventListener('click', cancel);
  dialog.addEventListener('close', () => {
    window.removeEventListener('popstate', cancel);
    dialog.remove();
  }, { once: true });
  window.addEventListener('popstate', cancel);
  document.body.append(dialog);
  dialog.showModal();
}
