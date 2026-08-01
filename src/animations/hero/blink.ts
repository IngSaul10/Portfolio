/**
 * blink.ts
 * Extremely fast random blink.
 */

import { machine } from './stateMachine';
import { crossfadeTo } from './poses';
import type { HeroContext } from './types';
import { BLINK_INTERVAL_MIN, BLINK_INTERVAL_MAX, BLINK_FADE, BLINK_HOLD } from './constants';
import { registerTimer, random } from './timeline';

let stopped = false;

function schedule(ctx: HeroContext): void {
  if (stopped) return;

  const delay = random(BLINK_INTERVAL_MIN, BLINK_INTERVAL_MAX) * 1000;

  registerTimer(() => {
    if (machine.tryEnter('BLINKING')) {
      // master -> blink
      crossfadeTo(ctx, 'blink', BLINK_FADE, () => {
        // hold -> return
        registerTimer(() => {
          crossfadeTo(ctx, 'master', BLINK_FADE, () => {
            machine.exit('BLINKING');
            schedule(ctx);
          });
        }, BLINK_HOLD * 1000);
      });
    } else {
      // Blocked by higher priority state, try again later
      schedule(ctx);
    }
  }, delay);
}

export function initBlink(ctx: HeroContext): void {
  stopped = false;
  schedule(ctx);
}

export function stopBlink(): void {
  stopped = true;
}
