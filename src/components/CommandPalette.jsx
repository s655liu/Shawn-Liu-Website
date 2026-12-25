import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Home,
  Languages,
  LoaderCircle,
  Mail,
  Search,
  User,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../projects'
import { cn } from '@/lib/utils'

const WORD_BREAK = /[\s\-_/.]/
const WHITESPACE = /\s+/g
const RECENT_LIMIT = 3

const isWordStart = (text, i) => i === 0 || WORD_BREAK.test(text[i - 1] ?? '')

function nextWordStart(t, ch, from) {
  for (let j = from; j < t.length; j++) {
    if (t[j] === ch && isWordStart(t, j)) return j
  }
  return from
}

function subsequence(t, q, preferWordStarts) {
  const matches = []
  let score = 0
  let from = 0
  for (const ch of q) {
    let i = t.indexOf(ch, from)
    if (i < 0) return null
    const prev = matches[matches.length - 1]
    if (preferWordStarts && (prev === undefined || i !== prev + 1)) {
      i = nextWordStart(t, ch, i)
    }
    score += prev !== undefined && i === prev + 1 ? 6 : 1
    score += isWordStart(t, i) ? 8 : 0
    score -= prev === undefined ? i * 0.5 : (i - prev - 1) * 0.2
    matches.push(i)
    from = i + 1
  }
  return { score, matches }
}

function fuzzyMatch(text, query) {
  const t = text.toLowerCase()
  const q = query.toLowerCase().replace(WHITESPACE, '')
  if (!q) return { score: 0, matches: [] }
  const at = t.indexOf(q)
  if (at >= 0) {
    const matches = Array.from({ length: q.length }, (_, k) => at + k)
    return { score: 100 - at + (isWordStart(t, at) ? 30 : 0), matches }
  }
  return subsequence(t, q, true) ?? subsequence(t, q, false)
}

function scoreEntry(entry, query) {
  const onLabel = fuzzyMatch(entry.item.label, query)
  if (onLabel) return onLabel

  const extra = [
    ...entry.path.map((p) => p.label),
    ...(entry.item.keywords ?? []),
  ]
  let best = null
  for (const word of extra) {
    const hit = fuzzyMatch(word, query)
    if (hit && (best === null || hit.score > best)) {
      best = hit.score
    }
  }
  return best === null ? null : { score: best / 2, matches: [] }
}

function flatten(items, path = []) {
  const out = []
  for (const item of items) {
    out.push({ item, path })
    if (item.children) {
      out.push(...flatten(item.children, [...path, item]))
    }
  }
  return out
}

function groupRows(rows, fallback) {
  const byGroup = new Map()
  for (const row of rows) {
    const label = row.path[0]?.group ?? row.item.group ?? fallback ?? ''
    const list = byGroup.get(label) ?? []
    list.push(row)
    byGroup.set(label, list)
  }
  return [...byGroup].map(([label, list]) => ({
    key: label || 'items',
    label: label || undefined,
    rows: list,
  }))
}

function buildSections(page, rootItems, query, recent, recentLabel) {
  const items = page?.children ?? rootItems
  const fallback = page?.label

  if (!query.trim()) {
    const rows = items.map((item) => ({
      item,
      path: [],
      key: item.id,
      matches: [],
      score: 0,
    }))
    const sections = groupRows(rows, fallback)
    if (!page && recent.length > 0) {
      sections.unshift({
        key: 'recent',
        label: recentLabel,
        rows: recent.map((e) => ({
          ...e,
          key: `recent-${e.item.id}`,
          matches: [],
          score: 0,
        })),
      })
    }
    return sections
  }

  const rows = []
  for (const entry of flatten(items)) {
    const hit = scoreEntry(entry, query)
    if (hit) {
      rows.push({ ...entry, key: entry.item.id, ...hit })
    }
  }
  const sections = groupRows(rows, fallback)
  for (const section of sections) {
    section.rows.sort((a, b) => b.score - a.score)
  }
  return sections
}

function Highlighted({ text, matches }) {
  if (matches.length === 0) return <>{text}</>
  const hit = new Set(matches)
  const parts = []
  for (let i = 0; i < text.length; i++) {
    const on = hit.has(i)
    const last = parts[parts.length - 1]
    if (last && last.on === on) {
      last.text += text[i]
    } else {
      parts.push({ start: i, text: text[i] ?? '', on })
    }
  }
  return (
    <>
      {parts.map((p) =>
        p.on ? (
          <b key={p.start} className="font-semibold text-primary">
            {p.text}
          </b>
        ) : (
          <span key={p.start}>{p.text}</span>
        )
      )}
    </>
  )
}

function Kbd({ children }) {
  return (
    <kbd className="inline-flex h-5 min-w-[20px] items-center justify-center rounded border border-line/[0.14] bg-surface-2 px-1.5 font-mono text-[10px] text-ink-secondary">
      {children}
    </kbd>
  )
}

export default function CommandPalette({ open, onOpenChange, onNavigate }) {
  const { lang, t, toggleLang } = useLanguage()
  const uid = useId()
  const inputId = `${uid}-cmd-input`
  const listboxId = `${uid}-cmd-listbox`
  const optionId = (index) => `${uid}-cmd-opt-${index}`

  const [query, setQuery] = useState('')
  const [stack, setStack] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [running, setRunning] = useState(null)
  const [recentIds, setRecentIds] = useState(['nav-projects', 'copy-email'])

  const inputRef = useRef(null)
  const listRef = useRef(null)
  const holdTimer = useRef(null)

  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  const items = useMemo(() => {
    const navGroup = lang === 'en' ? 'Navigation' : '页面导航'
    const actionGroup = lang === 'en' ? 'Quick Actions' : '快捷操作'
    const socialGroup = lang === 'en' ? 'Profiles' : '社交主页'

    return [
      {
        id: 'nav-home',
        label: t('nav-home'),
        icon: <Home className="w-4 h-4" />,
        group: navGroup,
        keywords: ['hero', 'top', 'overview', '首页'],
        action: () => onNavigate('#hero'),
      },
      {
        id: 'nav-about',
        label: t('about-title'),
        icon: <User className="w-4 h-4" />,
        group: navGroup,
        keywords: ['bio', 'fortinet', 'vancouver', 'xian', '关于我'],
        action: () => onNavigate('#about'),
      },
      {
        id: 'nav-experience',
        label: t('exp-title'),
        icon: <Briefcase className="w-4 h-4" />,
        group: navGroup,
        keywords: ['work', 'fortinet', 'nokia', 'iqvia', 'wuxi', 'bosda', 'sparklease', '工作经历'],
        action: () => onNavigate('#experience'),
      },
      {
        id: 'nav-education',
        label: t('edu-title'),
        icon: <GraduationCap className="w-4 h-4" />,
        group: navGroup,
        keywords: ['georgia tech', 'waterloo', 'uwaterloo', 'mscs', '滑铁卢', '佐治亚', '教育'],
        action: () => onNavigate('#education'),
      },
      {
        id: 'nav-projects',
        label: t('proj-title'),
        icon: <Code2 className="w-4 h-4" />,
        group: navGroup,
        keywords: ['work', 'portfolio', 'xiangqi', 'tldr', 'news', 'digest', 'lemma', 'math lock', 'chess', 'cc3k', '简报', '项目'],
        action: () => onNavigate('projects'),
      },
      ...projects
        .filter((proj) => proj.liveUrl)
        .map((proj) => {
          const title = lang === 'cn' && proj.titleCn ? proj.titleCn : proj.title
          const liveAction =
            (typeof proj.liveLabel === 'object' ? proj.liveLabel[lang] || proj.liveLabel.en : proj.liveLabel) ||
            (lang === 'en' ? 'Open Live Demo' : '在线演示')
          return {
            id: `live-${proj.id}`,
            label: lang === 'en' ? `${liveAction}: ${title}` : `${liveAction}：${title}`,
            icon: <Globe className="w-4 h-4" />,
            group: navGroup,
            keywords: ['live', 'demo', 'play', 'xiangqi', 'chess', '在线', '试玩', ...proj.tags],
            href: proj.liveUrl,
            action: () => window.open(proj.liveUrl, '_blank', 'noopener,noreferrer'),
          }
        }),
      {
        id: 'browse-repos',
        label: lang === 'en' ? 'Open Project Source…' : '查看项目源码…',
        icon: <FolderGit2 className="w-4 h-4" />,
        group: navGroup,
        keywords: ['github', 'repo', 'source', 'code', '源码'],
        placeholder: lang === 'en' ? 'Choose a project repository…' : '选择项目仓库…',
        children: projects.map((proj) => ({
          id: `repo-${proj.id}`,
          label: lang === 'cn' && proj.titleCn ? proj.titleCn : proj.title,
          icon: <FolderGit2 className="w-4 h-4" />,
          group: lang === 'en' ? 'GitHub Repositories' : 'GitHub 仓库',
          keywords: [...proj.tags, proj.title, ...(proj.titleCn ? [proj.titleCn] : [])],
          href: proj.link,
          action: () => window.open(proj.link, '_blank', 'noopener,noreferrer'),
        })),
      },
      {
        id: 'nav-resume',
        label: t('resume-title'),
        icon: <FileText className="w-4 h-4" />,
        group: navGroup,
        keywords: ['cv', 'pdf', '简历'],
        action: () => onNavigate('resume'),
      },
      {
        id: 'nav-zhihu',
        label: t('nav-zhihu'),
        icon: <BookOpen className="w-4 h-4" />,
        group: navGroup,
        keywords: ['articles', 'essays', 'writing', 'blog', '知乎'],
        action: () => onNavigate('zhihu'),
      },
      {
        id: 'nav-contact',
        label: t('nav-contact'),
        icon: <Mail className="w-4 h-4" />,
        group: navGroup,
        keywords: ['email', 'phone', 'wechat', '联系'],
        action: () => onNavigate('#contact'),
      },
      {
        id: 'toggle-lang',
        label:
          lang === 'en'
            ? 'Switch Language to 中文 (Chinese)'
            : '切换语言为 English (英文)',
        icon: <Languages className="w-4 h-4" />,
        group: actionGroup,
        keywords: ['language', 'chinese', 'english', 'translate', '中文', '英文'],
        action: () => toggleLang(),
      },
      {
        id: 'copy-email',
        label:
          lang === 'en'
            ? 'Copy Email Address (s314liu@gmail.com)'
            : '复制邮箱地址 (s314liu@gmail.com)',
        icon: <Copy className="w-4 h-4" />,
        group: actionGroup,
        keywords: ['mail', 'clipboard', 'contact', '邮箱'],
        action: () => navigator.clipboard.writeText('s314liu@gmail.com'),
      },
      {
        id: 'download-resume',
        label: lang === 'en' ? 'Download Resume PDF' : '下载 PDF 简历',
        icon: <Download className="w-4 h-4" />,
        group: actionGroup,
        keywords: ['pdf', 'cv', 'save', '下载'],
        action: () => {
          const file =
            lang === 'en' ? 'Shawn_Liu_Resume.pdf' : 'Shawn_Liu_Resume_CN.pdf'
          const a = document.createElement('a')
          a.href = `${baseUrl}Files/${file}`
          a.download = file
          document.body.appendChild(a)
          a.click()
          a.remove()
        },
      },
      {
        id: 'open-github',
        label: 'GitHub (@s655liu)',
        icon: <ArrowUpRight className="w-4 h-4" />,
        group: socialGroup,
        keywords: ['git', 'code', 'profile'],
        href: 'https://github.com/s655liu',
        action: () =>
          window.open('https://github.com/s655liu', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        label: 'LinkedIn (Shawn Liu)',
        icon: <ArrowUpRight className="w-4 h-4" />,
        group: socialGroup,
        keywords: ['career', 'network', 'profile'],
        href: 'https://www.linkedin.com/in/shawn-liu-399448170/',
        action: () =>
          window.open(
            'https://www.linkedin.com/in/shawn-liu-399448170/',
            '_blank',
            'noopener,noreferrer'
          ),
      },
    ]
  }, [baseUrl, lang, onNavigate, t, toggleLang])

  const page = stack[stack.length - 1]
  const recent = useMemo(
    () =>
      recentIds
        .map((id) => flatten(items).find((e) => e.item.id === id))
        .filter((e) => e !== undefined && !e.item.children)
        .slice(0, RECENT_LIMIT),
    [items, recentIds]
  )

  const sections = useMemo(
    () =>
      buildSections(
        page,
        items,
        query,
        recent,
        lang === 'en' ? 'Recent' : '最近使用'
      ),
    [items, lang, page, query, recent]
  )

  const rows = useMemo(() => sections.flatMap((s) => s.rows), [sections])
  const highlighted = Math.max(0, Math.min(activeIndex, rows.length - 1))
  const activeRow = open ? rows[highlighted] : undefined

  const closePalette = useCallback(() => {
    window.clearTimeout(holdTimer.current)
    setRunning(null)
    setQuery('')
    setStack([])
    setActiveIndex(0)
    onOpenChange(false)
  }, [onOpenChange])

  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => {
        inputRef.current?.focus()
      })
      return () => cancelAnimationFrame(id)
    }
    return undefined
  }, [open])

  useEffect(() => () => window.clearTimeout(holdTimer.current), [])

  useLayoutEffect(() => {
    if (!open || !listRef.current) return
    const rowEl = document.getElementById(optionId(highlighted))
    if (!rowEl) return
    const list = listRef.current
    const top = rowEl.offsetTop
    const bottom = top + rowEl.offsetHeight
    if (top < list.scrollTop + 8) {
      list.scrollTop = Math.max(0, top - 28)
    } else if (bottom > list.scrollTop + list.clientHeight - 8) {
      list.scrollTop = bottom - list.clientHeight + 8
    }
  })

  const choose = (row) => {
    if (!row || running) return
    if (row.item.children) {
      setStack((prev) => [...prev, row.item])
      setQuery('')
      setActiveIndex(0)
      inputRef.current?.focus()
      return
    }

    const finish = () => {
      setRunning({ key: row.key, phase: 'done' })
      setRecentIds((ids) =>
        [row.item.id, ...ids.filter((id) => id !== row.item.id)].slice(0, RECENT_LIMIT)
      )
      holdTimer.current = window.setTimeout(() => {
        closePalette()
      }, 240)
    }

    const res = row.item.action?.()
    if (res instanceof Promise) {
      setRunning({ key: row.key, phase: 'pending' })
      res.then(finish, () => setRunning(null))
    } else {
      finish()
    }
  }

  const popPage = () => {
    if (stack.length === 0) return
    setStack((prev) => prev.slice(0, -1))
    setQuery('')
    setActiveIndex(0)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (running && e.key !== 'Escape') {
      e.preventDefault()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (rows.length > 0) setActiveIndex((highlighted + 1) % rows.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (rows.length > 0) setActiveIndex((highlighted - 1 + rows.length) % rows.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (activeRow) choose(activeRow)
    } else if (e.key === 'Backspace' && query === '' && stack.length > 0) {
      e.preventDefault()
      popPage()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      closePalette()
    }
  }

  let rowIndex = -1

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Command palette' : '命令面板'}
          className="fixed inset-0 z-[90] flex items-start justify-center pt-[13vh] px-4"
        >
          <motion.div
            key="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closePalette}
            aria-hidden="true"
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.div
            key="cmd-dialog"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-line/[0.14] bg-surface-1/98 backdrop-blur-2xl shadow-elevated"
          >
            {/* Input Bar */}
            <div className="flex h-12 items-center gap-2.5 px-4 border-b border-line/[0.08]">
              <Search aria-hidden="true" className="w-4 h-4 shrink-0 text-ink-secondary" />
              {stack.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  tabIndex={-1}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={popPage}
                  className="inline-flex h-6 shrink-0 items-center rounded-md bg-surface-2 border border-line/[0.12] px-2 font-mono text-xs text-ink-primary hover:border-primary/40 transition-colors"
                >
                  {p.label}
                </button>
              ))}
              <label htmlFor={inputId} className="sr-only">
                {lang === 'en' ? 'Search commands' : '搜索命令'}
              </label>
              <input
                id={inputId}
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls={listboxId}
                aria-activedescendant={activeRow ? optionId(highlighted) : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={handleKeyDown}
                placeholder={
                  page?.placeholder ??
                  (lang === 'en'
                    ? 'Jump to section, project, or action…'
                    : '搜索页面、项目或快捷操作…')
                }
                autoComplete="off"
                spellCheck="false"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="text-[11px] font-mono text-ink-secondary hover:text-ink-primary px-1.5 py-0.5 rounded border border-line/[0.12] bg-surface-2"
              >
                ESC
              </button>
            </div>

            {/* Results Listbox */}
            <div
              id={listboxId}
              ref={listRef}
              role="listbox"
              aria-label={page ? page.label : 'Commands'}
              onPointerDown={(e) => e.preventDefault()}
              className="max-h-80 overflow-y-auto overscroll-contain p-2"
            >
              {sections.map((section) => (
                <div key={section.key} role="group" className="mb-1 last:mb-0">
                  {section.label && (
                    <div className="px-2.5 pt-2 pb-1 font-mono text-[11px] text-ink-muted">
                      {section.label}
                    </div>
                  )}
                  {section.rows.map((row) => {
                    rowIndex += 1
                    const idx = rowIndex
                    const isSelected = idx === highlighted
                    const status = running?.key === row.key ? running.phase : undefined

                    return (
                      <div
                        key={row.key}
                        id={optionId(idx)}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => choose(row)}
                        onPointerMove={(e) => {
                          if (e.pointerType === 'mouse' && !running && idx !== highlighted) {
                            setActiveIndex(idx)
                          }
                        }}
                        className={cn(
                          'flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm transition-colors',
                          isSelected
                            ? 'bg-surface-2 text-ink-primary'
                            : 'text-ink-secondary hover:text-ink-primary'
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'flex w-4 h-4 shrink-0 items-center justify-center',
                            isSelected ? 'text-primary' : 'text-ink-muted'
                          )}
                        >
                          {row.item.icon}
                        </span>

                        <span className="min-w-0 flex-1 truncate">
                          {row.path.map((p) => (
                            <span key={p.id} className="text-ink-muted">
                              {p.label}
                              <span aria-hidden="true"> › </span>
                            </span>
                          ))}
                          <Highlighted text={row.item.label} matches={row.matches} />
                        </span>

                        <span className="flex shrink-0 items-center text-ink-muted">
                          {status === 'pending' ? (
                            <LoaderCircle className="w-4 h-4 animate-spin text-primary" />
                          ) : status === 'done' ? (
                            <Check className="w-4 h-4 text-primary" />
                          ) : row.item.children ? (
                            <ChevronRight className="w-4 h-4" />
                          ) : row.item.href ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : null}
                        </span>
                      </div>
                    )
                  })}
                </div>
              ))}

              {rows.length === 0 && (
                <p className="py-8 text-center text-sm text-ink-secondary">
                  {lang === 'en'
                    ? `No matching commands for “${query.trim()}”`
                    : `未找到与 “${query.trim()}” 匹配的命令`}
                </p>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between gap-3 border-t border-line/[0.08] bg-background/50 px-4 py-2.5 text-[11px] font-mono text-ink-secondary">
              <span className="flex items-center gap-1.5">
                <Kbd>↑</Kbd>
                <Kbd>↓</Kbd>
                <span className="mr-2">{lang === 'en' ? 'Navigate' : '上下选择'}</span>
                <Kbd>↵</Kbd>
                <span>
                  {activeRow?.item.children
                    ? lang === 'en'
                      ? 'Open'
                      : '展开'
                    : lang === 'en'
                      ? 'Run'
                      : '执行'}
                </span>
              </span>
              {stack.length > 0 && (
                <span className="flex items-center gap-1.5">
                  <Kbd>⌫</Kbd>
                  <span>{lang === 'en' ? 'Back' : '返回'}</span>
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
