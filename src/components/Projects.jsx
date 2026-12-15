import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import ScrambleText from './ScrambleText'
import { ArrowLeft } from 'lucide-react'

const projects = [
  {
    id: 'math-lock',
    title: 'Math Lock',
    desc: 'Interactive mobile application and lock screen learning platform that surfaces bite-sized math problems and competition tracks directly on your phone keyguard.',
    image: '/Images/math-lock.png',
    fit: 'contain',
    tags: ['React', 'SwiftUI', 'WidgetKit', 'JavaScript'],
    link: 'https://github.com/s655liu/Math_Lock'
  },
  {
    id: 'xiangqi-pro',
    title: 'Xiangqi (Chinese Chess)',
    desc: 'The most authentic Chinese Chess experience online. Features a premium landing page, advanced AI matching, and real-time multiplayer.',
    image: '/Images/xiangqi-pro.png',
    tags: ['Flask', 'Socket.IO', 'JavaScript', 'Python'],
    link: 'https://github.com/s655liu/Chinese-Chess'
  },
  {
    id: 'chess',
    title: 'Chess',
    desc: 'High-performance C++ chess engine with Minimax AI.',
    image: '/Images/chess.png',
    tags: ['C++', 'Raylib'],
    link: 'https://github.com/s655liu/Chess'
  },
  {
    id: 'cc3k',
    title: 'CC3K-Villain',
    desc: 'Graphical Rogue-lite dungeon crawler with smart AI.',
    image: '/Images/cc3k.png',
    tags: ['C++', 'olcPixelGameEngine'],
    link: 'https://github.com/s655liu/CC3K-Villain'
  }
]

export default function Projects({ onBack }) {
  const { lang, t } = useLanguage();
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

  return (
    <section id="projects" className="min-h-screen pt-32 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
      {onBack && (
        <div className="mb-10">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'en' ? 'Back to Home' : '返回首页'}</span>
          </button>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 border-b border-white/10 pb-8"
      >
        <h2 className="text-4xl md:text-6xl font-mono uppercase tracking-widest">
          <ScrambleText text={t('proj-title') || "Featured Projects"} delay={200} />
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col bg-[#121214]/90 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 backdrop-blur-sm"
          >
            {/* Project Image */}
            <div className="w-full aspect-video overflow-hidden border-b border-white/10 bg-[#08080a] flex items-center justify-center">
              <img
                src={`${baseUrl}${project.image.startsWith('/') ? project.image.slice(1) : project.image}`}
                alt={project.title}
                className={`w-full h-full ${project.fit === 'contain' ? 'object-contain p-3 md:p-4' : 'object-cover'} grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105`}
              />
            </div>

            {/* Project Content */}
            <div className="flex flex-col flex-1 justify-between p-6 md:p-8">
              <div>
                <span className="text-primary font-mono text-xs tracking-[0.25em] uppercase mb-3 block">
                  PROJECT_0{index + 1}
                </span>
                <h3 className="text-2xl font-mono text-white group-hover:text-primary transition-colors mb-3 leading-tight">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm md:text-base mb-6 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-[0.15em] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-primary hover:text-white transition-colors"
                >
                  <span className="border-b border-primary hover:border-white pb-0.5">View Source</span>
                  <span className="text-base group-hover:translate-x-1.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
