import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import BackgroundCanvas from './components/BackgroundCanvas'
import CustomCursor from './components/CustomCursor'
import TerminalContainer from './components/TerminalContainer'
import CommandPalette from './components/CommandPalette'
import ScrollIndex from './components/ScrollIndex'

const Projects = lazy(() => import('./components/Projects'))
const Resume = lazy(() => import('./components/Resume'))
const ZhihuPosts = lazy(() => import('./components/ZhihuPosts'))

const STANDALONE_PAGES = {
  projects: '#/projects',
  resume: '#/resume',
  zhihu: '#/zhihu',
}

const PAGE_TITLES = {
  home: 'Shawn Liu — Full-Stack & AI Engineer',
  projects: 'Projects — Shawn Liu',
  resume: 'Resume — Shawn Liu',
  zhihu: 'Zhihu Post Collection — Shawn Liu',
}

const HOME_SECTIONS = ['hero', 'about', 'experience', 'education', 'contact']

const getPageFromHash = () => {
  const { hash } = window.location
  const match = Object.entries(STANDALONE_PAGES).find(([, routeHash]) => hash === routeHash)
  if (match) return match[0]
  if (hash.startsWith('#/')) return 'not-found'
  return 'home'
}

const resolveStandalonePage = (target) => {
  if (!target) return null
  const normalized = target.replace(/^#\/?/, '')
  return STANDALONE_PAGES[normalized] ? normalized : null
}

function PageFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading view"
      className="min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-6xl mx-auto"
    >
      <div className="h-4 w-28 rounded bg-surface-2/80 mb-10 animate-pulse" />
      <div className="h-12 w-72 sm:w-96 rounded-lg bg-surface-2/80 mb-12 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-80 rounded-2xl bg-surface-1/80 border border-line/[0.08]" />
        <div className="h-80 rounded-2xl bg-surface-1/80 border border-line/[0.08]" />
      </div>
    </section>
  )
}

function NotFoundView({ onBack }) {
  const { lang } = useLanguage()
  return (
    <section className="min-h-screen pt-36 pb-24 px-6 md:px-16 max-w-6xl mx-auto flex flex-col items-start justify-center">
      <p className="font-mono text-xs text-primary mb-3">404</p>
      <h1 className="text-3xl sm:text-5xl font-display font-semibold tracking-[-0.03em] mb-4">
        {lang === 'en' ? 'Page not found.' : '未找到该页面'}
      </h1>
      <p className="text-ink-secondary text-base sm:text-lg max-w-lg mb-8">
        {lang === 'en'
          ? 'That route does not exist in this portfolio. Head back to the overview or jump to Projects or Resume from the navigation bar.'
          : '当前访问的页面路径不存在。你可以返回首页，或通过顶部导航前往项目与简历页面。'}
      </p>
      <button
        type="button"
        onClick={onBack}
        className="px-6 py-3 rounded-lg bg-primary text-primary-ink font-medium text-sm hover:bg-primary/90 transition-colors"
      >
        {lang === 'en' ? 'Back to Overview' : '返回首页'}
      </button>
    </section>
  )
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash)
  const [activeSection, setActiveSection] = useState('#hero')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const lenisRef = useRef(null)
  const pendingScrollRef = useRef(null)
  // Remembers where the visitor was on Home so returning from a standalone page resumes there
  const currentPageRef = useRef(currentPage)
  const homeScrollRef = useRef(0)
  const restoreHomeRef = useRef(false)

  const goToPage = useCallback((nextPage) => {
    if (currentPageRef.current === 'home' && nextPage !== 'home') {
      homeScrollRef.current = window.scrollY
    }
    currentPageRef.current = nextPage
    setCurrentPage(nextPage)
  }, [])

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  const scrollToElement = useCallback((el, offset = -96) => {
    if (!el) return
    const lenis = lenisRef.current
    if (lenis) {
      lenis.resize()
      lenis.scrollTo(el, { offset, force: true })
    } else {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const top = Math.max(el.getBoundingClientRect().top + window.scrollY + offset, 0)
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    }
  }, [])

  const scrollToHomeTarget = useCallback((href) => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.resize()
    }

    if (!href || href === '#hero') {
      setActiveSection('#hero')
      if (lenis) {
        lenis.scrollTo(0, { force: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const el = document.querySelector(href)
    if (!el) return

    setActiveSection(href)
    if (lenis) {
      lenis.scrollTo(el, { offset: -72, force: true })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage] || PAGE_TITLES.home
  }, [currentPage])

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const nextPage = getPageFromHash()
      if (nextPage === 'home' && currentPageRef.current !== 'home') {
        const { hash } = window.location
        if (hash && !hash.startsWith('#/') && hash !== '#hero') {
          pendingScrollRef.current = hash
        } else {
          pendingScrollRef.current = null
          restoreHomeRef.current = true
        }
      }
      goToPage(nextPage)
    }

    window.addEventListener('hashchange', syncRouteFromLocation)
    window.addEventListener('popstate', syncRouteFromLocation)
    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation)
      window.removeEventListener('popstate', syncRouteFromLocation)
    }
  }, [goToPage])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    if (currentPage !== 'home') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`)
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    HOME_SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [currentPage])

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.resize()
      }

      if (currentPage === 'home') {
        const pendingTarget = pendingScrollRef.current
        if (pendingTarget) {
          pendingScrollRef.current = null
          restoreHomeRef.current = false
          scrollToHomeTarget(pendingTarget)
        } else if (restoreHomeRef.current) {
          restoreHomeRef.current = false
          const savedY = homeScrollRef.current
          if (lenis) {
            lenis.scrollTo(savedY, { immediate: true, force: true })
          } else {
            window.scrollTo(0, savedY)
          }
        }
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => cancelAnimationFrame(rafId)
  }, [currentPage, scrollToHomeTarget])

  const navigateTo = useCallback(
    (target) => {
      const standalonePage = resolveStandalonePage(target)
      if (standalonePage) {
        pendingScrollRef.current = null
        goToPage(standalonePage)
        const hash = STANDALONE_PAGES[standalonePage]
        if (window.location.hash !== hash) {
          window.location.hash = hash
        }
        return
      }

      const sectionHref = target?.startsWith('#') ? target : '#hero'
      if (currentPageRef.current !== 'home') {
        // "Overview" / "Back to Overview" resumes the saved Home position;
        // an explicit section (e.g. #contact) still jumps to that section.
        if (sectionHref === '#hero') {
          pendingScrollRef.current = null
          restoreHomeRef.current = true
        } else {
          pendingScrollRef.current = sectionHref
          restoreHomeRef.current = false
        }
        window.history.pushState(
          null,
          '',
          sectionHref === '#hero' ? window.location.pathname : sectionHref
        )
        goToPage('home')
      } else {
        scrollToHomeTarget(sectionHref)
      }
    },
    [goToPage, scrollToHomeTarget]
  )

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <div className="bg-background text-ink-primary min-h-screen relative overflow-x-clip font-sans">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-ink focus:font-medium focus:text-sm"
            >
              Skip to content
            </a>

            <CustomCursor />
            <BackgroundCanvas />
            <Navbar
              currentPage={currentPage}
              activeSection={activeSection}
              onNavigate={navigateTo}
              onOpenCommandPalette={() => setPaletteOpen((prev) => !prev)}
            />
            <CommandPalette
              open={paletteOpen}
              onOpenChange={setPaletteOpen}
              onNavigate={navigateTo}
            />
            {currentPage === 'home' && <ScrollIndex onNavigate={navigateTo} />}

            <main id="main-content" className="relative z-10">
              {currentPage === 'projects' ? (
                <Suspense fallback={<PageFallback />}>
                  <Projects
                    onBack={() => navigateTo('#hero')}
                    onNavigate={navigateTo}
                    onScrollTo={scrollToElement}
                  />
                </Suspense>
              ) : currentPage === 'resume' ? (
                <Suspense fallback={<PageFallback />}>
                  <Resume onBack={() => navigateTo('#hero')} />
                </Suspense>
              ) : currentPage === 'zhihu' ? (
                <Suspense fallback={<PageFallback />}>
                  <ZhihuPosts onBack={() => navigateTo('#hero')} />
                </Suspense>
              ) : currentPage === 'not-found' ? (
                <NotFoundView onBack={() => navigateTo('#hero')} />
              ) : (
                <>
                  <Hero onNavigate={navigateTo} />

                  <TerminalContainer onNavigate={navigateTo}>
                    <About />
                    <Experience />
                    <Education />
                  </TerminalContainer>

                  <Contact />
                </>
              )}
            </main>
          </div>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  )
}
