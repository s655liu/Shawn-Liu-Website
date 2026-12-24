export const projects = [
  {
    id: 'lemma',
    title: 'Lemma — Lock Screen Math',
    category: 'web-mobile',
    desc: {
      en: 'iOS 17+ Lock Screen & Home Screen math trainer with interactive WidgetKit AppIntents, parametric vector diagrams, and a Chalk & Ledger React simulator covering SAT, IB, AP Calculus, University, and AMC/Putnam tracks.',
      cn: '面向 iOS 17+ 的锁屏与桌面数学训练应用，基于 SwiftUI 与 WidgetKit AppIntent 实现锁屏答题、参数化矢量几何图与完整公式排版，配套 Chalk & Ledger Web 模拟器，覆盖 SAT、IB、AP 微积分、大学数学及 AMC/Putnam 竞赛题库。',
    },
    image: 'Images/lemma.png',
    width: 1440,
    height: 810,
    fit: 'cover',
    tags: ['SwiftUI', 'WidgetKit', 'React', 'SVG Diagrams'],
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
          label: { en: 'Curated + Procedural', cn: '精选与程序化题源' },
          sublabel: { en: 'SAT, IB, AP, Uni & AMC', cn: '覆盖标化、大学与竞赛' },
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
    id: 'xiangqi-pro',
    title: 'Xiangqi Pro (Chinese Chess)',
    category: 'web-mobile',
    desc: {
      en: 'Full-stack Chinese Chess platform redesigned with a Rosewood & Cinnabar UI, featuring an iterative-deepening Negamax + PVS AI engine, Elo-rated Quick Match and private Socket.IO rooms, move replay, evaluation bar, and bilingual EN/中文 rules diagrams.',
      cn: '采用“文人棋案”红木朱砂视觉重制的中国象棋全栈平台，内置迭代加深 Negamax + PVS 搜索 AI、Elo 匹配与私密联机房间、复盘与局势评估条，以及中英双语交互式规则图解。',
    },
    image: 'Images/xiangqi-pro.png',
    width: 1440,
    height: 810,
    fit: 'cover',
    tags: ['Flask', 'Socket.IO', 'PostgreSQL', 'Negamax AI'],
    liveUrl: 'https://chinese-chess-3hhm.onrender.com',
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
    id: 'chess',
    title: 'C++ Chess Engine',
    category: 'systems',
    desc: {
      en: 'Native C++ chess engine with alpha-beta Minimax search, move validation, and a custom Raylib graphical board.',
      cn: '基于 C++ 与 Raylib 构建的高性能国际象棋引擎，内置 Minimax 博弈树搜索 AI。',
    },
    image: 'Images/chess-cover.jpg',
    width: 1152,
    height: 648,
    fit: 'cover',
    tags: ['C++', 'Raylib', 'Minimax AI'],
    link: 'https://github.com/s655liu/Chess',
    architecture: {
      summary: {
        en: 'King-safety pin/check filter prunes illegal branches before alpha-beta evaluation.',
        cn: '王安全与牵制合法性过滤器在进入 Alpha-Beta 估值前剔除非法分支。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Input', cn: '输入层' },
          label: { en: 'Raylib Loop', cn: 'Raylib 渲染事件循环' },
          sublabel: { en: '60 FPS board pick', cn: '60 FPS 棋格拾取' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '规则守卫' },
          label: { en: 'King-Safety Filter', cn: '王安全与特殊走法守卫' },
          sublabel: { en: 'Pin, castling & en passant', cn: '牵制、易位与吃过路兵' },
        },
        {
          kind: 'engine',
          role: { en: 'Search', cn: '博弈搜索' },
          label: { en: 'Alpha-Beta Minimax', cn: 'Alpha-Beta 剪枝搜索' },
          sublabel: { en: 'Material + center heuristics', cn: '子力与中心控制估值' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态落盘' },
          label: { en: 'State Commit', cn: '棋盘状态提交' },
          sublabel: { en: 'Promotion, scoring & render', cn: '升变、计分与棋盘重绘' },
        },
      ],
    },
  },
  {
    id: 'cc3k',
    title: 'CC3K-Villain',
    category: 'systems',
    desc: {
      en: 'Graphical rogue-lite dungeon crawler built in C++ with multi-floor chambers, randomized entity spawns, race-based combat AI, and pixel rendering.',
      cn: '使用 C++ 与 olcPixelGameEngine 开发的图形化 Rogue-lite 地牢探险游戏，包含五层房间地图、随机实体刷新与种族战斗机制。',
    },
    image: 'Images/cc3k.jpg',
    width: 1024,
    height: 1024,
    fit: 'cover',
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
          sublabel: { en: 'FOV, HUD stats & floor advance', cn: '动态视野、状态栏与层数推进' },
        },
      ],
    },
  },
]
