import { motion } from 'motion/react'
import { ArrowLeft, BookOpen, ExternalLink, User } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import ScrambleText from './ScrambleText'

// Organize Zhihu posts into subsections here:
// {
//   id: 'politics',
//   titleKey: 'zhihu-section-politics',
//   title: { en: 'Politics', cn: '政治' },
//   posts: [
//     {
//       id: 'politics-1',
//       title: { en: 'Article Title', cn: '文章标题' },
//       author: { en: 'Author Name', cn: '作者名' },
//       excerpt: { en: 'First few words of the article...', cn: '文章开头几句话...' },
//       date: '2026-04', // optional
//       tags: ['Politics'], // optional
//       link: 'https://www.zhihu.com/question/.../answer/...'
//     }
//   ]
// }
const zhihuSections = [
  {
    id: 'politics',
    titleKey: 'zhihu-section-politics',
    title: { en: 'Politics', cn: '政治' },
    posts: [
      {
        id: 'politics-1',
        title: {
          en: "Paraguay's Ueno Bank Collapse Leaves 3 Million Unable to Withdraw Funds and Leads to Presidential Impeachment & Arrest — What Caused This Crisis to Spiral Out of Control?",
          cn: '巴拉圭韦诺银行爆雷致 300 万人无法取款，总统遭弹劾被捕，这场危机快速失控的核心原因是什么？',
        },
        author: '清河崔氏时宜',
        excerpt: '帽子姐之前讲过一个观点，我觉得非常正确：南美这...',
        link: 'https://www.zhihu.com/question/2102495730837595031/answer/2103087894068049814',
      },
    ],
  },
]

const getLocalized = (value, lang) => {
  if (!value) return ''
  return typeof value === 'object' ? value[lang] || value.en || value.cn || '' : value
}

export default function ZhihuPosts({ onBack }) {
  const { lang, t } = useLanguage()
  const totalPosts = zhihuSections.reduce((sum, section) => sum + section.posts.length, 0)

  return (
    <section id="zhihu" className="min-h-screen pt-32 pb-24 px-4 sm:px-6 md:px-20 max-w-7xl mx-auto">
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
        className="mb-16"
      >
        <span className="text-xs font-mono text-primary tracking-[0.3em] uppercase mb-4 block">
          MORE // ZHIHU
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-mono uppercase tracking-widest mb-4 break-words">
          <ScrambleText text={t('zhihu-title') || 'ZhiHu Post Collection'} delay={200} />
        </h2>
        <p className="text-slate-400 font-mono text-sm md:text-base max-w-2xl leading-relaxed">
          {t('zhihu-subtitle')}
        </p>
      </motion.div>

      {totalPosts === 0 ? (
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
        <div className="space-y-16">
          {zhihuSections.map((section, sectionIndex) => {
            const sectionTitle = section.titleKey
              ? t(section.titleKey)
              : getLocalized(section.title, lang)
            const countLabel =
              section.posts.length === 1
                ? t('zhihu-article-singular')
                : t('zhihu-article-plural')

            return (
              <div key={section.id} id={`zhihu-${section.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: sectionIndex * 0.08 }}
                  className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-8 border-b border-white/10"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-mono text-primary tracking-[0.25em]">
                      {String(sectionIndex + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-mono uppercase tracking-widest text-white">
                      {sectionTitle}
                    </h3>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono uppercase tracking-[0.15em] text-slate-400">
                    {section.posts.length} {countLabel}
                  </span>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {section.posts.map((post, index) => {
                    const postTitle = getLocalized(post.title, lang)
                    const postAuthor = getLocalized(post.author, lang)
                    const postExcerpt = getLocalized(post.excerpt || post.summary, lang)

                    return (
                      <motion.a
                        key={post.id}
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08 }}
                        className="group flex flex-col justify-between p-6 sm:p-8 bg-[#121214]/90 border border-white/10 rounded-2xl hover:border-primary/40 transition-all duration-300 backdrop-blur-sm"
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

                          <h4 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors mb-3 leading-snug break-words">
                            {postTitle}
                          </h4>

                          {postAuthor && (
                            <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 mb-4">
                              <User className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                              <span className="text-slate-500">{t('zhihu-author-label')}:</span>
                              <span className="break-words">{postAuthor}</span>
                            </div>
                          )}

                          {postExcerpt && (
                            <p className="border-l-2 border-primary/30 pl-3.5 text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 break-words">
                              {postExcerpt}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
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

                          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-primary shrink-0 ml-auto">
                            <span>{t('zhihu-read')}</span>
                            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
