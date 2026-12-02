// Opens the confirm dialog from any [data-wa] trigger. A trigger may carry
// data-wa-text (a fixed message) or data-wa-source="#id" (read live from a field).
const dialog = document.querySelector<HTMLDialogElement>('[data-wa-dialog]');
if (dialog && typeof dialog.showModal === 'function') {
  const base = dialog.dataset['waBase'] ?? '';
  const confirm = dialog.querySelector<HTMLElement>('[data-wa-confirm]');
  const preview = dialog.querySelector<HTMLElement>('[data-wa-preview]');
  let opener: HTMLElement | null = null;
  const textFor = (el: HTMLElement) => {
    const src = el.dataset['waSource'];
    if (src) return (document.querySelector(src)?.textContent ?? '').trim();
    return el.dataset['waText'] ?? '';
  };
  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
      '[data-wa]',
    );
    if (!el || e.defaultPrevented || (e as MouseEvent).button !== 0) return;
    if (
      e instanceof MouseEvent &&
      (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
    )
      return;
    e.preventDefault();
    opener = el;
    const text = textFor(el);
    if (preview) {
      preview.textContent = text;
      preview.hidden = !text;
    }
    if (confirm instanceof HTMLAnchorElement && base) {
      confirm.href = text ? `${base}?text=${encodeURIComponent(text)}` : base;
    }
    dialog.showModal();
  });
  dialog.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
    opener = null;
  });
  confirm?.addEventListener('click', () => {
    if (base) dialog.close();
  });
  dialog.querySelector('[data-wa-contact]')?.addEventListener('click', () => {
    opener = null;
    dialog.close();
  });
}
