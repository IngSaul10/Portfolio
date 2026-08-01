/**
 * timeline.ts
 * Central registry for all GSAP timelines and timers.
 * Prevents memory leaks by ensuring everything can be killed.
 */

import { gsap } from 'gsap';

const activeTweens = new Set<gsap.core.Tween>();
const activeTimers = new Set<ReturnType<typeof setTimeout>>();

export function registerTween(tween: gsap.core.Tween): gsap.core.Tween {
  activeTweens.add(tween);
  const origOnComplete = tween.eventCallback('onComplete');
  tween.eventCallback('onComplete', (...args: any[]) => {
    activeTweens.delete(tween);
    if (origOnComplete) origOnComplete.apply(tween, args);
  });
  return tween;
}

export function registerTimer(callback: () => void, delayMs: number): ReturnType<typeof setTimeout> {
  const timer = setTimeout(() => {
    activeTimers.delete(timer);
    callback();
  }, delayMs);
  activeTimers.add(timer);
  return timer;
}

export function killAllTimelines(): void {
  activeTweens.forEach(t => t.kill());
  activeTweens.clear();

  activeTimers.forEach(t => clearTimeout(t));
  activeTimers.clear();
}

/** Random float between min and max */
export function random(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
