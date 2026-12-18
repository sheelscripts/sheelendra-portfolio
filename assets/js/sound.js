(() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;

  let context;
  let pressed;
  let navigationTimer;

  function isPageLink(control) {
    return !control.target && control.matches('a[href]:not([download])') && control.origin === location.origin &&
      (control.pathname !== location.pathname || !control.hash);
  }

  function clickRate(control) {
    if (control.matches('.arm')) return .8;
    if (control.matches('.theme')) return 1.12;
    if (control.matches('.image-link')) return .9;
    if (control.closest('.social')) return 1.18;
    return isPageLink(control) ? 1 : 1.06;
  }

  // A damped tap with a short, filtered noise burst for the switch contact.
  function makeClick(audio) {
    const rate = audio.sampleRate;
    const buffer = audio.createBuffer(1, Math.ceil(rate * .024), rate);
    const samples = buffer.getChannelData(0);
    let noise = 0;

    for (let i = 0; i < samples.length; i++) {
      const t = i / rate;
      noise += .32 * (Math.random() * 2 - 1 - noise);
      const tap = Math.sin(2 * Math.PI * 690 * t) * Math.exp(-310 * t);
      const contact = noise * Math.exp(-570 * t);
      samples[i] = Math.min(1, t / .0004) * (.014 * tap + .008 * contact);
    }
    return buffer;
  }

  let clickBuffer;

  function play(control) {
    try {
      context ??= new Audio({ latencyHint: 'interactive' });
      if (context.state !== 'running') context.resume().catch(() => {});
      clickBuffer ??= makeClick(context);

      const source = context.createBufferSource();
      source.buffer = clickBuffer;
      source.playbackRate.value = clickRate(control) * (.98 + Math.random() * .04);
      source.connect(context.destination);
      source.start();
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
    navigationTimer = setTimeout(() => location.assign(control.href), 50);
  });

  window.addEventListener('pagehide', () => clearTimeout(navigationTimer));
})();
