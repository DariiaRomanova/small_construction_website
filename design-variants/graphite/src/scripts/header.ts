for (const header of document.querySelectorAll<HTMLElement>(
  '[data-site-header]',
)) {
  const languages = header.querySelector<HTMLElement>('.header__languages');
  const navigation = header.querySelector<HTMLElement>('.header__navigation');
  const menu = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const wide = matchMedia('(min-width: 1400px)');
  const firstLink = navigation?.querySelector<HTMLAnchorElement>('a[href]');
  const setMenu = (open: boolean) => {
    if (!menu || !navigation) return;
    const expanded = !wide.matches && open;
    header.toggleAttribute('data-menu-open', expanded);
    menu.hidden = wide.matches;
    navigation.hidden = !wide.matches && !expanded;
    menu.setAttribute('aria-expanded', String(expanded));
    const label = expanded
      ? menu.dataset['menuCloseLabel']
      : menu.dataset['menuOpenLabel'];
    if (label) menu.setAttribute('aria-label', label);
  };
  const syncOrder = () => {
    if (!languages || !navigation || !menu) return;
    const focused = document.activeElement;
    if (wide.matches && navigation.nextElementSibling !== languages)
      languages.before(navigation);
    if (!wide.matches && menu.nextElementSibling !== navigation)
      menu.after(navigation);
    setMenu(false);
    if (wide.matches && focused === menu) {
      firstLink?.focus({ preventScroll: true });
      return;
    }
    if (!wide.matches && navigation.contains(focused)) {
      menu.focus({ preventScroll: true });
      return;
    }
    if (
      focused instanceof HTMLElement &&
      header.contains(focused) &&
      focused !== document.activeElement
    )
      focused.focus({ preventScroll: true });
  };
  if (menu && navigation) header.dataset['menuEnabled'] = '';
  syncOrder();
  wide.addEventListener('change', syncOrder);
  menu?.addEventListener('click', () => {
    const open = !header.hasAttribute('data-menu-open');
    setMenu(open);
    if (open) firstLink?.focus({ preventScroll: true });
  });
  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !header.hasAttribute('data-menu-open'))
      return;
    event.preventDefault();
    setMenu(false);
    menu?.focus({ preventScroll: true });
  });
  const closeOutside = (event: Event) => {
    if (
      !header.hasAttribute('data-menu-open') ||
      !(event.target instanceof Node) ||
      header.contains(event.target)
    )
      return;
    const restoreFocus = navigation?.contains(document.activeElement);
    setMenu(false);
    if (restoreFocus) menu?.focus({ preventScroll: true });
  };
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  const updateHeight = () => {
    document.documentElement.style.setProperty(
      '--header-height',
      `${Math.ceil(header.getBoundingClientRect().height)}px`,
    );
  };
  updateHeight();
  header.dataset['sticky'] = '';
  new ResizeObserver(updateHeight).observe(header);
  const currentTarget = () => {
    try {
      return document.getElementById(
        decodeURIComponent(location.hash.slice(1)),
      );
    } catch {
      return null;
    }
  };
  // Reapply a deep link after font wrapping settles, without taking focus
  // or pulling back a visitor who has already scrolled elsewhere.
  const initialHash = location.hash;
  let scrolled = false;
  addEventListener(
    'scroll',
    () => {
      scrolled = true;
    },
    { once: true, passive: true },
  );
  void document.fonts.ready.then(() => {
    updateHeight();
    if (initialHash && location.hash === initialHash && !scrolled)
      currentTarget()?.scrollIntoView({ block: 'start' });
  });
  header.addEventListener('click', (event) => {
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>('a[href]')
        : null;
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (navigation?.contains(link)) setMenu(false);
    const url = new URL(link.href);
    if (
      url.origin !== location.origin ||
      url.pathname !== location.pathname ||
      !url.hash
    )
      return;
    let target: HTMLElement | null;
    try {
      target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    } catch {
      return;
    }
    if (!target) return;
    requestAnimationFrame(() => {
      updateHeight();
      const heading = target.querySelector<HTMLElement>('h1,h2,h3') ?? target;
      if (!heading.hasAttribute('tabindex')) {
        heading.setAttribute('tabindex', '-1');
        heading.addEventListener(
          'blur',
          () => heading.removeAttribute('tabindex'),
          { once: true },
        );
      }
      heading.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    });
  });
}
