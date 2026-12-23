import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { lang, t } = useLanguage()
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  return (
    <section id="about" className="pt-20 pb-16 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary">
          {t('about-title') || 'About Me'}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Narrative Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 p-6 sm:p-9 rounded-2xl bg-surface-1/85 border border-white/[0.08] shadow-surface"
        >
          <p className="text-xl sm:text-2xl font-display font-medium text-ink-primary mb-4">
            {t('about-greeting')}
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-ink-secondary mb-6 max-w-[65ch]">
            {lang === 'en' ? (
              <>
                I&apos;m a web developer at{' '}
                <strong className="font-semibold text-ink-primary">Fortinet</strong> based in{' '}
                <strong className="font-semibold text-ink-primary">Vancouver</strong>. Currently, I focus on full-stack development and integrating AI features into our products.
              </>
            ) : (
              <>
                我是一名常驻<strong className="font-semibold text-ink-primary">温哥华</strong>的{' '}
                <strong className="font-semibold text-ink-primary">Fortinet</strong> Web 开发工程师，目前专注于全栈开发，并将 AI 功能集成到我们的产品中。
              </>
            )}
          </p>

          <p className="text-base font-medium text-ink-primary mb-3">
            {t('about-hobbies-intro')}
          </p>

          <ul className="space-y-2.5 mb-6 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[62ch]">
            {['about-hobby-1', 'about-hobby-2', 'about-hobby-3', 'about-hobby-4'].map((key) => (
              <li key={key} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/85 mt-2.5 shrink-0" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>

          <p className="text-base sm:text-lg leading-relaxed text-ink-secondary max-w-[65ch]">
            {t('about-outro')}
          </p>
        </motion.div>

        {/* Authentic Portrait Card */}
        <motion.figure
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 rounded-2xl bg-surface-1/85 border border-white/[0.08] p-2.5 shadow-surface"
        >
          <div className="overflow-hidden rounded-xl aspect-[4/5] bg-surface-2">
            <img
              src={`${baseUrl}Images/Me in Xi'an.jpg`}
              alt={lang === 'en' ? "Shawn Liu visiting Xi'an" : '刘上达在西安'}
              loading="lazy"
              decoding="async"
              width="960"
              height="1280"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
          <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between text-xs font-mono text-ink-secondary">
            <span>{lang === 'en' ? "Xi'an, Shaanxi" : '陕西 · 西安'}</span>
            <span className="text-ink-muted">34.2658° N, 108.9541° E</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
