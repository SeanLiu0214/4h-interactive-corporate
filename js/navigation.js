export function initNavigation() {
  const header = document.querySelector(".site-header");
  const inner = header.querySelector(".header-inner");
  const nav = header.querySelector("#site-nav");
  const toggle = header.querySelector(".menu-toggle");
  const openLabel = toggle.getAttribute("aria-label");
  const closeLabel = toggle.dataset.closeLabel;
  const links = [...nav.querySelectorAll("a")];
  const sections = links.map(link => document.querySelector(link.hash));
  const backTop = document.querySelector(".back-top");
  let activeSection = sections[0];
  let visibleSection = activeSection;
  let observer;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
    nav.toggleAttribute("data-open", open);
  }

  function focusSection(link) {
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }

  function updatePageState() {
    const scrolling = document.scrollingElement;
    const atEnd = scrolling.scrollTop + scrolling.clientHeight >= scrolling.scrollHeight - 2;
    const nextSection = atEnd ? sections.at(-1) : visibleSection;

    if (nextSection !== activeSection) {
      activeSection = nextSection;
      links.forEach(link => {
        if (link.hash === "#" + activeSection.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    backTop.hidden = scrolling.scrollTop < 480 && document.activeElement !== backTop;
  }

  function observeSections() {
    observer?.disconnect();

    const viewport = document.documentElement.clientHeight;
    const bandTop = Math.min(header.offsetHeight + 24, viewport - 2);
    const bottomMargin = Math.max(0, viewport - bandTop - 2);
    observer = new IntersectionObserver(entries => {
      const current = entries.find(entry => entry.isIntersecting);
      if (current) visibleSection = current.target;
      updatePageState();
    }, { rootMargin: `-${bandTop}px 0px -${bottomMargin}px 0px` });

    sections.forEach(section => observer.observe(section));
  }

  inner.dataset.enhanced = "";
  toggle.hidden = false;
  toggle.addEventListener("click", () => setMenu(!nav.hasAttribute("data-open")));
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || !nav.hasAttribute("data-open")) return;
    setMenu(false);
    focusSection(link);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !nav.hasAttribute("data-open")) return;
    setMenu(false);
    toggle.focus();
  });
  document.addEventListener("pointerdown", event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  window.matchMedia("(max-width: 1180px)").addEventListener("change", () => setMenu(false));

  backTop.addEventListener("click", () => focusSection(backTop));
  backTop.addEventListener("blur", updatePageState);
  window.addEventListener("scroll", updatePageState, { passive: true });
  window.addEventListener("resize", observeSections);
  observeSections();
  updatePageState();
}
