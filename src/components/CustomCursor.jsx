import { useEffect, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'motion/react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 280, mass: 0.4 }
  const springX = useSpring(cursorX, springConfig)
  const springY = useSpring(cursorY, springConfig)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateAvailability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }

    updateAvailability()
    finePointer.addEventListener('change', updateAvailability)
    reducedMotion.addEventListener('change', updateAvailability)

    return () => {
      finePointer.removeEventListener('change', updateAvailability)
      reducedMotion.removeEventListener('change', updateAvailability)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const moveCursor = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)

      const target = e.target
      if (target instanceof Element) {
        const interactive = Boolean(target.closest('a, button, input, [role="menuitem"]'))
        setIsInteractive(interactive)
      }
    }

    const hideCursor = () => setIsVisible(false)

    window.addEventListener('pointermove', moveCursor, { passive: true })
    document.addEventListener('mouseleave', hideCursor)
    return () => {
      window.removeEventListener('pointermove', moveCursor)
      document.removeEventListener('mouseleave', hideCursor)
    }
  }, [cursorX, cursorY, enabled, isVisible])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-5 h-5 border border-primary/45 rounded-full z-[9998] pointer-events-none"
      animate={{
        scale: isInteractive ? 1.65 : 1,
        opacity: isVisible ? (isInteractive ? 0.85 : 0.45) : 0,
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    />
  )
}
