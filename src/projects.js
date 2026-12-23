export const projects = [
  {
    id: 'math-lock',
    title: 'Math Lock',
    category: 'web-mobile',
    desc: {
      en: 'Interactive iOS and web lock-screen learning app that surfaces bite-sized competition math problems directly on your phone keyguard.',
      cn: '交互式移动端锁屏数学学习应用，将碎片化数学思维与竞赛题直接呈现在手机锁屏小组件上。',
    },
    image: 'Images/math-lock.png',
    width: 453,
    height: 834,
    fit: 'contain',
    tags: ['React', 'SwiftUI', 'WidgetKit', 'JavaScript'],
    link: 'https://github.com/s655liu/Math_Lock',
    architecture: {
      summary: {
        en: 'WidgetKit timeline & difficulty guard keeps lock-screen prompts fresh within iOS memory limits.',
        cn: '通过 WidgetKit 时间线预算与难度守卫，在 iOS 锁屏内存限制内保持题目即时刷新。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Store', cn: '题库层' },
          label: { en: 'Problem Bank', cn: '竞赛题库' },
          sublabel: { en: 'Tracks & LaTeX stems', cn: '分级题单与题干' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '守卫校验' },
          label: { en: 'Timeline Budget', cn: '刷新配额守卫' },
          sublabel: { en: 'WidgetKit quota & cache', cn: '小组件刷新与缓存控制' },
        },
        {
          kind: 'engine',
          role: { en: 'Surface', cn: '交互层' },
          label: { en: 'SwiftUI Keyguard', cn: 'SwiftUI 锁屏卡片' },
          sublabel: { en: 'Tap-to-solve prompt', cn: '锁屏轻量答题交互' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态闭环' },
          label: { en: 'Streak & Sync', cn: '进度与连胜同步' },
          sublabel: { en: 'App Group state write', cn: '共享容器状态持久化' },
        },
      ],
    },
  },
  {
    id: 'xiangqi-pro',
    title: 'Xiangqi (Chinese Chess)',
    category: 'web-mobile',
    desc: {
      en: 'Real-time online Chinese Chess platform featuring AI matchmaking, live Socket.IO rooms, and classical board ergonomics.',
      cn: '支持实时多人对战与 AI 匹配的中国象棋在线对弈平台，基于 Flask 与 Socket.IO 构建。',
    },
    image: 'Images/xiangqi-pro.jpg',
    width: 1024,
    height: 1024,
    fit: 'cover',
    tags: ['Flask', 'Socket.IO', 'JavaScript', 'Python'],
    link: 'https://github.com/s655liu/Chinese-Chess',
    architecture: {
      summary: {
        en: 'Server-authoritative move & flying-general guard prevents illegal board desync across live rooms.',
        cn: '服务端权威走子与“老将照面/困毙”规则守卫，杜绝多人实时房间状态不同步。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Client', cn: '客户端' },
          label: { en: 'Board UI', cn: '象棋棋盘前端' },
          sublabel: { en: 'JS + Socket.IO events', cn: '走子事件与房间重连' },
        },
        {
          kind: 'guard',
          role: { en: 'Guard', cn: '规则守卫' },
          label: { en: 'Legal Move Guard', cn: '合法走子与将军校验' },
          sublabel: { en: 'Turn lock & check rules', cn: '回合锁与将帅照面判定' },
        },
        {
          kind: 'engine',
          role: { en: 'Engine', cn: '核心服务' },
          label: { en: 'Flask + AI Match', cn: 'Flask 房间与 AI 引擎' },
          sublabel: { en: 'Room router or AI reply', cn: '在线撮合与 AI 应招' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态同步' },
          label: { en: 'Room Broadcast', cn: '全房实时广播' },
          sublabel: { en: 'Synced FEN & clock', cn: '局面与计时同步更新' },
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
    image: 'Images/chess.jpg',
    width: 1024,
    height: 969,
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
          sublabel: { en: 'Piece-square heuristics', cn: '子力与位置启发估值' },
        },
        {
          kind: 'outcome',
          role: { en: 'Outcome', cn: '状态落盘' },
          label: { en: 'State Commit', cn: '棋盘状态提交' },
          sublabel: { en: 'Move history & render', cn: '走法栈更新与重绘' },
        },
      ],
    },
  },
  {
    id: 'cc3k',
    title: 'CC3K-Villain',
    category: 'systems',
    desc: {
      en: 'Graphical rogue-lite dungeon crawler built in C++ with procedural floors, tactical enemy AI, and pixel rendering.',
      cn: '使用 C++ 与 olcPixelGameEngine 开发的图形化 Rogue-lite 地牢探险游戏。',
    },
    image: 'Images/cc3k.jpg',
    width: 1024,
    height: 1024,
    fit: 'cover',
    tags: ['C++', 'olcPixelGameEngine'],
    link: 'https://github.com/s655liu/CC3K-Villain',
    architecture: {
      summary: {
        en: 'Tile-occupancy and aggro-radius guard sequences player actions before deterministic enemy turns.',
        cn: '格位碰撞与仇恨半径守卫严格序列化玩家指令与敌人回合决策。',
      },
      stages: [
        {
          kind: 'source',
          role: { en: 'Generator', cn: '生成层' },
          label: { en: 'Floor Seed', cn: '程序化地牢生成' },
          sublabel: { en: 'Chambers, items & spawns', cn: '房间连通与怪物刷新' },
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
          label: { en: 'Sprite Framebuffer', cn: '像素帧缓冲输出' },
          sublabel: { en: 'HUD stats & floor advance', cn: '状态栏与层数推进' },
        },
      ],
    },
  },
]
