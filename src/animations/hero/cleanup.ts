/**
 * cleanup.ts
 * Centralized teardown.
 */

import { killAllTimelines } from './timeline';
import { stopBlink } from './blink';
import { resetGreeting } from './greeting';
import { destroyParallax } from './parallax';
import { destroyInteractions } from './interactions';
import { destroyScroll } from './scroll';
import { machine } from './stateMachine';
import { resetActivePose } from './poses';
import type { HeroContext } from './types';

export function destroyAll(ctx: HeroContext): void {
  killAllTimelines();
  stopBlink();
  resetGreeting();
  destroyParallax(ctx);
  destroyInteractions();
  destroyScroll();
  machine.reset();
  resetActivePose();
}
