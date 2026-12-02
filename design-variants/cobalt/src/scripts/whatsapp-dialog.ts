const dialog = document.querySelector<HTMLDialogElement>(
  '[data-whatsapp-dialog]',
);

if (dialog && typeof dialog.showModal === 'function') {
  let opener: HTMLElement | undefined;
  const positionDialog = (trigger: HTMLElement) => {
    const anchor = trigger.getBoundingClientRect();
    const gap = 12;
    const height = dialog.getBoundingClientRect().height;
    const top = anchor.top + (anchor.height - height) / 2;
    const limit = Math.max(gap, window.innerHeight - height - gap);
    dialog.style.setProperty(
      '--whatsapp-top',
      Math.min(limit, Math.max(gap, top)) + 'px',
    );
  };
  for (const trigger of document.querySelectorAll<HTMLElement>(
    'a[data-whatsapp-trigger], [data-whatsapp-trigger] a, [data-whatsapp-trigger] button',
  )) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.addEventListener('click', (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        (trigger instanceof HTMLAnchorElement &&
          (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey))
      )
        return;
      event.preventDefault();
      if (dialog.open) return;
      opener = trigger;
      dialog.dataset['measuring'] = '';
      positionDialog(trigger);
      delete dialog.dataset['measuring'];
      dialog.showModal();
    });
    if (trigger instanceof HTMLButtonElement) trigger.disabled = false;
  }
  window.addEventListener('resize', () => {
    if (dialog.open && opener) positionDialog(opener);
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });
  // Leave the conventional link as the only action opening WhatsApp.
  dialog
    .querySelector('a[href^="https://wa.me/"]')
    ?.addEventListener('click', () => dialog.close());
  dialog
    .querySelector('[data-whatsapp-contact]')
    ?.addEventListener('click', () => {
      opener = undefined;
      dialog.close();
      requestAnimationFrame(() => {
        const heading = document.getElementById('contact-title');
        if (!heading || dialog.open) return;
        heading.setAttribute('tabindex', '-1');
        heading.addEventListener(
          'blur',
          () => heading.removeAttribute('tabindex'),
          { once: true },
        );
        heading.focus({ preventScroll: true });
      });
    });
}
