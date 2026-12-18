(() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;

  let context;
  let pressed;
  let navigationTimer;

  function isPageLink(control) {
    return control.matches('a[href]') && control.origin === location.origin &&
      (control.pathname !== location.pathname || !control.hash);
  }

  // Pitch and decay keep each interaction distinct at the same low volume.
  function voice(control) {
    if (control.matches('.arm')) return [220, .075];
    if (control.matches('.theme')) {
      return document.documentElement.classList.contains('light') ? [330, .09] : [660, .09];
    }
    if (control.matches('.image-link')) return [392, .065];
    if (control.closest('.social')) return [740, .045];
    if (isPageLink(control)) return [523, .082];
    return [587, .052];
  }

  function play(control) {
    try {
      context ??= new Audio({ latencyHint: 'interactive' });
      if (context.state !== 'running') context.resume().catch(() => {});

      const [pitch, duration] = voice(control);
      const start = context.currentTime;
      const gain = isPageLink(control) ? .085 : .038;

      // A soft fundamental with a shorter, bell-like overtone.
      for (const [frequency, level, length] of [
        [pitch, gain, duration],
        [pitch * 2.03, .012, duration * .45]
      ]) {
        const tone = context.createOscillator();
        const volume = context.createGain();
        tone.frequency.setValueAtTime(frequency * 1.08, start);
        tone.frequency.exponentialRampToValueAtTime(frequency, start + .009);
        volume.gain.setValueAtTime(0, start);
        volume.gain.linearRampToValueAtTime(level, start + .002);
        volume.gain.exponentialRampToValueAtTime(.0001, start + length);
        tone.connect(volume).connect(context.destination);
        tone.start(start);
        tone.stop(start + length);
      }
      return true;
    } catch {
      // Keep navigation available when the browser blocks audio.
    }
  }

  const selector = 'a[href], button:enabled';

  document.addEventListener('pointerdown', event => {
    pressed = null;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pressed = event.target.closest(selector);
    if (pressed && !isPageLink(pressed)) play(pressed);
  });

  // Give the navigation tone a short head start before the document unloads.
  document.addEventListener('click', event => {
    const control = event.target.closest(selector);
    const alreadyPlayed = control === pressed && event.detail !== 0;
    pressed = null;
    if (!control || event.defaultPrevented) return;

    if (!isPageLink(control)) {
      if (!alreadyPlayed) play(control);
      return;
    }

    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey ||
        event.altKey || control.target || control.hasAttribute('download')) return;

    clearTimeout(navigationTimer);
    if (!play(control)) return;
    event.preventDefault();
    navigationTimer = setTimeout(() => location.assign(control.href), 85);
  });

  window.addEventListener('pagehide', () => clearTimeout(navigationTimer));
})();
