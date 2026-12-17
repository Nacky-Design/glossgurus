const launch = document.querySelector('#carkviz-launch');
const dialog = document.querySelector('#carkviz-dialog');

if (launch && typeof dialog?.showModal === 'function') {
  const frame = dialog.querySelector('iframe');
  const standalone = dialog.querySelector('.carkviz-standalone');
  standalone.href = launch.href;
  launch.setAttribute('aria-haspopup', 'dialog');
  launch.setAttribute('aria-controls', dialog.id);

  launch.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    if (!frame.hasAttribute('src')) frame.src = launch.href;
  });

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
  dialog.addEventListener('close', () => launch.focus({ preventScroll: true }));
}
