// Real links remain usable without JavaScript and for new-tab navigation.
for (const switcher of document.querySelectorAll<HTMLElement>(
  '[data-language-switcher]',
)) {
  const links = switcher.querySelectorAll<HTMLAnchorElement>('a[hreflang]');
  const syncHash = () => {
    let id: string;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      id = '';
    }
    // Section IDs are shared by all published locales. Ignore unknown fragments.
    const hash = id && document.getElementById(id) ? location.hash : '';
    for (const link of links) {
      const url = new URL(link.href);
      url.hash = hash;
      link.href = url.pathname + url.hash;
    }
  };
  syncHash();
  window.addEventListener('hashchange', syncHash);
  const dialog = document.querySelector<HTMLDialogElement>(
    '[data-dirty-dialog]',
  );
  let pending: HTMLAnchorElement | null = null;
  for (const link of links) {
    link.addEventListener('click', (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.pathname === location.pathname
      )
        return;
      const form = document.querySelector<HTMLFormElement>(
        '[data-contact-form]',
      );
      if (form?.dataset['dirty'] !== 'true' || !dialog) return;
      event.preventDefault();
      pending = link;
      dialog.showModal();
    });
  }
  dialog
    ?.querySelector('[data-stay]')
    ?.addEventListener('click', () => dialog.close());
  dialog?.querySelector('[data-leave]')?.addEventListener('click', () => {
    if (pending) location.assign(pending.href);
  });
  dialog?.addEventListener('close', () => {
    pending?.focus();
    pending = null;
  });
}
