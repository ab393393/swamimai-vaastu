// Palette defaults come from the hero's scoped CSS tokens. Sizes and distances are CSS pixels.
export const auraSettings = {
  palette: {
    symbol: '--aura-symbol',
    glow: '--aura-glow',
    sparkle: '--aura-spark',
    rose: '--aura-rose',
  },
  symbolSize: [18, 46],
  floatSpeed: 0.29,
  rotation: 0.085,
  radius: 165,
  attraction: 9,
  glow: 0.75,
  particleDensity: 36,
  sparkleDensity: 0.12,
  lifetimeMs: [400, 900],
  emissionRate: 25,
  layers: [0.3, 0.65, 1],
  dpr: 1.75,
  mobile: { breakpoint: 760, dpr: 1.35, particleDensity: 20, radius: 124, sizeScale: 0.75 },
};

export function mountCosmicAura(root: HTMLElement, settings = auraSettings) {
  const hero = root.parentElement!;
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  const toggle = hero.querySelector<HTMLButtonElement>('.aura-toggle')!;
  if (!ctx || !window.IntersectionObserver || !window.ResizeObserver) return;
  const stop = new AbortController();
  const listener = { signal: stop.signal, passive: true };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const styles = getComputedStyle(root);
  const colour = (value: string) =>
    value.startsWith('--') ? styles.getPropertyValue(value).trim() : value;
  const palette = {
    symbol: colour(settings.palette.symbol),
    glow: colour(settings.palette.glow),
    sparkle: colour(settings.palette.sparkle),
    rose: colour(settings.palette.rose),
  };
  const symbols = Array.from(root.querySelectorAll<HTMLElement>('.aura-glyphs i'), (node, i) => ({
    node,
    text: node.textContent!,
    depth: settings.layers[Number(node.dataset.depth)],
    phase: i * 2.39996,
    speed: 0.73 + ((i * 31) % 43) / 55,
    x: 0,
    y: 0,
    size: 0,
    heat: 0,
    dx: 0,
    dy: 0,
  }));
  const pool = Array.from({ length: settings.particleDensity }, () => ({
    age: 1,
    life: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    size: 0,
    star: false,
    bright: 0,
  }));
  let width = 0,
    height = 0,
    top = 0,
    left = 0,
    small = false,
    frame = 0,
    previous = 0,
    time = 0,
    slow = 0;
  let visible = false,
    paused = false,
    suspended = false,
    active = false,
    px = 0,
    py = 0,
    pathLength = 0;
  let tokens = 1,
    lastEmission = 0,
    next = 0;
  function place() {
    const rect = root.getBoundingClientRect();
    top = rect.top;
    left = rect.left;
  }
  function resize() {
    width = root.clientWidth;
    height = root.clientHeight;
    small = width <= settings.mobile.breakpoint;
    const ratio = Math.min(
      devicePixelRatio || 1,
      small ? settings.mobile.dpr : settings.dpr,
      2400 / Math.max(width, height, 1),
    );
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (const s of symbols) {
      s.x = s.node.offsetLeft;
      s.y = s.node.offsetTop;
      s.size =
        (settings.symbolSize[0] + (settings.symbolSize[1] - settings.symbolSize[0]) * s.depth) *
        (small ? settings.mobile.sizeScale : 1);
    }
    place();
  }
  const running = () => visible && !paused && !suspended && !document.hidden && !motion.matches;
  function move(clientX: number, clientY: number) {
    if (!running()) return;
    const x = clientX - left,
      y = clientY - top;
    if (x < 0 || x > width || y < 0 || y > height) {
      active = false;
      return;
    }
    const distance = active ? Math.hypot(x - px, y - py) : 0;
    const now = performance.now();
    tokens = Math.min(
      3,
      tokens + ((now - lastEmission) / 1000) * settings.emissionRate * (slow > 26 ? 0.5 : 1),
    );
    lastEmission = now;
    pathLength += Math.min(distance, 80);
    const count = Math.min(Math.floor(tokens), Math.floor(pathLength / 8));
    for (let i = 0; i < count; i++) {
      const limit = Math.min(pool.length, small ? settings.mobile.particleDensity : pool.length);
      const p = pool[next++ % limit];
      const along = (i + Math.random()) / count;
      p.x = px + (x - px) * along + (Math.random() - 0.5) * 6;
      p.y = py + (y - py) * along + (Math.random() - 0.5) * 6;
      p.age = 0;
      p.life =
        (settings.lifetimeMs[0] + Math.random() * (settings.lifetimeMs[1] - settings.lifetimeMs[0])) /
        1000;
      p.vx = (Math.random() - 0.5) * 9;
      p.vy = -3 - Math.random() * 7;
      p.star = Math.random() < settings.sparkleDensity;
      p.size = p.star ? 2.5 + Math.random() * 1.5 : 0.65 + Math.random() * 1.2;
      p.bright = 0.4 + Math.random() * 0.5;
    }
    tokens -= count;
    pathLength %= 8;
    active = true;
    px = x;
    py = y;
  }
  function release() {
    active = false;
    pathLength = 0;
  }
  function draw(now: number) {
    frame = 0;
    if (!running()) return;
    const elapsed = previous ? now - previous : 16.7;
    slow += 0.04 * (Math.min(elapsed, 100) - slow);
    const dt = Math.min(0.05, elapsed / 1000);
    previous = now;
    time += dt * settings.floatSpeed;
    const c = ctx!;
    c.clearRect(0, 0, width, height);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const ease = 1 - Math.exp(-dt * 7);
    const fade = 1 - 0.65 * Math.min(1, Math.max(0, -top / height));
    for (const s of symbols) {
      const a = time * s.speed + s.phase;
      const x = s.x + (Math.sin(a) * 8 + Math.sin(0.63 * a + s.phase) * 4) * s.depth;
      const y = s.y + (Math.cos(0.79 * a) * 9 + Math.sin(0.51 * a) * 5) * s.depth;
      const radius = small ? settings.mobile.radius : settings.radius;
      const influence = active ? Math.max(0, 1 - Math.hypot(px - x, py - y) / radius) ** 2 : 0;
      s.heat += (influence - s.heat) * ease;
      s.dx += (((px - x) / radius) * influence * settings.attraction * 3 * s.depth - s.dx) * ease;
      s.dy += (((py - y) / radius) * influence * settings.attraction * 3 * s.depth - s.dy) * ease;
      c.save();
      c.translate(x + s.dx, y + s.dy);
      c.rotate(settings.rotation * (Math.sin(a * 0.61) + Math.cos(s.phase)));
      const scale = 1 + 0.018 * Math.sin(a * 0.73) + s.heat * 0.08;
      c.scale(scale, scale);
      c.font = '500 ' + s.size + 'px "Cormorant Garamond", Georgia, serif';
      c.globalAlpha = (0.22 + 0.41 * s.depth) * fade;
      c.fillStyle = palette.symbol;
      c.fillText(s.text, 0, 0);
      if (s.heat > 0.008) {
        c.globalAlpha = s.heat * fade;
        c.fillStyle = palette.glow;
        c.shadowColor = palette.glow;
        c.shadowBlur = 12 * s.heat * settings.glow;
        c.fillText(s.text, 0, 0);
      }
      c.restore();
    }
    for (const p of pool) {
      if (p.age >= p.life) continue;
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const remaining = Math.max(0, 1 - p.age / p.life),
        r = p.size * (0.3 + 0.7 * remaining);
      c.globalAlpha = p.bright * remaining * fade;
      c.fillStyle = p.star ? palette.sparkle : palette.rose;
      c.beginPath();
      if (p.star) {
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI) / 4,
            radius = i % 2 ? r * 0.25 : r;
          c.lineTo(p.x + Math.cos(angle) * radius, p.y + Math.sin(angle) * radius);
        }
        c.closePath();
      } else c.arc(p.x, p.y, r, 0, 2 * Math.PI);
      c.fill();
    }
    c.globalAlpha = 1;
    root.toggleAttribute('data-drawing', true);
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    toggle.hidden = motion.matches;
    if (running()) {
      if (!frame) frame = requestAnimationFrame(draw);
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    release();
    root.removeAttribute('data-drawing');
    ctx!.clearRect(0, 0, width, height);
    for (const p of pool) p.age = p.life;
    for (const s of symbols) {
      s.heat = 0;
      s.dx = 0;
      s.dy = 0;
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const resizer = new ResizeObserver(resize);
  resize();
  resizer.observe(root);
  observer.observe(root);
  window.addEventListener('scroll', place, listener);
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'touch') move(e.clientX, e.clientY);
    },
    listener,
  );
  hero.addEventListener('pointerleave', release, listener);
  hero.addEventListener('pointercancel', release, listener);
  hero.addEventListener(
    'pointerup',
    (e) => {
      if (e.pointerType !== 'mouse') release();
    },
    listener,
  );
  const touch = (e: TouchEvent) => {
    if (e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY);
    else release();
  };
  hero.addEventListener('touchstart', touch, listener);
  hero.addEventListener('touchmove', touch, listener);
  hero.addEventListener('touchend', release, listener);
  hero.addEventListener('touchcancel', release, listener);
  window.addEventListener('blur', release, listener);
  toggle.addEventListener(
    'click',
    () => {
      paused = !paused;
      toggle.setAttribute('aria-label', paused ? 'Resume background motion' : 'Pause background motion');
      toggle.title = toggle.getAttribute('aria-label')!;
      toggle.toggleAttribute('data-paused', paused);
      sync();
    },
    listener,
  );
  motion.addEventListener('change', sync, listener);
  document.addEventListener('visibilitychange', sync, listener);
  window.addEventListener(
    'pageshow',
    () => {
      suspended = false;
      sync();
    },
    listener,
  );
  function dispose() {
    suspended = true;
    sync();
    stop.abort();
    observer.disconnect();
    resizer.disconnect();
    toggle.hidden = true;
  }
  window.addEventListener(
    'pagehide',
    (e) => {
      if (e.persisted) {
        suspended = true;
        sync();
      } else dispose();
    },
    listener,
  );
  return dispose;
}
