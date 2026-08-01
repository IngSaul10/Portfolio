/**
 * constants.ts
 * Single source of truth for all hero animation values.
 * Never use magic numbers in other modules — always reference these.
 */

// ── Breakpoints ────────────────────────────────────────────────────────────────
export const DESKTOP_MQ = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

// ── Entrance ───────────────────────────────────────────────────────────────────
export const ENTRANCE_Y         = 80;       // px — start offset
export const ENTRANCE_SCALE     = 0.96;     // initial scale
export const ENTRANCE_DURATION  = 1.2;      // seconds
export const ENTRANCE_EASE      = 'power4.out';

// ── Idle (breathing) ───────────────────────────────────────────────────────────
export const IDLE_SCALE_PEAK    = 1.008;    // extremely subtle
export const IDLE_Y_PEAK        = -3;       // px upward
export const IDLE_BREATHE_DUR   = 7;        // seconds per half-cycle
export const IDLE_ROTATION_PEAK = 0.2;      // degrees
export const IDLE_ROTATION_DUR  = 12;       // seconds per half-cycle
export const IDLE_EASE          = 'sine.inOut';

// ── Blink ──────────────────────────────────────────────────────────────────────
export const BLINK_INTERVAL_MIN = 4;        // seconds
export const BLINK_INTERVAL_MAX = 8;        // seconds
export const BLINK_FADE         = 0.12;     // seconds crossfade in/out
export const BLINK_HOLD         = 0.10;     // seconds eyes-closed duration

// ── Look Around ────────────────────────────────────────────────────────────────
export const LOOK_INTERVAL_MIN  = 25;       // seconds
export const LOOK_INTERVAL_MAX  = 40;       // seconds
export const LOOK_CROSSFADE     = 0.25;     // seconds
export const LOOK_HOLD          = 0.70;     // seconds

// ── Smile ──────────────────────────────────────────────────────────────────────
export const SMILE_INTERVAL_MIN = 40;       // seconds
export const SMILE_INTERVAL_MAX = 60;       // seconds
export const SMILE_CROSSFADE    = 0.35;     // seconds
export const SMILE_HOLD         = 1.0;      // seconds

// ── Greeting ───────────────────────────────────────────────────────────────────
export const GREETING_DELAY     = 0.5;      // seconds after entrance
export const GREETING_STEP      = 0.45;     // seconds per wave step

// ── Parallax ───────────────────────────────────────────────────────────────────
export const PARALLAX_MAX_X     = 14;       // px
export const PARALLAX_MAX_Y     = 8;        // px
export const PARALLAX_MAX_ROT   = 1.0;      // degrees
export const PARALLAX_DAMPING   = 0.8;      // seconds (quickTo duration)
export const PARALLAX_EASE      = 'power3.out';

// ── Interactions ───────────────────────────────────────────────────────────────
export const INTERACT_FADE_IN   = 0.25;     // seconds
export const INTERACT_FADE_OUT  = 0.30;     // seconds
