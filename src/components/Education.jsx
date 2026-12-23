import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext'

const educationList = [
  {
    id: 'georgia-tech',
    period: '2026 — Present',
    schoolKey: 'edu-gt-school',
    schoolFallback: 'Georgia Institute of Technology',
    degreeKey: 'edu-gt-degree',
    coursesKey: 'edu-gt-courses',
    logo: 'georgia-tech-logo.jpg',
    logoAlt: 'Georgia Institute of Technology emblem',
    logoTileClass: 'bg-white/[0.95] p-1.5',
    logoImgClass: 'w-full h-full rounded-lg object-cover',
  },
  {
    id: 'uwaterloo',
    period: '2020 — 2025',
    schoolKey: 'edu-uw-school',
    schoolFallback: 'University of Waterloo',
    degreeKey: 'role-graduate',
    coursesKey: 'edu-courses',
    logo: 'uwaterloo-logo.jpg',
    logoAlt: 'University of Waterloo crest',
    logoTileClass: 'bg-[#0c0c0e] p-1.5',
    logoImgClass: 'w-full h-full object-contain mix-blend-lighten',
  },
]

export default function Education() {
  const { t } = useLanguage()
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  return (
    <section id="education" className="pt-20 pb-24 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary">
          {t('edu-title') || 'Education'}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationList.map((edu, index) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col justify-between p-6 sm:p-8 bg-surface-1/85 border border-white/[0.08] rounded-2xl hover:border-white/[0.18] transition-colors shadow-surface"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-xl border border-white/15 flex items-center justify-center shrink-0 overflow-hidden ${edu.logoTileClass}`}
                >
                  <img
                    src={`${baseUrl}Images/${edu.logo}`}
                    alt={edu.logoAlt}
                    loading="lazy"
                    decoding="async"
                    width="56"
                    height="56"
                    className={edu.logoImgClass}
                  />
                </div>

                <span className="font-mono text-xs tabular-nums text-primary px-3 py-1 rounded-md bg-primary/10 border border-primary/20">
                  {edu.period}
                </span>
              </div>

              <h3 className="text-2xl font-display font-semibold tracking-tight text-ink-primary mb-1.5">
                {edu.schoolKey ? t(edu.schoolKey) || edu.schoolFallback : edu.school}
              </h3>

              <p className="text-base text-ink-secondary font-medium mb-4">
                {t(edu.degreeKey)}
              </p>
            </div>

            <p className="pt-4 border-t border-white/[0.06] text-xs sm:text-sm font-mono text-ink-secondary leading-relaxed">
              {t(edu.coursesKey)}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
