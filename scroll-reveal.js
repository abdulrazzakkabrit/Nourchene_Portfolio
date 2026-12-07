(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window)) return;

  const pending = new Set();
  const revealedKeys = new Set();

  function revealKey(element) {
    if (element.id) return element.id;
    const container = element.parentElement;
    if (!container?.id) return null;
    return container.id + ":" + Array.from(container.children).indexOf(element);
  }

  function reveal(element) {
    const key = element.isConnected && revealKey(element);
    if (key) revealedKeys.add(key);
    element.classList.remove("awaiting-reveal");
    pending.delete(element);
    observer.unobserve(element);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { rootMargin: "0px 0px -7% 0px", threshold: 0 });

  function revealImmediately(target) {
    let element = target?.closest(".awaiting-reveal");
    while (element) {
      element.classList.add("reveal-immediate");
      reveal(element);
      element = element.parentElement?.closest(".awaiting-reveal");
    }
  }

  function revealHashTarget() {
    revealImmediately(document.getElementById(location.hash.slice(1)));
  }

  function observeSections() {
    for (const element of pending) {
      if (!element.isConnected || motion.matches) reveal(element);
    }
    if (motion.matches) return;
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.dataset.revealSeen) continue;
      element.dataset.revealSeen = "true";

      // Replaced language variants keep the reveal state of the same card.
      if (revealedKeys.has(revealKey(element)) || element.getBoundingClientRect().top < window.innerHeight * .93) {
        reveal(element);
        continue;
      }
      element.classList.add("awaiting-reveal");
      pending.add(element);
      observer.observe(element);
    }
  }

  document.addEventListener("focusin", event => revealImmediately(event.target));
  window.addEventListener("hashchange", revealHashTarget);

  motion.addEventListener("change", observeSections);
  document.addEventListener("portfolio:language", observeSections);
  observeSections();
  revealHashTarget();
})();
