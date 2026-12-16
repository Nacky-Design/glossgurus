import { readOrder, writeOrder } from './order-store.js';
import { OrderDraft } from './domain/order-draft.js';

const editorUrl = import.meta.env.BASE_URL + 'podbor/editor.html';

export function mountEditor(host, service, { save, cancel, photoUrl, photoColor, openRelated, remove }) {
  const panel = document.createElement('section');
  panel.className = 'picker-editor';
  panel.id = 'picker-editor';
  panel.setAttribute('aria-labelledby', 'editor-title');
  panel.innerHTML = `
    <header>
      <h3 id="editor-title" tabindex="-1"></h3>
      <div class="picker-editor-actions">
        <button type="button" class="button button-outline" data-editor-remove hidden>Убрать из расчёта</button>
        <button type="button" class="button button-outline" data-editor-cancel>Отмена</button>
      </div>
    </header>
    <p role="status">Открываем настройки…</p>
    <iframe></iframe>`;
  const title = panel.querySelector('h3');
  title.textContent = service.title;
  const frame = panel.querySelector('iframe');
  const status = panel.querySelector('[role=status]');
  frame.title = service.title;

  const session = {
    serviceId: service.id,
    draft: readOrder().draft,
    photoUrl,
    photoColor,
    save() {
      if (!panel.isConnected) return;
      const persisted = writeOrder(OrderDraft.restore(structuredClone(session.draft)));
      save(persisted);
    },
    cancel,
    openRelated(id, keepChanges = false) {
      if (!panel.isConnected) return;
      if (keepChanges) writeOrder(OrderDraft.restore(structuredClone(session.draft)));
      openRelated(id);
    },
    resize(height) {
      frame.style.height = height + 'px';
    },
    ready() {
      status.hidden = true;
    },
    fail() {
      status.textContent = 'Настройки не загрузились. Закройте редактор и откройте его снова.';
    },
  };
  frame.pickerSession = session;
  // Keep the frame measurable while the editor starts. Its height is set by the editor content.
  frame.style.height = '0px';
  frame.addEventListener('load', () => {
    if (!frame.contentDocument?.querySelector('main')) session.fail();
  });
  frame.src = editorUrl;
  panel.querySelector('[data-editor-cancel]').addEventListener('click', cancel);
  const item = session.draft.items.find(item => item.serviceId === service.id);
  if (item) {
    const button = panel.querySelector('[data-editor-remove]');
    button.hidden = false;
    button.addEventListener('click', () => remove(item.itemId));
  }
  host.append(panel);
  title.focus({ preventScroll: true });
  panel.scrollIntoView({ block: matchMedia('(max-width: 989px)').matches ? 'start' : 'nearest' });
  return panel;
}
