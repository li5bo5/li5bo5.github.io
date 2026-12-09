/**
 * Li5Bo5 个人主页唯一数据源
 * 修改这里的文案、项目列表或社交链接，刷新页面即可生效。
 * 默认零外部网络请求，保证国内秒开；终端内执行 `sync` 可按需向 GitHub API 刷新最新统计。
 */
window.SITE_DATA = {
  profile: {
    name: "Li5Bo5",
    username: "li5bo5",
    domain: "www.li5bo5.dpdns.org",
    repoName: "li5bo5.github.io",
    avatar: "assets/avatar.jpg",
    headline: "专注极低内存的 Windows 11 原生桌面工具与自动化脚本",
    summary:
      "自 2014 年活跃于 GitHub。偏爱用 Rust、Win32、Direct2D、Slint 与 C# 打磨轻量、无负担、常驻内存以 MB 计的效率软件，也写 Go、Python 与 PowerShell 解决日常网络和自动化问题。",
    githubUrl: "https://github.com/li5bo5",
    repoUrl: "https://github.com/li5bo5/li5bo5.github.io",
    // 如后续想公开邮箱或其他主页，直接填在这里即可自动显示
    email: "",
    blogUrl: "",
    joinedYear: 2014,
    snapshotDate: "2026-12-09",
    stats: {
      stars: 261,
      forks: 39,
      originalRepos: 10,
      publicRepos: 14,
      followers: 11
    }
  },

  // 核心原生桌面代表作（首页上半区重点展示）
  featuredProjects: [
    {
      name: "WinKit",
      repo: "li5bo5/WinKit",
      url: "https://github.com/li5bo5/WinKit",
      language: "Rust",
      stars: 129,
      forks: 8,
      updated: "2026-12-08",
      role: "Flagship",
      highlight: "129 Stars · 旗舰效率工具箱",
      description:
        "专为 Windows 11 设计的极致轻量且美观的效率工具箱。将 TodoList（待办工具）与 Clipboard（高级剪切板）深度整合，采用原生毛玻璃视觉体系。",
      specs: ["Rust", "Windows 11", "毛玻璃视觉", "待办 + 剪贴板"]
    },
    {
      name: "PinToDesk",
      repo: "li5bo5/PinToDesk",
      url: "https://github.com/li5bo5/PinToDesk",
      language: "C#",
      stars: 75,
      forks: 5,
      updated: "2026-11-24",
      role: "Desktop",
      highlight: "75 Stars · 桌面无感融合",
      description:
        "Win11 风格、极低占用、桌面融合的轻量待办工具。始终贴附于桌面、最小化到托盘，支持鼠标穿透，操作图标仅在悬停时浮现。",
      specs: ["C#", "鼠标穿透", "托盘常驻", "AGPL-3.0"]
    },
    {
      name: "MDReader",
      repo: "li5bo5/MDReader",
      url: "https://github.com/li5bo5/MDReader",
      language: "Rust",
      stars: 0,
      forks: 0,
      updated: "2026-12-03",
      role: "Native",
      highlight: "Win32 + Direct2D 原生渲染",
      description:
        "纯粹、极低内存的 Windows 原生 Markdown 阅读器。支持融合极简标题栏、文档大纲与 7 天文件历史、阅读与编辑双向同步滚动。",
      specs: ["Rust", "Win32", "Direct2D", "双向同步滚动"]
    },
    {
      name: "KuYin",
      repo: "li5bo5/KuYin",
      url: "https://github.com/li5bo5/KuYin",
      language: "Rust",
      stars: 0,
      forks: 0,
      updated: "2026-12-03",
      role: "Audio",
      highlight: "托盘零 WebView2 常驻 ≤ 15 MB",
      description:
        "Tauri 2 + Rust + Vue 3 驱动的第三方酷狗音乐概念版客户端。超低内存占用，基于 MediaPlayer 硬件解码，收起托盘释放 WebView2。",
      specs: ["Rust", "Tauri 2", "Vue 3", "硬件解码"]
    },
    {
      name: "AgyKit",
      repo: "li5bo5/AgyKit",
      url: "https://github.com/li5bo5/AgyKit",
      language: "Rust",
      stars: 0,
      forks: 0,
      updated: "2026-12-08",
      role: "Utility",
      highlight: "纯本地快照 · 零云端请求",
      description:
        "纯 Rust + Slint 原生 Antigravity 账号管理助手：零云端请求纯本地状态快照切号、零 CDP 劫持、原生顶栏跟随悬浮窗与 Telegram 远程控制。",
      specs: ["Rust", "Slint", "Telegram Bot", "AGPL-3.0"]
    }
  ],

  // 全部原创公开仓库索引（不含 Fork 与本站仓库）
  repositories: [
    {
      name: "WinKit",
      url: "https://github.com/li5bo5/WinKit",
      description: "Windows 11 极致轻量效率工具箱：深度整合 TodoList 与高级剪切板，毛玻璃视觉体系。",
      language: "Rust",
      category: "desktop",
      stars: 129,
      forks: 8,
      license: "",
      updated: "2026-12-08"
    },
    {
      name: "PinToDesk",
      url: "https://github.com/li5bo5/PinToDesk",
      description: "Win11 风格桌面融合轻量待办工具，极低占用，支持托盘与鼠标穿透。",
      language: "C#",
      category: "desktop",
      stars: 75,
      forks: 5,
      license: "AGPL-3.0",
      updated: "2026-11-24"
    },
    {
      name: "TVBox",
      url: "https://github.com/li5bo5/TVBox",
      description: "TVBox 与 IPTV 配置集合及 EPG 管理工具。",
      language: "JavaScript",
      category: "automation",
      stars: 33,
      forks: 10,
      license: "GPL-3.0",
      updated: "2026-11-24"
    },
    {
      name: "subs-check",
      url: "https://github.com/li5bo5/subs-check",
      description: "订阅测速与可用性检测工具深度二次/三次开发优化版。",
      language: "Go",
      category: "automation",
      stars: 11,
      forks: 4,
      license: "",
      updated: "2026-11-24"
    },
    {
      name: "Auto_Actions",
      url: "https://github.com/li5bo5/Auto_Actions",
      description: "基于 GitHub Actions 的天翼云盘自动签到脚本。",
      language: "Python",
      category: "automation",
      stars: 10,
      forks: 11,
      license: "",
      updated: "2026-12-08"
    },
    {
      name: "ZoomIt_CN",
      url: "https://github.com/li5bo5/ZoomIt_CN",
      description: "Sysinternals ZoomIt 汉化版，用于屏幕缩放、画笔标注与演示录制。",
      language: "Tools",
      category: "desktop",
      stars: 2,
      forks: 0,
      license: "",
      updated: "2026-11-24"
    },
    {
      name: "Oracle-Clash-Config",
      url: "https://github.com/li5bo5/Oracle-Clash-Config",
      description: "甲骨文云双栈代理集群、三端通用配置与 Mihomo / Clash 防泄露配参指南。",
      language: "PowerShell",
      category: "automation",
      stars: 1,
      forks: 1,
      license: "MIT",
      updated: "2026-12-03"
    },
    {
      name: "AgyKit",
      url: "https://github.com/li5bo5/AgyKit",
      description: "纯 Rust + Slint 原生 Antigravity 账号管理助手，纯本地状态快照切号与悬浮窗。",
      language: "Rust",
      category: "desktop",
      stars: 0,
      forks: 0,
      license: "AGPL-3.0",
      updated: "2026-12-08"
    },
    {
      name: "MDReader",
      url: "https://github.com/li5bo5/MDReader",
      description: "Rust + Win32 + Direct2D 原生 Markdown 阅读器，极低内存，支持大纲与双向同步滚动。",
      language: "Rust",
      category: "desktop",
      stars: 0,
      forks: 0,
      license: "",
      updated: "2026-12-03"
    },
    {
      name: "KuYin",
      url: "https://github.com/li5bo5/KuYin",
      description: "Tauri 2 + Rust + Vue 3 第三方酷狗概念版客户端，硬件解码且托盘零 WebView2 常驻（≤15MB）。",
      language: "Rust",
      category: "desktop",
      stars: 0,
      forks: 0,
      license: "MIT",
      updated: "2026-12-03"
    }
  ],

  // 工程理念（基于真实仓库特征提炼）
  principles: [
    {
      title: "克制内存与后台占用",
      detail: "拒绝动辄数百 MB 的常驻壳应用，优先原生渲染与按需销毁 WebView，把常驻开销压到十几 MB 以内。"
    },
    {
      title: "贴合 Windows 11 系统原生感",
      detail: "融合极简标题栏、毛玻璃视觉体系、系统托盘与鼠标穿透交互，让效率工具像操作系统自带组件一样自然。"
    },
    {
      title: "纯本地优先、可验证的自动化",
      detail: "能本地状态完成的绝不依赖云端中转；高频琐事交给 GitHub Actions、Go 与 PowerShell 稳定接管。"
    }
  ],

  // 仓库语言分布（按 10 个原创项目实际构成）
  languages: [
    { name: "Rust", count: 4, color: "#C2410C", stack: "Win32 / Direct2D / Slint / Tauri 2" },
    { name: "C#", count: 1, color: "#15803D", stack: "Windows 11 桌面常驻应用" },
    { name: "Go", count: 1, color: "#0284C7", stack: "高并发网络测速与代理工具" },
    { name: "Python", count: 1, color: "#2563EB", stack: "GitHub Actions 自动化签到脚本" },
    { name: "JavaScript", count: 1, color: "#CA8A04", stack: "TVBox / IPTV 配置与 EPG 处理" },
    { name: "PowerShell", count: 1, color: "#4F46E5", stack: "双栈网络部署与配置编排" }
  ]
};
