import '../styles/site.css';
import '../styles/navigation.css';
import '../styles/closing.css';
import '../styles/landing.css';
import './carkviz-dialog.js';
import { services, imageFiles } from './services.js';
import { initNavigation } from './navigation.js';
import { initQuote } from './quote.js';
import { editorSession } from './order-store.js';

export function initServicePage(serviceId) {
  if (editorSession) return () => {};
  initNavigation();
  return initQuote(services, imageFiles, { defaultService: serviceId });
}
