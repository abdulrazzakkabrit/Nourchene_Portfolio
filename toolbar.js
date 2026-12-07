(() => {
  const toolbar = document.querySelector(".portfolio-toolbar");
  const strip = toolbar.querySelector(".nav-links");
  const sections = Array.from(toolbar.querySelectorAll(".brand, .nav-links a"), link => ({
    link,
    target: document.getElementById(link.hash.slice(1))
  }));
  let active;
  let height;
  let frame;
  let destination = location.hash;
  let atEnd = false;

  function showLink(link) {
    if (!strip.contains(link) || strip.scrollWidth <= strip.clientWidth) return;
    const bounds = strip.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.left < bounds.left) strip.scrollLeft += item.left - bounds.left;
    else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right;
  }

  function refresh() {
    frame = 0;
    const bounds = toolbar.getBoundingClientRect();
    const measured = Math.ceil(bounds.height);
    if (height !== measured) {
      height = measured;
      document.documentElement.style.setProperty("--toolbar-height", height + "px");
    }

    toolbar.classList.toggle("is-quiet", window.scrollY > 16);
    let current = sections[0];
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top > bounds.bottom + 12) break;
      current = section;
    }
    const reachedEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    if (atEnd && !reachedEnd) destination = "";
    atEnd = reachedEnd;
    if (atEnd) {
      // On a tall screen, several final sections can share the same scroll position.
      const requested = sections.find(section => section.link.hash === destination);
      const top = requested?.target.getBoundingClientRect().top;
      current = top >= bounds.bottom - 2 && top < window.innerHeight ? requested : sections[sections.length - 1];
    }
    if (active === current.link) return;
    if (active) active.removeAttribute("aria-current");
    active = current.link;
    active.setAttribute("aria-current", "location");
    showLink(active);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }

  strip.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    destination = link.hash;
    toolbar.classList.add("is-quiet");
    schedule();
  });
  window.addEventListener("hashchange", () => {
    destination = location.hash;
    schedule();
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  document.addEventListener("portfolio:language", () => {
    if (active) showLink(active);
    schedule();
  });
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(schedule);
    observer.observe(toolbar);
    observer.observe(document.querySelector("main"));
  }
  refresh();
})();
