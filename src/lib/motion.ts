// Frame-rate independent exponential smoothing: lambda is the convergence rate per second.
export function damp(current: number, target: number, lambda: number, dtSeconds: number) {
  const factor = 1 - Math.exp(-lambda * dtSeconds);
  return current + (target - current) * factor;
}

// Clamp delta time so a backgrounded tab or long frame cannot skip the smoothing curve.
export function frameDelta(now: number, last: number) {
  if (last === 0) return 1 / 60;
  return Math.min(0.064, Math.max(0.001, (now - last) / 1000));
}

let finePointerQuery: MediaQueryList | null = null;
let reducedMotionQuery: MediaQueryList | null = null;

// Hover and tilt motion only run on devices with a hover-capable fine pointer.
export function hasFineHoverPointer() {
  finePointerQuery ??= window.matchMedia('(hover: hover) and (pointer: fine)');
  return finePointerQuery.matches;
}

export function prefersReducedMotion() {
  reducedMotionQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)');
  return reducedMotionQuery.matches;
}
