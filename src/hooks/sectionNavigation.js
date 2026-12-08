let pendingNavigation;

export function navigateToSection(id) {
  pendingNavigation?.();
  const target = document.getElementById(id);
  if (!target) return;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  const scroll = () => target.scrollIntoView({ behavior, block: 'start' });
  const onReady = (event) => {
    if (event.detail === id) { cleanup(); requestAnimationFrame(scroll); }
  };
  const cleanup = () => {
    window.removeEventListener('portfolio:section-ready', onReady);
    window.removeEventListener('wheel', cleanup);
    window.removeEventListener('touchstart', cleanup);
    pendingNavigation = undefined;
  };
  pendingNavigation = cleanup;
  window.addEventListener('portfolio:section-ready', onReady);
  window.addEventListener('wheel', cleanup, { passive: true });
  window.addEventListener('touchstart', cleanup, { passive: true });
  window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: id }));
  scroll();
  if (!target.querySelector('[data-load-state]:not([data-load-state="ready"])')) cleanup();
}
