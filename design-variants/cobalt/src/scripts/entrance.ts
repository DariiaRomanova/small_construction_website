export {};

const page = document.querySelector<HTMLElement>('[data-page-entrance]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (page) {
  const settleFirstScreen = () => {
    page.dataset['entranceSettled'] = '';
  };
  // Keyboard navigation can start before the first screen has finished entering.
  page
    .querySelectorAll('[data-entrance="header"], [data-entrance="hero"]')
    .forEach((area) =>
      area.addEventListener('focusin', settleFirstScreen, { once: true }),
    );

  if (reducedMotion.matches) settleFirstScreen();
  if (typeof IntersectionObserver === 'function') {
    const targets = page.querySelectorAll<HTMLElement>('[data-enter]');
    const revealThreshold = 0.06;
    const isOutsideViewport = (target: HTMLElement) => {
      const { top, bottom } = target.getBoundingClientRect();
      const transform = getComputedStyle(target).transform;
      const shift =
        transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).f;
      return bottom - shift < 0 || top - shift > window.innerHeight;
    };
    const settle = (target: HTMLElement) => {
      delete target.dataset['enterState'];
      if (!reducedMotion.matches && isOutsideViewport(target))
        target.dataset['enterState'] = 'pending';
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (reducedMotion.matches) return;
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          if (!(target instanceof HTMLElement)) continue;
          const state = target.dataset['enterState'];
          if (!isIntersecting) {
            // The animation's translation alone must not count as leaving.
            if (state !== 'playing' || isOutsideViewport(target))
              target.dataset['enterState'] = 'pending';
          } else if (
            state === 'pending' &&
            intersectionRatio >= revealThreshold
          ) {
            if (target.matches(':focus-within'))
              delete target.dataset['enterState'];
            else target.dataset['enterState'] = 'playing';
          }
        }
      },
      { threshold: [0, revealThreshold] },
    );
    for (const target of targets) {
      target.addEventListener('focusin', () => settle(target));
      target.addEventListener('animationend', (event) => {
        if (event.target === target && event.animationName === 'site-enter')
          settle(target);
      });
      if (!reducedMotion.matches) {
        target.dataset['enterState'] = 'pending';
        observer.observe(target);
      }
    }
    reducedMotion.addEventListener('change', () => {
      if (!reducedMotion.matches) {
        for (const target of targets) observer.observe(target);
        return;
      }
      settleFirstScreen();
      observer.disconnect();
      for (const target of targets) delete target.dataset['enterState'];
    });
  }
}
