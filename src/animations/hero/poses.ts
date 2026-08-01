/**
 * poses.ts
 * Low-level crossfade utility for switching between pose image layers.
 * Uses GSAP autoAlpha so hidden images get visibility:hidden (zero GPU cost).
 *
 * All callers are responsible for state machine coordination.
 * This module is pure animation — no state management.
 */

import { gsap } from 'gsap';
import type { HeroContext, PoseId } from './types';

/** Currently rendered pose (tracks which img is visible). */
let _activePose: PoseId = 'master';

/** Get the currently visible pose. */
export function getActivePose(): PoseId {
  return _activePose;
}

/**
 * Instantly set a pose (no animation — used for initialization).
 */
export function setPose(ctx: HeroContext, target: PoseId): void {
  // Hide all
  (Object.keys(ctx.poses) as PoseId[]).forEach(id => {
    gsap.set(ctx.poses[id], { autoAlpha: id === target ? 1 : 0 });
  });
  _activePose = target;
}

/**
 * Crossfade from the current pose to target.
 * @param ctx       - Hero context with pose elements.
 * @param target    - Pose to transition into.
 * @param duration  - Crossfade duration in seconds.
 * @param onDone    - Callback when the transition completes.
 * @returns The GSAP timeline for this crossfade.
 */
export function crossfadeTo(
  ctx: HeroContext,
  target: PoseId,
  duration: number,
  onDone?: () => void
): gsap.core.Timeline {
  const fromEl = ctx.poses[_activePose];
  const toEl   = ctx.poses[target];

  const prev = _activePose;
  _activePose = target;

  const tl = gsap.timeline({ onComplete: onDone });

  if (prev !== target) {
    tl.to(toEl,   { autoAlpha: 1, duration, ease: 'power2.inOut' }, 0);
    tl.to(fromEl, { autoAlpha: 0, duration, ease: 'power2.inOut' }, 0);
  } else {
    onDone?.();
  }

  return tl;
}

/** Reset tracked active pose without animation (used on destroy). */
export function resetActivePose(): void {
  _activePose = 'master';
}
