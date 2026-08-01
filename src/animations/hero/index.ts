/**
 * index.ts
 * Main orchestrator for the hero character animation.
 */

import { gsap } from 'gsap';
import { DESKTOP_MQ } from './constants';
import type { HeroContext, PoseId, PoseElements } from './types';
import { setPose } from './poses';
import { playEntrance } from './entrance';
import { initIdle } from './idle';
import { initBlink } from './blink';
// Removed initLookAround and initSmile as per user request to only blink/breathe when idle.
import { initGreeting } from './greeting';
import { initParallax } from './parallax';
import { initInteractions } from './interactions';
import { initScroll } from './scroll';
import { destroyAll } from './cleanup';

const POSES: PoseId[] = [
  'master', 'blink', 'smile', 'look_left', 'look_right', 'look_down',
  'wave_start', 'wave_middle', 'wave_end'
];

function buildContext(): HeroContext | null {
  const wrapper = document.getElementById('hero-character-wrapper');
  if (!wrapper) return null;

  const poses: Partial<PoseElements> = {};
  for (const id of POSES) {
    const el = document.getElementById(`hero-pose-${id}`) as HTMLImageElement;
    if (!el) return null;
    poses[id] = el;
  }

  return {
    wrapper,
    poses: poses as PoseElements
  };
}

export function initHeroAnimation(): void {
  const ctx = buildContext();
  if (!ctx) return;

  // Initialize display state immediately to avoid flashes
  setPose(ctx, 'master');

  let mm = gsap.matchMedia();

  mm.add(DESKTOP_MQ, () => {
    // 1. Entrance sequence
    playEntrance(ctx).then(() => {
      // 2. Start asynchronous, independent systems
      initIdle(ctx);
      initBlink(ctx);
      initGreeting(ctx);
    });

    // 3. Start instantaneous interaction systems
    initParallax(ctx);
    initInteractions(ctx);
    initScroll(ctx);

    return () => destroyAll(ctx);
  });

  // Astro View Transitions cleanup
  document.addEventListener('astro:before-swap', () => {
    mm.kill();
    destroyAll(ctx);
  }, { once: true });
}
