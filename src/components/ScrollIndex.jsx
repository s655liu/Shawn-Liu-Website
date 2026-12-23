import { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const RAIL_HEIGHT = 220
const OFFSET = 76
const SWELL = 1.65
const REACH = 26
const SNAP = 20
const FLASH_MS = 850

function markTicks(ticks, active) {
  ticks.forEach((tick, i) => {
    if (!tick) return
    let state = 'ahead'
    if (i === active) state = 'current'
    else if (i < active) state = 'passed'

    tick.dataset.state = state
    tick.tabIndex = i === Math.max(active, 0) ? 0 : -1
    if (i === active) {
      tick.setAttribute('aria-current', 'location')
    } else {
      tick.removeAttribute('aria-current')
    }

    const bar = tick.firstElementChild
    if (bar instanceof HTMLElement) {
      if (state === 'current') {
        bar.style.backgroundColor = 'var(--accent-primary)'
      } else if (state === 'passed') {
        bar.style.backgroundColor = 'rgb(var(--fg-primary-rgb) / 0.65)'
      } else {
        bar.style.backgroundColor = 'rgb(var(--border-rgb) / 0.24)'
      }
    }
  })
}

export default function ScrollIndex({ onNavigate }) {
  const { lang, t } = useLanguage()
  const railRef = useRef(null)
  const headRef = useRef(null)
  const labelRef = useRef(null)
  const tickRefs = useRef([])

  const sectionDefs = useMemo(
    () => [
      { id: 'hero', label: t('nav-home') },
      { id: 'about', label: t('about-title') },
      { id: 'experience', label: t('exp-title') },
      { id: 'education', label: t('edu-title') },
      { id: 'contact', label: t('nav-contact') },
    ],
    [t]
  )

  const [measured, setMeasured] = useState([])
  const apiRef = useRef({ jump: () => undefined, show: () => undefined })

  useEffect(() => {
    const rail = railRef.current
    const head = headRef.current
    const label = labelRef.current
    if (!rail || !head || !label) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let list = []
    let maxScroll = 1
    let active = -1
    let raf = 0
    let flashTimer = 0
    let painted = false
    let hover = null
    let drag = null
    const swell = []

    const measure = () => {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      list = sectionDefs
        .map((def, idx) => {
          const el = document.getElementById(def.id)
          if (!el) return null
          const rawTop =
            idx === 0
              ? 0
              : Math.min(
                  Math.max(el.getBoundingClientRect().top + window.scrollY - OFFSET, 0),
                  maxScroll
                )
          const pos = idx === sectionDefs.length - 1
            ? Math.max(rawTop / maxScroll, 0.92)
            : rawTop / maxScroll
          return {
            id: def.id,
            text: def.label,
            at: rawTop,
            pos: Math.min(Math.max(pos, 0), 1),
          }
        })
        .filter(Boolean)

      setMeasured(list.map(({ id, text, pos }) => ({ id, text, pos })))
    }

    const fraction = () => Math.min(Math.max(window.scrollY / maxScroll, 0), 1)

    const nearest = (y) => {
      let best = -1
      let distance = Number.POSITIVE_INFINITY
      list.forEach((s, i) => {
        const d = Math.abs(s.pos * RAIL_HEIGHT - y)
        if (d < distance) {
          distance = d
          best = i
        }
      })
      return { index: best, distance }
    }

    const placeLabel = (index, visible) => {
      const section = list[index]
      if (!section) {
        label.style.opacity = '0'
        return
      }
      if (label.textContent !== section.text) {
        label.textContent = section.text
      }
      label.style.transform = `translate3d(0, ${(section.pos * RAIL_HEIGHT).toFixed(1)}px, 0) translateY(-50%)`
      label.style.opacity = visible ? '1' : '0'
    }

    const current = () => {
      const scroll = window.scrollY + window.innerHeight * 0.25
      let idx = 0
      for (let i = 0; i < list.length; i++) {
        if (list[i].at <= scroll) idx = i
      }
      return idx
    }

    const paint = () => {
      raf = 0
      head.style.transform = `translate3d(0, ${(fraction() * RAIL_HEIGHT).toFixed(1)}px, 0) translateY(-50%)`
      const now = current()
      if (now !== active) {
        active = now
        markTicks(tickRefs.current, active)
        if (painted && hover === null && !drag && active >= 0) {
          placeLabel(active, true)
          window.clearTimeout(flashTimer)
          flashTimer = window.setTimeout(() => {
            if (hover === null && !drag) {
              label.style.opacity = '0'
            }
          }, FLASH_MS)
        }
      }

      let moving = false
      tickRefs.current.forEach((tick, i) => {
        if (!tick) return
        const y = (list[i]?.pos ?? 0) * RAIL_HEIGHT
        const target =
          hover === null || reduceMotion
            ? 1
            : 1 + SWELL * Math.exp(-((hover - y) ** 2) / (2 * REACH * REACH))
        const val = (swell[i] ?? 1) + (target - (swell[i] ?? 1)) * 0.35
        swell[i] = Math.abs(val - target) < 0.005 ? target : val
        if (swell[i] !== target) moving = true

        const bar = tick.firstElementChild
        if (bar instanceof HTMLElement) {
          bar.style.transform = `translateY(-50%) scaleX(${swell[i].toFixed(3)})`
        }
      })

      painted = true
      if (moving) schedule()
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(paint)
    }

    apiRef.current = {
      jump: (index) => {
        const section = list[index]
        if (!section) return
        if (onNavigate) {
          onNavigate(`#${section.id}`)
        } else {
          window.scrollTo({ top: section.at, behavior: reduceMotion ? 'auto' : 'smooth' })
        }
      },
      show: (index) => {
        hover = (list[index]?.pos ?? 0) * RAIL_HEIGHT
        placeLabel(index, true)
        schedule()
      },
    }

    const railY = (event) =>
      Math.min(Math.max(event.clientY - rail.getBoundingClientRect().top, 0), RAIL_HEIGHT)

    const scrub = (y) => {
      window.scrollTo(0, (y / RAIL_HEIGHT) * maxScroll)
    }

    const onDown = (event) => {
      if (drag || event.button !== 0) return
      event.preventDefault()
      rail.setPointerCapture(event.pointerId)
      const y = railY(event)
      drag = { id: event.pointerId, moved: false, y, t: event.timeStamp, v: 0 }
      hover = y
      placeLabel(nearest(y).index, true)
      schedule()
    }

    const onMove = (event) => {
      const y = railY(event)
      if (drag && event.pointerId === drag.id) {
        const dt = Math.max(event.timeStamp - drag.t, 1)
        drag.v = drag.v * 0.4 + ((y - drag.y) / dt) * 0.6
        if (Math.abs(y - drag.y) > 3) drag.moved = true
        drag.y = y
        drag.t = event.timeStamp
        if (drag.moved) scrub(y)
      } else if (event.pointerType !== 'mouse') {
        return
      }
      hover = y
      placeLabel(nearest(y).index, true)
      schedule()
    }

    const onUp = (event) => {
      if (!drag || event.pointerId !== drag.id) return
      const { moved, y, v } = drag
      drag = null
      if (event.pointerType !== 'mouse') {
        hover = null
        placeLabel(-1, false)
      }
      const projected = moved ? y + v * 110 : y
      const hit = nearest(projected)
      if (hit.index >= 0 && (!moved || hit.distance < SNAP)) {
        apiRef.current.jump(hit.index)
      }
      schedule()
    }

    const onLeave = () => {
      if (drag) return
      hover = null
      placeLabel(-1, false)
      schedule()
    }

    measure()
    paint()

    const ro = new ResizeObserver(() => {
      measure()
      schedule()
    })
    ro.observe(document.body)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    rail.addEventListener('pointerdown', onDown)
    rail.addEventListener('pointermove', onMove)
    rail.addEventListener('pointerup', onUp)
    rail.addEventListener('pointercancel', onUp)
    rail.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(flashTimer)
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      rail.removeEventListener('pointerdown', onDown)
      rail.removeEventListener('pointermove', onMove)
      rail.removeEventListener('pointerup', onUp)
      rail.removeEventListener('pointercancel', onUp)
      rail.removeEventListener('pointerleave', onLeave)
    }
  }, [lang, onNavigate, sectionDefs])

  const onTickKey = (index, event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const next = Math.min(
      Math.max(index + (event.key === 'ArrowDown' ? 1 : -1), 0),
      measured.length - 1
    )
    tickRefs.current[next]?.focus()
    apiRef.current.jump(next)
  }

  return (
    <nav
      aria-label={lang === 'en' ? 'Page sections' : '页面章节'}
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 w-10 justify-end"
    >
      <div
        ref={railRef}
        style={{ height: RAIL_HEIGHT }}
        className="relative w-full cursor-pointer touch-none select-none"
      >
        {/* Subtle vertical guide track */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[1px] bg-line/[0.12]"
        />

        {measured.map((section, index) => (
          <button
            key={section.id}
            ref={(el) => {
              tickRefs.current[index] = el
            }}
            type="button"
            aria-label={section.text}
            data-state="ahead"
            tabIndex={index === 0 ? 0 : -1}
            style={{ top: `${(section.pos * 100).toFixed(2)}%` }}
            onFocus={() => apiRef.current.show(index)}
            onBlur={() => labelRef.current?.style.setProperty('opacity', '0')}
            onKeyDown={(e) => onTickKey(index, e)}
            onClick={(e) => {
              if (e.detail === 0) apiRef.current.jump(index)
            }}
            className="absolute right-0 h-5 w-4 -translate-y-1/2 rounded-sm outline-none"
          >
            <span
              style={{ transform: 'translateY(-50%) scaleX(1)' }}
              className="absolute top-1/2 right-0 h-[1.5px] w-3.5 origin-right rounded-full bg-line/25 transition-colors duration-200"
            />
          </button>
        ))}

        {/* Live scroll playhead */}
        <span
          ref={headRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[2px] w-5 rounded-full bg-primary will-change-transform"
        />

        {/* Floating Section Label */}
        <span
          ref={labelRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-8 whitespace-nowrap rounded-lg border border-line/[0.12] bg-surface-1/95 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-ink-primary opacity-0 shadow-surface transition-opacity duration-150"
        />
      </div>
    </nav>
  )
}
