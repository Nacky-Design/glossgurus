import { editorSession } from './order-store.js';
import { services } from './services.js';

const pages = import.meta.glob('../uslugi/*/index.html', { query: '?picker-section', import: 'default' });
const modules = import.meta.glob('./{body-wrap,care,dechrome,glass-protection,interior-clean,interior-film,polish,restyle,tint,wash}.js');
const main = document.querySelector('main');

async function mount() {
  if (!editorSession) {
    document.querySelector('#editor-fallback').hidden = false;
    return;
  }

  const { serviceId } = editorSession;
  const service = services.get(serviceId);
  const section = await pages['..' + service.planned_path + 'index.html']();

  document.body.dataset.service = serviceId;
  main.innerHTML = section.replaceAll('%BASE_URL%', import.meta.env.BASE_URL)
    .replace(/(["'\s,])\/assets\//g, '$1' + import.meta.env.BASE_URL + 'assets/');

  await modules['./' + serviceId + '.js']();

  for (const button of main.querySelectorAll('[aria-controls="quote"]')) {
    button.removeAttribute('aria-haspopup');
    button.removeAttribute('aria-controls');
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      editorSession.cancel();
    }
  });

  const resize = () => editorSession.resize(Math.ceil(main.getBoundingClientRect().height));
  new ResizeObserver(resize).observe(main);
  resize();
  editorSession.ready();
}

mount().catch(error => {
  editorSession?.fail();
  console.error(error);
});
