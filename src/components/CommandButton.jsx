import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const APPLE_PLATFORM = /mac|iphone|ipad|ipod/i
const MODIFIERS = new Set(['mod', 'ctrl', 'alt', 'shift'])

const parseShortcut = (shortcut) => {
  const parts = shortcut
    .toLowerCase()
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean)
  const modifiers = parts.filter((part) => MODIFIERS.has(part))
  const key = parts.find((part) => !MODIFIERS.has(part)) ?? 'k'
  return { modifiers, key }
}

const MAC_LABELS = {
  mod: '⌘',
  ctrl: '⌃',
  alt: '⌥',
  shift: '⇧',
}

const PC_LABELS = {
  mod: 'Ctrl',
  ctrl: 'Ctrl',
  alt: 'Alt',
  shift: 'Shift',
}

const ARIA_KEYS = {
  mod: ['Meta', 'Control'],
  ctrl: ['Control', 'Control'],
  alt: ['Alt', 'Alt'],
  shift: ['Shift', 'Shift'],
}

const ariaKey = (key) => {
  if (key === 'enter') return 'Enter'
  if (key === 'space') return 'Space'
  return key.length === 1 ? key.toUpperCase() : key
}

const keyLabel = (key) => {
  if (key === 'enter') return '↵'
  if (key === 'space') return 'Space'
  return key.length === 1 ? key.toUpperCase() : key
}

const isKey = (event, key) => {
  const pressed = (event.key || '').toLowerCase()
  if (key === 'space') return event.code === 'Space'
  return (
    pressed === key ||
    event.code === `Key${key.toUpperCase()}` ||
    event.code === `Digit${key}`
  )
}

const isModifierDown = (modifier, event, isMac) => {
  switch (modifier) {
    case 'mod':
      return isMac ? event.metaKey : event.ctrlKey
    case 'ctrl':
      return event.ctrlKey
    case 'alt':
      return event.altKey
    case 'shift':
      return event.shiftKey
    default:
      return false
  }
}

const matches = (event, { modifiers, key }, isMac) => {
  if (!isKey(event, key)) return false
  const wanted = {
    meta: modifiers.includes('mod') && isMac,
    ctrl: modifiers.includes('ctrl') || (modifiers.includes('mod') && !isMac),
    alt: modifiers.includes('alt'),
    shift: modifiers.includes('shift'),
  }
  return (
    event.metaKey === wanted.meta &&
    event.ctrlKey === wanted.ctrl &&
    event.altKey === wanted.alt &&
    event.shiftKey === wanted.shift
  )
}

const isTyping = (target) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT')

function Keycap({ label, pressed }) {
  return (
    <kbd
      data-pressed={pressed || undefined}
      className={cn(
        'inline-flex h-5 min-w-[20px] items-center justify-center rounded px-1.5 font-mono text-[10px] font-medium leading-none',
        'border border-line/[0.14] bg-surface-2 text-ink-secondary',
        'shadow-[0_2px_0_0_var(--keycap-shadow)] transition-all duration-150',
        'group-active:translate-y-0.5 group-active:shadow-none',
        pressed && 'translate-y-0.5 shadow-none text-primary border-primary/40'
      )}
    >
      {label}
    </kbd>
  )
}

export default function CommandButton({
  className,
  children = 'Command',
  shortcut = 'mod+k',
  global = true,
  onTrigger,
  onClick,
  ...props
}) {
  const buttonRef = useRef(null)
  const [isMac, setIsMac] = useState(true)
  const [platformKnown, setPlatformKnown] = useState(false)
  const [held, setHeld] = useState({ modifiers: [], key: false })

  const parsed = parseShortcut(shortcut)
  const parsedRef = useRef(parsed)
  parsedRef.current = parsed

  useEffect(() => {
    const platform =
      navigator.userAgentData?.platform ?? navigator.platform ?? navigator.userAgent
    setIsMac(APPLE_PLATFORM.test(platform))
    setPlatformKnown(true)
  }, [])

  useEffect(() => {
    if (!global) return undefined

    const sync = (event, isDown) => {
      const { modifiers, key } = parsedRef.current
      const next = {
        modifiers: modifiers.filter((m) => isModifierDown(m, event, isMac)),
        key: isDown && isKey(event, key),
      }
      setHeld((current) =>
        current.key === next.key &&
        current.modifiers.join() === next.modifiers.join()
          ? current
          : next
      )
    }

    const handleKeyDown = (event) => {
      const current = parsedRef.current
      const needsModifier = current.modifiers.some((m) => m !== 'shift')
      if (!needsModifier && isTyping(event.target)) return
      sync(event, true)
      if (!event.repeat && matches(event, current, isMac) && !buttonRef.current?.disabled) {
        event.preventDefault()
        if (onTrigger) {
          onTrigger()
        } else {
          buttonRef.current?.click()
        }
      }
    }

    const handleKeyUp = (event) => sync(event, false)
    const release = () =>
      setHeld((current) =>
        current.key || current.modifiers.length > 0
          ? { modifiers: [], key: false }
          : current
      )

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', release)
    }
  }, [global, isMac, onTrigger])

  const labels = isMac ? MAC_LABELS : PC_LABELS
  const keyshortcuts = [
    ...parsed.modifiers.map((m) => ARIA_KEYS[m][isMac ? 0 : 1]),
    ariaKey(parsed.key),
  ].join('+')

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-keyshortcuts={keyshortcuts}
      onClick={(e) => {
        if (onTrigger) onTrigger()
        if (onClick) onClick(e)
      }}
      className={cn(
        'group inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg py-1 pr-2 pl-3 text-xs font-medium',
        'border border-line/[0.12] bg-surface-1 text-ink-secondary',
        'transition-colors duration-150 hover:border-line/25 hover:text-ink-primary',
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          'flex items-center gap-1 pb-0.5 transition-opacity duration-150',
          !platformKnown && 'opacity-0'
        )}
      >
        {parsed.modifiers.map((modifier) => (
          <Keycap
            key={modifier}
            label={labels[modifier]}
            pressed={held.modifiers.includes(modifier)}
          />
        ))}
        <Keycap label={keyLabel(parsed.key)} pressed={held.key} />
      </span>
    </button>
  )
}
