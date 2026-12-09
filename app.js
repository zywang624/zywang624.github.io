document.getElementById('year').textContent = String(new Date().getFullYear());

(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  let preference = null;
  try { preference = localStorage.getItem('zw-home-theme'); } catch {}

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark';
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  applyTheme(preference === 'dark' ? 'dark' : 'light');
  toggle.addEventListener('click', () => {
    preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(preference);
    try { localStorage.setItem('zw-home-theme', preference); } catch {}
  });
})();
