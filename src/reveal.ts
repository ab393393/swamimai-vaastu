export function reveal(elements: NodeListOf<Element>, reducedMotion: MediaQueryList) {
  if (reducedMotion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const active = new Set<Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const animation = target.animate(
          [
            { opacity: 0.7, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 430, delay: Math.min(order++ * 55, 110), easing: 'cubic-bezier(.2,.65,.3,1)' },
        );
        active.add(animation);
        void animation.finished.then(
          () => active.delete(animation),
          () => active.delete(animation),
        );
      }
    },
    { threshold: 0.2 },
  );
  elements.forEach((element) => {
    if (element.getBoundingClientRect().top >= innerHeight) observer.observe(element);
  });
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    observer.disconnect();
    active.forEach((animation) => animation.cancel());
  });
}
