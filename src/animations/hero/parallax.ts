/**
 * parallax.ts
 * Inertia-based mouse parallax.
 */

import { gsap } from 'gsap';
import type { HeroContext } from './types';
import { PARALLAX_MAX_X, PARALLAX_MAX_Y, PARALLAX_MAX_ROT, PARALLAX_DAMPING, PARALLAX_EASE } from './constants';

type QuickTo = ReturnType<typeof gsap.quickTo>;

let xTo: QuickTo | null = null;
let yTo: QuickTo | null = null;
let rotTo: QuickTo | null = null;
let handler: ((e: MouseEvent) => void) | null = null;

/**
 * Expose a dampener multiplier that the scroll module can modify
 * as the hero leaves the viewport.
 */
export const parallaxState = {
  dampener: 1
};

export function initParallax(ctx: HeroContext): void {
  const section = ctx.wrapper.closest('header') as HTMLElement;
  if (!section) return;

  xTo = gsap.quickTo(ctx.wrapper, 'x', { duration: PARALLAX_DAMPING, ease: PARALLAX_EASE });
  yTo = gsap.quickTo(ctx.wrapper, 'y', { duration: PARALLAX_DAMPING, ease: PARALLAX_EASE });
  rotTo = gsap.quickTo(ctx.wrapper, 'rotationY', { duration: PARALLAX_DAMPING, ease: PARALLAX_EASE });

  handler = (e: MouseEvent) => {
    const rect = section.getBoundingClientRect();
    
    // Bounds check
    if (e.clientY < rect.top || e.clientY > rect.bottom || e.clientX < rect.left || e.clientX > rect.right) {
      return;
    }

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    xTo!(nx * PARALLAX_MAX_X * parallaxState.dampener);
    yTo!(ny * PARALLAX_MAX_Y * parallaxState.dampener);
    rotTo!(nx * PARALLAX_MAX_ROT * parallaxState.dampener);
  };

  window.addEventListener('mousemove', handler, { passive: true });
}

export function destroyParallax(ctx: HeroContext): void {
  if (handler) {
    window.removeEventListener('mousemove', handler);
    handler = null;
  }
  if (xTo || yTo || rotTo) {
    gsap.to(ctx.wrapper, { x: 0, y: 0, rotationY: 0, duration: 0.5 });
  }
}
