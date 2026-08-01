/**
 * stateMachine.ts
 * Finite state machine for the hero character.
 *
 * Only ONE state can be active at a time.
 * Higher-priority states block lower-priority transitions.
 *
 * Priority (highest → lowest):
 *   INTERACTING > GREETING > BLINKING > LOOKING > SMILING > ENTERING > IDLE
 *
 * Usage:
 *   if (machine.tryEnter('BLINKING')) {
 *     // ... do blink animation ...
 *     machine.exit('BLINKING');
 *   }
 */

import type { HeroState } from './types';

const PRIORITY: Record<HeroState, number> = {
  INTERACTING: 6,
  GREETING:    5,
  BLINKING:    4,
  LOOKING:     3,
  SMILING:     2,
  ENTERING:    1,
  IDLE:        0,
};

class HeroStateMachine {
  private _state: HeroState = 'IDLE';

  /** Current active state. */
  get state(): HeroState {
    return this._state;
  }

  /** Returns true if the current state is one of the given states. */
  is(...states: HeroState[]): boolean {
    return states.includes(this._state);
  }

  /**
   * Attempt to enter a new state.
   * Succeeds only if the new state has >= priority than the current state.
   * Returns true on success, false if blocked.
   */
  tryEnter(next: HeroState): boolean {
    if (PRIORITY[next] < PRIORITY[this._state]) return false;
    this._state = next;
    return true;
  }

  /**
   * Exit a specific state, returning to IDLE.
   * Only exits if we are currently in the specified state.
   */
  exit(from: HeroState): void {
    if (this._state === from) {
      this._state = 'IDLE';
    }
  }

  /** Hard reset — used on destroy. */
  reset(): void {
    this._state = 'IDLE';
  }
}

/** Singleton instance shared across all animation modules. */
export const machine = new HeroStateMachine();
