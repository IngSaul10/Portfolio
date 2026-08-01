/**
 * idle.ts
 * Runs permanent, imperceptible breathing/floating on the wrapper.
 * Never modifies the PNGs themselves.
 */

import { gsap } from 'gsap';
import type { HeroContext } from './types';
import {
  IDLE_SCALE_PEAK,
  IDLE_Y_PEAK,
  IDLE_BREATHE_DUR,
  IDLE_ROTATION_PEAK,
  IDLE_ROTATION_DUR,
  IDLE_EASE
} from './constants';
import { registerTween } from './timeline';

let breatheTween: gsap.core.Tween | null = null;
let rotateTween: gsap.core.Tween | null = null;

export function initIdle(ctx: HeroContext): void {
  // Breathing (Scale & Y)
  breatheTween = gsap.to(ctx.wrapper, {
    scale: IDLE_SCALE_PEAK,
    y: IDLE_Y_PEAK,
    duration: IDLE_BREATHE_DUR,
    ease: IDLE_EASE,
    repeat: -1,
    yoyo: true
  });
  registerTween(breatheTween);

  // Micro rotation (different duration so they don't perfectly sync, feeling more organic)
  rotateTween = gsap.fromTo(
    ctx.wrapper,
    { rotation: -IDLE_ROTATION_PEAK },
    {
      rotation: IDLE_ROTATION_PEAK,
      duration: IDLE_ROTATION_DUR,
      ease: IDLE_EASE,
      repeat: -1,
      yoyo: true
    }
  );
  registerTween(rotateTween);
}
