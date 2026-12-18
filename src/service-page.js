import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import '../styles/service-composition.css';
import './carkviz-dialog.js';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { initServiceShowcase } from './service-showcase.js';
import { editorSession } from './order-store.js';

function keepPreviewInView() {
  const section = document.querySelector('.service-composition--configurator');
  if (!section) return;
  const settings = section.querySelector('.service-settings');
  const preview = section.querySelector('.service-media-preview');
  const header = document.querySelector('.site-header');
  const measure = () => {
    const inset = header.offsetHeight + 16;
    const formBottom = settings.getBoundingClientRect().bottom + window.scrollY;
    section.toggleAttribute('data-preview-sticky',
      formBottom > window.innerHeight && settings.offsetHeight > preview.offsetHeight && preview.offsetHeight + inset < window.innerHeight);
  };
  const observer = new ResizeObserver(measure);
  for (const element of [settings, preview, document.querySelector('.landing-intro')]) observer.observe(element);
  window.addEventListener('resize', measure);
}

export function initServicePage(serviceId) {
  if (editorSession) return () => {};
  initNavigation();
  keepPreviewInView();
  const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
  initServiceShowcase(openQuote, { serviceId });
  return openQuote;
}
