/**
 * greeting.ts
 * One-time greeting wave.
 */

import { machine } from './stateMachine';
import { crossfadeTo } from './poses';
import type { HeroContext } from './types';
import { GREETING_DELAY, GREETING_STEP } from './constants';
import { registerTimer } from './timeline';

let hasPlayed = false;

export function initGreeting(ctx: HeroContext): void {
  if (hasPlayed) return;

  registerTimer(() => {
    if (machine.tryEnter('GREETING')) {
      hasPlayed = true;

      const hold = GREETING_STEP;
      const fade = 0.1; // Very fast fade to prevent ghosting
      
      crossfadeTo(ctx, 'wave_start', fade, () => {
        registerTimer(() => {
          crossfadeTo(ctx, 'wave_middle', fade, () => {
            registerTimer(() => {
              crossfadeTo(ctx, 'wave_end', fade, () => {
                registerTimer(() => {
                  crossfadeTo(ctx, 'master', fade, () => {
                    machine.exit('GREETING');
                  });
                }, hold * 1000);
              });
            }, hold * 1000);
          });
        }, hold * 1000);
      });
    } else {
      // If blocked (e.g. user already interacting), we retry after a short delay
      initGreeting(ctx);
    }
  }, GREETING_DELAY * 1000);
}

export function resetGreeting(): void {
  hasPlayed = false;
}
