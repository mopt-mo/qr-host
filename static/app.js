const quoteType = document.querySelector('#quote-type');
const quotePeople = document.querySelector('#quote-people');
const peopleWrap = document.querySelector('#people-wrap');
const estimatePrice = document.querySelector('#estimate-price');
const languageSelect = document.querySelector('#language-select');

const sesotho = {
  topNote: 'Re teng bakeng sa hao, lihora tse 24 ka letsatsi', brandSub: 'Tlhokomelo ya lepato',
  navCover: 'Inshorense ya lepato', navServices: 'Litšebeletso tsa rona', navAbout: 'Mokhoa wa rona', navContact: 'Ikopanye le rona', loginButton: 'Kena',
  heroEyebrow: 'Re na le uena maemong ohle', heroTitle: 'Bophelo bo bong le bo bong<br>bo siea <em>khanya ya bona.</em>',
  heroDescription: 'Malapa ha a tšoane. Re u thusa ho hlompha bophelo boo u bo hopolang, le ho fumana tšepo matsatsing a tlang.', heroCta: 'Fumana inshorense e u loketseng', needHelp: 'Ke hloka thuso hona jwale', heroTrust: 'Batho ba nnete. Tataiso e bonolo.', heroTrustSub: 'Re teng neng kapa neng ha u re hloka.', heroArtLabel: 'NALEDI<br>Tlhokomelo ya lepato', heroCaption: 'Re tsamaya le lona',
  promise1: 'Thuso motshehare le bosiu', promise2: 'Merero ya bophelo ba ’nete', promise3: 'Lelapa ke la pele',
  coverEyebrow: 'Khotso ya pelo, e reretsweng uena', coverTitle: 'Hlokomela<br><em>ba hao.</em>', coverIntro: 'Lelapa le leng le le leng le fapane. Rera esale pele ka tsela e loketseng uena le ba hao.',
  familyCover: 'Inshorense ya lelapa', familyCoverText: 'Morero o bonolo o thusang ho sireletsa batho ba haufi le uena ha ba u hloka.', familyCoverLink: 'Sheba inshorense ya lelapa',
  singleCover: 'Inshorense ya motho a le mong', singleCoverText: 'Inshorense e theko e tlase bakeng sa hao, e ka fetohang ha bophelo bo fetoha.', singleCoverLink: 'Fumana inshorense ya hao',
  serviceCard: 'Lepato ka tsela ya hao', serviceCardText: 'U rera tšebeletso hona jwale? Re tla u mamela, mme re u thuse ka mohato o latelang.', serviceCardLink: 'Rera tšebeletso ya lepato',
  coverFootnote: 'Ha u tsebe hore na u qale hokae?', coverFootnoteLink: 'Bua le motho ya tla u thusa',
  quoteEyebrow: 'Mona ke moo re ka qalang', quoteTitle: 'Ha re fumane se<br><em>u loketseng.</em>', quoteIntro: 'Khetha seo u se batlang, re u thuse ho utloisisa likhetho tsa hao. Ha ho khatello.', quoteLink: 'U batla ho bua pele? Re mametse',
  quickEstimate: 'KHAKANYO YA HAO E POTLAKILENG', estimateHeading: 'Re hloka lintlha tse mmalwa.', whatNeed: 'U batla eng?', optionFamily: 'Inshorense ya lepato bakeng sa lelapa la ka', optionIndividual: 'Inshorense bakeng sa ka', optionService: 'Tšebeletso ya lepato', peopleLabel: 'U batla ho akaretsa batho ba bakae?', people1: "‘Na feela", people2: 'Batho ba 2', people3: 'Batho ba 3', people4: 'Batho ba 4', people5: 'Batho ba 5', people6: 'Batho ba 6', monthlyEstimate: 'PRIMIYAMO YA INSHORENSE E HAKANYWANG', estimateDisclaimer: 'Khakanyo ena ke ya mohlala; tefello ya ’nete e itshetlehile ka melemo le maemo a hao. Chelete e bontšitsoe ka Maloti (M).', callMe: 'Re kope ho u letsetsa.', personalQuote: 'Kopa khakanyo e etseditsweng wena',
  supportEyebrow: 'Ha u rera lepato', supportTitle: 'Mohato ka mong,<br><em>re le mmoho.</em>', supportIntro: 'Ho na le lintho tse ngata tseo u lokelang ho di nahana, empa ha u mong. Re bolelle seo u se hlokang, re u thuse ho rera tšebeletso e hlomphang bophelo boo u bo hopolang.', step1Title: 'Re bolelle seo u se hlokang', step1Text: 'Re qale ka lintlha tse mmalwa.', step2Title: 'Re tla u letsetsa re mamele', step2Text: 'Motho wa sebele o tla bua le uena ka litakatso tsa hao.', step3Title: 'Re tla u thusa ho rera', step3Text: 'Likhetho tse hlakileng, ka lebelo le u loketseng.', serviceEstimate: 'Fumana khakanyo ya tšebeletso',
  portalEyebrow: 'U se u le moreki wa rona?', portalTitle: 'Pholisi ya hao,<br><em>sebaka se le seng.</em>', portalIntro: 'Sheba inshorense ya hao, litefello le limpho tsa bareki. Neng kapa neng ha u rata.', portalButton: 'Bula akhaonto ya hao', policyOverview: 'KAKARETSO YA PHOLISI', goodMorning: 'Lumela,', nextPayment: 'TEFELO E LATELANG', dueDate: 'E lefshoa ka la 01 Tšitoe', familyCovered: 'Lelapa la hao le sirelelitsoe', viewPolicy: 'SHEBA PHOLISI&nbsp; →', portalFootnote: 'Khotso ya pelo e fumaneha neng kapa neng ha u e hloka.',
  promoEyebrow: 'Mpho e nyenyane bakeng sa bareki ba rona', promoTitle: 'Melemo e arolelwanang.', promoLink: 'Bona hore e sebetsa jwang', memberPerk: 'MPHO YA<br>MOREKI', promoKicker: 'MOLEMO WA LELAPA LA NALEDI', promoHeading: 'Rea u leboha,<br><em>ka ho ba le rona.</em>', promoText: 'Re botse ka limpho tsa bareki tsa khoeli ena le litsela tse ding tseo re tšehetsang lelapa la hao ka tsona.', promoCta: 'Botsa ka limpho tsa bareki',
  contactEyebrow: 'Re haufi le uena', contactTitle: 'Ha u se u<br><em>loketse ho bua.</em>', contactIntro: 'U na le dipotso ka pholisi, u rera lepato, kapa ha u tsebe hore na u qale hokae? Re thabela hore u re fihletse.', contactHours: 'Letsatsi le letsatsi, nako efe kapa efe. Re teng.', footerNote: 'Re hlokomela bao u ba ratang.', privacy: 'Lekunutu',
  close: 'Koala', welcomeBack: 'Rea u amohela', loginTitle: 'Pholisi ya hao,<br><em>matsohong a hao.</em>', loginIntro: 'Sebelisa nomoro ya mohlala ho bona dashboard ya moreki.', policyNumber: 'Nomoro ya pholisi ya mohlala', policyPlaceholder: 'NMC 123456', continue: 'Tsoela pele', loginDemo: 'Mohlala feela: sebelisa nomoro ya pholisi NMC 123456. Ha re shebe akhaonto ya nnete.', loginError: 'Nomoro ya mohlala ha e a nepahala. Sebelisa NMC 123456.', loginRequired: 'Kena ka nomoro ya mohlala NMC 123456 ho bona dashboard.', needHand: 'U hloka thuso?', callNumber: 'Letsetsa 080 000 0000', firstStep: 'Ho qala ho bonolo', callbackTitle: 'Ha re bue ka<br><em>seo u se hlokang.</em>', callbackIntro: 'Re fe lintlha tse mmalwa, mme sehlopha sa rona se tla u letsetsa ho buisana le uena.', yourName: 'Lebitso la hao', namePlaceholder: 'Re u bitse mang?', bestNumber: 'Nomoro e ntle ya ho u fumana', phonePlaceholder: 'Mohlala: 071 234 5678', requestCall: 'Kopa mohala', helpSooner: 'U hloka thuso kapele?', callAnytime: 'Re letsetse neng kapa neng',
  loginSubmitted: 'Re a leboha. Ho kena akhaontong ho tla fumaneha ha re hokela sistimi ya bareki.', callbackSubmitted: 'Re a leboha. Ena ke ponelopele feela; hokela foromo ya dipotso hore kopo e fihle sehlopheng sa rona.',
  chooseLanguage: 'Khetha puo', openNavigation: 'Bula lenane', mainNavigation: 'Lenane le ka sehloohong',
  servicePackageLabel: 'Khetha sephutheloana sa tšebeletso ya lepato', packageEssential: 'Litokisetso tsa motheo · M 4,500', packageFamily: 'Mokete wa lelapa · M 8,000', packageFull: 'Tšebeletso e felletseng · M 12,000', casketLabel: 'Khetha lekese', casketClassic: 'Lehong la khale · M 3,500', casketPremium: 'Lehong la boleng bo hodimo · M 6,500', casketTribute: 'Pokello ya tlotla · M 10,500', extrasLabel: 'Tse ding tseo u ka di kenyang', extraCar: 'Koloi ya lelapa', extraTent: 'Tente le ditulo', extraPrograms: 'Mananeo a hatisitsweng', extraFlowers: 'Dithunya tsa mokete', runningQuoteTitle: 'Khakanyo ya hao ha u ntse u khetha', runningQuoteTotal: 'Kakaretso ya hona jwale', oneOffEstimate: 'KAKANYO YA TŠEBELETSO YA HANG', serviceEstimateLabel: 'kakanyo ya tšebeletso', serviceEstimateDisclaimer: 'Litheko tsena ke mehlala feela ka Maloti (M). Re tla netefatsa ditlhoko, ho fumaneha le theko ya ho qetela.', serviceSubmit: 'Tsoela pele ka kopo ya tšebeletso', breakdownPackage: 'Sephutheloana', breakdownCasket: 'Lekese', breakdownExtras: 'Tse ding', requestService: 'Kopa tšebeletso ena', serviceRequestEyebrow: 'KOPO YA TŠEBELETSO', serviceRequestTitle: 'Khakanyo ya hao<br><em>ya tšebeletso.</em>', serviceRequestIntro: 'Sheba likhetho tsa hao mme o siee lintlha hore sehlopha se buisane ka ho fumaneha le theko ya ho qetela.', serviceDemoNote: 'Litheko ke mehlala ya ponelopele feela. Kopo ena ha e behe otara ebile ha e amohele tefo.', serviceRequestSent: 'Rea leboha. Ena ke ponelopele feela; kopo ha e so romelwe kapa ho bea otara.', memberGreeting: 'Moreki', memberWelcome: 'Rea u amohela,', mainMemberName: 'Uena', spouseName: 'Molekane', childName: 'Ngoana', month: 'ka khoeli'
};

function setLanguage(language) {
  const isSesotho = language === 'st-LS';
  document.documentElement.lang = isSesotho ? 'st-LS' : 'en-LS';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (isSesotho && sesotho[key]) element.innerHTML = sesotho[key];
    else if (element.dataset.english !== undefined) element.innerHTML = element.dataset.english;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = isSesotho ? (sesotho[key] || '') : (element.dataset.englishPlaceholder || '');
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    const key = element.dataset.i18nAria;
    element.setAttribute('aria-label', isSesotho ? (sesotho[key] || '') : (element.dataset.englishAria || 'Close'));
  });
  const loginMessage = document.querySelector('#login-message');
  if (loginMessage.dataset.submitted === 'true') loginMessage.textContent = isSesotho ? sesotho.loginSubmitted : 'Thanks — policy account access will be available when the member portal is connected.';
  const callbackMessage = document.querySelector('#callback-message');
  if (callbackMessage.dataset.submitted === 'true') callbackMessage.textContent = isSesotho ? sesotho.callbackSubmitted : 'Thanks. This prototype shows the request flow; connect an enquiry service to send it to the team.';
  const serviceMessage = document.querySelector('#service-request-message');
  if (serviceMessage.dataset.submitted === 'true') serviceMessage.textContent = isSesotho ? sesotho.serviceRequestSent : 'Thank you. This is a prototype only; the request has not been sent and no order has been placed.';
  document.title = isSesotho ? 'Naledi Memorial Care — Re teng bakeng sa hao' : 'Naledi Memorial Care — Here for every moment';
  document.querySelector('meta[name="description"]').content = isSesotho ? 'Inshorense ya lepato le thuso e bonolo bakeng sa lelapa la hao. Naledi Memorial Care e teng bakeng sa hao.' : 'Thoughtful funeral cover, dignified farewells and compassionate guidance for every family. Naledi Memorial Care is here when you need us.';
  try { localStorage.setItem('naledi-language', language); } catch (_) {}
  updateEstimate();
}

document.querySelectorAll('[data-i18n]').forEach(element => { element.dataset.english = element.innerHTML; });
document.querySelectorAll('[data-i18n-placeholder]').forEach(element => { element.dataset.englishPlaceholder = element.placeholder; });
document.querySelectorAll('[data-i18n-aria]').forEach(element => { element.dataset.englishAria = element.getAttribute('aria-label') || ''; });
languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));
try {
  const savedLanguage = localStorage.getItem('naledi-language');
  if (savedLanguage === 'st' || savedLanguage === 'st-LS') { languageSelect.value = 'st-LS'; setLanguage('st-LS'); }
} catch (_) {}

function updateEstimate() {
  const service = quoteType.value;
  const serviceFields = document.querySelector('#service-fields');
  const breakdown = document.querySelector('#estimate-breakdown');
  const runningQuote = document.querySelector('#running-quote');
  const estimateLabel = document.querySelector('#estimate-label');
  const disclaimer = document.querySelector('#estimate-disclaimer');
  const submitLabel = document.querySelector('#quote-submit-label');
  const peopleLabel = document.querySelector('#people-label');
  const isSesotho = languageSelect.value === 'st-LS';
  const serviceMode = service === 'service';
  peopleWrap.hidden = serviceMode || service === 'individual';
  peopleLabel.hidden = peopleWrap.hidden;
  serviceFields.hidden = !serviceMode;
  runningQuote.hidden = !serviceMode;
  if (serviceMode) {
    const packageSelect = document.querySelector('#service-package');
    const casketSelect = document.querySelector('#casket-choice');
    const chosenExtras = [...document.querySelectorAll('input[name="extra"]:checked')];
    const packageAmount = Number(packageSelect.value);
    const casketAmount = Number(casketSelect.value);
    const extrasAmount = chosenExtras.reduce((sum, item) => sum + Number(item.value), 0);
    const amount = packageAmount + casketAmount + extrasAmount;
    const packageName = packageSelect.selectedOptions[0].text.split(' · ')[0];
    const casketName = casketSelect.selectedOptions[0].text.split(' · ')[0];
    const money = value => `M ${value.toLocaleString('en-LS')}`;
    estimateLabel.textContent = isSesotho ? sesotho.oneOffEstimate : 'ONE-OFF SERVICE ESTIMATE';
    estimatePrice.innerHTML = `${money(amount)} <small>${isSesotho ? sesotho.serviceEstimateLabel : 'one-off estimate'}</small>`;
    disclaimer.textContent = isSesotho ? sesotho.serviceEstimateDisclaimer : 'Example prices in Maloti (M). We will confirm your needs, availability and final price.';
    submitLabel.textContent = isSesotho ? sesotho.serviceSubmit : 'Continue with service request';
    breakdown.innerHTML = `<li><span>${isSesotho ? sesotho.breakdownPackage : 'Package'} · ${packageName}</span><strong>${money(packageAmount)}</strong></li><li><span>${isSesotho ? sesotho.breakdownCasket : 'Casket'} · ${casketName}</span><strong>${money(casketAmount)}</strong></li>${chosenExtras.map(item => `<li><span>${item.closest('label').querySelector('[data-i18n]').textContent}</span><strong>${money(Number(item.value))}</strong></li>`).join('')}`;
    document.querySelector('#running-quote-total').textContent = money(amount);
    return;
  }
  estimateLabel.textContent = isSesotho ? sesotho.monthlyEstimate : 'YOUR ESTIMATED MONTHLY PREMIUM';
  disclaimer.textContent = isSesotho ? sesotho.estimateDisclaimer : 'Illustrative prototype estimate in Maloti (M). A real premium depends on the final benefits and eligibility.';
  submitLabel.textContent = isSesotho ? sesotho.personalQuote : 'Ask for my personalised quote';
  const people = Number(quotePeople.value);
  let amount;
  if (service === 'individual') amount = 95;
  else amount = 95 + (people - 1) * 34;
  estimatePrice.innerHTML = `M ${amount} <small>${isSesotho ? sesotho.month : '/ month'}</small>`;
}

quoteType.addEventListener('change', updateEstimate);
quotePeople.addEventListener('change', updateEstimate);
document.querySelectorAll('#service-fields select, #service-fields input').forEach(input => input.addEventListener('change', updateEstimate));
updateEstimate();

const loginModal = document.querySelector('#login-modal');
const callbackModal = document.querySelector('#callback-modal');
const serviceModal = document.querySelector('#service-modal');
const loginIssue = new URLSearchParams(window.location.search).get('login');
if (loginIssue === 'error' || loginIssue === 'required') {
  document.querySelector('#login-message').textContent = languageSelect.value === 'st-LS' ? (loginIssue === 'error' ? sesotho.loginError : sesotho.loginRequired) : (loginIssue === 'error' ? 'That sample number did not match. Please use NMC 123456.' : 'Enter the sample policy number NMC 123456 to view the dashboard.');
  loginModal.showModal();
  history.replaceState(null, '', window.location.pathname + window.location.hash);
}
document.querySelectorAll('[data-open-modal]').forEach(button => button.addEventListener('click', () => {
  (button.dataset.openModal === 'login' ? loginModal : callbackModal).showModal();
}));
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
}));

document.querySelector('#quote-form').addEventListener('submit', event => {
  event.preventDefault();
  if (quoteType.value === 'service') {
    const packageSelect = document.querySelector('#service-package');
    const casketSelect = document.querySelector('#casket-choice');
    const extras = [...document.querySelectorAll('input[name="extra"]:checked')];
    const total = Number(packageSelect.value) + Number(casketSelect.value) + extras.reduce((sum, item) => sum + Number(item.value), 0);
    const names = [packageSelect.selectedOptions[0].text.split(' · ')[0], casketSelect.selectedOptions[0].text.split(' · ')[0], ...extras.map(item => item.closest('label').querySelector('[data-i18n]').textContent)];
    document.querySelector('#service-summary').innerHTML = `${names.map(name => `<div class="service-summary-line"><span>${name}</span></div>`).join('')}<div class="service-summary-total"><span>${languageSelect.value === 'st-LS' ? 'Kakaretso ya mohlala' : 'Example total'}</span><strong>M ${total.toLocaleString('en-LS')}</strong></div>`;
    serviceModal.showModal();
  } else callbackModal.showModal();
});

document.querySelector('#service-request-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#service-request-message').dataset.submitted = 'true';
  document.querySelector('#service-request-message').textContent = languageSelect.value === 'st-LS' ? sesotho.serviceRequestSent : 'Thank you. This is a prototype only; the request has not been sent and no order has been placed.';
});

const toast = document.querySelector('#toast');
document.querySelector('#callback-form').addEventListener('submit', event => {
  event.preventDefault();
  const message = document.querySelector('#callback-message');
  message.dataset.submitted = 'true';
  message.textContent = languageSelect.value === 'st-LS' ? sesotho.callbackSubmitted : 'Thanks. This prototype shows the request flow; connect an enquiry service to send it to the team.';
  event.currentTarget.reset();
});

const menuButton = document.querySelector('.mobile-menu-button');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// GitHub Pages demo login. This is browser-only and is not account security.
document.querySelector('#login-form').addEventListener('submit', event => {
  event.preventDefault();
  const policy = document.querySelector('#policy-number').value.replace(/\s+/g, '').toUpperCase();
  const message = document.querySelector('#login-message');
  if (policy === 'NMC123456') {
    try { sessionStorage.setItem('naledi-demo-member', 'true'); } catch (_) {}
    window.location.href = 'member.html';
    return;
  }
  message.textContent = languageSelect.value === 'st-LS' ? sesotho.loginError : 'That sample number did not match. Please use NMC 123456.';
});