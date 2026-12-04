(() => {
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
