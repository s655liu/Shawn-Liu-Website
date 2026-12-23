import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Search } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import CommandButton from './CommandButton'

export default function Navbar({
  currentPage = 'home',
  activeSection = '#hero',
  onNavigate,
  onOpenCommandPalette,
}) {
  const { lang, t, toggleLang } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const menuWrapRef = useRef(null)

  // 5 clean top-level destinations (intra-page sections scrub via ScrollIndex & Cmd+K)
  const navLinks = [
    { key: 'nav-overview', href: '#hero', target: '#hero' },
    { key: 'nav-projects', href: '#/projects', target: 'projects' },
    { key: 'nav-resume', href: '#/resume', target: 'resume' },
    { key: 'nav-zhihu-short', href: '#/zhihu', target: 'zhihu', titleKey: 'nav-zhihu' },
    { key: 'nav-contact', href: '#contact', target: '#contact' },
  ]

  // Compact mobile quick-jump chips for Overview sub-sections
  const overviewSections = [
    { key: 'nav-about', href: '#about', target: '#about' },
    { key: 'nav-exp', href: '#experience', target: '#experience' },
    { key: 'nav-edu', href: '#education', target: '#education' },
  ]

  const isLinkActive = (target) => {
    if (target === '#hero') {
      return currentPage === 'home' && activeSection !== '#contact'
    }
    if (target === '#contact') {
      return currentPage === 'home' && activeSection === '#contact'
    }
    return currentPage === target
  }

  const handleLinkClick = (e, target) => {
    e.preventDefault()
    setIsOpen(false)
    if (onNavigate) {
      onNavigate(target)
    }
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    const handleClickOutside = (event) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-[60] backdrop-blur-xl bg-background/75 border-b border-line/[0.08]">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 h-16 flex justify-between items-center"
      >
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="inline-flex items-center gap-2.5 text-ink-primary hover:text-primary transition-colors duration-200 shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-surface-1 border border-line/[0.12] font-display text-base leading-none">
            SL
          </span>
          <span className="hidden sm:inline font-display text-[17px] leading-none text-ink-primary">
            {lang === 'en' ? 'Shawn Liu' : '刘上达'}
          </span>
        </a>

        {/* Desktop 5-Item Navigation with Tab Pill Glide */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-surface-1/75 border border-line/[0.08]">
          {navLinks.map((link) => {
            const active = isLinkActive(link.target)
            return (
              <a
                key={link.key}
                href={link.href}
                title={link.titleKey ? t(link.titleKey) : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.target)}
                className={`relative px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-200 ${
                  active ? 'text-ink-primary' : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-surface-2 border border-line/[0.12] -z-10"
                  />
                )}
                <span>{t(link.key)}</span>
              </a>
            )
          })}
        </div>

        <div ref={menuWrapRef} className="relative flex items-center gap-2 shrink-0">
          {onOpenCommandPalette && (
            <>
              <CommandButton
                shortcut="mod+k"
                global={true}
                onTrigger={onOpenCommandPalette}
                aria-label={lang === 'en' ? 'Open command palette' : '打开命令面板'}
                className="hidden lg:inline-flex"
              >
                <Search className="w-3.5 h-3.5 text-ink-muted" />
                <span>{lang === 'en' ? 'Search' : '搜索'}</span>
              </CommandButton>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label={lang === 'en' ? 'Open command palette' : '打开命令面板'}
                className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-surface-1 border border-line/[0.12] flex items-center justify-center text-ink-secondary hover:text-ink-primary hover:border-line/25 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Chinese' : 'Switch language to English'}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-surface-1 border border-line/[0.12] text-xs font-mono text-ink-secondary hover:text-ink-primary hover:border-line/25 transition-colors"
          >
            {lang === 'en' ? 'EN / 中文' : '中文 / EN'}
          </button>

          {/* Mobile Origin-Aware Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            className="md:hidden relative z-[70] w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-surface-1 border border-line/[0.12] flex flex-col gap-1.5 items-center justify-center group"
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="w-4 h-[1.5px] bg-ink-primary group-hover:bg-primary transition-colors"
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
              className="w-4 h-[1.5px] bg-ink-primary group-hover:bg-primary transition-colors"
            />
          </button>

          {/* Origin-Aware Mobile Navigation Popover */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="mobile-nav-menu"
                role="menu"
                aria-label="Mobile navigation menu"
                style={{ transformOrigin: 'top right' }}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden fixed right-4 left-4 sm:left-auto sm:right-8 sm:w-72 top-[4.5rem] z-[65] rounded-2xl bg-surface-1/98 backdrop-blur-2xl border border-line/[0.12] shadow-elevated p-3"
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const active = isLinkActive(link.target)
                    return (
                      <a
                        key={link.key}
                        role="menuitem"
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.target)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xl font-display transition-colors ${
                          active
                            ? 'bg-surface-2 text-primary'
                            : 'text-ink-primary hover:bg-surface-2/60 hover:text-primary'
                        }`}
                      >
                        <span>{link.titleKey ? t(link.titleKey) : t(link.key)}</span>
                        {active && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                        )}
                      </a>
                    )
                  })}
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-line/[0.08] px-1">
                  <div className="text-[11px] font-mono text-ink-muted mb-2 px-2">
                    {lang === 'en' ? 'On Overview' : '首页章节'}
                  </div>
                  <div className="flex flex-wrap gap-1.5 px-1">
                    {overviewSections.map((sec) => {
                      const secActive = currentPage === 'home' && activeSection === sec.target
                      return (
                        <a
                          key={sec.key}
                          href={sec.href}
                          onClick={(e) => handleLinkClick(e, sec.target)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                            secActive
                              ? 'bg-primary/12 border-primary/40 text-primary'
                              : 'bg-surface-2/70 border-line/[0.08] text-ink-secondary hover:text-ink-primary'
                          }`}
                        >
                          {t(sec.key)}
                        </a>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  )
}
