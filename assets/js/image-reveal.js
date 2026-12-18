(() => {
  function revealImages(entries, observer) {
    const staggerMs = 60;
    let delay = 0;

    for (const { target, isIntersecting } of entries) {
      // CSS handles images already visible when the page opens.
      if (!isIntersecting) {
        target.classList.add('awaiting-reveal');
        continue;
      }

      observer.unobserve(target);
      if (!target.classList.contains('awaiting-reveal')) continue;

      target.style.transitionDelay = delay + 'ms';
      target.classList.remove('awaiting-reveal');
      delay += staggerMs;
    }
  }

  // Leave images visible when the browser cannot observe them.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealImages);
    const images = document.querySelectorAll('.image-link > img');

    for (const image of images) {
      observer.observe(image);
    }
  }
})();
