import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

function MagneticPrimaryButton({ href, onClick, children }) {
  const ref = useRef(null)
  const [finePointer, setFinePointer] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const labelX = useMotionValue(0)
  const labelY = useMotionValue(0)

  const springCfg = { stiffness: 320, damping: 24, mass: 0.4 }
  const sx = useSpring(x, springCfg)
  const sy = useSpring(y, springCfg)
  const slx = useSpring(labelX, springCfg)
  const sly = useSpring(labelY, springCfg)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setFinePointer(mq.matches && !rm.matches)
    sync()
    mq.addEventListener('change', sync)
    rm.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      rm.removeEventListener('change', sync)
    }
  }, [])

  const handlePointerMove = (e) => {
    if (!finePointer || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    const clamp = (v, max) => Math.max(-max, Math.min(max, v))

    x.set(clamp(offsetX * 0.18, 7))
    y.set(clamp(offsetY * 0.18, 7))
    labelX.set(clamp(offsetX * 0.28, 11))
    labelY.set(clamp(offsetY * 0.28, 11))
  }

  const handlePointerLeave = () => {
    x.set(0)
    y.set(0)
    labelX.set(0)
    labelY.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={finePointer ? { x: sx, y: sy } : undefined}
      className="group inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-primary text-primary-ink font-semibold text-sm sm:text-base hover:bg-primary/90 active:scale-[0.98] transition-colors"
    >
      <motion.span
        style={finePointer ? { x: slx, y: sly } : undefined}
        className="inline-flex items-center gap-2.5"
      >
        {children}
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </motion.span>
    </motion.a>
  )
}

export default function Hero({ onNavigate }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  const phrases = [
    `${t('hero-im-a')} ${t('hero-text-1')}`,
    t('hero-text-2'),
    t('hero-text-3'),
  ]

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [phrases.length])

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex flex-col justify-between pt-28 pb-12 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto"
    >
      {/* Hero Atmospheric Photography Backdrop */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 w-full lg:w-3/5 h-screen pointer-events-none -z-10 overflow-hidden opacity-25 lg:opacity-35"
      >
        <img
          src={`${baseUrl}Images/Shanghai_1.jpg`}
          alt=""
          width="1920"
          height="1440"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
      </div>

      <div className="my-auto py-12 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base text-ink-secondary font-medium mb-4"
        >
          {t('hero-hi')}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-display font-semibold leading-[0.98] tracking-[-0.035em] text-ink-primary mb-6"
        >
          {t('hero-name') || 'Shawn Liu'}
        </motion.h1>

        {/* Calm Crossfading Positioning Line */}
        <div className="min-h-[3.5rem] sm:min-h-[2.75rem] flex items-center mb-10 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl md:text-2xl text-ink-secondary font-normal leading-snug"
            >
              {phrases[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Single Primary CTA + Quiet Secondary Link */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-5 sm:gap-7"
        >
          <MagneticPrimaryButton
            href="#/projects"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('projects')
              }
            }}
          >
            {t('hero-view-proj')}
          </MagneticPrimaryButton>

          <a
            href="#contact"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('#contact')
              }
            }}
            className="min-h-[44px] inline-flex items-center px-2 text-sm sm:text-base font-medium text-ink-secondary hover:text-ink-primary underline decoration-white/20 hover:decoration-primary transition-colors"
          >
            {t('hero-contact-me')}
          </a>
        </motion.div>
      </div>

      {/* Grounded Metadata Footer Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-ink-secondary"
      >
        <div className="flex items-center gap-2.5 tabular-nums">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>{t('hero-location')} · 49.2827° N, 123.1207° W</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/s655liu"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] inline-flex items-center gap-2 text-ink-secondary hover:text-primary transition-colors"
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/shawn-liu-399448170/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] inline-flex items-center gap-2 text-ink-secondary hover:text-primary transition-colors"
          >
            <LinkedinIcon size={15} />
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
