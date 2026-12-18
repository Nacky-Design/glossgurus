import '../styles/site.css';
import './carkviz-dialog.js';
import { initPicker } from './picker.js';
import { initQuote } from './quote.js';
import { services, imageFiles } from './services.js';
import { initServiceShowcase } from './service-showcase.js';

const shell = document.querySelector('.picker-shell');
const close = shell.querySelector('.picker-close');
const referrer = document.referrer && new URL(document.referrer);
const fromSite = new URLSearchParams(location.search).get('from') === 'site'
  && referrer?.origin === location.origin && referrer.pathname.startsWith(import.meta.env.BASE_URL)
  && referrer.pathname !== location.pathname;
const openQuote = initQuote(services, imageFiles);

const picker = initPicker(shell, {
  getStep: () => location.hash.slice(1),
  setStep(step) {
    history.pushState({ pickerGoal: history.state?.pickerGoal, pickerDepth: (history.state?.pickerDepth ?? 0) + 1 }, '', '#' + step);
  },
  openQuote,
});
initServiceShowcase(openQuote);

if (fromSite) {
  close.setAttribute('aria-label', 'Закрыть подбор');
  close.querySelector('span').textContent = 'Закрыть подбор';
  close.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || history.length <= 1) return;
    event.preventDefault();
    history.go(-1 - (history.state?.pickerDepth ?? 0));
  });
}

window.addEventListener('pageshow', picker.restore);
window.addEventListener('popstate', picker.restore);
