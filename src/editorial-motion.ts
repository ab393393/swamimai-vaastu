import Lenis from 'lenis';

function enableReveals(signal: AbortSignal, revealed: WeakSet<Element>) {
  if (!('IntersectionObserver' in window)) return;
  const lead = 18;
  const initialScroll = scrollY;
  const cards = '.consultation-choice, .scope-entry, .service-tile, .journal-card';
  const candidates = document.querySelectorAll<HTMLElement>(
    `main :is(h2, .meta, .process-step-copy, .process-timeline figure), ${cards}`,
  );
  const pending = [...candidates].filter((element) => {
    if (element.closest(cards) !== null && !element.matches(cards)) return false;
    if (revealed.has(element) || element.closest('form, .editorial-index, :target')) return false;
    if (element.matches(':focus-within')) return false;
    const bounds = element.getBoundingClientRect();
    return bounds.height > 0 && bounds.top >= innerHeight + lead;
  });
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        revealed.add(target);
        target.removeAttribute('data-reveal-pending');
        if (scrollY !== initialScroll) target.setAttribute('data-reveal-entering', '');
        observer.unobserve(target);
      }
    },
    { rootMargin: `0px 0px ${lead}px 0px` },
  );
  for (const element of pending) {
    element.setAttribute('data-reveal-pending', '');
    element.addEventListener(
      'animationend',
      ({ animationName }) => {
        if (animationName === 'editorial-reveal') element.removeAttribute('data-reveal-entering');
      },
      { signal },
    );
    observer.observe(element);
  }
  document.addEventListener(
    'focusin',
    ({ target }) => {
      if (!(target instanceof Element)) return;
      const element = target.closest('[data-reveal-pending], [data-reveal-entering]');
      if (!element) return;
      revealed.add(element);
      element.removeAttribute('data-reveal-entering');
      element.removeAttribute('data-reveal-pending');
      observer.unobserve(element);
    },
    { signal },
  );
  signal.addEventListener('abort', () => {
    observer.disconnect();
    for (const element of pending) {
      element.removeAttribute('data-reveal-entering');
      element.removeAttribute('data-reveal-pending');
    }
  });
}

function enableTicker(signal: AbortSignal) {
  const ticker = document.querySelector('.brand-ticker');
  if (!ticker || !('IntersectionObserver' in window)) return;
  const button = ticker.querySelector('button')!;
  ticker.setAttribute('data-ticker-ready', '');
  button.addEventListener(
    'click',
    () => {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    },
    { signal },
  );
  const observer = new IntersectionObserver(([entry]) => {
    ticker.toggleAttribute('data-in-view', entry.isIntersecting);
  });
  observer.observe(ticker);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    ticker.removeAttribute('data-ticker-ready');
    ticker.removeAttribute('data-in-view');
  });
}

function enableScrollEffects(signal: AbortSignal) {
  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    autoRaf: true,
    syncTouch: false,
    prevent: (element) => element.matches('.gallery-track, select, textarea'),
  });
  const header = document.querySelector('.mast');
  let frame: number | undefined;
  const render = () => {
    frame = undefined;
    header?.toggleAttribute('data-scrolled', scrollY > 16);
  };
  const schedule = () => {
    frame ??= requestAnimationFrame(render);
  };
  const resetInertia = () => {
    if (lenis.isScrolling === 'smooth') lenis.reset();
  };
  window.addEventListener(
    'scroll',
    () => {
      // A native jump can arrive while Lenis is still settling a wheel gesture.
      if (Math.abs(lenis.actualScroll - lenis.animatedScroll) > 2) resetInertia();
      schedule();
    },
    { passive: true, signal },
  );
  window.addEventListener('hashchange', resetInertia, { signal });
  window.addEventListener('pageshow', resetInertia, { signal });
  document.addEventListener('focusin', resetInertia, { signal });
  document.addEventListener(
    'keydown',
    (event) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key))
        resetInertia();
    },
    { signal },
  );
  document.addEventListener(
    'click',
    ({ target }) => {
      if (target instanceof Element && target.closest('a[href]')) resetInertia();
    },
    { capture: true, signal },
  );
  schedule();
  signal.addEventListener('abort', () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
    lenis.destroy();
    header?.removeAttribute('data-scrolled');
  });
}

export function initEditorialMotion(preference: MediaQueryList) {
  let controller: AbortController | undefined;
  const revealed = new WeakSet<Element>();
  const update = () => {
    controller?.abort();
    controller = undefined;
    if (preference.matches) return;
    controller = new AbortController();
    const { signal } = controller;
    enableScrollEffects(signal);
    enableReveals(signal, revealed);
    enableTicker(signal);
  };
  preference.addEventListener('change', update);
  update();
}
