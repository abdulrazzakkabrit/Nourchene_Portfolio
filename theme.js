(() => {
  const page = document.documentElement;
  const toggle = document.getElementById("theme-toggle");
  const browserBar = document.querySelector('meta[name="theme-color"]');

  function render() {
    const light = page.dataset.theme === "light";
    const french = page.lang === "fr";
    toggle.setAttribute("aria-label", french ? "Mode clair" : "Light mode");
    toggle.setAttribute("aria-pressed", String(light));
    toggle.title = french
      ? (light ? "Passer au mode sombre" : "Passer au mode clair")
      : (light ? "Switch to dark mode" : "Switch to light mode");
    document.dispatchEvent(new Event('portfolio:theme'));
    browserBar.content = light ? "#e8f3fc" : "#0c111a";
  }

  toggle.addEventListener("click", () => {
    page.dataset.theme = page.dataset.theme === "light" ? "dark" : "light";
    render();
  });
  document.addEventListener("portfolio:language", render);
  render();
})();
