/**
 * Shared Framer Motion variants.
 *
 * Every scroll-triggered element uses `viewportConfig`, which sets
 * `once: false` so elements re-animate when you scroll back up rather than
 * staying frozen after their first pass.
 */

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/** Used by the experience timeline, which enters from the rail side. */
export const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/** Parent wrapper for groups of cards or list items. */
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/** The timeline rail draws itself downward. */
export const drawRail = {
  hidden: { scaleY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const popIn = {
  hidden: { scale: 0 },
  visible: { scale: 1, transition: { duration: 0.35, ease: 'easeOut', delay: 0.15 } },
};

/* ---------- Hero, driven by `animate` rather than `whileInView` ---------- */

export const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export const heroWord = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export const viewportConfig = { once: false, amount: 0.15 };
