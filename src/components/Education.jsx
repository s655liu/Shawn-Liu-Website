import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import ScrambleText from './ScrambleText'

const educationList = [
  {
    id: 'georgia-tech',
    period: '2026 - Present',
    schoolKey: 'edu-gt-school',
    schoolFallback: 'Georgia Institute of Technology',
    degreeKey: 'edu-gt-degree',
    coursesKey: 'edu-gt-courses',
    logo: 'georgia-tech-logo.jpg',
    logoAlt: 'Georgia Tech',
    logoClassName: 'w-20 h-20 rounded-xl object-cover',
  },
  {
    id: 'uwaterloo',
    period: '2020 - 2025',
    school: 'University of Waterloo',
    degreeKey: 'role-graduate',
    coursesKey: 'edu-courses',
    logo: 'uwaterloo-logo.jpg',
    logoAlt: 'Waterloo',
    logoClassName: 'w-20 h-20 object-contain mix-blend-lighten',
  },
]

export default function Education() {
  const { t } = useLanguage();
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

  return (
    <section id="education" className="py-20 px-10 md:px-20 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-mono uppercase tracking-widest mb-20 border-b border-white/5 pb-8"
      >
        <ScrambleText text={t('edu-title') || "Education"} delay={200} />
      </motion.h2>

      <div className="flex flex-col gap-8">
        {educationList.map((edu, index) => (
          <div key={edu.id} className="relative group">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col md:flex-row md:items-center gap-8 p-8 bg-white/3 border border-white/5 rounded-2xl hover:border-primary/30 transition-all backdrop-blur-sm"
            >
              {/* School Logo */}
              <div className="w-20 h-20 flex items-center justify-center shrink-0">
                <img 
                  src={`${baseUrl}Images/${edu.logo}`} 
                  alt={edu.logoAlt} 
                  className={`${edu.logoClassName} grayscale group-hover:grayscale-0 transition-all duration-500`} 
                />
              </div>

              <div>
                 <span className="text-xs font-mono text-primary tracking-[0.3em] uppercase mb-2 block">
                    {edu.period}
                 </span>
                 <h3 className="text-3xl font-bold mb-1 tracking-tight text-white transition-colors">
                   {edu.schoolKey ? t(edu.schoolKey) || edu.schoolFallback : edu.school}
                 </h3>
                 <h4 className="text-slate-400 font-mono text-lg italic">
                   {t(edu.degreeKey)}
                 </h4>
                 <p className="mt-4 text-slate-500 font-mono text-sm leading-relaxed max-w-2xl">
                   {t(edu.coursesKey)}
                 </p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  )
}
