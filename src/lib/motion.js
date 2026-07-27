/**
 * Shared Framer Motion variants.
 *
 * Everything here is intentionally small and reusable — prefer composing these
 * over writing one-off `initial`/`animate` objects inside components, so the
 * whole site moves with one rhythm.
 */

const EASE = [0.16, 1, 0.3, 1] // --ease-out-expo

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
}

/**
 * Put on a parent to cascade children that use `fadeUp` / `fadeIn`.
 * @param {number} stagger seconds between each child
 */
export const staggerContainer = (stagger = 0.08, delay = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

/** Standard viewport config: animate once, slightly before fully in view. */
export const viewportOnce = { once: true, margin: '-80px' }
