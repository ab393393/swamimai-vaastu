import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initConsultationGallery(section: HTMLElement, desktop: MediaQueryList) {
  const panel = section.querySelector<HTMLElement>('.consultation-index')!;
  const viewport = panel.querySelector<HTMLElement>('.consultation-gallery')!;
  const heading = panel.querySelector('.consultation-index-heading')!;
  const header = document.querySelector('.mast-inner');
  const travel = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const topInset = () => Math.max(12, (header?.getBoundingClientRect().bottom ?? 0) + 16);
  let trigger: ScrollTrigger | undefined;
  let frame: number | undefined;
  let ready = false;

  gsap.registerPlugin(ScrollTrigger);

  const clear = () => {
    trigger?.kill();
    trigger = undefined;
    section.removeAttribute('data-scroll-gallery');
    viewport.scrollLeft = 0;
  };
  const position = (scroll: ScrollTrigger) => {
    viewport.scrollLeft = travel() * scroll.progress;
  };
  const measure = () => {
    frame = undefined;
    if (!desktop.matches || !section.isConnected) {
      clear();
      return;
    }
    section.setAttribute('data-scroll-gallery', '');
    const distance = travel();
    if (
      distance <= 1 ||
      topInset() + Math.max(panel.offsetHeight, panel.scrollHeight) + 16 > innerHeight
    ) {
      clear();
      return;
    }
    if (trigger) {
      trigger.refresh();
      return;
    }
    trigger = ScrollTrigger.create({
      trigger: panel,
      pin: panel,
      start: () => `top ${Math.round(topInset())}px`,
      end: () => `+=${travel()}`,
      onUpdate: position,
      onRefresh: position,
    });
  };
  const schedule = () => {
    if (!ready || frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(measure);
    });
  };

  viewport.addEventListener('focusin', (event) => {
    const link = event.target;
    if (!trigger || !(link instanceof HTMLElement) || !link.matches(':focus-visible')) return;
    const card = link.closest('.consultation-choice');
    if (!card) return;
    const visible = viewport.getBoundingClientRect();
    const tile = card.getBoundingClientRect();
    if (tile.left >= visible.left - 1 && tile.right <= visible.right + 1) return;
    const distance = travel();
    if (!distance) return;
    const offset = Math.max(0, Math.min(distance, viewport.scrollLeft + tile.left - visible.left));
    viewport.scrollLeft = offset;
    if (trigger.isActive)
      trigger.scroll(trigger.start + ((trigger.end - trigger.start) * offset) / distance);
  });

  desktop.addEventListener('change', () => {
    if (desktop.matches) schedule();
    else clear();
  });
  window.addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) {
    let width: number | undefined;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === viewport) {
          const measured = Math.round(entry.contentRect.width);
          if (measured === width) continue;
          width = measured;
        }
        schedule();
      }
    });
    observer.observe(viewport);
    observer.observe(heading);
    if (header) observer.observe(header);
  }
  // This page is prerendered, so wait for fonts and layout frames in the browser entry.
  void document.fonts.ready.then(() => {
    ready = true;
    schedule();
  });
}
