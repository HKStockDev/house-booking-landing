import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts up from 0 to `to` once the element scrolls into view.
 * `formatter` receives the current integer value and returns display text.
 */
function AnimatedCounter({ to, duration = 1.6, formatter = (n) => n }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.6 })
  const prefersReducedMotion = useReducedMotion()
  const [value, setValue] = useState(prefersReducedMotion ? to : 0)

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return

    let frame
    let start = null

    const step = (timestamp) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * to))
      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isInView, to, duration, prefersReducedMotion])

  return <span ref={ref}>{formatter(value)}</span>
}

export default AnimatedCounter
