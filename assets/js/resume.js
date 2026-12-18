(() => {
  const trigger = document.querySelector('.resume');
  const dialog = document.querySelector('#resume');
  if (!dialog.showModal) return;

  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.classList.toggle('pointer', event.detail > 0);
    dialog.showModal();
    dialog.querySelector(".resume-page").scrollTop = 0;
  });

  dialog.addEventListener('cancel', () => dialog.classList.remove('pointer'));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog && !event.target.closest('.resume-close')) return;
    dialog.classList.toggle('pointer', event.detail > 0);
    dialog.close();
  });
})();
