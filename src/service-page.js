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

export function initServicePage(serviceId) {
  if (editorSession) return () => {};
  initNavigation();
  const openQuote = initQuote(services, imageFiles, { defaultService: serviceId });
  initServiceShowcase(openQuote, { serviceId });
  return openQuote;
}
