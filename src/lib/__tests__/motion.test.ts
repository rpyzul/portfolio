import { describe, expect, it } from 'vitest';
import { damp, frameDelta } from '@/lib/motion';

describe('motion helpers', () => {
  it('converges the same amount in 1s of small frames as 1s of large frames', () => {
    const lambda = 6.3;
    let at60 = 0;
    for (let i = 0; i < 60; i += 1) at60 = damp(at60, 100, lambda, 1 / 60);

    let at30 = 0;
    for (let i = 0; i < 30; i += 1) at30 = damp(at30, 100, lambda, 1 / 30);

    expect(at60).toBeCloseTo(100 * (1 - Math.exp(-lambda)), 4);
    expect(at30).toBeCloseTo(at60, 4);
    expect(at60).toBeLessThan(100);
    expect(at60).toBeGreaterThan(0);
  });

  it('clamps delta time so backgrounded tabs cannot skip the curve', () => {
    expect(frameDelta(1000, 0)).toBeCloseTo(1 / 60);
    expect(frameDelta(1016, 1000)).toBeCloseTo(0.016);
    expect(frameDelta(9000, 1000)).toBe(0.064);
    expect(frameDelta(1000.1, 1000)).toBe(0.001);
  });
});
