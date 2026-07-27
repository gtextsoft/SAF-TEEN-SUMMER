import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '@/lib/motion'

/**
 * Scroll-triggered entrance wrapper. Defaults to a subtle fade-up, but accepts
 * any variant object. Motion is suppressed automatically for users with
 * `prefers-reduced-motion` (see the base layer in index.css).
 */
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className,
  as = 'div',
  ...props
}) {
  const MotionTag = motion[as] ?? motion.div

  // Bake the delay into the variant rather than passing a `transition` prop —
  // a prop-level transition and a variant-level one override each other, so
  // one of duration/ease or delay would silently be dropped.
  const resolved = useMemo(() => {
    if (!delay) return variants
    return {
      ...variants,
      show: {
        ...variants.show,
        transition: { ...variants.show?.transition, delay },
      },
    }
  }, [variants, delay])

  return (
    <MotionTag
      className={className}
      variants={resolved}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      {...props}
    >
      {children}
    </MotionTag>
  )
}
