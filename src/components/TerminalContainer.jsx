import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { useLanguage } from '../context/LanguageContext'

const FOLDER_MAP = {
  // English
  about: 'about',
  'about/': 'about',
  projects: 'projects',
  'projects/': 'projects',
  experience: 'experience',
  'experience/': 'experience',
  experiences: 'experience',
  'experiences/': 'experience',
  education: 'education',
  'education/': 'education',
  resume: 'resume',
  'resume/': 'resume',
  zhihu: 'zhihu',
  'zhihu/': 'zhihu',
  contact: 'contact',
  'contact/': 'contact',

  // Chinese
  关于我: 'about',
  '关于我/': 'about',
  项目: 'projects',
  '项目/': 'projects',
  工作经历: 'experience',
  '工作经历/': 'experience',
  教育背景: 'education',
  '教育背景/': 'education',
  简历: 'resume',
  '简历/': 'resume',
  知乎: 'zhihu',
  '知乎/': 'zhihu',
  联系: 'contact',
  '联系/': 'contact',
}

const QUICK_COMMANDS = [
  { label: 'cd about', cmd: 'cd about' },
  { label: 'cd experience', cmd: 'cd experience' },
  { label: 'cd projects', cmd: 'cd projects' },
  { label: 'cd resume', cmd: 'cd resume' },
  { label: 'cd zhihu', cmd: 'cd zhihu' },
  { label: 'clear', cmd: 'clear' },
]

const TerminalContainer = ({ children, onNavigate }) => {
  const { lang, t } = useLanguage()
  const [command, setCommand] = useState('')
  const [currentDir, setCurrentDir] = useState('~')
  const inputRef = useRef(null)

  const [history, setHistory] = useState([
    { type: 'input', cmd: 'ls -la', dir: '~' },
    { type: 'ls' },
  ])

  const renderDirectoryList = () => (
    <div className="mt-3 mb-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-2 text-ink-secondary text-xs font-mono">
      <span className="text-primary/85">{t('term-about')}</span>
      <span className="text-primary/85">{t('term-exp')}</span>
      <span className="text-primary/85">{t('term-edu')}</span>
      <span className="text-primary/85">{t('term-proj')}</span>
      <span className="text-primary/85">{t('term-resume')}</span>
      <span className="text-primary/85">{lang === 'en' ? 'zhihu/' : '知乎/'}</span>
    </div>
  )

  const executeCommand = (cmdStr) => {
    const trimmed = cmdStr.trim()
    if (!trimmed) {
      setHistory((prev) => [...prev, { type: 'input', cmd: '', dir: currentDir }])
      return
    }

    const [rawCmd, ...rest] = trimmed.split(/\s+/)
    const cmd = rawCmd.toLowerCase()
    const arg = rest.join(' ')

    if (cmd === 'clear') {
      setHistory([])
      setCommand('')
      return
    }

    let outputEntry = null
    let nextDir = currentDir

    if (cmd === 'ls') {
      outputEntry = { type: 'ls' }
    } else if (cmd === 'cd') {
      const folderArg = arg.trim()
      if (!folderArg || folderArg === '~') {
        nextDir = '~'
        outputEntry = {
          type: 'output',
          content: (
            <div className="text-ink-secondary text-xs mt-1 mb-2 font-mono">
              {lang === 'en' ? 'Moved to home directory.' : '已回到主目录。'}
            </div>
          ),
        }
        if (onNavigate) onNavigate('#hero')
      } else {
        const target = FOLDER_MAP[folderArg] || FOLDER_MAP[folderArg.toLowerCase()]
        if ((target === 'projects' || target === 'resume' || target === 'zhihu') && onNavigate) {
          nextDir = `~/${target}`
          outputEntry = {
            type: 'output',
            content: (
              <div className="text-primary text-xs mt-1 mb-2 font-mono">
                {lang === 'en'
                  ? `Opening ${target} view...`
                  : `正在打开 ${folderArg} 页面...`}
              </div>
            ),
          }
          onNavigate(target)
        } else if (target) {
          nextDir = `~/${target}`
          outputEntry = {
            type: 'output',
            content: (
              <div className="text-primary text-xs mt-1 mb-2 font-mono">
                {lang === 'en'
                  ? `Jumped to #${target}`
                  : `已跳转至 ${folderArg}`}
              </div>
            ),
          }
          if (onNavigate) {
            onNavigate(`#${target}`)
          } else {
            const element = document.getElementById(target)
            if (element) element.scrollIntoView({ behavior: 'smooth' })
          }
        } else {
          outputEntry = {
            type: 'output',
            content: (
              <div className="text-accent font-mono text-xs mt-1 mb-2">
                {lang === 'en'
                  ? `cd: no such directory: ${folderArg} (try 'help')`
                  : `cd: 未找到目录: ${folderArg}（输入 help 查看命令）`}
              </div>
            ),
          }
        }
      }
    } else if (cmd === 'help') {
      outputEntry = {
        type: 'output',
        content: (
          <div className="text-ink-secondary text-xs mt-1 mb-2 space-y-1 font-mono">
            <p>Commands:</p>
            <p>  ls             list sections and pages</p>
            <p>  cd [target]    jump to about, experience, education, projects, resume, zhihu</p>
            <p>  clear          clear terminal output</p>
            <p>  help           show available commands</p>
          </div>
        ),
      }
    } else {
      outputEntry = {
        type: 'output',
        content: (
          <div className="text-accent font-mono text-xs mt-1 mb-2">
            zsh: command not found: {cmd} (type &apos;help&apos;)
          </div>
        ),
      }
    }

    setHistory((prev) => [
      ...prev,
      { type: 'input', cmd: cmdStr, dir: currentDir },
      ...(outputEntry ? [outputEntry] : []),
    ])

    setCurrentDir(nextDir)
    setCommand('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(command)
    }
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16 pt-12 pb-6">
        <div className="rounded-2xl border border-white/[0.08] bg-surface-1/85 backdrop-blur-xl shadow-surface overflow-hidden">
          {/* Terminal Top Bar */}
          <div className="bg-surface-2/80 border-b border-white/[0.08] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90" />
              <span className="ml-2 text-xs font-mono fx-terminal-shimmer">
                shawn@vancouver — zsh
              </span>
            </div>

            {/* Tappable Quick-Command Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_COMMANDS.map((item) => (
                <button
                  key={item.cmd}
                  type="button"
                  onClick={() => executeCommand(item.cmd)}
                  className="px-2.5 py-1 rounded-md bg-background/60 border border-white/[0.08] text-[11px] font-mono text-ink-secondary hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Terminal Body */}
          <div
            onClick={focusInput}
            className="p-5 sm:p-7 font-mono text-xs sm:text-sm cursor-text"
          >
            {history.map((item, index) => {
              if (item.type === 'input') {
                return (
                  <div key={index} className="flex items-center gap-2 text-ink-secondary">
                    <span className="text-primary font-semibold">shawn@desktop</span>
                    <span className="text-ink-muted">:</span>
                    <span className="text-ink-primary">{item.dir}</span>
                    <span className="text-ink-muted">$</span>
                    <span className="text-ink-primary whitespace-pre-wrap">{item.cmd}</span>
                  </div>
                )
              }
              if (item.type === 'ls') {
                return <div key={index}>{renderDirectoryList()}</div>
              }
              return <div key={index}>{item.content}</div>
            })}

            <div className="flex items-center gap-2 mt-1 relative">
              <span className="text-primary font-semibold shrink-0">shawn@desktop</span>
              <span className="text-ink-muted shrink-0">:</span>
              <span className="text-ink-primary shrink-0">{currentDir}</span>
              <span className="text-ink-muted shrink-0">$</span>

              <div className="relative flex items-center flex-1 min-w-[60px]">
                <label htmlFor="terminal-cli-input" className="sr-only">
                  Terminal command input
                </label>
                <input
                  id="terminal-cli-input"
                  ref={inputRef}
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={command ? '' : "type 'help' or click a command above"}
                  className="w-full bg-transparent font-mono text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted/70 focus:outline-none"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck="false"
                />
                {!command && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="hidden sm:inline-block w-1.5 h-4 bg-primary/80 shrink-0 rounded-[1px]"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">{children}</div>
    </>
  )
}

export default TerminalContainer
