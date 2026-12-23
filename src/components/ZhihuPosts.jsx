import { motion } from 'motion/react'
import { ArrowLeft, BookOpen, ArrowUpRight, User } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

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
    <section id="zhihu" className="min-h-screen pt-28 pb-24 px-5 sm:px-8 md:px-16 max-w-6xl mx-auto">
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

      <div className="mb-14">
        <h1 className="text-4xl sm:text-5xl font-display font-semibold tracking-[-0.03em] text-ink-primary mb-3 break-words">
          {t('zhihu-title') || 'ZhiHu Post Collection'}
        </h1>
        <p className="text-ink-secondary text-base max-w-2xl leading-relaxed">
          {t('zhihu-subtitle')}
        </p>
      </div>

      {totalPosts === 0 ? (
        <div className="bg-surface-1/85 border border-white/[0.08] rounded-2xl p-10 md:p-14 shadow-surface flex flex-col items-start gap-4 max-w-2xl">
          <div className="w-12 h-12 rounded-xl bg-primary/12 border border-primary/25 flex items-center justify-center text-primary">
            <BookOpen className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-display font-semibold tracking-tight text-ink-primary">
            {t('zhihu-empty-title')}
          </h2>
          <p className="text-ink-secondary text-sm sm:text-base leading-relaxed">
            {t('zhihu-empty-desc')}
          </p>
        </div>
      ) : (
        <div className="space-y-14">
          {zhihuSections.map((section) => {
            const sectionTitle = section.titleKey
              ? t(section.titleKey)
              : getLocalized(section.title, lang)
            const countLabel =
              section.posts.length === 1
                ? t('zhihu-article-singular')
                : t('zhihu-article-plural')

            return (
              <div key={section.id} id={`zhihu-${section.id}`}>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-3.5 mb-7 border-b border-white/[0.08]">
                  <h2 className="text-2xl sm:text-3xl font-display font-semibold tracking-tight text-ink-primary">
                    {sectionTitle}
                  </h2>

                  <span className="px-2.5 py-1 rounded-md bg-surface-1 border border-white/[0.08] text-xs font-mono tabular-nums text-ink-secondary">
                    {section.posts.length} {countLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        className="group flex flex-col justify-between p-6 sm:p-7 bg-surface-1/90 border border-white/[0.08] rounded-2xl hover:border-white/[0.2] transition-colors shadow-surface"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs font-mono text-ink-secondary">
                            {postAuthor && (
                              <span className="inline-flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-primary/85 shrink-0" />
                                <span className="text-ink-muted">{t('zhihu-author-label')}:</span>
                                <span className="text-ink-primary">{postAuthor}</span>
                              </span>
                            )}
                            {post.date && (
                              <span className="tabular-nums text-ink-muted">{post.date}</span>
                            )}
                          </div>

                          <h3 className="text-xl sm:text-2xl font-display font-semibold text-ink-primary group-hover:text-primary transition-colors mb-4 leading-snug break-words">
                            {postTitle}
                          </h3>

                          {postExcerpt && (
                            <p className="p-3.5 rounded-xl bg-background/65 border border-white/[0.06] text-ink-secondary text-sm leading-relaxed mb-6 line-clamp-3 break-words">
                              {postExcerpt}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                          <div className="flex flex-wrap gap-1.5">
                            {(post.tags || []).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-md bg-surface-2 border border-white/[0.08] text-[11px] font-mono text-ink-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-primary group-hover:text-ink-primary transition-colors shrink-0 ml-auto">
                            <span>{t('zhihu-read')}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
