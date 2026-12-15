export function selectTab(tablist, selectedTab) {
  for (const tab of tablist.querySelectorAll('[role="tab"]')) {
    const selected = tab === selectedTab;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
}

export function bindFieldValidation(input, error) {
  const initialDescription = input.getAttribute('aria-describedby');
  const errorDescription = [initialDescription, error.id].filter(Boolean).join(' ');

  function clearError() {
    input.removeAttribute('aria-invalid');
    if (initialDescription) input.setAttribute('aria-describedby', initialDescription);
    else input.removeAttribute('aria-describedby');
    error.hidden = true;
  }

  input.addEventListener('invalid', () => {
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorDescription);
    error.hidden = false;
  });
  input.addEventListener('input', () => {
    if (input.validity.valid) clearError();
  });
  input.form?.addEventListener('reset', clearError);
  input.closest('dialog')?.addEventListener('close', clearError);
}
