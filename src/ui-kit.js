import '../styles/kit.css';
import { bindFieldValidation, selectTab } from './ui-primitives.js';

const actionStatus = document.querySelector('#action-status');
for (const button of document.querySelectorAll('[data-example]')) {
  button.addEventListener('click', () => {
    actionStatus.textContent = `Демо: ${button.dataset.example.toLowerCase()}.`;
  });
}

const tablist = document.querySelector('#kit-tabs');
const tabs = [...tablist.querySelectorAll('[role="tab"]')];
function openTab(selectedTab) {
  selectTab(tablist, selectedTab);
  for (const tab of tabs) {
    document.getElementById(tab.getAttribute('aria-controls')).hidden = tab !== selectedTab;
  }
}
tablist.addEventListener('click', ({ target }) => {
  const tab = target.closest('[role="tab"]');
  if (tab) openTab(tab);
});
tablist.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  const next = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (index < 0 || next === undefined) return;
  event.preventDefault();
  openTab(tabs[next]);
  tabs[next].focus();
});

const form = document.querySelector('#kit-form');
const status = document.querySelector('#form-status');
bindFieldValidation(form.elements.car, document.querySelector('#kit-car-error'));
function resetStatus() {
  status.textContent = 'Проверка выполняется в браузере.';
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Поле заполнено.';
});
form.addEventListener('input', resetStatus);
form.addEventListener('reset', resetStatus);
