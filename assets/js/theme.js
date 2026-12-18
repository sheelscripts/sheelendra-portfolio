(() => {
  const key = 'portfolio-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(light) {
    root.classList.toggle('light', light);
    themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
    document.querySelector('header button')?.setAttribute('aria-pressed', String(light));
  }

  function restoreTheme() {
    try {
      applyTheme(localStorage.getItem(key) === 'light');
    } catch {
      // Storage may be disabled. Keep the current page's theme.
    }
  }

  // Run in the head before the first paint, including on a direct visit.
  restoreTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('header button');
    toggle.setAttribute('aria-pressed', String(root.classList.contains('light')));

    toggle.addEventListener('click', () => {
      const light = !root.classList.contains('light');
      applyTheme(light);

      try {
        localStorage.setItem(key, light ? 'light' : 'dark');
      } catch {
        // The switch still works when the browser blocks storage.
      }
    });

    // Local files have no server to resolve clean URLs.
    if (location.protocol === 'file:') {
      for (const link of document.querySelectorAll('a[href^="/"]')) {
        const [page, anchor] = link.getAttribute('href').slice(1).split('#');
        if (page === 'cv') {
          link.href = 'assets/documents/sheelendra_cv.pdf';
          continue;
        }
        link.href = (page || 'index') + '.html' + (anchor ? '#' + anchor : '');
      }
    }
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) restoreTheme();
  });

  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restoreTheme();
  });
})();
