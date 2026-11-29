// GitHub Pages demo gate. This is not a secure login system.
try {
  if (sessionStorage.getItem('naledi-demo-member') !== 'true') {
    window.location.replace('index.html?login=required');
  }
} catch (_) {
  window.location.replace('index.html?login=required');
}
const signOutLink = document.querySelector('#member-sign-out');
if (signOutLink) signOutLink.addEventListener('click', () => {
  try { sessionStorage.removeItem('naledi-demo-member'); } catch (_) {}
});
const memberLanguage = document.querySelector('.member-language');
const paymentInstructions = document.querySelector('#payment-instructions');
const memberText = {
  st: {
    demoBanner: 'MOHLALA · Akhaonto ya mohlala · Chelete: Maloti (M)', brandSub: 'Tlhokomelo ya lepato', signOut: 'Tsoa', menuLabel: 'AKHAONTO YA HAO',
    overviewNav: 'Kakaretso', coverNav: 'Inshorense ya ka', paymentsNav: 'Litefello', benefitsNav: 'Melemo ya bareki', sideHelp: 'U hloka thuso ka pholisi ya hao?', callUs: 'Re letsetse neng kapa neng ↗',
    accountLabel: 'AKHAONTO YA HAO YA NALEDI', greeting: 'Lumela,', welcomeCaption: 'Inshorense ya lelapa le tefello e latelang, ka bokhutšoanyane.', statusLabel: 'BOEMO BA PHOLISI', statusActive: 'E sebetsa', policyLabel: 'NOMORO YA PHOLISI', demoAccount: 'Akhaonto ya mohlala',
    planLabel: 'MORERO WA HAO', planName: 'Tlhokomelo ya lelapa', planDetail: 'Uena le ba lelapa ba 3', monthlyLabel: 'PRIMIYAMO YA KHOELI', perMonth: '/ khoeli', debitOrder: 'E lefshoa ka debit order', nextDueLabel: 'TEFELO E LATELANG', nextDueDate: 'E lefshoa ka la 01 Tšitoe 2026',
    coverKicker: 'TŠIRELETSO YA INSHORENSE', coveredTitle: 'Batho bao u ba sireletsang.', memberCount: 'Batho ba 4 ba sirelelitsoe', mainMember: 'Monga pholisi', mainMemberName: 'Uena', spouseName: 'Molekane', childName: 'Ngoana', spouse: 'Molekane', child: 'Ngoana', coveredTag: 'U sirelelitsoe', coveredTag2: 'U sirelelitsoe', coveredTag3: 'U sirelelitsoe', coveredTag4: 'U sirelelitsoe', coverNote: 'U batla ho fetola batho ba sirelelitsoeng?', contactUs: 'Iteanye le sehlopha sa rona',
    paymentsKicker: 'LITEFELO', paymentTitle: 'Litefello tsa hao li lokile.', paidUp: 'E lefiloe', nextPremium: 'TEFELO E LATELANG', dueIn: 'E lefshoa ka la 01 Tšitoe 2026', howToPay: 'Mokhoa wa ho lefa', recentPayments: 'Litefello tsa moraorao', dateNov: '01 Pundungwane 2026', dateOct: '01 Mphalane 2026', successful: 'E atlehile', successful2: 'E atlehile', waysToPay: 'Mekhoa ya ho lefa', debitTab: 'Debit order', eftTab: 'Tefo ya EFT', debitTitle: 'Debit order ya hao e ntse e sebetsa.', debitText: 'Primiyamo ya hao ya khoeli e ntšoa ka boyona ka la 1. Etsa bonnete ba hore chelete e teng akhaontong ya hao.', eftTitle: 'Lefa ka EFT.', eftText: 'Sebelisa nomoro ya pholisi NMC 123456 e le reference. Bakeng sa lintlha tsa banka tse nepahetseng, letsetsa sehlopha sa rona pele u lefa.',
    memberOffer: 'RE A U LEBOHA KA HO BA LE RONA', benefitTitle: 'Melemo bakeng sa<br>lelapa lohle.', benefitText: 'Botsa sehlopha sa rona ka dimpho tsa bareki tsa khoeli ena le litsela tse ding tseo re ka u thusang ka tsona.', benefitCta: 'Botsa ka melemo ya hao', footerCare: 'Re teng bakeng sa hao neng kapa neng.'
  }
};

document.querySelectorAll('[data-member]').forEach(element => { element.dataset.english = element.innerHTML; });

function setMemberLanguage(language) {
  const isSesotho = language === 'st-LS';
  document.documentElement.lang = isSesotho ? 'st-LS' : 'en-LS';
  document.querySelectorAll('[data-member]').forEach(element => {
    const translation = isSesotho ? memberText.st[element.dataset.member] : element.dataset.english;
    if (translation !== undefined) element.innerHTML = translation;
  });
  renderPaymentInstructions(document.querySelector('.payment-tab.active')?.dataset.method || 'debit', isSesotho);
  document.title = isSesotho ? 'Dashboard ya bareki — Naledi Memorial Care' : 'Member dashboard — Naledi Memorial Care';
  try { localStorage.setItem('naledi-language', language); } catch (_) {}
}

try {
  const savedLanguage = localStorage.getItem('naledi-language');
  memberLanguage.value = savedLanguage === 'st' || savedLanguage === 'st-LS' ? 'st-LS' : 'en';
  setMemberLanguage(memberLanguage.value);
} catch (_) { setMemberLanguage('en'); }

memberLanguage.addEventListener('change', () => setMemberLanguage(memberLanguage.value));

function renderPaymentInstructions(method, isSesotho = memberLanguage.value === 'st-LS') {
  if (method === 'eft') {
    paymentInstructions.innerHTML = isSesotho
      ? `<strong>${memberText.st.eftTitle}</strong><p>${memberText.st.eftText}</p>`
      : '<strong>Pay by EFT.</strong><p>Use policy number NMC 123456 as your payment reference. Call our team for verified bank details before making a payment.</p>';
  } else {
    paymentInstructions.innerHTML = isSesotho
      ? `<strong>${memberText.st.debitTitle}</strong><p>${memberText.st.debitText}</p>`
      : '<strong>Your debit order is active.</strong><p>Your monthly premium is collected automatically on the 1st. Keep enough funds available in your account.</p>';
  }
}

document.querySelectorAll('.payment-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.payment-tab').forEach(button => {
    const active = button === tab;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  renderPaymentInstructions(tab.dataset.method);
}));
