for (const details of document.querySelectorAll<HTMLDetailsElement>(
  '[data-faq]',
)) {
  const answer = details.querySelector<HTMLElement>('.faq__answer');
  details.addEventListener('toggle', () => {
    if (
      details.open &&
      answer &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      answer.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        easing: 'ease-out',
      });
    }
  });
}
