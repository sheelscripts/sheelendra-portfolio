// The deferred script runs after the header exists. Every page starts dark.
(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('header button');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  toggle.addEventListener('click', () => {
    const light = root.classList.toggle('light');

    toggle.setAttribute('aria-pressed', String(light));
    themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
  });
})();
