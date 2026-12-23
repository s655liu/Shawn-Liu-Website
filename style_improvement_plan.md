# Shawn Liu Portfolio — Style Improvement Plan

Approved design and engineering plan for [shawn-liu-website.vercel.app](https://shawn-liu-website.vercel.app).

## Confirmed Design Choices

1. **Typography (`freefaces-gallery`):**
   - **Global Option C — Editorial Technologist (English + Chinese):**
     - **Display / Headings (`--font-display`):** `Instrument Serif` + `'Songti SC', 'Noto Serif SC', Georgia, serif` (`font-weight: 400; font-synthesis-weight: none`).
     - **Body / UI (`--font-sans`):** `Work Sans` + `'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif`.
     - **Code / Terminal / Metadata (`--font-mono`):** `Commit Mono`.
2. **Homepage Structure:**
   - Keep the homepage sequence focused: `Hero` → `TerminalContainer` (`About`, `Experience`, `Education`) → `Contact`.
   - Do **not** add a Featured Projects preview to the homepage; keep Projects dedicated at `#/projects` (modularized in `src/projects.js`).
3. **Lightweight Backdrop (`BackgroundCanvas` + `svg-patterns`):**
   - Replace Three.js (`three`, `@react-three/fiber`, `@react-three/drei`) and the external `grainy-gradients.vercel.app/noise.svg` request with a zero-dependency native WebGL Simplex wave canvas plus an offline deterministic `svg-patterns` geometric contour/grid overlay.
4. **Configuration & Asset Diet (`project-constitution.md`):**
   - Update `tailwind.config.js` and `src/index.css` with semantic dark-mode tokens.
   - Back up `>500 KB` originals from `public/Images/` to `_image_backups/` (gitignored) before converting active heavy PNGs to `<500 KB` WebP assets.

---

## Phased Checklist

### Phase 1 — Visual Direction, Tokens & Typography (`impeccable`, `freefaces-gallery`, `ui-ux-pro-max`)
- [x] Author `DESIGN.md` as the single source of visual truth (*Precision Engineering Monograph*).
- [x] Configure semantic surface, ink, border, and jade-mint (`#5eead4`) tokens in `src/index.css` and `tailwind.config.js`.
- [x] Wire global Option C (`Instrument Serif` + `Work Sans` + `Commit Mono`) with CJK editorial serif fallbacks, browser surface theming (`::selection`, `:focus-visible`, scrollbars, `tabular-nums`), and `65–72ch` prose measure.

### Phase 2 — Lightweight Native WebGL & Offline SVG Pattern (`svg-patterns`)
- [x] Replace Three.js `BackgroundCanvas.jsx` with a zero-dependency native WebGL Simplex wave shader that pauses when hidden and renders a calm static frame under `prefers-reduced-motion: reduce`.
- [x] Generate an offline `svg-patterns` component (`swiss-grid` in `src/components/BackdropPattern.jsx`) to replace external `noise.svg`.

### Phase 3 — Home Sections, Navigation & Tactile Motion (`ui-craft`, `animate`, `kokonutui`, `colorion-text-effects`)
- [x] Wrap app in `<MotionConfig reducedMotion="user">` and gate `CustomCursor` strictly to desktop fine pointers.
- [x] Upgrade `Navbar.jsx` to 5 clean top-level destinations (`Overview`, `Projects`, `Resume`, `Zhihu`, `Contact`) with Home scroll-spy, `ui-craft` **Tab Pill Glide** (`layoutId`), **Origin-Aware** mobile menu (`transform-origin: top right`), and `kokonutui` **CommandButton** (`⌘K` / `Ctrl+K` physical sinking keycaps).
- [x] Add global **`⌘K` / `Ctrl+K` Command Palette** (`src/components/CommandPalette.jsx`, adapted from `kokonutui` `action-search-bar`) with fuzzy search, nested project repository sub-page, language toggle, and 1-keystroke email copy.
- [x] Add right-margin scrubbable **Scroll Index** rail on Home (`src/components/ScrollIndex.jsx`, adapted from `kokonutui` `scroll-index`) with dock-style pointer magnification, drag-to-scrub, and keyboard roving tab stop.
- [x] Refine `Hero.jsx`: single primary **Magnetic CTA** (`View Projects`) + secondary quiet link (`Contact Me`), no neon drop-shadow halos, balanced responsive display scale (`320px` safe), and clean Shanghai backdrop framing.
- [x] Upgrade `TerminalContainer.jsx` with tappable quick-command pills alongside keyboard CLI input and subtle `colorion-text-effects` monochrome/jade prompt shimmer (`prefers-reduced-motion` safe).
- [x] Clean up `About.jsx` (authentic Xi'an portrait framing without fake sci-fi HUD labels or CRT scanlines), `Experience.jsx` (normalized company logo tiles + structured 2-column editorial timeline), `Education.jsx` (bilingual Georgia Tech & UWaterloo cards), and `Contact.jsx` (left-aligned editorial 2-column footer preserving GitHub `s655liu`, LinkedIn, WeChat, Instagram, Email, and Phone).

### Phase 4 — Standalone Views (`Projects`, `Resume`, `ZhihuPosts`, `archify`)
- [x] Extract project items into `src/projects.js` and restyle `Projects.jsx` cards with clean display headings, category filter pill glide, expandable bilingual **System Architecture & Guard Flow Cards** (`src/components/ProjectArchitecture.jsx` following `archify` role/guard/outcome composition), and crisp hover elevation.
- [x] Restyle `Resume.jsx` and `ZhihuPosts.jsx` to match the unified typography, hairline borders, and left-aligned layout hierarchy.

### Phase 5 — Asset Optimization, Bundle Splitting & QA (`website-speed-up`, `launch-checklist`)
- [x] Convert `public/Images/` >500 KB PNGs (`Shanghai_1`, `Me in Xi'an`, `chess`, `cc3k`, `xiangqi-pro`) to `<365 KB` optimized JPEGs (`fetchpriority="high"` on Hero; `loading="lazy"` below the fold) and remove temporary backups after verification.
- [x] Prune unused heavy dependencies (`three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `split-type`) via `npm uninstall`.
- [x] Lazy-load `Projects`, `Resume`, and `ZhihuPosts` routes in `App.jsx` and add `ErrorBoundary.jsx`.
- [x] Add `1200×630` Open Graph social card (`public/Images/og-card.jpg`), `Person` JSON-LD schema, dynamic page titles, `popstate` + `hashchange` history sync, `/robots.txt`, `sitemap.xml`, `.eslintrc.cjs`, and verify `npm run lint`, `npm run build`, and `http://localhost:5173`.
