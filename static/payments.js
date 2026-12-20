(() => {
  const accordions = Array.from(document.querySelectorAll('[data-member-accordion]'));
  accordions.forEach(accordion => accordion.addEventListener('toggle', () => {
    if (!accordion.open) return;
    accordions.forEach(other => {
      if (other !== accordion) other.open = false;
    });
  }));

  const dialog = document.querySelector('#payment-dialog');
  if (!dialog) return;
  const review = dialog.querySelector('[data-payment-review]');
  const receipt = dialog.querySelector('[data-payment-receipt]');
  let selected = null;
  const methodName = () => document.documentElement.lang.startsWith('st') ? selected.dataset.methodSt : selected.dataset.paymentMethod;
  document.querySelectorAll('[data-payment-method]').forEach(button => {
    button.addEventListener('click', () => {
      selected = button;
      review.hidden = false;
      receipt.hidden = true;
      dialog.querySelector('[data-payment-method-name]').textContent = methodName();
      dialog.showModal();
    });
  });
  dialog.querySelectorAll('[data-payment-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.querySelector('[data-payment-confirm]').addEventListener('click', () => {
    if (!selected) return;
    const reference = 'DEMO-' + Date.now().toString(36).toUpperCase();
    dialog.querySelector('[data-receipt-reference]').textContent = reference;
    dialog.querySelector('[data-receipt-method]').textContent = methodName();
    document.querySelector('#payment-last-reference').textContent = reference + ' · M 130 · ' + methodName();
    document.querySelector('#payment-last').hidden = false;
    review.hidden = true;
    receipt.hidden = false;
    receipt.querySelector('button').focus();
  });
  dialog.addEventListener('close', () => { if (selected) selected.focus(); });
})();
