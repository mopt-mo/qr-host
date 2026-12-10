// GitHub Pages demo login. This is browser-only and is not account security.
const loginForm = document.querySelector('#login-form');
const loginMessage = document.querySelector('#login-message');
loginForm.addEventListener('submit', event => {
  event.preventDefault();
  const policy = document.querySelector('#policy-number').value.replace(/\s+/g, '').toUpperCase();
  if (policy === 'NMC123456') {
    try { sessionStorage.setItem('naledi-demo-member', 'true'); } catch (_) {}
    window.location.href = 'member.html';
    return;
  }
  loginMessage.dataset.en = 'We could not find that policy number. Please try again.';
  loginMessage.dataset.st = 'Nomoro eo ea pholisi ha ea fumanoa. Leka hape.';
  loginMessage.textContent = document.documentElement.lang === 'st-LS' ? loginMessage.dataset.st : loginMessage.dataset.en;
});
