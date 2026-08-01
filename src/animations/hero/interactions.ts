/**
 * interactions.ts
 * Hover states for buttons.
 */

import { machine } from './stateMachine';
import { crossfadeTo } from './poses';
import type { HeroContext, PoseId } from './types';
import { INTERACT_FADE_IN, INTERACT_FADE_OUT } from './constants';

interface Entry {
  el: Element;
  enter: EventListener;
  leave: EventListener;
}

const listeners: Entry[] = [];

function attach(selector: string, pose: PoseId, ctx: HeroContext): void {
  const elements = document.querySelectorAll(selector);

  elements.forEach(el => {
    let enterTimeout: ReturnType<typeof setTimeout> | null = null;

    const enter = () => {
      // Debounce: wait 150ms before reacting to hover
      enterTimeout = setTimeout(() => {
        if (machine.tryEnter('INTERACTING')) {
          crossfadeTo(ctx, pose, INTERACT_FADE_IN);
        }
      }, 150);
    };

    const leave = () => {
      if (enterTimeout) {
        clearTimeout(enterTimeout);
        enterTimeout = null;
      }
      
      // Only transition back if we were actually in the INTERACTING state
      if (machine.is('INTERACTING')) {
        crossfadeTo(ctx, 'master', INTERACT_FADE_OUT, () => {
          machine.exit('INTERACTING');
        });
      }
    };

    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    listeners.push({ el, enter, leave });
  });
}

export function initInteractions(ctx: HeroContext): void {
  attach('.btn-primary', 'smile', ctx);
  attach('.btn:not(.btn-primary)', 'look_left', ctx);
  attach('.btn-circle', 'look_left', ctx);
  attach('.scroll__down-btn', 'look_down', ctx);
}

export function destroyInteractions(): void {
  listeners.forEach(({ el, enter, leave }) => {
    el.removeEventListener('mouseenter', enter);
    el.removeEventListener('mouseleave', leave);
  });
  listeners.length = 0;
}
