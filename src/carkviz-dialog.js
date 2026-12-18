import './carkviz-preview.js';

const dialog = document.querySelector('#carkviz-dialog');

if (dialog) {
  const url = new URL(location.href);
  if (url.hash === '#photo' || url.searchParams.get('podbor') === 'photo') {
    url.searchParams.delete('podbor');
    url.hash = 'carkviz-launch';
    location.replace(url);
  }
}

if (typeof dialog?.showModal === 'function') {
  const frame = dialog.querySelector('iframe');
  let opener;

  for (const launch of document.querySelectorAll('[data-carkviz]')) {
    launch.setAttribute('aria-haspopup', 'dialog');
    launch.setAttribute('aria-controls', dialog.id);
    launch.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = launch;
      dialog.showModal();
      if (!frame.hasAttribute('src')) frame.src = launch.href;
    });
  }

  frame.addEventListener('load', () => {
    frame.contentDocument?.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || event.defaultPrevented || !dialog.open) return;
      event.preventDefault();
      dialog.close();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  window.addEventListener('message', event => {
    if (event.source === frame.contentWindow && event.origin === location.origin && event.data === 'glossgurus:carkviz-close' && dialog.open) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
