window.PORTFOLIO_DATA = {
  profile: {
    name: { zh: "苗世超", en: "Miao Shichao" },
    role: {
      zh: "智能网联 · 汽车软件研发 · AI 工程应用",
      en: "Automotive Software R&D · Connected Vehicles · AI Engineering"
    },
    tagline: {
      zh: "合肥大学数据科学与大数据技术本科生，专注 Python / Node.js 工程自动化、多模态深度学习与 AI Agent 辅助开发。",
      en: "Undergraduate in Data Science & Big Data Technology at Hefei University, focused on Python/Node.js automation, multimodal deep learning, and AI-assisted software engineering."
    },
    location: { zh: "安徽 · 合肥", en: "Hefei, China" },
    email: "scm25253@gmail.com",
    github: "https://github.com/wzsccy",
    githubHandle: "wzsccy",
    resumeZh: "assets/resume/Miao_Shichao_Resume_ZH.pdf",
    resumeEn: "assets/resume/Miao_Shichao_Resume_EN.pdf",
    metrics: [
      { value: "3.67 / 5.0", label: { zh: "本科 GPA", en: "B.Sc. GPA" } },
      { value: "4", label: { zh: "核心工程项目", en: "Core Projects" } },
      { value: "4 项", valueEn: "4", label: { zh: "省级竞赛获奖", en: "Provincial Awards" } },
      { value: "2027.06", label: { zh: "预计毕业", en: "Graduation" } }
    ]
  },

  nav: {
    zh: [
      { id: "roles", label: "目标岗位" },
      { id: "projects", label: "项目作品" },
      { id: "awards", label: "竞赛证书" },
      { id: "skills", label: "技能与教育" },
      { id: "contact", label: "联系" }
    ],
    en: [
      { id: "roles", label: "Target Roles" },
      { id: "projects", label: "Projects" },
      { id: "awards", label: "Awards" },
      { id: "skills", label: "Skills & Edu" },
      { id: "contact", label: "Contact" }
    ]
  },

  uiText: {
    zh: {
      viewProjects: "浏览项目作品",
      downloadZh: "中文简历 PDF",
      downloadEn: "English CV",
      scrollHint: "进入作品集",
      rolesTitle: "目标岗位匹配",
      rolesMeta: "数据来源：vw-jd-query（VCTC / CARIAD 合肥 63 条实习岗快照 · 2026-12-08）",
      rolesNote: "基于完整简历文本的同义词归一 TF-IDF 与词表重合度分析，仅用于能力对标，不代表录用概率。",
      matchScore: "匹配分",
      matchedKeywords: "命中关键词",
      jdHighlights: "岗位核心职责",
      projectMapping: "我的项目对标",
      openJd: "查看原招录链接",
      projectsTitle: "项目作品",
      filterAll: "全部 (4)",
      filterGui: "桌面界面截图 (2)",
      filterDiagram: "Archify 流程图 (2)",
      visualGui: "真实运行界面截图",
      visualDiagram: "Archify 校验流程图",
      zoomImage: "放大查看",
      openInteractive: "交互式流程图",
      viewCode: "GitHub 仓库",
      localProject: "本地工程项目",
      awardsTitle: "竞赛荣誉与证书",
      awardsPrivacy: "蓝桥杯证书中的个人证件号码已脱敏处理",
      skillsTitle: "专业技能与教育背景",
      eduTitle: "教育背景",
      eduSchool: "合肥大学",
      eduMajor: "数据科学与大数据技术 · 工学本科",
      eduPeriod: "2023.09 – 2027.06",
      eduCourses: "主修课程：数据结构与算法、操作系统、计算机网络、数据库原理、Java 程序设计、Python 编程、大数据技术基础、机器学习。",
      contactTitle: "联系与简历获取",
      copyEmail: "复制邮箱",
      copied: "已复制",
      close: "关闭"
    },
    en: {
      viewProjects: "Explore Projects",
      downloadZh: "Chinese Resume",
      downloadEn: "English CV",
      scrollHint: "Enter Portfolio",
      rolesTitle: "Target Role Alignment",
      rolesMeta: "Source: vw-jd-query (63 VCTC / CARIAD Hefei intern JDs · 2026-12-08)",
      rolesNote: "Computed via synonym-normalized TF-IDF + term overlap against the full resume text. Reflects skill alignment only, not hiring odds.",
      matchScore: "Match",
      matchedKeywords: "Matched Signals",
      jdHighlights: "Core Responsibilities",
      projectMapping: "Relevant Project Evidence",
      openJd: "Open Moka JD",
      projectsTitle: "Selected Projects",
      filterAll: "All (4)",
      filterGui: "Live GUI Screenshot (2)",
      filterDiagram: "Archify Workflow (2)",
      visualGui: "Real Desktop GUI Screenshot",
      visualDiagram: "Archify Validated Workflow",
      zoomImage: "Inspect",
      openInteractive: "Interactive View",
      viewCode: "GitHub Repo",
      localProject: "Local Engineering Project",
      awardsTitle: "Competitions & Certificates",
      awardsPrivacy: "Personal ID number on the Lanqiao Cup certificate is masked for privacy",
      skillsTitle: "Skills & Education",
      eduTitle: "Education",
      eduSchool: "Hefei University",
      eduMajor: "B.Sc. in Data Science and Big Data Technology",
      eduPeriod: "Sep 2023 – Jun 2027",
      eduCourses: "Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, Database Systems, Java, Python, Big Data Fundamentals, Machine Learning.",
      contactTitle: "Contact & Resume",
      copyEmail: "Copy Email",
      copied: "Copied",
      close: "Close"
    }
  },

  targetRoles: [
    {
      id: "43012360",
      title: "Hefei_AI Agent Intern",
      company: "CARIAD",
      category: { zh: "研发 · 本科可投", en: "R&D · Bachelor Eligible" },
      directions: ["AI-LLM", "SRE-adjacent", "汽车软件研发"],
      score: 67.3,
      url: "https://app.mokahr.com/campus-recruitment/vwa/142785#/job/fced8f22-d8a0-4a7d-9d9b-6bd790d6f87f",
      matchedTerms: ["Python", "JavaScript / Node.js", "AI Agent", "Kafka 消息队列", "REST / SSE", "工具调用"],
      responsibilities: {
        zh: [
          "参与内部 AI 提效工具及 Agent 平台后端架构设计与核心开发，覆盖工具调用与流程编排。",
          "通过 API / MCP / 插件机制打通知识库、代码仓库与办公数据平台。",
          "建设异步任务链路与评测体系，保障高可靠执行与可观测性。"
        ],
        en: [
          "Build backend services for internal AI productivity tools and Agent orchestration platforms.",
          "Integrate knowledge bases, code repositories, and data platforms via API / MCP / plugins.",
          "Design reliable asynchronous execution pipelines and evaluation metrics."
        ]
      },
      mapping: {
        zh: "与「experiment-report-gen」（Node.js CLI + Claude Code Skill 工具化封装）和「MISA」（FastAPI / Flask + Kafka 异步流式服务）高度契合。",
        en: "Directly aligns with experiment-report-gen (Node.js CLI + Claude Code Skill) and MISA (FastAPI/Flask + Kafka async streaming)."
      }
    },
    {
      id: "46004143",
      title: "AI Full-Stack & Vehicle Digitalization Intern",
      company: "VCTC",
      category: { zh: "研发 · 本科可投", en: "R&D · Bachelor Eligible" },
      directions: ["汽车软件研发", "AI-LLM", "整车数字化"],
      score: 64.3,
      url: "https://app.mokahr.com/campus-recruitment/vwa/142785#/job/e0d272a8-dd4b-4aaf-9bd7-ce77aacbad2d",
      matchedTerms: ["AI Coding Agent", "Python", "JavaScript", "工程计算", "数据可视化", "前后端接口"],
      responsibilities: {
        zh: [
          "使用 AI 编程助手（Codex / Claude Code）加速整车工程 Web 平台的设计、开发与测试。",
          "开发能耗、空气动力学、行驶阻力等工程数据计算与可视化模块。",
          "将模糊的整车工程需求抽象为可落地的软件功能与数据接口。"
        ],
        en: [
          "Leverage AI coding agents (Codex / Claude Code) to build and iterate on web-based vehicle engineering platforms.",
          "Implement engineering calculation and visualization modules for energy management and aerodynamics.",
          "Translate ambiguous automotive engineering workflows into practical software tools."
        ]
      },
      mapping: {
        zh: "「冲压工艺仿真后处理与参数优选工具」体现了将物理/工程计算转化为软件工具的能力；「experiment-report-gen」与本作品集均采用 AI 辅助工程交付。",
        en: "The Stamping Simulation Optimizer demonstrates turning engineering calculations into software; experiment-report-gen and this site showcase AI-assisted delivery."
      }
    },
    {
      id: "43012368",
      title: "Hefei_AI Test Intern",
      company: "CARIAD",
      category: { zh: "测试 · 本科可投", en: "QA / Test · Bachelor Eligible" },
      directions: ["汽车软件研发", "AI-LLM", "智能网联"],
      score: 38.5,
      url: "https://app.mokahr.com/campus-recruitment/vwa/142785#/job/362e095a-55b1-4bfb-bd40-4d7f5e702f6b",
      matchedTerms: ["Python", "自动化工具", "模型评估", "数据分析", "CET-4"],
      responsibilities: {
        zh: [
          "围绕智能网联与 AI 功能编写自动化测试脚本与质量评估流程。",
          "基于 Accuracy / F1 / MAE 等多维指标分析模型与系统表现，定位异常样本。"
        ],
        en: [
          "Build automated test scripts and evaluation pipelines for connected-vehicle AI features.",
          "Analyze system and model performance across multi-metric benchmarks to isolate defects."
        ]
      },
      mapping: {
        zh: "「MISA」建立了涵盖 Accuracy / F1 / MAE / Corr 的评估体系；「experiment-report-gen」内置 `verify-docx.py` 自动化结构核验。",
        en: "MISA implements an Accuracy/F1/MAE/Corr evaluation suite; experiment-report-gen includes automated verify-docx.py validation."
      }
    },
    {
      id: "46003896",
      title: "Working Tool Development (Functional Safety)",
      company: "VCTC",
      category: { zh: "研发 · 本科可投", en: "R&D · Bachelor Eligible" },
      directions: ["汽车软件研发", "智能驾驶", "效率工具"],
      score: 35.1,
      url: "https://app.mokahr.com/campus-recruitment/vwa/142785#/job/01b62406-4e7f-45a0-a7b1-7fe9beb0e7f7",
      matchedTerms: ["Python", "自动化流程", "Office 文档处理", "工程文档", "AI 提效"],
      responsibilities: {
        zh: [
          "为功能安全团队开发自动化工具与脚本，提升日常工程文档与数据流转准确率。",
          "使用 Python 与开源工具整合 Office 工作流，沉淀清晰的工程文档。"
        ],
        en: [
          "Develop Python and AI-assisted automation tools to improve functional safety workflow accuracy.",
          "Streamline Office document generation and engineering data processing for cross-functional teams."
        ]
      },
      mapping: {
        zh: "「冲压仿真工具」（Excel 批量回写）、「experiment-report-gen」（Word 自动生成）与「Shoebill Vision」（PyQt5 桌面检测与记录管理）均面向真实工程与业务提效场景。",
        en: "Directly backed by the Stamping Optimizer (Excel automation), experiment-report-gen (Word automation), and Shoebill Vision (PyQt5 desktop detection & record management)."
      }
    }
  ],

  projects: [
    {
      id: "chongya",
      kind: "gui",
      period: "2025.12",
      title: {
        zh: "冲压工艺仿真后处理与参数优选工具",
        en: "Stamping Simulation Post-Processing & Parameter Optimizer"
      },
      summary: {
        zh: "面向板料成形仿真分析的 Python 桌面工具，将 d3plot 单元提取、破裂/起皱质量指标计算、AHP-灰关联度评价与 Excel 汇总整合为一键桌面流程。",
        en: "A Python Tkinter desktop application unifying LS-DYNA d3plot extraction, forming-limit quality metrics, AHP-Grey Relational ranking, and formatted Excel reporting."
      },
      highlights: {
        zh: [
          "子进程隔离原生 lsreader 读取库，单个方案异常可安全跳过而不导致主界面崩溃",
          "利用 SciPy KDTree 计算主/次应变曲线超限距离与最大变薄率，结合 AHP 权重输出方案排序",
          "Tkinter 桌面界面 + 后台工作线程实时日志流，本地 JSON 参数与核心逻辑完全解耦"
        ],
        en: [
          "Isolates native lsreader calls in subprocesses so corrupt simulation cases skip safely without crashing the GUI",
          "Uses SciPy KDTree for forming-limit curve distance calculation, paired with AHP weights and Grey Relational Analysis",
          "Responsive Tkinter UI with background worker thread, live log streaming, and decoupled local JSON parameters"
        ]
      },
      stack: ["Python", "Tkinter", "NumPy", "Pandas", "SciPy (KDTree)", "OpenPyXL", "PyInstaller"],
      repoUrl: "https://github.com/wzsccy/chongya-gongyi-zhineng-youhua",
      imageLight: "assets/projects/chongya-gui.png",
      imageDark: "assets/projects/chongya-gui.png",
      interactiveUrl: null
    },
    {
      id: "misa",
      kind: "diagram",
      period: "2025.10",
      title: {
        zh: "基于 MISA 的多模态情感分析系统",
        en: "MISA Multimodal Sentiment Analysis System"
      },
      summary: {
        zh: "基于 PyTorch 复现并扩展开源 MISA 模型，融合文本、语音、视觉三种模态开展情感分类与强度回归，并延伸出 FastAPI / Flask + Kafka 视频流推理服务。",
        en: "Reproduced and extended the MISA PyTorch architecture across text, audio, and visual modalities, adding FastAPI/Flask and Kafka streaming video inference."
      },
      highlights: {
        zh: [
          "完成 MOSI、MOSEI、UR-FUNNY 三个公开数据集配置，结合 OpenCV 与 Whisper 实现 5 项音视频特征处理",
          "通过模态不变与模态专属双子空间编码，采用 Task / Diff / Sim / Recon 四项损失函数联合优化",
          "构建覆盖 Accuracy、F1、MAE、Corr 的评估体系，扩展 REST API 与数据库结果落库"
        ],
        en: [
          "Configured MOSI, MOSEI, and UR-FUNNY datasets with 5 OpenCV/Whisper audio-visual feature pipelines",
          "Jointly optimized modality-invariant and modality-specific subspaces with 4 loss functions (Task, Diff, Sim, Recon)",
          "Built Accuracy/F1/MAE/Corr evaluation suite and extended REST API + Kafka streaming inference"
        ]
      },
      stack: ["Python", "PyTorch", "BERT", "Whisper", "OpenCV", "FastAPI", "Flask", "Kafka"],
      repoUrl: "https://github.com/wzsccy/misa-duomotai-qinggan-fenxi",
      imageLight: "assets/diagrams/misa-workflow-light.svg",
      imageDark: "assets/diagrams/misa-workflow-dark.svg",
      interactiveUrl: "assets/diagrams/misa-workflow.html"
    },
    {
      id: "exp-report",
      kind: "diagram",
      period: "2026.05",
      title: {
        zh: "AI 辅助开发的实验报告自动生成工具",
        en: "experiment-report-gen: JSON-Driven Word Report Generator"
      },
      summary: {
        zh: "开源 Node.js CLI 与 Claude Code Skill 工具，通过 JSON 实现报告内容与 Word 排版逻辑分离，打通从训练结果分析到规范 .docx 导出的四阶段自动化链路。",
        en: "An open-source Node.js CLI and Claude Code Skill separating report content from Word formatting via JSON across a 4-stage automated pipeline."
      },
      highlights: {
        zh: [
          "支持通用模式（mode: generic）与实验报告双模式，自动排版章节、表格、图片及 explain 说明文字",
          "内置 results.json 自动解析器（图像/文本分类），并结合 Python 脚本完成封面模板合并与结构校验",
          "提供全局 npm 命令与内置 SKILL.md，可直接由 AI Agent 驱动完成端到端报告生成"
        ],
        en: [
          "Supports both generic and structured lab-report modes with automated sections, tables, figures, and captions",
          "Parses training results.json automatically and pairs with Python scripts for cover merging and docx verification",
          "Ships as an npm CLI with a built-in Claude Code SKILL.md for agent-driven report generation"
        ]
      },
      stack: ["Node.js", "JavaScript", "docx", "Python", "JSON Config", "Claude Code Skill"],
      repoUrl: "https://github.com/wzsccy/experiment-report-gen",
      imageLight: "assets/diagrams/exp-report-workflow-light.svg",
      imageDark: "assets/diagrams/exp-report-workflow-dark.svg",
      interactiveUrl: "assets/diagrams/exp-report-workflow.html"
    },
    {
      id: "yolov5",
      kind: "gui",
      period: "2026.06",
      title: {
        zh: "Shoebill Vision · 基于 YOLOv5 的鲸头鹳 AI 识别平台",
        en: "Shoebill Vision: YOLOv5 Wildlife Bird Detection Platform"
      },
      summary: {
        zh: "基于 PyTorch YOLOv5 与 PyQt5 打造的野生鸟类目标检测桌面平台，打通数据爬取、自动标注、数据增强、GPU 训练与实时可视化识别全流程。",
        en: "A PyTorch YOLOv5 + PyQt5 desktop detection platform covering image collection, auto-annotation, augmentation, CUDA training, and real-time visual inference."
      },
      highlights: {
        zh: [
          "设计深色高对比 PyQt5 桌面工作台，支持图片识别、摄像头/视频实时识别与识别记录管理",
          "自建数据采集、数据增强（data_augmentation.py）与自定义模型训练链路（RTX 4060 CUDA 推理加速）",
          "支持检测置信度分级、干扰风险评估与 ONNX / TorchScript 多后端模型导出"
        ],
        en: [
          "Built a custom dark-theme PyQt5 desktop workbench supporting image inference, live video/webcam detection, and detection history",
          "Implemented end-to-end data collection, augmentation, and custom YOLOv5s training with CUDA GPU acceleration",
          "Includes confidence-tier evaluation, disturbance risk assessment, and ONNX/TorchScript model export"
        ]
      },
      stack: ["Python", "PyTorch", "YOLOv5", "PyQt5", "OpenCV", "CUDA"],
      repoUrl: null,
      imageLight: "assets/projects/yolov5-gui.png",
      imageDark: "assets/projects/yolov5-gui.png",
      interactiveUrl: null
    }
  ],

  awards: [
    {
      id: "math-modeling",
      date: "2025.09",
      level: { zh: "省级一等奖", en: "Provincial First Prize" },
      title: {
        zh: "全国大学生数学建模竞赛（安徽赛区本科组）",
        en: "CUMCM Mathematical Contest in Modeling (Anhui)"
      },
      issuer: { zh: "中国工业与应用数学学会", en: "CSIAM" },
      image: "assets/awards/math-modeling.jpg"
    },
    {
      id: "lanqiao",
      date: "2025.04",
      level: { zh: "省级二等奖", en: "Provincial Second Prize" },
      title: {
        zh: "第十六届蓝桥杯全国软件和信息技术专业人才大赛（Python B 组）",
        en: "16th Lanqiao Cup Programming Competition (Python Group B)"
      },
      issuer: { zh: "工信部人才交流中心 · 蓝桥杯组委会", en: "MIIT Talent Exchange Center" },
      image: "assets/awards/lanqiao-cup.jpg"
    },
    {
      id: "innovation",
      date: "2025.09",
      level: { zh: "产业赛道银奖", en: "Industry Track Silver Award" },
      title: {
        zh: "安徽省大学生创新大赛（2025）",
        en: "Anhui College Student Innovation Competition (2025)"
      },
      issuer: { zh: "安徽省教育厅 · 梨想致富 AIoT 项目", en: "Anhui Dept. of Education · AIoT Project" },
      image: "assets/awards/innovation-silver.jpg"
    },
    {
      id: "bigdata-ai",
      date: "2026.05",
      level: { zh: "省级二等奖", en: "Provincial Second Prize" },
      title: {
        zh: "安徽省大数据与人工智能应用竞赛（大数据赛道软件 A 组）",
        en: "Anhui Big Data & AI Application Competition (Software Group A)"
      },
      issuer: { zh: "安徽省教育厅", en: "Anhui Dept. of Education" },
      image: "assets/awards/bigdata-ai.jpg"
    }
  ],

  skillGroups: [
    {
      title: { zh: "编程语言", en: "Languages" },
      items: ["Python", "JavaScript (Node.js)", "C++", "Java", "SQL"]
    },
    {
      title: { zh: "人工智能与多模态", en: "AI & Multimodal ML" },
      items: ["PyTorch", "Scikit-learn", "BERT / Transformer", "MISA 多模态融合", "OpenCV", "Whisper"]
    },
    {
      title: { zh: "数据处理与科学计算", en: "Data & Scientific Computing" },
      items: ["NumPy", "Pandas", "SciPy (KDTree)", "PySpark", "AHP / 灰关联度分析"]
    },
    {
      title: { zh: "软件工程与工具链", en: "Software & Tooling" },
      items: ["FastAPI / Flask", "Kafka", "Tkinter", "Linux / Git / GitHub", "多进程 / 多线程", "Codex / Claude Code"]
    }
  ]
};
