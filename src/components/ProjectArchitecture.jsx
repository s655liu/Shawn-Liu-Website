import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react'

const getLocalized = (value, lang) => {
  if (!value) return ''
  return typeof value === 'object' ? value[lang] || value.en || value.cn || '' : value
}

export default function ProjectArchitecture({ architecture, lang = 'en' }) {
  if (!architecture?.stages?.length) return null

  const summary = getLocalized(architecture.summary, lang)

  return (
    <div className="mt-5 pt-5 border-t border-white/[0.08]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {architecture.stages.map((stage, idx) => {
          const isGuard = stage.kind === 'guard'
          const isOutcome = stage.kind === 'outcome'

          return (
            <div key={idx} className="relative flex flex-col">
              <div
                className={`flex-1 rounded-xl p-3 border transition-colors ${
                  isGuard
                    ? 'bg-primary/[0.07] border-primary/35'
                    : isOutcome
                      ? 'bg-surface-2/80 border-white/[0.14]'
                      : 'bg-background/70 border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                      isGuard ? 'text-primary' : 'text-ink-muted'
                    }`}
                  >
                    {isGuard && <ShieldCheck className="w-3 h-3 shrink-0" />}
                    <span>{getLocalized(stage.role, lang)}</span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-ink-muted">
                    {idx + 1}/4
                  </span>
                </div>

                <div className="text-xs sm:text-[13px] font-medium text-ink-primary leading-snug">
                  {getLocalized(stage.label, lang)}
                </div>
                <div className="text-[11px] font-mono text-ink-secondary mt-0.5 leading-snug">
                  {getLocalized(stage.sublabel, lang)}
                </div>
              </div>

              {idx < architecture.stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex sm:hidden justify-center py-1 text-ink-muted"
                >
                  <ArrowDown className="w-3 h-3" />
                </div>
              )}
              {idx % 2 === 0 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-2.5 items-center justify-center text-ink-muted"
                >
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {summary && (
        <p className="mt-3 text-xs text-ink-secondary leading-relaxed">
          {summary}
        </p>
      )}
    </div>
  )
}
