import { readOrder, writeOrder } from './order-store.js';
import { OrderDraft } from './domain/order-draft.js';

const editorUrl = import.meta.env.BASE_URL + 'podbor/editor.html';

export function mountEditor(host, service, { save, cancel, remove }) {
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
  const scrollRegion = host.closest('.picker-dialog')?.querySelector('.picker-body');
  const listeners = new AbortController();

  // The outer picker scrolls while the editor iframe is as tall as its content.
  function keepPreviewInView() {
    const section = frame.contentDocument?.querySelector('.service-composition--configurator');
    const preview = section?.querySelector('.service-media-preview');
    const settings = section?.querySelector('.service-settings');
    if (!preview || !settings) return;
    const region = scrollRegion?.getBoundingClientRect();
    const top = (region?.top ?? 0) + 16;
    const bottom = region?.bottom ?? window.innerHeight;
    const previewHeight = preview.offsetHeight;
    const room = settings.offsetHeight - previewHeight;
    const sectionTop = frame.getBoundingClientRect().top + section.getBoundingClientRect().top;
    const offset = window.innerWidth >= 961 && frame.clientWidth >= 680 && previewHeight < bottom - top
      ? Math.max(0, Math.min(top - sectionTop, room)) : 0;
    preview.style.translate = offset ? `0 ${offset}px` : '';
  }

  const session = {
    serviceId: service.id,
    draft: readOrder().draft,
    save() {
      if (!panel.isConnected) return;
      const persisted = writeOrder(OrderDraft.restore(structuredClone(session.draft)));
      save(persisted);
    },
    cancel,
    resize(height) {
      frame.style.height = height + 'px';
      keepPreviewInView();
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
  (scrollRegion ?? window).addEventListener('scroll', keepPreviewInView, { passive: true, signal: listeners.signal });
  window.addEventListener('resize', keepPreviewInView, { signal: listeners.signal });
  title.focus({ preventScroll: true });
  panel.scrollIntoView({ block: matchMedia('(max-width: 989px)').matches ? 'start' : 'nearest' });
  return () => {
    listeners.abort();
    panel.remove();
  };
}
