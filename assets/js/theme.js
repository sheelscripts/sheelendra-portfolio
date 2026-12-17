// The deferred script runs after the header exists. Every page starts dark.
(() => {
  // Local files have no server to resolve clean URLs.
  if (location.protocol === 'file:') {
    for (const link of document.querySelectorAll('a[href^="/"]')) {
      const [page, anchor] = link.getAttribute('href').slice(1).split('#');
      link.href = (page || 'index') + '.html' + (anchor ? '#' + anchor : '');
    }
  }

  const root = document.documentElement;
  const toggle = document.querySelector('header button');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  toggle.addEventListener('click', () => {
    const light = root.classList.toggle('light');

    toggle.setAttribute('aria-pressed', String(light));
    themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
  });
})();
