export {};

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const section = document.querySelector<HTMLElement>('[data-services]');
const dialog = section?.querySelector<HTMLDialogElement>(
  '[data-service-dialog]',
);
const body = dialog?.querySelector<HTMLElement>('[data-service-dialog-body]');

if (section && dialog && body && typeof dialog.showModal === 'function') {
  let active: { trigger: HTMLButtonElement; details: HTMLElement } | undefined;
  let motion: Animation | undefined;
  let stageMotion: Animation | undefined;

  const canAnimate = () =>
    !reducedMotion.matches && typeof dialog.animate === 'function';

  const cardFrame = (trigger: HTMLElement): Keyframe => {
    const card = trigger.getBoundingClientRect();
    const panel = dialog.getBoundingClientRect();
    const x = card.x + card.width / 2 - (panel.x + panel.width / 2);
    const y = card.y + card.height / 2 - (panel.y + panel.height / 2);
    const scale = Math.min(
      card.width / panel.width,
      card.height / panel.height,
      0.75,
    );
    return {
      opacity: 0,
      transform: 'translate(' + x + 'px, ' + y + 'px) scale(' + scale + ')',
    };
  };

  const setStage = (media: HTMLElement, stage: string) => {
    const controls = media.querySelector<HTMLElement>('[data-stage-controls]');
    if (!controls) return;
    for (const frame of media.querySelectorAll<HTMLElement>(
      '[data-media-stage]',
    ))
      frame.hidden = frame.dataset['mediaStage'] !== stage;
    for (const button of controls.querySelectorAll<HTMLButtonElement>(
      '[data-stage]',
    ))
      button.setAttribute(
        'aria-pressed',
        String(button.dataset['stage'] === stage),
      );
    controls.hidden = false;
    media.dataset['enhanced'] = '';
  };

  const closeDialog = () => {
    if (!active || !dialog.open || dialog.hasAttribute('data-closing')) return;
    if (!canAnimate()) {
      dialog.close();
      return;
    }
    const style = getComputedStyle(dialog);
    const current = { opacity: style.opacity, transform: style.transform };
    motion?.cancel();
    dialog.dataset['closing'] = '';
    motion = dialog.animate([current, cardFrame(active.trigger)], {
      duration: 240,
      easing: 'cubic-bezier(.45, 0, .75, .28)',
      fill: 'both',
    });
    motion.onfinish = () => dialog.close();
  };

  for (const fallback of section.querySelectorAll<HTMLDetailsElement>(
    '[data-service]',
  )) {
    const tile = fallback.querySelector('summary');
    const details = fallback.querySelector<HTMLElement>(
      '[data-service-details]',
    );
    const title = details?.querySelector<HTMLElement>('h3');
    if (!tile || !details || !title) continue;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    for (const attribute of tile.attributes)
      trigger.setAttribute(attribute.name, attribute.value);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', dialog.id);
    trigger.dataset['serviceCard'] = fallback.dataset['service'] ?? '';
    trigger.append(...tile.childNodes);
    fallback.replaceWith(trigger);

    trigger.addEventListener('click', () => {
      if (dialog.open || active) return;
      active = { trigger, details };
      body.replaceChildren(details);
      dialog.setAttribute('aria-labelledby', title.id);
      const media = details.querySelector<HTMLElement>('[data-service-media]');
      if (media) setStage(media, 'result');
      dialog.showModal();
      dialog.scrollTop = 0;
      if (canAnimate()) {
        motion = dialog.animate(
          [cardFrame(trigger), { opacity: 1, transform: 'none' }],
          {
            duration: 320,
            easing: 'cubic-bezier(.18, .75, .25, 1)',
            fill: 'both',
          },
        );
      }
    });
  }
  section.dataset['enhanced'] = '';

  dialog.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (
      event.target === dialog ||
      event.target.closest('[data-service-close]')
    ) {
      closeDialog();
      return;
    }
    const control = event.target.closest<HTMLButtonElement>('[data-stage]');
    const media = control?.closest<HTMLElement>('[data-service-media]');
    const stage = control?.dataset['stage'];
    if (!media || !stage || control.getAttribute('aria-pressed') === 'true')
      return;
    const frame = media.querySelector<HTMLElement>(
      '[data-media-stage]:not([hidden])',
    );
    const opacity = frame ? getComputedStyle(frame).opacity : '1';
    stageMotion?.cancel();
    if (!frame || !canAnimate()) {
      setStage(media, stage);
      return;
    }
    const outgoing = frame.animate([{ opacity }, { opacity: 0 }], {
      duration: 120,
      easing: 'ease-out',
      fill: 'forwards',
    });
    stageMotion = outgoing;
    void outgoing.finished.then(
      async () => {
        if (stageMotion !== outgoing) return;
        setStage(media, stage);
        outgoing.cancel();
        const incoming = media.querySelector<HTMLElement>(
          '[data-media-stage]:not([hidden])',
        );
        if (!incoming) return;
        const fade = incoming.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 200,
          easing: 'ease-out',
          fill: 'both',
        });
        stageMotion = fade;
        fade.pause();
        fade.currentTime = 0;
        try {
          await incoming.querySelector('img')?.decode();
        } catch {
          // The browser still provides the image alternative if decoding fails.
        }
        if (stageMotion === fade) fade.play();
      },
      () => {},
    );
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    closeDialog();
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog();
  });
  dialog.addEventListener('close', () => {
    motion?.cancel();
    stageMotion?.cancel();
    motion = stageMotion = undefined;
    delete dialog.dataset['closing'];
    body.replaceChildren();
    dialog.setAttribute('aria-labelledby', 'precios');
    active?.trigger.focus({ preventScroll: true });
    active = undefined;
  });
}
