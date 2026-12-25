export const projectSections = [
  {
    id: 'web',
    titleKey: 'proj-section-web',
    descKey: 'proj-section-web-desc',
    layout: 'spotlight',
  },
  {
    id: 'ios',
    titleKey: 'proj-section-ios',
    descKey: 'proj-section-ios-desc',
    layout: 'spotlight',
  },
  {
    id: 'systems',
    titleKey: 'proj-section-systems',
    descKey: 'proj-section-systems-desc',
    layout: 'grid',
  },
]

export const projects = [
  {
    id: 'xiangqi-pro',
    tier: 'flagship',
    title: 'Xiangqi Pro (Chinese Chess)',
    titleCn: 'Xiangqi Pro · 中国象棋',
    navTitle: { en: 'Xiangqi Pro', cn: 'Xiangqi Pro · 中国象棋' },
    category: 'web',
    scope: {
      en: 'Full-Stack Web & Real-Time AI',
      cn: '全栈 Web 与实时博弈 AI',
    },
    desc: {
      en: 'Full-stack Chinese Chess platform redesigned with a Rosewood & Cinnabar UI and bilingual EN/中文 rules diagrams. Powered by an iterative-deepening Negamax + PVS AI engine alongside Elo-rated Quick Match, private Socket.IO rooms, move replay, and a live evaluation bar.',
      cn: '采用“文人棋案”红木朱砂视觉重制的中国象棋全栈平台，支持中英双语交互式规则图解。内置迭代加深 Negamax + PVS 搜索 AI、Elo 匹配与私密联机房间，并提供复盘与实时局势评估条。',
    },
    image: 'Images/xiangqi-pro.png',
    imageAlt: {
      en: 'Xiangqi Pro web interface featuring a dark rosewood Chinese Chess board with cinnabar accents and live match controls',
      cn: 'Xiangqi Pro 中国象棋平台界面截图，展示红木朱砂风格矢量棋盘与对局入口',
    },
    width: 1440,
    height: 810,
    fit: 'cover',
    tags: ['Flask', 'Socket.IO', 'PostgreSQL', 'Negamax AI'],
    liveUrl: 'https://chinese-chess-3hhm.onrender.com',
    liveLabel: {
      en: 'Play Live',
      cn: '在线试玩',
    },
    link: 'https://github.com/s655liu/Chinese-Chess',
    architecture: {
      summary: {
        en: 'Server-authoritative Xiangqi rules guard enforces Horse-leg, Elephant-eye, Flying-General, and repetition limits across AI and live rooms.',
        cn: '服务端权威规则守卫严格校验别马腿、塞象眼、将帅照面与长将判负，保障人机与联机对局一致。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Client', cn: '客户端' },
          label: { en: 'Rosewood SVG Board', cn: '红木矢量棋盘前端' },
          sublabel: { en: 'EN/中文 UI, replay & hints', cn: '双语界面、复盘与提示' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '规则守卫' },
          label: { en: 'Xiangqi Rule Engine', cn: '完整象棋规则校验' },
          sublabel: { en: 'Horse-leg, perpetual check & clock', cn: '别马腿、长将与权威计时' },
        },
        {
          kind: 'engine',
          role: { en: 'Engine', cn: '核心引擎' },
          label: { en: 'Negamax + Socket.IO', cn: 'Negamax AI 与联机撮合' },
          sublabel: { en: 'PVS, Zobrist TT & Elo queue', cn: '置换表、剪枝与 Elo 匹配' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态同步' },
          label: { en: 'Live Sync & History', cn: '实时同步与战绩落盘' },
          sublabel: { en: 'PostgreSQL / SQLite state', cn: '对局记录与积分持久化' },
        },
      ],
    },
  },
  {
    id: 'tldr-cn',
    tier: 'flagship',
    title: 'TL-DR CN — Chinese Tech News Digest',
    titleCn: 'TL-DR CN · 中文科技新闻简报',
    navTitle: { en: 'TL-DR CN', cn: 'TL-DR CN · 科技简报' },
    category: 'web',
    scope: {
      en: 'Full-Stack Web & AI News Pipeline',
      cn: '全栈 Web 与 AI 资讯简报流水线',
    },
    desc: {
      en: 'Automated Chinese tech and Canadian policy briefing platform built with Flask, Neon Serverless Postgres, SQLite, and GitHub Actions. Concurrently aggregates 14 RSS feeds with SHA-256 deduplication, a runtime-switchable multi-LLM or offline extractive summarizer, multi-user 7-edition subscriber management, and daily Gmail newsletters delivered before 9 AM Vancouver time.',
      cn: '基于 Flask、Neon Serverless Postgres、SQLite 与 GitHub Actions 构建的中文科技与加拿大时政简报平台。并发抓取 14 个精选 RSS 源并执行 SHA-256 去重，支持运行时切换 Gemini / DeepSeek / Qwen / Ollama 及离线中文摘要引擎、多用户分刊订阅管理，每日温哥华早 9 点前自动投递 7 封主题邮件专刊。',
    },
    image: 'Images/tldr-cn.png',
    imageAlt: {
      en: 'TL-DR CN light-mode editorial web dashboard showing the runtime AI model switcher, Neon Postgres subscriber count, 7 topic tabs, instant TL;DR analyzer, and summarized Chinese tech news cards',
      cn: 'TL-DR CN 浅色编排网页控制台截图，展示运行时 AI 模型切换、Neon Postgres 订阅统计、7 大主题分类、即时摘要分析与中文科技简报卡片',
    },
    width: 1440,
    height: 810,
    fit: 'cover',
    tone: 'light',
    tags: ['Flask', 'Neon Postgres', 'SQLite', 'Multi-LLM NLP', 'GitHub Actions'],
    link: 'https://github.com/s655liu/TLDR-CN',
    architecture: {
      summary: {
        en: 'SHA-256 fingerprint dedup, round-robin feed balancing, and Origin/CSRF checks guard the pipeline before multi-LLM summarization and multi-subscriber delivery.',
        cn: 'SHA-256 内容指纹去重、多源轮询均衡与 Origin/CSRF 校验守卫在多模型摘要与多用户订阅推送前保障数据与接口安全。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Ingest', cn: '并发抓取' },
          label: { en: '14 RSS Feeds & Scraper', cn: '14 个 RSS 源与网页抓取' },
          sublabel: { en: 'ThreadPoolExecutor & URL paste', cn: '线程池并发抓取与单链解析' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '去重与安全守卫' },
          label: { en: 'SHA-256, Topic & CSRF', cn: 'SHA-256 去重与跨站防护' },
          sublabel: { en: 'Round-robin, 7 topics & Origin', cn: '多源均衡、7 类主题与 Origin 校验' },
        },
        {
          kind: 'engine',
          role: { en: 'NLP Engine', cn: '摘要引擎' },
          label: { en: 'Switchable Multi-LLM', cn: '可切换多模型与离线摘要' },
          sublabel: { en: 'Gemini, OpenAI, Ollama & offline', cn: '运行时切换模型与离线抽取回退' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '订阅与投递' },
          label: { en: 'Neon Subscribers & 7 Emails', cn: 'Neon 订阅库与每日 7 封专刊' },
          sublabel: { en: 'Postgres/SQLite, SMTP & Actions', cn: '分刊订阅管理与跨天缓存去重' },
        },
      ],
    },
  },
  {
    id: 'lemma',
    tier: 'flagship',
    title: 'Lemma — Lock Screen Math',
    titleCn: 'Lemma — 锁屏数学训练',
    navTitle: { en: 'Lemma', cn: 'Lemma · 锁屏数学' },
    category: 'ios',
    scope: {
      en: 'iOS 17+ & Web Simulator',
      cn: 'iOS 17+ 与 Web 模拟器',
    },
    desc: {
      en: 'iOS 17+ Lock Screen and Home Screen math trainer built with SwiftUI, interactive WidgetKit AppIntents, and parametric vector diagrams. Backed by a Supabase-synced problem repository with local procedural fallback and a Chalk & Ledger React simulator covering SAT, IB, AP Calculus, University, and AMC/Putnam tracks.',
      cn: '面向 iOS 17+ 的锁屏与桌面数学训练应用，基于 SwiftUI、WidgetKit AppIntent 与参数化矢量几何图实现锁屏直接答题。接入 Supabase 云端题库并支持本地程序化回退，配套 Chalk & Ledger Web 模拟器，覆盖 SAT、IB、AP 微积分、大学数学及 AMC/Putnam 竞赛题库。',
    },
    image: 'Images/lemma.png',
    imageAlt: {
      en: 'Lemma Lock Screen Studio interface showing an iOS Lock Screen math widget alongside the Chalk and Ledger web simulator controls',
      cn: 'Lemma 锁屏数学应用界面截图，展示 iOS 锁屏答题小组件与 Chalk & Ledger 模拟器面板',
    },
    width: 1440,
    height: 810,
    fit: 'cover',
    tone: 'light',
    tags: ['SwiftUI', 'WidgetKit', 'React', 'Supabase', 'SVG Diagrams'],
    link: 'https://github.com/s655liu/Math_Lock',
    architecture: {
      summary: {
        en: 'Smart surface router filters diagram-heavy prompts away from compact Lock Screen slots into Home Widgets and Rich Notifications.',
        cn: '智能载体路由守卫自动将含几何图的题目分流至桌面小组件与富通知，保持锁屏卡片轻量可读。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Hybrid Bank', cn: '混合题库' },
          label: { en: 'Supabase + Procedural', cn: 'Supabase 与程序化题源' },
          sublabel: { en: 'SAT, IB, AP, Uni & AMC banks', cn: '云端题库与本地程序化回退' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '载体守卫' },
          label: { en: 'Surface & Cadence', cn: '尺寸与刷新守卫' },
          sublabel: { en: 'Quiet hours & text filter', cn: '免打扰与锁屏文本过滤' },
        },
        {
          kind: 'engine',
          role: { en: 'Renderer', cn: '排版引擎' },
          label: { en: 'Math + Vector SVG', cn: '公式与参数化矢量图' },
          sublabel: { en: 'Stacked fractions & SwiftUI', cn: '分式排版与跨端几何图' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态闭环' },
          label: { en: 'Keyguard & Ledger', cn: '锁屏交互与错题本' },
          sublabel: { en: 'AppIntent & App Group sync', cn: 'AppIntent 答题与错题同步' },
        },
      ],
    },
  },
  {
    id: 'chess',
    tier: 'systems',
    title: 'C++ Chess Engine',
    titleCn: 'C++ 国际象棋引擎',
    navTitle: { en: 'C++ Chess Engine', cn: 'C++ 国际象棋引擎' },
    category: 'systems',
    scope: {
      en: 'Native C++17 & Raylib 5',
      cn: 'C++17 原生博弈引擎',
    },
    desc: {
      en: 'Native C++17 desktop chess engine with Raylib 5.0 featuring 4 AI levels (up to alpha-beta Minimax with move ordering and piece-square evaluation), full FIDE draw and special-move compliance, custom board setup mode, tournament scoring, and CTest verification.',
      cn: '基于 C++17 与 Raylib 5.0 构建的桌面国际象棋引擎，提供 4 档 AI 难度（最高支持走法排序与位置估值表的 Alpha-Beta 搜索）、完整易位/吃过路兵/三次重复/50 回合和棋规则、自定义摆盘模式、锦标赛计分与 CTest 单元测试。',
    },
    image: 'Images/chess.jpg',
    imageAlt: {
      en: 'Wooden chess pieces arranged on a dark matte chessboard representing the C++17 Chess Engine project',
      cn: '深色棋盘与木质国际象棋棋子封面图，展示 C++17 国际象棋引擎项目',
    },
    width: 1152,
    height: 648,
    fit: 'cover',
    tags: ['C++17', 'Raylib 5', 'Alpha-Beta AI', 'CTest'],
    link: 'https://github.com/s655liu/Chess',
    architecture: {
      summary: {
        en: 'King-safety, castling-path, and en-passant pin filters prune illegal branches and enforce 50-move, threefold, and insufficient-material draw rules.',
        cn: '王安全、易位路径与吃过路兵牵制守卫剔除非法走法，并完整校验 50 回合、三次重复与子力不足和棋规则。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Input & Setup', cn: '输入与摆盘' },
          label: { en: 'Raylib Loop & Setup Mode', cn: 'Raylib 交互与自定义摆盘' },
          sublabel: { en: '88px board, sidebar & validation', cn: '侧边栏、自定义布子与合法性校验' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '规则守卫' },
          label: { en: 'Full FIDE Rule Guard', cn: '完整国际象棋规则守卫' },
          sublabel: { en: 'Pins, castling, EP & draw rules', cn: '牵制、易位、吃过路兵与和棋判定' },
        },
        {
          kind: 'engine',
          role: { en: 'Search', cn: '分级 AI 搜索' },
          label: { en: '4-Level Alpha-Beta AI', cn: '四档分级 AI 与剪枝搜索' },
          sublabel: { en: 'Move ordering, PSTs & Perft', cn: '走法排序、位置估值表与 Perft' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态落盘' },
          label: { en: 'Tournament State Commit', cn: '对局计分与棋盘落盘' },
          sublabel: { en: 'Promotion, 1/0.5 scoring & render', cn: '升变弹窗、锦标赛计分与重绘' },
        },
      ],
    },
  },
  {
    id: 'cc3k',
    tier: 'systems',
    title: 'CC3K-Villain',
    titleCn: 'CC3K-Villain 地牢探险',
    navTitle: { en: 'CC3K-Villain', cn: 'CC3K-Villain 地牢' },
    category: 'systems',
    scope: {
      en: 'C++ Graphics & Game Loop',
      cn: 'C++ 像素图形与回合制引擎',
    },
    desc: {
      en: 'Graphical rogue-lite dungeon crawler built in C++ with 5-floor chamber layouts, randomized entity spawns, directional attack and potion controls, race-based combat AI, and pixel FOV rendering.',
      cn: '使用 C++ 与 olcPixelGameEngine 开发的图形化 Rogue-lite 地牢探险游戏，包含五层房间地图、随机实体刷新、定向攻击与药水交互、种族战斗机制与动态视野渲染。',
    },
    image: 'Images/cc3k.jpg',
    imageAlt: {
      en: 'Pixel-art dungeon scene from CC3K-Villain showing a warrior inside a circular field-of-view light ring surrounded by dungeon enemies',
      cn: 'CC3K-Villain 像素风地牢画面，展示角色视野光环与房间内的敌人和红龙',
    },
    width: 1024,
    height: 1024,
    fit: 'contain',
    tags: ['C++', 'olcPixelGameEngine'],
    link: 'https://github.com/s655liu/CC3K-Villain',
    architecture: {
      summary: {
        en: 'Tile-occupancy and aggro-radius guard sequences player actions before row-ordered enemy turns.',
        cn: '格位碰撞与仇恨半径守卫严格序列化玩家指令与按行列排序的敌人回合。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Floor Init', cn: '楼层初始化' },
          label: { en: 'Layouts & Spawner', cn: '地牢蓝图与随机刷新' },
          sublabel: { en: '5 floors, potions, gold & foes', cn: '五层房间、药水、金币与怪物' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '碰撞守卫' },
          label: { en: 'Tile & Aggro Guard', cn: '地形碰撞与视野守卫' },
          sublabel: { en: 'Walkability & radius check', cn: '通行判定与仇恨触发' },
        },
        {
          kind: 'engine',
          role: { en: 'Simulation', cn: '回合引擎' },
          label: { en: 'Turn & Combat AI', cn: '战术 AI 与战斗结算' },
          sublabel: { en: 'Race perks & damage', cn: '种族特性与伤害公式' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '像素渲染' },
          label: { en: 'Pixel & Decal Render', cn: '像素与贴图渲染' },
          sublabel: { en: 'FOV, HUD stats & win/floor state', cn: '动态视野、状态栏与通关推进' },
        },
      ],
    },
  },
]
