/**
 * types.ts
 * Shared TypeScript interfaces and types for all hero animation modules.
 */

/** All valid pose IDs matching DOM element IDs (hero-pose-{id}). */
export type PoseId =
  | 'master'
  | 'blink'
  | 'smile'
  | 'look_left'
  | 'look_right'
  | 'look_down'
  | 'wave_start'
  | 'wave_middle'
  | 'wave_end';

/** Every pose element keyed by PoseId. */
export type PoseElements = Record<PoseId, HTMLImageElement>;

/**
 * Hero finite state machine states.
 * Only one state is active at any moment.
 * Higher-priority states override lower ones.
 */
export type HeroState =
  | 'ENTERING'
  | 'IDLE'
  | 'BLINKING'
  | 'LOOKING'
  | 'SMILING'
  | 'GREETING'
  | 'INTERACTING';

/**
 * Shared context passed to every module on init.
 * Modules that mutate state should do so only via the state machine.
 */
export interface HeroContext {
  /** Outer wrapper element — receives idle + parallax transforms. */
  wrapper: HTMLElement;
  /** Map of all pose image elements. */
  poses: PoseElements;
}
