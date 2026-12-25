import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Mail,
  Maximize2,
  Network,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects, projectSections } from '../projects'
import ProjectArchitecture from './ProjectArchitecture'

const getLocalized = (value, lang) => {
  if (!value) return ''
  return typeof value === 'object' ? value[lang] || value.en || value.cn || '' : value
}

const getProjectTitle = (project, lang) =>
  lang === 'cn' && project.titleCn ? project.titleCn : project.title

const getProjectNavTitle = (project, lang) =>
  getLocalized(project.navTitle, lang) || getProjectTitle(project, lang)

function ProjectMedia({ project, baseUrl, lang, t, eager, onInspect }) {
  const title = getProjectTitle(project, lang)
  const alt = getLocalized(project.imageAlt, lang) || title
  const isLightTone = project.tone === 'light'
  const isContain = project.fit === 'contain'

  return (
    <div className="p-2 sm:p-2.5 bg-background/85">
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`${t('proj-zoom-label')} ${title}`}
        className="group/media relative block w-full aspect-video rounded-xl overflow-hidden border border-line/[0.10] bg-background text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img
          src={`${baseUrl}${project.image}`}
          alt={alt}
          width={project.width}
          height={project.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full ${
            isContain ? 'object-contain' : 'object-cover'
          } ${
            isLightTone ? 'brightness-[0.95] contrast-[1.02]' : ''
          } transition-transform duration-300 group-hover/media:scale-[1.01] motion-reduce:transition-none motion-reduce:transform-none`}
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-2 p-2 sm:px-3 sm:py-1 rounded-lg bg-background/85 backdrop-blur-md border border-line/[0.16] text-xs font-mono text-ink-primary opacity-85 sm:opacity-0 sm:group-hover/media:opacity-100 sm:group-focus-visible/media:opacity-100 transition-opacity duration-200 shadow-surface"
        >
          <Maximize2 className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="hidden sm:inline">{t('proj-zoom-hint')}</span>
        </span>
      </button>
    </div>
  )
}

function ImageLightbox({ project, baseUrl, lang, t, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    const previousFocus = document.activeElement
    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus())

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', onKeyDown)
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
    }
  }, [project, onClose])

  const title = project ? getProjectTitle(project, lang) : ''
  const scope = project ? getLocalized(project.scope, lang) : ''
  const alt = project ? getLocalized(project.imageAlt, lang) || title : ''

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            key="lightbox-frame"
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-6xl rounded-2xl bg-surface-1 border border-line/[0.14] shadow-elevated overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-line/[0.08] bg-surface-2/70">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-primary truncate">{title}</p>
                {scope && (
                  <p className="text-xs font-mono text-ink-secondary truncate">{scope}</p>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t('proj-lightbox-close')}
                className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] inline-flex items-center justify-center rounded-lg bg-surface-1 border border-line/[0.12] text-ink-secondary hover:text-ink-primary hover:border-line/25 transition-colors shrink-0"
              >
                <X aria-hidden="true" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 sm:p-4 bg-background flex items-center justify-center max-h-[82vh] overflow-auto">
              <img
                src={`${baseUrl}${project.image}`}
                alt={alt}
                width={project.width}
                height={project.height}
                className="max-w-full max-h-[76vh] w-auto h-auto rounded-lg object-contain border border-line/[0.08]"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}

function ProjectActions({ project, lang, t, isArchOpen, onToggleArch }) {
  const title = getProjectTitle(project, lang)
  const suffix = t('proj-new-tab')
  const liveLabel = getLocalized(project.liveLabel, lang) || t('proj-live-default')
  const sourceLabel = t('proj-source')
  const archLabel = t('proj-arch')
  const archVerb = isArchOpen ? t('proj-arch-hide') : t('proj-arch-show')

  return (
    <div className="pt-4 border-t border-line/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      {project.architecture && (
        <button
          type="button"
          aria-expanded={isArchOpen}
          aria-controls={`arch-${project.id}`}
          aria-label={`${archVerb} ${title}`}
          onClick={onToggleArch}
          className={`min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-2 rounded-lg border text-xs font-mono transition-colors ${
            isArchOpen
              ? 'bg-surface-2 border-line/25 text-ink-primary'
              : 'bg-surface-2/60 border-line/[0.10] text-ink-secondary hover:text-ink-primary hover:border-line/20'
          }`}
        >
          <Network aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
          <span>{archLabel}</span>
          <ChevronDown
            aria-hidden="true"
            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
              isArchOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      )}

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${sourceLabel}: ${title}${suffix}`}
          className={`group/link flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-2 rounded-lg border text-xs font-mono transition-colors ${
            project.liveUrl
              ? 'px-3 py-2 bg-surface-2/80 border-line/[0.12] text-ink-primary hover:border-line/25'
              : 'px-4 py-2 bg-surface-2 border-primary/35 text-primary hover:bg-primary/12 hover:border-primary/55'
          }`}
        >
          <span>{sourceLabel}</span>
          <ArrowUpRight
            aria-hidden="true"
            className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
          />
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${liveLabel}: ${title}${suffix}`}
            className="group/live flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-ink font-semibold text-xs font-mono hover:bg-primary/90 transition-colors"
          >
            <span>{liveLabel}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </a>
        )}
      </div>
    </div>
  )
}

function ProjectSidepanel({ activeId, lang, t, onJump }) {
  const [expandedSections, setExpandedSections] = useState({})

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }))
  }

  return (
    <aside className="hidden lg:block w-56 xl:w-60 shrink-0">
      <nav
        aria-label={t('proj-nav-label')}
        className="sticky top-28 rounded-2xl bg-surface-1/80 border border-line/[0.08] p-4 shadow-surface"
      >
        <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-line/[0.08]">
          <span className="font-mono text-xs text-ink-primary">{t('proj-nav-heading')}</span>
          <span className="font-mono text-xs tabular-nums text-ink-secondary">
            {projects.length}
          </span>
        </div>

        <div className="space-y-1.5">
          {projectSections.map((section) => {
            const items = projects.filter((item) => item.category === section.id)
            if (items.length === 0) return null

            const isExpanded = Boolean(expandedSections[section.id])
            const hasActive = items.some((item) => item.id === activeId)
            const panelId = `proj-nav-section-${section.id}`

            return (
              <div key={section.id}>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleSection(section.id)}
                  className={`w-full min-h-[36px] px-2.5 py-2 rounded-lg border text-left font-mono text-xs flex items-center justify-between gap-2 transition-colors ${
                    hasActive && !isExpanded
                      ? 'bg-surface-2/80 border-line/[0.14] text-ink-primary'
                      : isExpanded
                        ? 'bg-surface-2/40 border-line/[0.08] text-ink-primary'
                        : 'bg-transparent border-transparent text-ink-secondary hover:text-ink-primary hover:bg-surface-2/50'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                        hasActive ? 'bg-primary' : 'bg-line/20'
                      }`}
                    />
                    <span className="truncate">{t(section.titleKey)}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 shrink-0 text-ink-secondary">
                    <span className="tabular-nums">{items.length}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.ul
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                      className="list-none pl-3 ml-3 mt-1 mb-1.5 border-l border-line/[0.08] space-y-1"
                    >
                      {items.map((project) => {
                        const isActive = activeId === project.id
                        return (
                          <li key={project.id}>
                            <button
                              type="button"
                              onClick={() => onJump(`project-${project.id}`, project.id)}
                              aria-current={isActive ? 'location' : undefined}
                              className={`w-full min-h-[36px] px-2.5 py-2 rounded-lg border text-left text-xs font-sans flex items-center gap-2 transition-colors ${
                                isActive
                                  ? 'bg-surface-2 border-line/[0.14] text-ink-primary'
                                  : 'bg-transparent border-transparent text-ink-secondary hover:text-ink-primary hover:bg-surface-2/50'
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                  isActive ? 'bg-primary' : 'bg-line/20'
                                }`}
                              />
                              <span className="truncate">{getProjectNavTitle(project, lang)}</span>
                            </button>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}

export default function Projects({ onBack, onNavigate }) {
  const { lang, t } = useLanguage()
  const [expandedArch, setExpandedArch] = useState({})
  const [lightboxProject, setLightboxProject] = useState(null)
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id || '')

  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  const toggleArch = (id) => {
    setExpandedArch((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const jumpToElement = useCallback((elementId, projectId) => {
    if (projectId) setActiveProjectId(projectId)
    const el = document.getElementById(elementId)
    if (!el) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 96, 0)
    window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' })
  }, [])

  useEffect(() => {
    let rafId = 0

    const syncActive = () => {
      rafId = 0
      const thresholdY = Math.max(window.innerHeight * 0.35, 220)
      let currentId = projects[0]?.id || ''

      for (const project of projects) {
        const el = document.getElementById(`project-${project.id}`)
        if (!el) continue
        if (el.getBoundingClientRect().top <= thresholdY) {
          currentId = project.id
        }
      }

      setActiveProjectId((prev) => (prev === currentId ? prev : currentId))
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncActive)
    }

    syncActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  let cardRenderIndex = 0

  return (
    <section
      id="projects"
      className="min-h-screen pt-28 pb-24 px-5 sm:px-8 md:px-12 xl:px-16 max-w-7xl mx-auto"
    >
      {onBack && (
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] sm:min-h-[40px] inline-flex items-center gap-2 text-xs font-mono text-ink-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft aria-hidden="true" className="w-4 h-4 shrink-0" />
            <span>{t('proj-back')}</span>
          </button>
        </div>
      )}

      <header className="mb-10 lg:mb-14">
        <h1 className="text-4xl sm:text-5xl font-display text-ink-primary mb-3">
          {t('proj-title')}
        </h1>
        <p className="text-ink-secondary text-base max-w-[65ch] leading-relaxed">
          {t('proj-subtitle')}
        </p>

        {/* Compact Horizontal Quick-Jump Strip on Mobile / Tablet */}
        <nav
          aria-label={t('proj-nav-label')}
          className="lg:hidden mt-6 -mx-5 px-5 sm:-mx-8 sm:px-8 overflow-x-auto"
        >
          <div className="inline-flex items-center gap-2 pb-1">
            {projects.map((project) => {
              const isActive = activeProjectId === project.id
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => jumpToElement(`project-${project.id}`, project.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-mono whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-surface-2 border-primary/40 text-ink-primary'
                      : 'bg-surface-1/90 border-line/[0.10] text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  {getProjectNavTitle(project, lang)}
                </button>
              )
            })}
          </div>
        </nav>
      </header>

      <div className="flex flex-col lg:flex-row items-start gap-8 xl:gap-10">
        <ProjectSidepanel
          activeId={activeProjectId}
          lang={lang}
          t={t}
          onJump={jumpToElement}
        />

        <div className="min-w-0 flex-1 w-full">
          <div className="space-y-16">
            {projectSections.map((section, sectionIdx) => {
              const items = projects.filter((item) => item.category === section.id)
              if (items.length === 0) return null

              const isGrid = section.layout === 'grid'
              const anyGridArchOpen =
                isGrid && items.some((item) => Boolean(expandedArch[item.id]))

              return (
                <div
                  key={section.id}
                  id={`projects-${section.id}`}
                  className={`scroll-mt-28 ${
                    sectionIdx > 0 ? 'pt-12 border-t border-line/[0.08]' : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
                    <h2 className="text-2xl sm:text-3xl font-display text-ink-primary">
                      {t(section.titleKey)}
                    </h2>
                    <p className="text-sm text-ink-secondary">{t(section.descKey)}</p>
                  </div>

                  {isGrid ? (
                    <div
                      className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 ${
                        anyGridArchOpen ? 'items-start' : 'items-stretch'
                      }`}
                    >
                      {items.map((project) => {
                        const currentIdx = cardRenderIndex++
                        const title = getProjectTitle(project, lang)
                        const scope = getLocalized(project.scope, lang)
                        const description = getLocalized(project.desc, lang)
                        const primaryUrl = project.liveUrl || project.link
                        const isArchOpen = Boolean(expandedArch[project.id])

                        return (
                          <motion.article
                            key={project.id}
                            id={`project-${project.id}`}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: currentIdx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="scroll-mt-28 flex flex-col bg-surface-1/90 border border-line/[0.08] rounded-2xl overflow-hidden shadow-surface"
                          >
                            <div className="border-b border-line/[0.08]">
                              <ProjectMedia
                                project={project}
                                baseUrl={baseUrl}
                                lang={lang}
                                t={t}
                                eager={currentIdx < 2}
                                onInspect={setLightboxProject}
                              />
                            </div>

                            <div className="flex flex-col flex-1 justify-between p-6">
                              <div>
                                <h3 className="text-2xl font-display text-ink-primary">
                                  <a
                                    href={primaryUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${title}${t('proj-new-tab')}`}
                                    className="hover:text-primary transition-colors"
                                  >
                                    {title}
                                  </a>
                                </h3>

                                {scope && (
                                  <p className="text-xs font-mono text-ink-secondary mt-1 mb-4">
                                    {scope}
                                  </p>
                                )}

                                <p className="text-ink-secondary text-sm sm:text-base mb-5 leading-relaxed">
                                  {description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                  {project.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-3 py-1 rounded-md bg-surface-2/90 border border-line/[0.08] text-xs font-mono text-ink-secondary"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <ProjectActions
                                project={project}
                                lang={lang}
                                t={t}
                                isArchOpen={isArchOpen}
                                onToggleArch={() => toggleArch(project.id)}
                              />

                              <AnimatePresence initial={false}>
                                {isArchOpen && project.architecture && (
                                  <motion.div
                                    key="arch-panel"
                                    id={`arch-${project.id}`}
                                    role="region"
                                    aria-label={`${title} — ${t('proj-arch-region')}`}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ overflow: 'hidden' }}
                                  >
                                    <div className="mt-4">
                                      <ProjectArchitecture
                                        architecture={project.architecture}
                                        lang={lang}
                                        layout="vertical"
                                      />
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </motion.article>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {items.map((project) => {
                        const currentIdx = cardRenderIndex++
                        const title = getProjectTitle(project, lang)
                        const scope = getLocalized(project.scope, lang)
                        const description = getLocalized(project.desc, lang)
                        const primaryUrl = project.liveUrl || project.link
                        const isArchOpen = Boolean(expandedArch[project.id])

                        return (
                          <motion.article
                            key={project.id}
                            id={`project-${project.id}`}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: currentIdx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="scroll-mt-28 bg-surface-1/90 border border-line/[0.08] rounded-2xl overflow-hidden shadow-surface"
                          >
                            {/* Full-Width Visual Stage */}
                            <div className="border-b border-line/[0.08]">
                              <ProjectMedia
                                project={project}
                                baseUrl={baseUrl}
                                lang={lang}
                                t={t}
                                eager={currentIdx < 2}
                                onInspect={setLightboxProject}
                              />
                            </div>

                            {/* Structured Editorial Details & Actions */}
                            <div className="p-6 sm:p-8">
                              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start mb-6">
                                <div className="xl:col-span-8">
                                  <h3 className="text-2xl sm:text-3xl font-display text-ink-primary">
                                    <a
                                      href={primaryUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`${title}${t('proj-new-tab')}`}
                                      className="hover:text-primary transition-colors"
                                    >
                                      {title}
                                    </a>
                                  </h3>

                                  {scope && (
                                    <p className="text-xs font-mono text-ink-secondary mt-1 mb-4">
                                      {scope}
                                    </p>
                                  )}

                                  <p className="text-ink-secondary text-sm sm:text-base leading-relaxed max-w-[68ch]">
                                    {description}
                                  </p>
                                </div>

                                <div className="xl:col-span-4 flex flex-wrap gap-2 xl:justify-end xl:pt-1">
                                  {project.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-3 py-1 rounded-md bg-surface-2/90 border border-line/[0.08] text-xs font-mono text-ink-secondary"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <ProjectActions
                                project={project}
                                lang={lang}
                                t={t}
                                isArchOpen={isArchOpen}
                                onToggleArch={() => toggleArch(project.id)}
                              />

                              <AnimatePresence initial={false}>
                                {isArchOpen && project.architecture && (
                                  <motion.div
                                    key="arch-panel"
                                    id={`arch-${project.id}`}
                                    role="region"
                                    aria-label={`${title} — ${t('proj-arch-region')}`}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                                    style={{ overflow: 'hidden' }}
                                  >
                                    <div className="mt-6">
                                      <ProjectArchitecture
                                        architecture={project.architecture}
                                        lang={lang}
                                        layout="horizontal"
                                      />
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </motion.article>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Closing Next-Step Strip */}
          <footer className="mt-20 pt-10 border-t border-line/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-lg font-display text-ink-primary mb-1">
                {t('proj-footer-title')}
              </p>
              <p className="text-sm text-ink-secondary">{t('proj-footer-desc')}</p>
            </div>

            <nav
              aria-label={t('proj-footer-nav')}
              className="flex flex-wrap items-center gap-3 shrink-0"
            >
              <a
                href="https://github.com/s655liu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub @s655liu${t('proj-new-tab')}`}
                className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 border border-line/[0.12] text-xs font-mono text-ink-primary hover:border-line/25 transition-colors"
              >
                <span>GitHub (@s655liu)</span>
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href="#/resume"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('resume')
                  }
                }}
                className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-1 border border-line/[0.12] text-xs font-mono text-ink-primary hover:border-line/25 transition-colors"
              >
                <FileText aria-hidden="true" className="w-3.5 h-3.5 shrink-0 text-ink-secondary" />
                <span>{t('nav-resume')}</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('#contact')
                  }
                }}
                className="min-h-[44px] sm:min-h-[36px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-ink font-semibold text-xs font-mono hover:bg-primary/90 transition-colors"
              >
                <Mail aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                <span>{t('nav-contact')}</span>
              </a>
            </nav>
          </footer>
        </div>
      </div>

      <ImageLightbox
        project={lightboxProject}
        baseUrl={baseUrl}
        lang={lang}
        t={t}
        onClose={() => setLightboxProject(null)}
      />
    </section>
  )
}
