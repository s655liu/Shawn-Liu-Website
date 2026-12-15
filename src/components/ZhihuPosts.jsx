import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import ScrambleText from './ScrambleText'

// Add your Zhihu posts here:
// {
//   id: 'post-1',
//   title: { en: 'Post Title', cn: '文章标题' },
//   summary: { en: 'Short summary...', cn: '文章简介...' },
//   date: '2026-04',
//   tags: ['AI', 'Full Stack'],
//   link: 'https://zhuanlan.zhihu.com/p/...'
// }
const zhihuPosts = []

export default function ZhihuPosts({ onBack }) {
  const { lang, t } = useLanguage()

  return (
    <section id="zhihu" className="min-h-screen pt-32 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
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
        className="mb-16 border-b border-white/10 pb-10"
      >
        <span className="text-xs font-mono text-primary tracking-[0.3em] uppercase mb-4 block">
          MORE // ZHIHU
        </span>
        <h2 className="text-4xl md:text-6xl font-mono uppercase tracking-widest mb-4">
          <ScrambleText text={t('zhihu-title') || 'ZhiHu Post Collection'} delay={200} />
        </h2>
        <p className="text-slate-400 font-mono text-sm md:text-base max-w-2xl leading-relaxed">
          {t('zhihu-subtitle')}
        </p>
      </motion.div>

      {zhihuPosts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-[#121214]/80 border border-white/10 rounded-2xl p-10 md:p-16 backdrop-blur-md flex flex-col items-center text-center gap-5"
        >
          <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <BookOpen className="w-6 h-6" />
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-bold tracking-tight text-white">
            {t('zhihu-empty-title')}
          </h3>
          <p className="text-slate-400 font-mono text-sm max-w-md leading-relaxed">
            {t('zhihu-empty-desc')}
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {zhihuPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="group flex flex-col justify-between p-8 bg-[#121214]/90 border border-white/10 rounded-2xl hover:border-primary/40 transition-all duration-300 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-mono text-primary tracking-[0.2em] uppercase">
                    POST_{String(index + 1).padStart(2, '0')}
                  </span>
                  {post.date && (
                    <span className="text-xs font-mono text-slate-500">
                      {post.date}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors mb-3 leading-snug">
                  {typeof post.title === 'object' ? post.title[lang] || post.title.en : post.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {typeof post.summary === 'object' ? post.summary[lang] || post.summary.en : post.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {(post.tags || []).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-[0.15em] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-primary shrink-0">
                  <span>{t('zhihu-read')}</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </section>
  )
}
