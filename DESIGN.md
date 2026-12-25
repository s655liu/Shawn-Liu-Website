# DESIGN.md — Shawn Liu Personal Portfolio

## 1. Visual World & Mode
- **Surface Mode:** `Experience` + `Persuade` (Personal engineering portfolio & bilingual essay showcase).
- **Visual Direction:** **Precision Engineering Monograph** — calm obsidian surfaces, architectural hairlines, intentional left-aligned editorial typography, authentic un-filtered travel/project imagery, and a functional interactive `zsh` terminal treated as a real craft instrument rather than a sci-fi costume.

## 2. Color & Surface Tokens
- **Canvas (`--bg-canvas`):** `#09090b` (Deep zinc obsidian)
- **Elevated Surface 1 (`--bg-surface-1`):** `#111216` (Cards, terminal body, navigation popover)
- **Elevated Surface 2 (`--bg-surface-2`):** `#181a20` (Interactive hover state, terminal header bar, tag chips)
- **Hairline Borders (`--border-subtle` / `--border-strong`):** `rgba(255, 255, 255, 0.08)` / `rgba(255, 255, 255, 0.16)`
- **Primary Ink (`--fg-primary`):** `#f4f4f6` (Warm off-white; avoids harsh pure-white halation)
- **Secondary Ink (`--fg-secondary`):** `#a1a1aa` (WCAG AA `≥4.5:1` across all dark surfaces)
- **Muted Metadata Ink (`--fg-muted`):** `#71717a` (Reserved strictly for non-essential dividers and secondary timestamps `≥3:1`)
- **Primary Accent (`--accent-primary`):** `#5eead4` (Jade-mint — single deliberate bright accent for primary CTA, active nav indicator, terminal prompt, and `:focus-visible` outlines)
- **Accent Ink (`--accent-ink`):** `#061311` (High-contrast dark text on `#5eead4` fills)

## 3. Global Typography — Option C (`freefaces-gallery`)
Unified **Editorial Technologist** pairing across both English (`lang="en"`) and Chinese (`lang="zh-CN"`):

- **Display / Section Headings (`--font-display`):** `'Instrument Serif', 'Songti SC', 'Noto Serif SC', Georgia, serif` (`font-weight: 400; font-synthesis-weight: none; letter-spacing: -0.012em`)
- **Body & UI Prose (`--font-sans`):** `'Work Sans', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', 'Microsoft YaHei', sans-serif`
- **Code, Terminal & Metadata (`--font-mono`):** `'Commit Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

### Type Rules
- **Display & Section Headings:** Set in `--font-display` (`Instrument Serif` + CJK editorial serif) at authentic `400` weight (`font-synthesis-weight: none`) with natural title/sentence case (no uppercase monospace headings), `letter-spacing: -0.012em`, `text-wrap: balance`, max hero size `5.5rem`.
- **Body Copy:** Set in `--font-sans`, `16px–18px`, `line-height: 1.65`, measure capped at `65–72ch`.
- **Monospace Discipline:** `--font-mono` is used exclusively for terminal input/output, dates/periods (`tabular-nums`), geographic coordinates, and tech stack tags.

## 4. Layout, Spacing & Anti-Slop Rules
- **4-Point Spacing Rhythm:** Strict multiples of `4px` (`4, 8, 12, 16, 24, 32, 48, 64, 80, 96`), with more vertical breathing room above section headings than below them.
- **Left-Aligned Hierarchy:** All primary sections, cards, and the contact footer align left on a shared `max-w-6xl` (`1152px`) container grid.
- **Refusals:** Zero neon drop-shadows/glows, zero gradient text, zero tiny all-caps section eyebrows (`PROJECT_01`, `POST_01`), zero fake cyber-HUD overlays (`SHAWN_LIU.EXE`, scanlines), zero one-sided accent bars on rounded boxes, and one clear primary CTA per view.

## 5. Tactile Motion, Interactive Instruments & Accessibility
- **Global Guard:** `<MotionConfig reducedMotion="user">` at root; WebGL backdrop renders a single calm static frame when `prefers-reduced-motion: reduce` is enabled.
- **Signature Micro-Interactions & Developer Instruments:**
  1. **Tab Pill Glide (`layoutId`):** Active indicator glides between navigation items in the top navbar.
  2. **Origin-Aware Menus:** Dropdowns scale from `transform-origin: top right`.
  3. **Magnetic Primary CTA:** Desktop pointer attraction (`≤7px` container, `≤11px` inner label) on the Hero primary CTA.
  4. **Physical Keycap `CommandButton` + `⌘K` / `Ctrl+K` `CommandPalette` (`kokonutui`):** Sinking 2px keycaps in the navbar open a fuzzy-searchable command palette with nested GitHub repository drill-down and quick actions.
  5. **Scrubbable `ScrollIndex` Rail (`kokonutui`):** Right-margin section scrub rail on Home with Gaussian pointer magnification and drag-to-scrub.
  6. **Inline System Architecture Flow Cards (`archify`):** Expandable 4-stage role + guard + outcome pipelines (continuous 4-column horizontal rails on spotlight **Web** / **iOS Apps** cards, vertical stacks on **Systems & C++** cards and mobile) on `#/projects`.
  7. **Terminal Telemetry Shimmer (`colorion-text-effects`):** Pure-CSS monochrome/jade sweep on the terminal prompt header, disabled under `prefers-reduced-motion: reduce`.
