import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext'

const experiences = [
  {
    company: 'Fortinet',
    roleKey: 'role-fullstack',
    date: 'Oct 2025 — Present',
    location: 'Vancouver, BC',
    logo: 'fortinet-logo.png',
    scale: 'scale-100',
  },
  {
    company: 'Bosda',
    roleKey: 'role-intern',
    date: 'Sep 2024 — Dec 2024',
    location: 'Internship',
    logo: 'bosda-icon.png',
    scale: 'scale-100',
  },
  {
    company: 'WuXi AppTec',
    roleKey: 'role-intern',
    date: 'Jun 2024 — Aug 2024',
    location: 'Internship',
    logo: 'wuxi-apptec-logo.png',
    scale: 'scale-[2.2]',
  },
  {
    company: 'SparkLease',
    roleKey: 'role-intern',
    date: 'Sep 2023 — Dec 2023',
    location: 'Internship',
    logo: 'sparklease-logo.jpg',
    scale: 'scale-[1.35]',
  },
  {
    company: 'Nokia',
    roleKey: 'role-se-intern',
    date: 'Jan 2023 — Apr 2023',
    location: 'Ottawa, ON',
    logo: 'nokia-logo.png',
    scale: 'scale-[1.3]',
  },
  {
    company: 'IQVIA',
    roleKey: 'role-ds-intern',
    date: 'Aug 2021 — Dec 2021',
    location: 'Internship',
    logo: 'iqvia-logo.jpg',
    scale: 'scale-[1.75]',
  },
]

export default function Experience() {
  const { t } = useLanguage()
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  return (
    <section id="experience" className="pt-24 pb-16 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary">
          {t('exp-title') || 'Experience'}
        </h2>
      </motion.div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {experiences.map((exp, index) => (
          <motion.div
            key={`${exp.company}-${index}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="group py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center transition-colors hover:bg-surface-1/45 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl"
          >
            {/* Date Rail */}
            <div className="md:col-span-4 flex items-center justify-between md:justify-start gap-3">
              <span className="font-mono text-xs sm:text-[13px] tabular-nums text-ink-secondary">
                {exp.date}
              </span>
              {index === 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/12 border border-primary/30 font-mono text-[11px] text-primary">
                  Current
                </span>
              )}
            </div>

            {/* Company & Role */}
            <div className="md:col-span-8 flex items-center gap-4 sm:gap-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 bg-white/[0.95] border border-white/15 rounded-xl p-2 flex items-center justify-center overflow-hidden shadow-sm">
                <img
                  src={`${baseUrl}Images/${exp.logo}`}
                  alt={`${exp.company} logo`}
                  loading="lazy"
                  decoding="async"
                  width="56"
                  height="56"
                  className={`w-full h-full object-contain transition-transform duration-300 ${exp.scale}`}
                />
              </div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-display font-semibold tracking-tight text-ink-primary group-hover:text-primary transition-colors">
                  {exp.company}
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary font-sans mt-0.5">
                  {t(exp.roleKey)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
