/**
 * scroll.ts
 * Subtle scroll dampening as the hero leaves viewport.
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { parallaxState } from './parallax';
import type { HeroContext } from './types';

gsap.registerPlugin(ScrollTrigger);

let st: ScrollTrigger | null = null;

export function initScroll(ctx: HeroContext): void {
  const section = ctx.wrapper.closest('header');
  if (!section) return;

  // We gently fade out the character and dampen the parallax as we scroll down.
  // We do NOT use pinning or scrubbing on the character transforms, just opacity and the dampener multiplier.
  st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom top',
    onUpdate: (self) => {
      const progress = self.progress; // 0 to 1
      
      // Dampen parallax (1 -> 0)
      parallaxState.dampener = 1 - progress;

      // Gentle fade out
      gsap.set(ctx.wrapper, { opacity: 1 - progress * 1.5 });
    }
  });
}

export function destroyScroll(): void {
  if (st) {
    st.kill();
    st = null;
  }
}
