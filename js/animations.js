export function initAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add("reveal-in");
      observer.unobserve(target);
    });
  }, { threshold: .05 });

  document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
}
