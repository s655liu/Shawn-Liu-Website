import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import BackgroundCanvas from './components/BackgroundCanvas'
import CustomCursor from './components/CustomCursor'
import TerminalContainer from './components/TerminalContainer'
import Resume from './components/Resume'
import ZhihuPosts from './components/ZhihuPosts'

const getPageFromHash = () => {
  if (window.location.hash === '#/projects') return 'projects'
  if (window.location.hash === '#/resume') return 'resume'
  if (window.location.hash === '#/zhihu') return 'zhihu'
  return 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash)
  const [scrollDebug, setScrollDebug] = useState({ y: 0, pct: 0 })
  const lenisRef = useRef(null)
  const pendingScrollRef = useRef(null)

  const scrollToHomeTarget = useCallback((href) => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.resize()
    }

    if (!href || href === '#hero') {
      if (lenis) {
        lenis.scrollTo(0, { force: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    const el = document.querySelector(href)
    if (!el) return

    if (lenis) {
      lenis.scrollTo(el, { force: true })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash()
      if (nextPage === 'home' && window.location.hash && !window.location.hash.startsWith('#/')) {
        pendingScrollRef.current = window.location.hash
      }
      setCurrentPage(nextPage)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    })
    lenisRef.current = lenis

    const updateScrollDebug = () => {
      if (!import.meta.env.DEV) return
      const y = Math.round(window.scrollY)
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0
      setScrollDebug({ y, pct: Number(pct.toFixed(1)) })
    }

    if (import.meta.env.DEV) {
      updateScrollDebug()
      lenis.on('scroll', updateScrollDebug)
      window.addEventListener('scroll', updateScrollDebug, { passive: true })
      window.addEventListener('resize', updateScrollDebug)
    }

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      if (import.meta.env.DEV) {
        window.removeEventListener('scroll', updateScrollDebug)
        window.removeEventListener('resize', updateScrollDebug)
      }
      lenisRef.current = null
      lenis.destroy()
    }
  }, [])

  // Recalculate Lenis scroll dimensions whenever switching pages and execute any pending section scroll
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
          scrollToHomeTarget(pendingTarget)
        }
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true })
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => cancelAnimationFrame(rafId)
  }, [currentPage, scrollToHomeTarget])

  const navigateTo = useCallback((target) => {
    if (target === 'projects' || target === '#/projects' || target === '#projects') {
      pendingScrollRef.current = null
      if (window.location.hash !== '#/projects') {
        window.location.hash = '#/projects'
      }
      setCurrentPage('projects')
      return
    }

    if (target === 'resume' || target === '#/resume' || target === '#resume') {
      pendingScrollRef.current = null
      if (window.location.hash !== '#/resume') {
        window.location.hash = '#/resume'
      }
      setCurrentPage('resume')
      return
    }

    if (target === 'zhihu' || target === '#/zhihu' || target === '#zhihu') {
      pendingScrollRef.current = null
      if (window.location.hash !== '#/zhihu') {
        window.location.hash = '#/zhihu'
      }
      setCurrentPage('zhihu')
      return
    }

    const sectionHref = target?.startsWith('#') ? target : '#hero'
    const wasOnOtherPage = currentPage !== 'home'

    if (wasOnOtherPage) {
      pendingScrollRef.current = sectionHref
      window.history.pushState(null, '', sectionHref === '#hero' ? window.location.pathname : sectionHref)
      setCurrentPage('home')
    } else {
      scrollToHomeTarget(sectionHref)
    }
  }, [currentPage, scrollToHomeTarget])

  return (
    <LanguageProvider>
      <div className="bg-[#0a0a0c] text-white min-h-screen selection:bg-primary/30 selection:text-primary relative overflow-x-hidden">
        
        {/* Cinematic Texture Overlay */}
        <div className="fixed inset-0 z-50 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150"></div>
        
        {/* Interactive Components */}
        <CustomCursor />
        <BackgroundCanvas />
        <Navbar currentPage={currentPage} onNavigate={navigateTo} />
        
        <main className="relative z-10 font-inter">
          {currentPage === 'projects' ? (
            <Projects onBack={() => navigateTo('#hero')} />
          ) : currentPage === 'resume' ? (
            <Resume onBack={() => navigateTo('#hero')} />
          ) : currentPage === 'zhihu' ? (
            <ZhihuPosts onBack={() => navigateTo('#hero')} />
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

        {/* Dev-only Scroll Debug Readout */}
        {import.meta.env.DEV && (
          <div className="fixed bottom-4 left-4 z-[80] pointer-events-none bg-black/80 border border-primary/40 px-3 py-1.5 rounded font-mono text-xs text-primary backdrop-blur-md">
            SCROLL: {scrollDebug.y}px ({scrollDebug.pct}%)
          </div>
        )}
      </div>
    </LanguageProvider>
  )
}
