(() => {
  const page = document.documentElement;
  function syncVisibility() {
    page.classList.toggle('privacy-hidden', document.hidden);
  }
  document.addEventListener('visibilitychange', syncVisibility);
  window.addEventListener('pagehide', () => page.classList.add('privacy-hidden'));
  window.addEventListener('pageshow', syncVisibility);
  syncVisibility();
})();
