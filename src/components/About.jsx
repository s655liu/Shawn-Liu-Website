import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import ScrambleText from './ScrambleText'

export default function About() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="py-20 px-10 md:px-20 max-w-7xl mx-auto overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-heading mb-20 text-primary border-b border-primary/20 pb-4 inline-block tracking-widest uppercase font-mono"
      >
        <ScrambleText text={t('about-title') || "About Me"} delay={200} />
      </motion.h2>

      <div className="grid lg:grid-cols-12 gap-16 items-center">
        {/* About Text Content - Left */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-8"
        >
          <div className="relative p-8 md:p-12 bg-white/5 border border-white/10 backdrop-blur-xl">
             <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
             <p className="text-xl md:text-2xl leading-relaxed mb-4 font-light text-slate-200">
               {t('about-greeting')}
             </p>
             <p className="text-base md:text-lg leading-relaxed text-slate-300 mb-6 font-light">
               {lang === 'en' ? (
                 <>
                   I&apos;m a web developer at <strong className="font-bold text-white">Fortinet</strong> based in <strong className="font-bold text-white">Vancouver</strong>. Currently, I focus on full-stack development and integrating AI features into our products.
                 </>
               ) : (
                 <>
                   我是一名常驻<strong className="font-bold text-white">温哥华</strong>的 <strong className="font-bold text-white">Fortinet</strong> Web 开发工程师，目前专注于全栈开发，并将 AI 功能集成到我们的产品中。
                 </>
               )}
             </p>
             <p className="text-base md:text-lg leading-relaxed text-slate-300 mb-3 font-light">
               {t('about-hobbies-intro')}
             </p>
             <ul className="space-y-2 mb-6 text-sm md:text-base text-slate-400 font-mono leading-relaxed">
               {['about-hobby-1', 'about-hobby-2', 'about-hobby-3', 'about-hobby-4'].map((key) => (
                 <li key={key} className="flex items-start gap-3">
                   <span className="text-primary shrink-0">-</span>
                   <span>{t(key)}</span>
                 </li>
               ))}
             </ul>
             <p className="text-base md:text-lg leading-relaxed text-slate-300 font-light">
               {t('about-outro')}
             </p>
          </div>
        </motion.div>

        {/* Profile Image with Technical Frame - Right */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-4 relative group"
        >
          {/* Technical Borders */}
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-primary"></div>
          <div className="absolute top-0 right-0 text-[10px] font-mono text-primary/50 vertical-text py-4 tracking-tighter hidden md:block">
            SCAN_001 // IMG_REF_314
          </div>

          <div className="relative overflow-hidden aspect-[4/5] bg-white/5 border border-white/10 shadow-2xl">
            <img 
              src={`${import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`}Images/Me in Xi'an.png`} 
              alt="Me in Xi'an" 
              className="w-full h-full object-cover transition-all duration-700 filter brightness-90 contrast-125 sepia-[0.1] hue-rotate-[-10deg] group-hover:filter-none group-hover:scale-105"
            />
            {/* Scanline Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(100,255,218,0.03),rgba(0,0,0,0),rgba(100,255,218,0.03))] bg-[length:100%_2px,3px_100%] opacity-30"></div>
          </div>
          
          <div className="mt-4 flex justify-between items-center font-mono text-[10px] text-primary">
            <span>[ SYSTEM_ACTIVE ]</span>
            <span>SHAWN_LIU.EXE</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
