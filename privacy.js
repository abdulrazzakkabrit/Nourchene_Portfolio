(() => {
  const page = document.documentElement;
  function syncVisibility() {
    page.classList.toggle('privacy-hidden', document.hidden);
  }
  document.addEventListener('visibilitychange', syncVisibility);
  window.addEventListener('pagehide', () => page.classList.add('privacy-hidden'));
  window.addEventListener('pageshow', syncVisibility);
  const portrait = document.querySelector('.portrait-wrap');
  for (const event of ['contextmenu', 'dragstart']) {
    portrait?.addEventListener(event, e => e.preventDefault());
  }
  syncVisibility();
})();
