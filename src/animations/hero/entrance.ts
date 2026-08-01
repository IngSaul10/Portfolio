/**
 * entrance.ts
 * Handles the one-time entrance animation.
 */

import { gsap } from 'gsap';
import type { HeroContext } from './types';
import { machine } from './stateMachine';
import { ENTRANCE_Y, ENTRANCE_SCALE, ENTRANCE_DURATION, ENTRANCE_EASE } from './constants';
import { registerTween } from './timeline';

export function playEntrance(ctx: HeroContext): Promise<void> {
  return new Promise(resolve => {
    if (!machine.tryEnter('ENTERING')) {
      resolve();
      return;
    }

    gsap.set(ctx.wrapper, {
      autoAlpha: 0,
      y: ENTRANCE_Y,
      scale: ENTRANCE_SCALE
    });

    const tween = gsap.to(ctx.wrapper, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: ENTRANCE_DURATION,
      ease: ENTRANCE_EASE,
      onComplete: () => {
        machine.exit('ENTERING');
        resolve();
      }
    });

    registerTween(tween);
  });
}
