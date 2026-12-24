import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Network } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../projects'
import ProjectArchitecture from './ProjectArchitecture'

const FILTERS = [
  { id: 'all', label: { en: 'All Work', cn: '全部项目' } },
  { id: 'web-mobile', label: { en: 'Web & Mobile', cn: 'Web 与移动端' } },
  { id: 'systems', label: { en: 'Systems & C++', cn: '系统与 C++' } },
]

export default function Projects({ onBack }) {
  const { lang, t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedArch, setExpandedArch] = useState({})

  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((item) => item.category === activeFilter)

  const toggleArch = (id) => {
    setExpandedArch((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="projects" className="min-h-screen pt-28 pb-24 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
      {onBack && (
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] inline-flex items-center gap-2 text-xs font-mono text-ink-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Overview' : '返回首页'}</span>
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary mb-3">
            {t('proj-title') || 'Featured Projects'}
          </h1>
          <p className="text-ink-secondary text-base max-w-xl">
            {lang === 'en'
              ? 'Selected full-stack, mobile, and C++ game/engine projects with interactive architecture breakdowns and source code.'
              : '精选全栈 Web、移动端与 C++ 引擎开发项目，支持展开查看系统架构与规则守卫流程。'}
          </p>
        </div>

        {/* Category Filter Tabs with Tab Pill Glide */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-surface-1 border border-line/[0.08] self-start"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-colors ${
                  active ? 'text-ink-primary' : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-surface-2 border border-line/[0.12] -z-10"
                  />
                )}
                <span>{filter.label[lang] || filter.label.en}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
        {visibleProjects.map((project, index) => {
          const description =
            typeof project.desc === 'object'
              ? project.desc[lang] || project.desc.en
              : project.desc
          const isArchOpen = Boolean(expandedArch[project.id])

          return (
            <motion.article
              key={project.id}
              layout="position"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-surface-1/90 border border-line/[0.08] rounded-2xl overflow-hidden hover:border-line/[0.2] transition-colors shadow-surface"
            >
              <div className="w-full aspect-video overflow-hidden border-b border-line/[0.08] bg-background flex items-center justify-center">
                <img
                  src={`${baseUrl}${project.image}`}
                  alt={project.title}
                  width={project.width}
                  height={project.height}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`w-full h-full ${
                    project.fit === 'contain' ? 'object-contain p-4' : 'object-cover'
                  } transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </div>

              <div className="flex flex-col flex-1 justify-between p-6 sm:p-7">
                <div>
                  <h2 className="text-2xl font-display font-semibold tracking-tight text-ink-primary group-hover:text-primary transition-colors mb-2.5">
                    {project.title}
                  </h2>
                  <p className="text-ink-secondary text-sm sm:text-base mb-5 leading-relaxed">
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-surface-2/90 border border-line/[0.08] text-[11px] font-mono text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-line/[0.08] flex flex-wrap items-center justify-between gap-3">
                  {project.architecture && (
                    <button
                      type="button"
                      aria-expanded={isArchOpen}
                      onClick={() => toggleArch(project.id)}
                      className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
                        isArchOpen
                          ? 'bg-primary/12 border-primary/40 text-primary'
                          : 'bg-surface-2/70 border-line/[0.08] text-ink-secondary hover:text-ink-primary hover:border-line/20'
                      }`}
                    >
                      <Network className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Architecture' : '系统架构'}</span>
                    </button>
                  )}

                  <div className="flex items-center gap-3.5 ml-auto shrink-0">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono transition-colors ${
                        project.liveUrl
                          ? 'text-ink-secondary hover:text-ink-primary'
                          : 'text-primary hover:text-ink-primary'
                      }`}
                    >
                      <span>{lang === 'en' ? 'Source' : '源码'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/12 border border-primary/35 text-xs font-mono text-primary hover:bg-primary/20 hover:border-primary/55 transition-colors"
                      >
                        <span>{lang === 'en' ? 'Live Demo' : '在线试玩'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isArchOpen && project.architecture && (
                    <motion.div
                      key="arch-panel"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <ProjectArchitecture architecture={project.architecture} lang={lang} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
