/* =========================================================================
 * content.js —— 网站所有文字都在这个文件里（中英双语）
 * 改文字只需要改这个文件，不用动 index.html。
 * 每个字段都可以是字符串，也可以是 { zh: "...", en: "..." } 双语对。
 * 允许直接写 HTML 标签，例如 <b>加粗</b>、<a href="...">链接</a>。
 * 数组写成 [] 时，对应板块会自动隐藏（不会留下空标题）。
 * ========================================================================= */

const DATA = {

  /* ---------- 基本信息 ---------- */
  name:        { zh: "李文潇", en: "xiaoxiaoLee" },
  nameEn:      "xiaoxiaoLee",                  // 中文界面时显示成「李文潇 (xiaoxiaoLee)」
  title:       { zh: "李文潇 (xiaoxiaoLee) @ 北京邮电大学", en: "xiaoxiaoLee @ BUPT" },
  description: { zh: "李文潇（xiaoxiaoLee）的个人主页 —— 北京邮电大学计算机学院，关注人工智能安全与具身智能",
                 en: "xiaoxiaoLee (李文潇) — Undergraduate in Computer Science at BUPT, interested in AI safety and embodied intelligence." },

  heroSub: {
    zh: '🎓 北京邮电大学 · <span class="purple">计算机学院 · 计算机专业</span> 本科生',
    en: '🎓 Undergraduate in <span class="purple">Computer Science @ BUPT</span>'
  },
  heroAffil: {
    zh: "北京邮电大学 计算机学院（国家示范性软件学院）<br>2026.09 – 2030.06 · 北京",
    en: "School of Computer Science (National Pilot School of Software Engineering), BUPT<br>2026.09 – 2030.06 · Beijing, China"
  },

  /* ---------- 联系方式 ---------- */
  email: "xxlee0424@gmail.com",
  emailDisplay: { zh: "xxlee0424@gmail.com", en: "xxlee0424@gmail.com" },
  wechat: "xiaoxiaolee424",

  /* 社交链接：icon 可选 github / gmail / x / instagram / scholar / link */
  links: [
    { icon: "github", label: "GitHub", url: "https://github.com/xiaoxiaoLee424" },
    { icon: "x",      label: "X (Twitter)", url: "https://x.com/xiaoxiaoLee424" }
  ],

  heroBadge: { zh: "大模型安全 · 可信智能体 · 具身智能", en: "LLM Safety · Trustworthy Agents · Embodied Intelligence" },

  /* ---------- 个人简介 ---------- */
  bio: {
    zh: [
      '我是<b>李文潇</b>，北京邮电大学计算机学院 2026 级本科生。我的研究兴趣包括<b>大模型安全与对齐、可信智能体和具身智能安全</b>，尤其关注智能体在用户授权不明确或环境信息不完整时如何做出安全决策。',
      '目前，我正在复现 PEGA 的部分实验，研究表征干预对大模型智能体行为的影响。我关注干预能否减少不安全操作，以及它是否会影响智能体完成正常任务的能力。',
      '在工程实践方面，我开发并运营了覆盖三个校区的华附校园论坛，负责权限设计与系统运维，并与合作者共同发起了论文检索与阅读工具 ArxivDigest-Pro。未来我计划攻读博士学位，欢迎就相关研究与项目通过邮件交流。'
    ],
    en: [
      'I’m <b>Wenxiao Li</b>, an undergraduate in the School of Computer Science at Beijing University of Posts and Telecommunications (BUPT), Class of 2030. My interests include <b>LLM safety and alignment, trustworthy agents, and embodied AI safety</b>. I’m particularly interested in how agents make decisions when user permissions are ambiguous or observations are incomplete.',
      'I’m reproducing selected experiments from PEGA to study how representation interventions affect the behavior of LLM agents. I’m interested in whether these interventions can reduce unsafe actions while preserving performance on legitimate tasks.',
      'I developed and maintain HSFZ BBS, a forum serving three campuses, where I designed the access controls and manage day-to-day operations. I also co-founded ArxivDigest-Pro, a tool for finding and reading research papers. I plan to pursue a PhD and welcome email inquiries about research or collaboration.'
    ]
  },

  /* ---------- 研究兴趣 ---------- */
  research: [
    {
      title: { zh: "大模型安全与对齐", en: "LLM Safety &amp; Alignment" },
      desc: { zh: "同一个请求换种说法，模型的安全判断会改变吗？我想通过对照实验，同时衡量模型漏判风险和误拒正常请求的频率。", en: "Does rephrasing a request change a model’s safety judgment? I’d like to measure both missed risks and unnecessary refusals using paired prompts." }
    },
    {
      title: { zh: "可信智能体", en: "Trustworthy Agents" },
      desc: { zh: "当智能体调用工具时，如何判断它是否超出了用户授权？我尤其关注多步任务中的权限边界和人工确认。", en: "How can we tell when a tool-using agent exceeds its permissions? I’m interested in when agents should ask for confirmation during multi-step tasks." }
    },
    {
      title: { zh: "具身智能与安全", en: "Embodied AI Safety" },
      desc: { zh: "当视野受遮挡或物体位置发生变化时，机器人何时应该暂停并重新观察？我想在仿真环境中研究这类决策。", en: "When an object moves or the camera view is obstructed, when should a robot pause and look again? I’d like to study these decisions in simulation." }
    }
  ],

  /* ---------- 动态 News ---------- */
  news: [
    { date: "2026.12", zh: '与 @Hawaii-xwy 共同发起并开发 <a href="https://github.com/xiaoxiaoLee424/ArxivDigest-Pro" target="_blank" rel="noopener noreferrer"><b>ArxivDigest-Pro</b></a>，按研究兴趣筛选新论文，并在手机和电脑间同步阅读清单与笔记。', en: 'Co-created <a href="https://github.com/xiaoxiaoLee424/ArxivDigest-Pro" target="_blank" rel="noopener noreferrer"><b>ArxivDigest-Pro</b></a> with @Hawaii-xwy to filter new papers by research interest and sync reading lists and notes across phones and computers.' },
    { date: "2026.11", zh: '参与大学生创新创业训练计划（<b>雏雁计划</b>）项目 <b>「邮小伴 PostPal」</b> 立项，项目周期 2026.10 – 2027.04。', en: 'Project <b>PostPal</b> approved under BUPT\'s undergraduate innovation program (Chuyan Program), 2026.10 – 2027.04.' },
    { date: "2026.10", zh: '参加北京邮电大学 <b>程序设计大赛</b>，进入决赛。', en: 'Advanced to the finals of the <b>BUPT Programming Contest</b>.' },
    { date: "2026.10", zh: '借助 AI 工具独立开发并上线 <b>华附校园论坛（HSFZ BBS）</b>，目前在三个校区运行中。', en: 'Built and launched <b>HSFZ BBS</b> on my own with AI tools — now close to 400 registered users across three campuses.' },
    { date: "2026.09", zh: '入读 <b>北京邮电大学计算机学院</b>，计算机专业。', en: 'Started my undergraduate study in CS at <b>BUPT</b>.' }
  ],

  /* ---------- 教育背景 ---------- */
  education: [
    {
      badge: "BUPT",
      title: { zh: "北京邮电大学 · 计算机学院（国家示范性软件学院）· 计算机专业", en: "BUPT · School of Computer Science (National Pilot School of Software Engineering) · Computer Science" },
      period: "2026.09 – 2030.06",
      note: { zh: "北京 · 2026 级", en: "Beijing · Class of 2030" },
      detail: { zh: "", en: "" }
    },
    {
      badge: "HSFZ",
      title: { zh: "华南师范大学附属中学", en: "The Affiliated High School of South China Normal University" },
      period: "2020.09 – 2026.06",
      note: { zh: "广州 · 2026 届", en: "Guangzhou · Class of 2026" },
      detail: { zh: "", en: "" }
    }
  ],

  /* ---------- 实习经历（没有就留空数组 []） ---------- */
  experience: [],

  /* ---------- 科研 / 论文（没有就留空数组 []） ---------- */
  publications: [],

  /* ---------- 项目 ---------- */
  projects: [
    {
      icon: "shield",
      name: { zh: "PEGA · 大模型智能体安全", en: "PEGA · LLM Agent Safety" },
      role: { zh: "部分实验复现（进行中）", en: "Partial reproduction (in progress)" },
      period: "2026.12 –",
      bullets: {
        zh: [
          "在 8 GB 显存的笔记本上，使用 4 位量化的 Llama-3.1-8B-Instruct 和 LoRA 完成 150 步训练，探索表征干预对智能体响应的影响。",
          "在 AgentDojo 的 26 对混合评测样本中，干预前后有 24 对输出不同。下一步希望区分措辞变化、有效防御和误拒正常任务。"
        ],
        en: [
          "Ran 150 training steps with LoRA on a 4-bit Llama-3.1-8B-Instruct model using an 8 GB laptop GPU to study how representation interventions affect agent responses.",
          "Outputs differed in 24 of 26 paired comparisons on a mixed AgentDojo sample. I plan to distinguish wording changes from successful defenses and unnecessary refusals."
        ]
      }
    },
    {
      icon: "paper",
      name: "ArxivDigest-Pro",
      role: { zh: "与 @Hawaii-xwy 共同发起并开发", en: "Co-creator and developer with @Hawaii-xwy" },
      note: { zh: "本地优先的论文发现与阅读工具 · Python / FastAPI / PWA", en: "Local-first paper discovery and reading tool · Python / FastAPI / PWA" },
      links: [{ url: "https://github.com/xiaoxiaoLee424/ArxivDigest-Pro", text: "GitHub · ArxivDigest-Pro" }],
      bullets: {
        zh: [
          "汇集 arXiv 和 Hugging Face 的新论文，根据研究兴趣分两轮筛选，生成每日精读清单，并记录未入选的论文。",
          "在手机上标记想读的论文，回到电脑后继续阅读。两端同步待精读清单、收藏和笔记。",
          "支持用中英文描述研究想法，在 arXiv 和 Semantic Scholar 中检索相近工作，还可从论文生成学术海报和解说视频。"
        ],
        en: [
          "Aggregates papers from arXiv and Hugging Face, filters them in two stages by research interest, and produces a daily shortlist and a log of excluded papers.",
          "Syncs reading queues, bookmarks and notes so readers can shortlist papers on a phone and continue on a computer.",
          "Finds related work on arXiv and Semantic Scholar from an idea written in English or Chinese. It can also turn papers into posters and narrated videos."
        ]
      }
    },
    {
      icon: "chat",
      name: { zh: "华附校园论坛 HSFZ BBS", en: "HSFZ BBS · Campus Forum" },
      role: { zh: "独立开发 · 全栈（AI 辅助）", en: "Solo Developer · Full-stack (AI-assisted)" },
      links: [
        { url: "https://bbs.hsfz-bbs.cn", text: "bbs.hsfz-bbs.cn" },
        { url: "https://github.com/xiaoxiaoLee424/hsfz-bbs", text: "github.com/xiaoxiaoLee424/hsfz-bbs" }
      ],
      stats: [
        { value: "379", label: { zh: "注册用户", en: "registered users" } },
        { value: "185", label: { zh: "主题", en: "threads" } },
        { value: "753", label: { zh: "回复", en: "replies" } }
      ],
      bullets: {
        zh: [
          "面向华附在校生与校友的校园论坛，上线 7 大分区、23 个板块，覆盖学习互助、年级群、球友、生活娱乐、跳蚤市场与校友交流。",
          "Next.js + React + TypeScript 全栈实现，SQLite 存储；支持发帖带图（最多 4 张、自动压缩）、可见范围控制（所有人 / 关注者 / 仅自己）、头衔系统与审核制的首页横幅。",
          "安全方面：服务端会话（httpOnly Cookie + 随机 token + 过期控制）、登录与注册的多维度限流（同 IP 与 IP + 用户名）、bcrypt 密码哈希、手机号 AES-256-GCM 加密存储；内容与上传按可见范围、角色和配额逐次鉴权，图片统一重编码。",
          "支持 Markdown 与数学公式渲染（KaTeX）、关注与楼层引用。从零完成需求设计、开发、部署上线与日常运维，开发过程借助 AI 工具；后期合并了其他开发者的部分代码。"
        ],
        en: [
          "A campus forum for HSFZ students and alumni: 7 sections and 23 boards covering study help, class groups, sports, life, second-hand market and alumni exchange.",
          "Built full-stack with Next.js + React + TypeScript and SQLite: image posts (up to 4, auto-compressed), per-post visibility (public / followers / private), a title system and a moderated homepage banner.",
          "Security: server-side sessions (httpOnly cookies with random tokens and expiry), multi-dimensional rate limiting on login and registration (per IP and per IP + username), bcrypt password hashing and AES-256-GCM encryption for phone numbers. Every read is authorised by visibility scope and role, and uploads are capped by type, count and size with image re-encoding.",
          "Markdown and math rendering (KaTeX), follows and quoted replies. I took it from zero to launch on my own — requirements, implementation, deployment and operations — using AI tools heavily; later I merged code contributions from other developers."
        ]
      }
    },
    {
      icon: "desktop",
      name: { zh: "邮小伴 PostPal · 轻量化本地桌宠 Agent", en: "PostPal · Lightweight Local Desktop Agent" },
      role: { zh: "团队成员 · 测试与运营 + 核心开发", en: "Team Member · Testing &amp; Operations + Core Development" },
      period: "2026.10 – 2027.04",
      note: { zh: "大学生创新创业训练计划（雏雁计划）· 指导教师：鄂海红教授、康俊教授", en: "BUPT Undergraduate Innovation Program (Chuyan) · Advisors: Prof. Haihong E, Prof. Jun Kang" },
      bullets: {
        zh: [
          "面向学生桌面场景的本地化个人 Agent：以桌面宠物为交互形态，在断网条件下完成自然对话、本地笔记 RAG 问答与待办管理，个人数据全程不出本机。",
          "技术方案：Ollama 部署 Qwen2.5（0.5B / 3B 量化版）做本地推理，ChromaDB 构建个人笔记向量库，SQLite 存储日程与待办，桌面外壳基于开源框架二次开发；目标为 Windows 端 Demo，内存占用控制在 8GB 以内。",
          "我的职责：负责测试与运营（测试用例设计、内测招募、仓库文档维护），同时参与核心技术开发与本地部署调试。"
        ],
        en: [
          "A local-first personal agent for students' desktops: desktop-pet interaction with offline chat, RAG over personal notes and to-do management — personal data never leaves the machine.",
          "Stack: local inference via Ollama with quantized Qwen2.5 (0.5B / 3B), a ChromaDB vector store over personal notes, SQLite for schedules and tasks, and a desktop shell built on an open-source framework; target is a Windows demo under 8 GB memory.",
          "My role: testing and operations (test cases, recruiting beta testers, repository docs), alongside core feature development and local deployment debugging."
        ]
      }
    }
  ],

  /* ---------- 荣誉与竞赛（没有就留空数组 []） ---------- */
  awards: [
    { year: "2026.10", name: { zh: "北京邮电大学程序设计大赛", en: "BUPT Programming Contest" },
      prize: { zh: "进入决赛", en: "Finalist" } }
  ],

  /* ---------- 技能 ---------- */
  skills: [
    { group: { zh: "编程语言", en: "Languages" },
      items: ["C", "C++", "Python"] },
    { group: { zh: "数学基础", en: "Mathematics" },
      items: [{ zh: "工科数学分析（在修）", en: "Mathematical Analysis for Engineering (in progress)" },
              { zh: "线性代数（在修）", en: "Linear Algebra (in progress)" }] },
    { group: { zh: "工具与环境", en: "Tools" },
      items: ["Git / GitHub", "VS Code"] }
  ],

  /* ---------- 页脚 ---------- */
  footer: { zh: "© 2026 李文潇 · 纯静态页面", en: "© 2026 xiaoxiaoLee · Static site" },
  lastUpdated: "2026-12-16"
};
