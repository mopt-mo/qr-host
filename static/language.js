(() => {
  const toggle = document.querySelector('[data-language-toggle]');
  let language = 'en';
  try { language = localStorage.getItem('naledi-language') || 'en'; } catch (_) {}

  const messages = {
    en: {
      error: 'We could not find that policy number. Please try again.',
      required: 'Enter your policy number to continue.'
    },
    st: {
      error: 'Nomoro eo ea pholisi ha ea fumanoa. Leka hape.',
      required: 'Kenya nomoro ea pholisi ho tsoela pele.'
    }
  };

  function applyLanguage() {
    document.documentElement.lang = language === 'st' ? 'st-LS' : 'en-LS';
    const isLoginPage = document.body.classList.contains('login-page');
    document.title = isLoginPage
      ? (language === 'st' ? 'Ho kena ha setho — Naledi Funeral Planners' : 'Member login — Naledi Funeral Planners')
      : (language === 'st' ? 'Akhaonto ea setho — Naledi Funeral Planners' : 'Member account — Naledi Funeral Planners');
    document.querySelectorAll('[data-en][data-st]').forEach(element => {
      const value = element.getAttribute(language === 'st' ? 'data-st' : 'data-en');
      if (element.hasAttribute('data-html')) element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelectorAll('[data-policy-details]').forEach(details => {
      const action = details.querySelector('[data-policy-action]');
      if (action) action.textContent = action.getAttribute(details.open
        ? (language === 'st' ? 'data-close-st' : 'data-close-en')
        : (language === 'st' ? 'data-open-st' : 'data-open-en'));
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-st]').forEach(input => {
      input.placeholder = input.getAttribute(language === 'st' ? 'data-placeholder-st' : 'data-placeholder-en');
    });
    if (toggle) {
      toggle.textContent = language === 'st' ? 'English' : 'Sesotho';
      toggle.setAttribute('aria-label', language === 'st' ? 'Switch to English' : 'Fetolela Sesothong');
      toggle.setAttribute('aria-pressed', String(language === 'st'));
    }
    const notice = document.querySelector('[data-login-message]');
    const issue = new URLSearchParams(window.location.search).get('login');
    if (notice && (issue === 'error' || issue === 'required')) {
      notice.textContent = messages[language][issue];
    }
  }

  applyLanguage();
  document.querySelectorAll('[data-policy-details]').forEach(details => details.addEventListener('toggle', applyLanguage));
  if (toggle) toggle.addEventListener('click', () => {
    language = language === 'en' ? 'st' : 'en';
    try { localStorage.setItem('naledi-language', language); } catch (_) {}
    applyLanguage();
  });
  window.NalediLanguage = { current: () => language };
})();
