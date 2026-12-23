import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, FileText, ExternalLink, Download, ChevronDown, ChevronUp } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Resume({ onBack }) {
  const { lang, t } = useLanguage()
  const [showResume, setShowResume] = useState(true)
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  const resumeFileName = lang === 'en' ? 'Shawn_Liu_Resume.pdf' : 'Shawn_Liu_Resume_CN.pdf'
  const resumeUrl = `${baseUrl}Files/${resumeFileName}`

  return (
    <section id="resume" className="min-h-screen pt-28 pb-24 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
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

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary mb-2">
            {t('resume-title') || 'Resume'}
          </h1>
          <p className="text-ink-secondary text-sm sm:text-base">
            {lang === 'en'
              ? 'English PDF active — switch site language in the top bar for the Chinese edition.'
              : '当前显示中文版简历，可在顶部导航栏切换为英文版。'}
          </p>
        </div>

        {/* One Primary CTA (Download) + Subordinate Secondary Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={resumeUrl}
            download={resumeFileName}
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-ink font-semibold text-sm hover:bg-primary/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'en' ? 'Download PDF' : '下载 PDF'}</span>
          </a>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-1 border border-white/[0.1] text-ink-primary hover:border-white/25 text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-ink-secondary" />
            <span>{lang === 'en' ? 'Open in New Tab' : '新标签页打开'}</span>
          </a>

          <button
            type="button"
            onClick={() => setShowResume(!showResume)}
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-1 border border-white/[0.1] text-ink-secondary hover:text-ink-primary hover:border-white/25 text-sm font-medium transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>
              {showResume
                ? lang === 'en'
                  ? 'Hide Viewer'
                  : '收起预览'
                : lang === 'en'
                  ? 'Show Viewer'
                  : '展开预览'}
            </span>
            {showResume ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {showResume && (
          <motion.div
            key="resume-viewer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
            className="w-full rounded-2xl border border-white/[0.1] bg-surface-1 shadow-surface"
          >
            <div className="bg-surface-2/80 px-5 py-3 border-b border-white/[0.08] flex items-center justify-between font-mono text-xs text-ink-secondary">
              <span className="truncate">{resumeFileName}</span>
              <span className="text-primary shrink-0">{lang === 'en' ? 'EN' : '中文'}</span>
            </div>
            <div className="w-full h-[75vh] min-h-[560px] max-h-[860px] bg-background">
              <iframe
                src={`${resumeUrl}#toolbar=0&navpanes=0&scrollbar=1`}
                loading="lazy"
                className="w-full h-full border-none"
                title="Shawn Liu Resume PDF"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
