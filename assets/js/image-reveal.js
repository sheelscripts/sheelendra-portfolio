(() => {
  function revealImages(entries, observer) {
    const staggerMs = 60;
    let delay = 0;

    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;

      target.style.transitionDelay = delay + 'ms';
      target.classList.remove('awaiting-reveal');
      observer.unobserve(target);

      delay += staggerMs;
    }
  }

  // Leave images visible when the browser cannot observe them.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(revealImages);
    const images = document.querySelectorAll('article > img, .profile > img');

    for (const image of images) {
      image.classList.add('awaiting-reveal');
      observer.observe(image);
    }
  }
})();
