import { initServicePage } from './service-page.js';
import '../styles/contacts.css';

initServicePage();

const map = document.querySelector('.contacts-map');
const frame = map.querySelector('iframe');
map.hidden = false;
map.addEventListener('toggle', () => {
  if (map.open && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
});
