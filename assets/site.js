(() => {
  const backToTop = document.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'lw-back-to-top';
  backToTop.hidden = true;
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  document.body.append(backToTop);

  function updateBackToTop() {
    const hide = window.scrollY < 400;
    if (hide && document.activeElement === backToTop) {
      document.querySelector('header .lw-wordmark')?.focus({ preventScroll: true });
    }
    backToTop.hidden = hide;
  }

  backToTop.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('pageshow', updateBackToTop);
  updateBackToTop();

  const toggle = document.querySelector('[data-lw-menu]');
  const menu = document.getElementById('lw-mobile');
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', event => {
    if (event.matches) setOpen(false);
  });

  const theme = document.getElementById('theme-toggle');
  if (!theme) return;

  function setTheme(dark) {
    document.body.classList.toggle('dark', dark);
    theme.setAttribute('aria-checked', String(dark));
  }

  try {
    setTheme(localStorage.getItem('cs-theme') === 'dark');
  } catch {}

  theme.addEventListener('click', () => {
    const dark = theme.getAttribute('aria-checked') !== 'true';
    setTheme(dark);
    try {
      localStorage.setItem('cs-theme', dark ? 'dark' : 'light');
    } catch {}
  });
})();
