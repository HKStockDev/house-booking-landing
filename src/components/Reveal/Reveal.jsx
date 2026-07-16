import { motion, useReducedMotion } from 'framer-motion'

const DIRECTIONS = {
  up: { y: 28, x: 0 },
  down: { y: -28, x: 0 },
  left: { y: 0, x: 28 },
  right: { y: 0, x: -28 },
  none: { y: 0, x: 0 },
}

/**
 * Scroll-triggered fade + slide reveal. Wraps any element (default `div`)
 * and animates it into view once when it enters the viewport.
 */
function Reveal({
  as = 'div',
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance,
  once = true,
  amount = 0.2,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div
  const offset = DIRECTIONS[direction] ?? DIRECTIONS.up
  const scale = distance ? distance / 28 : 1

  if (prefersReducedMotion) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, x: offset.x * scale, y: offset.y * scale }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export default Reveal
