import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, Copy, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const WeChatIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8.691 2.188C3.891 2.188 0 5.478 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.858-2.581.402-5.469 2.899-6.49 1.17-.479 2.454-.627 3.69-.427C14.184 4.542 11.66 2.188 8.691 2.188zm-2.58 3.873c.638 0 1.155.518 1.155 1.157 0 .64-.517 1.157-1.155 1.157-.64 0-1.157-.518-1.157-1.157 0-.64.518-1.157 1.157-1.157zm5.16 0c.639 0 1.156.518 1.156 1.157 0 .64-.517 1.157-1.156 1.157-.638 0-1.156-.518-1.156-1.157 0-.64.518-1.157 1.156-1.157zm4.07 4.148c-3.993 0-7.23 2.742-7.23 6.124 0 1.844.975 3.504 2.502 4.626.113.082.179.213.179.352l-.326 1.233a.245.245 0 0 0 .243.298c.05 0 .099-.015.14-.042l1.586-.928a.72.72 0 0 1 .597-.082 8.468 8.468 0 0 0 2.309.328c3.993 0 7.23-2.742 7.23-6.124s-3.237-6.124-7.23-6.124zm-2.453 3.228c.532 0 .963.431.963.963 0 .532-.431.963-.963.963-.532 0-.964-.431-.964-.963 0-.532.432-.963.964-.963zm4.298 0c.532 0 .964.431.964.963 0 .532-.432.963-.964.963-.532 0-.964-.431-.964-.963 0-.532.432-.963.964-.963z" />
  </svg>
)

const InstagramIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const GithubIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const LinkedinIcon = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

export default function Contact() {
  const { lang, t } = useLanguage()
  const [copiedType, setCopiedType] = useState(null)

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text)
    setCopiedType(type)
    setTimeout(() => setCopiedType(null), 2000)
  }

  return (
    <footer id="contact" className="border-t border-white/[0.08] bg-surface-1/70 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Primary Contact Pitch & Direct Channels */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl font-display font-semibold tracking-[-0.03em] text-ink-primary mb-4">
              {lang === 'en' ? "Let's connect." : '欢迎随时联系'}
            </h2>
            <p className="text-ink-secondary text-base leading-relaxed max-w-md mb-8">
              {lang === 'en'
                ? 'Open to engineering collaborations, hackathon ideas, or conversations about full-stack and AI agent systems in Vancouver and beyond.'
                : '常驻温哥华，欢迎交流全栈工程、AI 智能体应用、黑客松合作或分享彼此的故事。'}
            </p>

            {/* Single Primary CTA */}
            <div className="mb-8">
              <a
                href="mailto:s314liu@gmail.com"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary text-primary-ink font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{t('footer-btn') || 'Say Hello'}</span>
              </a>
            </div>

            {/* Direct Copy Rows */}
            <div className="flex flex-col gap-3 max-w-md">
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-background/70 border border-white/[0.08]">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-ink-secondary shrink-0" />
                  <div className="min-w-0">
                    <span className="sr-only">{t('contact-email') || 'Email'}</span>
                    <span className="font-mono text-xs sm:text-sm text-ink-primary truncate block">
                      s314liu@gmail.com
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard('s314liu@gmail.com', 'email')}
                  aria-label="Copy email address"
                  className="min-w-[40px] min-h-[36px] px-2.5 rounded-lg bg-surface-2 border border-white/[0.08] text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center justify-center"
                >
                  <AnimatePresence mode="wait">
                    {copiedType === 'email' ? (
                      <motion.span
                        key="email-ok"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-primary"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <Copy key="email-copy" className="w-3.5 h-3.5" />
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-background/70 border border-white/[0.08]">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-ink-secondary shrink-0" />
                  <div className="min-w-0">
                    <span className="sr-only">{t('contact-phone') || 'Phone'}</span>
                    <span className="font-mono text-xs sm:text-sm tabular-nums text-ink-primary truncate block">
                      +1 (778) 939-2233
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard('+1 778-939-2233', 'phone')}
                  aria-label="Copy phone number"
                  className="min-w-[40px] min-h-[36px] px-2.5 rounded-lg bg-surface-2 border border-white/[0.08] text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center justify-center"
                >
                  <AnimatePresence mode="wait">
                    {copiedType === 'phone' ? (
                      <motion.span
                        key="phone-ok"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-primary"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <Copy key="phone-copy" className="w-3.5 h-3.5" />
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Socials & Networks Directory */}
          <div className="lg:col-span-6 w-full">
            <h3 className="text-sm font-medium text-ink-secondary mb-4">
              {t('contact-socials') || 'Socials & Networks'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* GitHub */}
              <a
                href="https://github.com/s655liu"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-4 rounded-xl bg-background/70 border border-white/[0.08] hover:border-white/[0.2] transition-colors min-h-[96px]"
              >
                <div className="flex items-center justify-between text-ink-secondary group-hover:text-ink-primary transition-colors">
                  <div className="flex items-center gap-2">
                    <GithubIcon size={17} />
                    <span className="text-xs font-medium">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <span className="font-mono text-xs sm:text-sm text-ink-primary pt-3 truncate">
                  github.com/s655liu
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/shawn-liu-399448170/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-4 rounded-xl bg-background/70 border border-white/[0.08] hover:border-white/[0.2] transition-colors min-h-[96px]"
              >
                <div className="flex items-center justify-between text-ink-secondary group-hover:text-ink-primary transition-colors">
                  <div className="flex items-center gap-2">
                    <LinkedinIcon size={17} />
                    <span className="text-xs font-medium">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <span className="font-mono text-xs sm:text-sm text-ink-primary pt-3 truncate">
                  Shawn Liu
                </span>
              </a>

              {/* WeChat */}
              <div className="flex flex-col justify-between p-4 rounded-xl bg-background/70 border border-white/[0.08] min-h-[96px]">
                <div className="flex items-center justify-between text-ink-secondary">
                  <div className="flex items-center gap-2">
                    <WeChatIcon size={17} />
                    <span className="text-xs font-medium">{t('contact-wechat') || 'WeChat'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard('shawnliu314', 'wechat')}
                    aria-label="Copy WeChat ID"
                    className="min-w-[36px] min-h-[32px] px-2 rounded-md bg-surface-2 border border-white/[0.08] text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center justify-center"
                  >
                    {copiedType === 'wechat' ? (
                      <Check className="w-3.5 h-3.5 text-primary" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <span className="font-mono text-xs sm:text-sm text-ink-primary pt-3 truncate">
                  shawnliu314
                </span>
              </div>

              {/* Instagram */}
              <div className="flex flex-col justify-between p-4 rounded-xl bg-background/70 border border-white/[0.08] hover:border-white/[0.2] transition-colors min-h-[96px]">
                <div className="flex items-center justify-between text-ink-secondary">
                  <div className="flex items-center gap-2">
                    <InstagramIcon size={17} />
                    <span className="text-xs font-medium">{t('contact-instagram') || 'Instagram'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => copyToClipboard('sshawn.liu', 'instagram')}
                      aria-label="Copy Instagram handle"
                      className="min-w-[32px] min-h-[32px] px-2 rounded-md bg-surface-2 border border-white/[0.08] text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center justify-center"
                    >
                      {copiedType === 'instagram' ? (
                        <Check className="w-3.5 h-3.5 text-primary" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <a
                      href="https://www.instagram.com/sshawn.liu/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Instagram profile"
                      className="min-w-[32px] min-h-[32px] px-2 rounded-md bg-surface-2 border border-white/[0.08] text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center justify-center"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <a
                  href="https://www.instagram.com/sshawn.liu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs sm:text-sm text-ink-primary hover:text-primary transition-colors pt-3 truncate"
                >
                  @sshawn.liu
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-ink-muted">
          <span>&copy; {new Date().getFullYear()} Shawn Liu</span>
          <span className="tabular-nums">Vancouver, BC · 49.2827° N, 123.1207° W</span>
        </div>
      </div>

      {/* Screen-reader live feedback for clipboard actions */}
      <div role="status" aria-live="polite" className="sr-only">
        {copiedType ? `Copied ${copiedType} to clipboard` : ''}
      </div>
    </footer>
  )
}
