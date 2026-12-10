// GitHub Pages demo gate. This is browser-only and is not account security.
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