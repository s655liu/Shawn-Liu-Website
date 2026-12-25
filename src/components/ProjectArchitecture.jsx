import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react'

const getLocalized = (value, lang) => {
  if (!value) return ''
  return typeof value === 'object' ? value[lang] || value.en || value.cn || '' : value
}

export default function ProjectArchitecture({
  architecture,
  lang = 'en',
  layout = 'vertical',
}) {
  if (!architecture?.stages?.length) return null

  const summary = getLocalized(architecture.summary, lang)
  const total = architecture.stages.length
  const isHorizontal = layout === 'horizontal'

  return (
    <div className="pt-5 border-t border-line/[0.08]">
      <ol
        className={
          isHorizontal
            ? 'grid grid-cols-1 xl:grid-cols-4 gap-3 xl:gap-4 list-none'
            : 'grid grid-cols-1 gap-3 list-none'
        }
      >
        {architecture.stages.map((stage, idx) => {
          const isGuard = stage.kind === 'guard'
          const isOutcome = stage.kind === 'outcome'
          const hasNext = idx < total - 1

          return (
            <li key={idx} className="relative flex flex-col">
              <div
                className={`flex-1 rounded-xl p-4 border transition-colors ${
                  isGuard
                    ? 'bg-primary/[0.08] border-primary/40'
                    : isOutcome
                      ? 'bg-surface-2/85 border-line/[0.14]'
                      : 'bg-background/80 border-line/[0.10]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex items-center gap-2 font-mono text-xs ${
                      isGuard ? 'text-primary' : 'text-ink-secondary'
                    }`}
                  >
                    {isGuard && (
                      <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{getLocalized(stage.role, lang)}</span>
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isGuard ? 'text-primary' : 'text-ink-secondary'
                    }`}
                  >
                    {idx + 1}/{total}
                  </span>
                </div>

                <div className="text-sm font-medium text-ink-primary leading-snug">
                  {getLocalized(stage.label, lang)}
                </div>
                <div className="text-xs font-mono text-ink-secondary mt-1 leading-relaxed">
                  {getLocalized(stage.sublabel, lang)}
                </div>
              </div>

              {hasNext && (
                <div
                  aria-hidden="true"
                  className={
                    isHorizontal
                      ? 'flex xl:hidden justify-center pt-2 text-ink-secondary'
                      : 'flex justify-center pt-2 text-ink-secondary'
                  }
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              )}

              {isHorizontal && hasNext && (
                <div
                  aria-hidden="true"
                  className="hidden xl:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-4 items-center justify-center text-ink-secondary"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {summary && (
        <p className="mt-4 text-xs sm:text-sm text-ink-secondary leading-relaxed max-w-[72ch]">
          {summary}
        </p>
      )}
    </div>
  )
}
