import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar({ currentPage = 'home', onNavigate }) {
  const { lang, t, toggleLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const moreRef = useRef(null);

  const navLinks = [
    { key: 'nav-home', href: '#hero', target: '#hero' },
    { key: 'nav-about', href: '#about', target: '#about' },
    { key: 'nav-exp', href: '#experience', target: '#experience' },
    { key: 'nav-edu', href: '#education', target: '#education' },
    { key: 'nav-projects', href: '#/projects', target: 'projects' },
    { key: 'nav-resume', href: '#/resume', target: 'resume' },
    { key: 'nav-contact', href: '#contact', target: '#contact' },
  ]

  const moreLinks = [
    { key: 'nav-zhihu', href: '#/zhihu', target: 'zhihu' },
  ]

  const isMoreActive = moreLinks.some((item) => item.target === currentPage);

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    setIsOpen(false);
    setMoreOpen(false);
    if (onNavigate) {
      onNavigate(target);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setMoreOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 w-full z-[60] px-6 md:px-10 py-5 flex justify-between items-center backdrop-blur-md bg-black/30 border-b border-white/5"
      >
        <div className="text-2xl font-bold font-heading tracking-tighter mix-blend-difference shrink-0">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="inline-block hover:text-primary hover:drop-shadow-[0_0_10px_rgba(100,255,218,0.6)] transition-all duration-300"
          >
            SL
          </a>
        </div>

        {/* Default Top Navigation (Desktop) */}
        <div
          onMouseLeave={() => setMoreOpen(false)}
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = link.target === currentPage;
            return (
              <a
                key={link.key}
                href={link.href}
                onMouseEnter={() => setMoreOpen(false)}
                onClick={(e) => handleLinkClick(e, link.target)}
                className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-slate-300 hover:text-primary'
                }`}
              >
                {t(link.key)}
              </a>
            );
          })}

          {/* More Dropdown */}
          <div
            ref={moreRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((prev) => !prev)}
              className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors duration-200 flex items-center gap-1.5 ${
                moreOpen || isMoreActive
                  ? 'text-primary'
                  : 'text-slate-300 hover:text-primary'
              }`}
            >
              <span>{t('nav-more')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-full pt-2 min-w-[240px] z-[70]"
                >
                  <div className="bg-[#0a0a0c]/95 backdrop-blur-2xl border border-white/10 rounded-xl p-2 shadow-2xl shadow-black/70">
                    {moreLinks.map((item) => {
                      const active = currentPage === item.target;
                      return (
                        <a
                          key={item.key}
                          role="menuitem"
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.target)}
                          className={`group flex items-center justify-between px-4 py-3 rounded-lg text-xs font-mono uppercase tracking-[0.15em] transition-all ${
                            active
                              ? 'bg-primary/15 text-primary border border-primary/30'
                              : 'text-slate-300 hover:bg-primary/10 hover:text-primary border border-transparent'
                          }`}
                        >
                          <span>{t(item.key)}</span>
                          <span className="text-primary/60 group-hover:translate-x-1 group-hover:text-primary transition-all">
                            →
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <button 
            onClick={toggleLang}
            className="px-4 py-1 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            {lang === 'en' ? 'EN / 中' : '中 / EN'}
          </button>

          {/* Mobile/Tablet Side Drawer Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="lg:hidden relative z-[70] flex flex-col gap-1.5 items-end group"
          >
            <motion.span 
              animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-8 h-[2px] bg-white group-hover:bg-primary transition-colors"
            />
            <motion.span 
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-[2px] bg-white group-hover:bg-primary transition-colors"
            />
            <motion.span 
              animate={isOpen ? { rotate: -45, y: -8, width: 32 } : { rotate: 0, y: 0, width: 16 }}
              className="h-[2px] bg-white group-hover:bg-primary transition-colors"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click-outside backdrop leaving the page visible */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-0 z-[54] bg-black/40 backdrop-blur-[2px]"
            />

            {/* Partial right-hand side drawer (Mobile/Tablet) */}
            <motion.aside
              aria-label="Navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed top-0 right-0 z-[55] h-screen w-72 max-w-[80vw] sm:w-80 bg-[#0a0a0c]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl shadow-black/60 flex flex-col justify-between pt-28 pb-8 px-6 sm:px-8 overflow-y-auto"
            >
              <nav className="flex flex-col gap-4 sm:gap-5 text-left">
                {navLinks.map((link, i) => {
                  const isActive = link.target === currentPage;
                  return (
                    <motion.a
                      key={link.key}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                      onClick={(e) => handleLinkClick(e, link.target)}
                      className={`group flex items-baseline gap-3 py-1 text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight transition-colors ${
                        isActive ? 'text-primary' : 'hover:text-primary'
                      }`}
                    >
                      <span className="text-[11px] font-mono text-primary/60 group-hover:text-primary transition-colors">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        {t(link.key)}
                      </span>
                    </motion.a>
                  );
                })}

                {/* Mobile More Dropdown */}
                <div className="pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setMobileMoreOpen((prev) => !prev)}
                    aria-expanded={mobileMoreOpen}
                    className={`w-full flex items-center justify-between py-1 text-xl sm:text-2xl font-heading font-bold uppercase tracking-tight transition-colors ${
                      isMoreActive ? 'text-primary' : 'hover:text-primary'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[11px] font-mono text-primary/60">
                        {String(navLinks.length + 1).padStart(2, '0')}
                      </span>
                      <span>{t('nav-more')}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary/80 transition-transform duration-200 ${
                        mobileMoreOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileMoreOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-7 pt-3 flex flex-col gap-3"
                      >
                        {moreLinks.map((item) => {
                          const active = currentPage === item.target;
                          return (
                            <a
                              key={item.key}
                              href={item.href}
                              onClick={(e) => handleLinkClick(e, item.target)}
                              className={`text-sm font-mono uppercase tracking-[0.15em] transition-colors ${
                                active ? 'text-primary' : 'text-slate-300 hover:text-primary'
                              }`}
                            >
                              {t(item.key)}
                            </a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-10 pt-6 border-t border-white/10"
              >
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Based in Vancouver, BC // Open for Work
                </div>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
