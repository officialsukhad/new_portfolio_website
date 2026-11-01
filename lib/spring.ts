/**
 * A tiny damped-spring animator (mass = 1). It only runs requestAnimationFrame while something is
 * actually moving, then goes fully idle. Replaces a ~40 kB animation library for two effects.
 */
export function createSpring(
  stiffness: number,
  damping: number,
  start: number[],
  apply: (x: number[], v: number[]) => void,
) {
  const x = [...start], v = start.map(() => 0), target = [...start];
  let raf = 0, last = 0;

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const steps = Math.max(1, Math.ceil(dt * 120)), h = dt / steps;
    for (let s = 0; s < steps; s++) {
      for (let i = 0; i < x.length; i++) {
        v[i] += (-stiffness * (x[i] - target[i]) - damping * v[i]) * h;
        x[i] += v[i] * h;
      }
    }
    const settled = x.every((xi, i) => Math.abs(xi - target[i]) < 0.05 && Math.abs(v[i]) < 0.05);
    if (settled) { x.forEach((_, i) => { x[i] = target[i]; v[i] = 0; }); raf = 0; }
    apply(x, v);
    if (!settled) raf = requestAnimationFrame(tick);
  };

  return {
    to(next: number[]) {
      next.forEach((n, i) => (target[i] = n));
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    jump(next: number[]) {
      cancelAnimationFrame(raf); raf = 0;
      next.forEach((n, i) => { x[i] = target[i] = n; v[i] = 0; });
      apply(x, v);
    },
    stop() { cancelAnimationFrame(raf); raf = 0; },
  };
}
