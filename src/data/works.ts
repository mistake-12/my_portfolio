import type { DisciplineId, LocalizedText } from "./disciplines";

export type { DisciplineId, LocalizedText };

export type ProjectSource = "web-existing" | "pdf-portfolio" | "local-agy";
export type ProjectTier = "hero" | "featured" | "archive";
export type MediaKind = "image" | "video";
export type MediaSurfaceTone = "light" | "dark" | "neutral";
export type MediaProvenance =
  | "live-ui"
  | "render"
  | "prototype"
  | "diagram"
  | "field-photo"
  | "pdf-spread"
  | "demo-video";

export type GalleryLayoutHint = "full" | "pair" | "asymmetric" | "triptych";

export type FlightPreset =
  | "panoramic-solo"
  | "staggered-pair"
  | "stacked-duo"
  | "triptych-flow";

export type ProjectLinkKind =
  | "live"
  | "github"
  | "article"
  | "figma"
  | "video"
  | "pdf";

export interface ProjectMediaItem {
  id: string;
  url: string;
  posterUrl?: string;
  kind: MediaKind;
  aspectRatio: number;
  alt: LocalizedText;
  caption?: LocalizedText;
  surfaceTone: MediaSurfaceTone;
  fit?: "cover" | "contain";
  focalPoint?: string;
  provenance: MediaProvenance;
  layoutHint?: GalleryLayoutHint;
  showInFlight?: boolean;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
  note?: LocalizedText;
}

export interface ProjectDecision {
  index: string;
  title: LocalizedText;
  tradeoff: LocalizedText;
  solution: LocalizedText;
  mediaId?: string;
}

export interface ProjectArchitectureBlock {
  headline: LocalizedText;
  layers: Array<{
    name: LocalizedText;
    detail: LocalizedText;
  }>;
  diagramMediaId?: string;
}

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: LocalizedText;
  url: string;
}

export interface FlightPresentationConfig {
  showInFlight: boolean;
  textSide: "left" | "right";
  preset: FlightPreset;
  maxGalleryPlates: 0 | 1 | 2 | 3;
}

export interface ProjectPublication {
  venue: string;
  title: string;
  roleOrOrder?: string;
  doi?: string;
  url?: string;
}

export interface ProjectProvenanceMeta {
  source: ProjectSource;
  pdfPages?: [number, number];
  localSourcePath?: string;
  statusBadge?: LocalizedText;
}

export interface Work {
  id: string;
  slug: string;
  legacySlugs?: string[];
  serial: string;
  order: number;

  disciplineId: DisciplineId;
  categoryLabel: LocalizedText;
  year: string;
  sortYear: number;
  tier: ProjectTier;
  tags: string[];
  provenance: ProjectProvenanceMeta;

  title: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlightMetric?: string;

  metadata: {
    role: LocalizedText;
    contributionScope: LocalizedText;
    timeline: LocalizedText;
    context: LocalizedText;
    tools: string[];
    awards?: LocalizedText[];
    publications?: ProjectPublication[];
  };

  caseStudy: {
    insightHeadline: LocalizedText;
    problem: LocalizedText;
    approach: LocalizedText;
    decisions: ProjectDecision[];
    architecture?: ProjectArchitectureBlock;
    outcomes: ProjectMetric[];
    reflections?: LocalizedText[];
    detailVariant: "software-hci" | "industrial-hardware" | "architecture";
  };

  media: {
    hero: ProjectMediaItem;
    gallery: ProjectMediaItem[];
  };
  links: ProjectLink[];

  flight: FlightPresentationConfig;
  ragPrompts?: string[];
}

export const works: Work[] = [
  // ── 01. JiaHe Core × Buhe Kinetic ──
  {
    id: "w-jiahe-core",
    slug: "jiahe-core",
    serial: "ZM_01_26",
    order: 1,
    disciplineId: "hci-ai",
    categoryLabel: {
      zh: "透明自进化家庭医生 · 毕业设计",
      en: "Transparent Self-Evolving Family Doctor",
    },
    year: "2026",
    sortYear: 2026,
    tier: "hero",
    tags: ["HCI", "AI Agent", "Industrial Design", "Clinical Safety"],
    provenance: {
      source: "local-agy",
      statusBadge: {
        zh: "全栈原型 + 桌面硬件",
        en: "Full-Stack + Hardware",
      },
    },
    title: {
      zh: "家和 JiaHe Core × 步和 Kinetic",
      en: "JiaHe Core × Buhe Kinetic — Transparent Family Doctor",
    },
    tagline: {
      zh: "扎根多代际餐桌的去医院化桌面硬件与透明可控自进化健康智能体，融合步和 30Hz 居家康复引擎",
      en: "A domestic ceramic tabletop terminal and auditable self-evolving family doctor integrating the 30Hz Kinetic home rehab engine",
    },
    summary: {
      zh: "上海交通大学工业设计本科毕业设计旗舰课题。由前序工作室原型「步和 Kinetic」骨科术后居家康复系统演进至面向三代同堂家庭的「家和 JiaHe Core」V11 全栈与桌面硬件系统：提出 CoALA 四层隔离记忆、22 条冻结 L4 医疗安全底线、明日 07:30 分镜推演、双轨外科回滚与三档物理 0V 隐私滑盖，已完成开题答辩、可运行原型与受控验证实验设计。",
      en: "SJTU B.Eng. Industrial Design capstone evolving from the Buhe Kinetic post-op rehab prototype into the multi-generational JiaHe Core V11 system. Combines CoALA 4-tier isolated memory, 22 frozen clinical safety invariants, a Tomorrow 07:30 split-veil preview, surgical rollback, and a 3-detent physical 0V privacy shutter.",
    },
    highlightMetric: "22 条 L4 冻结安全底线 · CoALA 四层记忆 · 全栈原型与硬件双生",
    metadata: {
      role: {
        zh: "独立作者 · 工业设计 · 交互架构 · 全栈开发",
        en: "Sole Author · Industrial Design · HCI Architecture · Full-Stack",
      },
      contributionScope: {
        zh: "端到端独立完成：步和 Kinetic 三轮视觉系统迭代、SJTU 毕设开题与受控实验框架、家和 V10/V11 全栈软件、Three.js 数字孪生及 Blender 桌面硬件渲染",
        en: "End-to-end ownership: 3-direction Kinetic UI evolution, SJTU thesis research & study protocol, JiaHe V10/V11 full-stack system, Three.js digital twin, and Blender hardware design",
      },
      timeline: { zh: "2026.12（开题答辩通过 · 原型就绪）", en: "Dec 2026 (Proposal Defended · Working Prototype)" },
      context: {
        zh: "上海交通大学设计学院 · 工业设计本科毕业设计（导师：刘钊）",
        en: "SJTU School of Design · B.Eng. Industrial Design Thesis (Advisor: Prof. Zhao Liu)",
      },
      tools: [
        "React 19",
        "TypeScript",
        "Node.js",
        "Three.js",
        "MediaPipe",
        "Blender Cycles",
        "Figma",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当家庭健康 AI 在长期共同生活中“自进化”，如何让普通多代际家庭提前看清、核实并随时撤回下一次服务的变化？",
        en: "When a shared home health agent adapts over months, how can a multi-generational family inspect, verify, and surgically undo its next change?",
      },
      problem: {
        zh: "居家慢病随访 App 普遍存在高流失率与单人孤岛问题，而通用对话式 AI 进入多代际客厅会引发三类核心冲突：（1）黑盒记忆在老人、照护者与儿童之间静默串档或编造事后解释；（2）把一次熬夜加班或漏服药过度泛化为长期习惯，或删除错误记忆时误伤客观生理记录；（3）冰冷的医疗塑料引发餐桌污名，纯软件静音也无法在访客到场时保护家庭健康隐私。",
        en: "Chronic-care apps suffer high dropout and isolate individuals, while black-box conversational AI in a shared living room causes cross-member memory contamination, over-generalization of one-off exceptions into permanent habits, and domestic privacy exposure when guests visit.",
      },
      approach: {
        zh: "以「步和 Kinetic」三轮视觉演进（暗色 Bento → 暖黑编辑风 → 瓷白软工业风）为底座，向上扩展为“实体桌机 + 透明自进化智能体”一体化系统：将“自进化”严格限定为规则边界内的非参数记忆与界面适应——任何规则调整前强制通过明日 07:30 分镜预览确认，所有建议旁等权展示溯源记录支持一键移交，底层由 22 条永不可改的 L4 临床红线与物理 0V 硬件断流开关兜底。",
        en: "Building on three Kinetic UI explorations, JiaHe Core defines self-evolution as rule-bounded, non-parametric memory and UI adaptation: every proposed habit shift must pass a Tomorrow 07:30 split-veil dry run, every recommendation exposes equal-weight memory citations for one-tap reassignment, and 22 frozen L4 safety invariants plus a physical 0V shutter enforce hard boundaries.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "非参数透明自进化：明日 07:30 分镜试算 + 双轨外科回滚",
            en: "Non-Parametric Self-Evolution: Tomorrow 07:30 Split-Veil + Surgical Rollback",
          },
          tradeoff: {
            zh: "直接修改模型权重或静默覆盖用户画像会导致不可控偏移，但完全关闭长期记忆又让系统退化为健忘的一次性问答工具。",
            en: "Silent profile overwrites cause uncheckable drift, whereas disabling adaptation reduces the agent to a forgetful stateless chatbot.",
          },
          solution: {
            zh: "设计贝叶斯例外/习惯门控（区分“今晚加班”与“以后都改”）：例外仅记入不可变 Episodic 事实账本；长期习惯草案先渲染「原计划 vs 纠错后」分镜对比屏，确认后方转正；支持将误泛化习惯回滚并保留 100% 客观生理记录（EIPR = 100%）。",
            en: "Built a Bayesian exception-vs-habit gate that logs one-off exceptions to an append-only episodic ledger without habit drift, previews habit drafts in a draggable split-veil before confirmation, and supports surgical habit rollback with 100% episodic vitals preservation.",
          },
          mediaId: "jiahe-split-veil",
        },
        {
          index: "02",
          title: {
            zh: "等权记忆溯源：拒绝“黄色作弊高亮”，校准真实人机信任",
            en: "Equal-Weight Provenance Citations for Calibrated Trust",
          },
          tradeoff: {
            zh: "传统 XAI 将错误字段高亮标黄虽能刷高纠错率，却掩盖了真实场景中用户对 AI 过度盲信（Over-trust）的风险。",
            en: "Highlighting faulty citations in warning yellow artificially inflates error detection while hiding real-world blind trust.",
          },
          solution: {
            zh: "每张建议卡旁以等权视觉权重露出所引用的成员记录胶囊（如识别出将配偶胃药误挂至高血压爷爷名下），支持一键「点错人了 · 移交」即时重算建议，并提供含依据、指南锚点、不确定性与隐私可见域的四柱「为什么这样建议？」抽屉。",
            en: "Surfaces cited memory pills at equal visual weight beside every recommendation so users can spot cross-member mix-ups, trigger one-tap ownership handoff, and inspect a 4-pillar Why Drawer detailing records, clinical anchors, uncertainties, and visibility scope.",
          },
          mediaId: "jiahe-ui-home",
        },
        {
          index: "03",
          title: {
            zh: "从暗色 Bento 到瓷白软工业（Kinetic Soft）与六角色受控界面",
            en: "Three-Direction Visual Evolution to Kinetic Soft & 6 Role Surfaces",
          },
          tradeoff: {
            zh: "早期暗色霓虹仪表盘虽具科技感，但对 67 岁术后长者存在日间反光与冷硬医疗压迫感；而过于简化的老人机又无法承载照护者与医生工作台。",
            en: "Dark neon dashboards strained elderly daytime legibility and felt clinical, while stripped-down senior modes could not support caregivers or clinicians.",
          },
          solution: {
            zh: "经历 kinetic-dashboard → kinetic-a → kinetic-soft 三轮原型收敛，锁定“深炭浮岛导航 + 暖瓷白画布 + 临床朱红功能锚点”语汇，在同一受控 A2UI 框架下服务爷爷大字护眼视图、妈妈照护负荷均衡台、儿童无焦虑监护锁、全家围坐涟漪图、30 秒医护分诊台与 30Hz 步和康复训练室。",
            en: "Converged across three prototypes onto a floating matte-charcoal sidebar with a glare-free warm porcelain canvas and vermilion safety anchors—spanning Grandpa AAA view, Mom's Care-Load Balancer, Child Guardian Lock, Shared Table Ripple Graph, 30s Clinician Workbench, and 30Hz Kinetic Rehab Studio.",
          },
          mediaId: "jiahe-kinetic-soft",
        },
        {
          index: "04",
          title: {
            zh: "去医院化陶瓷桌机 + 三档物理 0V 隐私滑盖与可拆卸旋钮",
            en: "Domestic Ceramic Hardware + Physical 0V Shutter & Detachable Pebble Dial",
          },
          tradeoff: {
            zh: "软件开关难以在客人来访时提供直觉安心感，固定触屏也难以让围坐餐桌的多代成员轮流操作。",
            en: "Software mute icons rarely reassure guests at a dining table, and fixed touchscreens restrict multi-person table sharing.",
          },
          solution: {
            zh: "采用未施釉暖白陶瓷底座、Kvadrat 织物声学面罩与阻尼双轴悬臂（242×138×243mm），顶部集成三档机械隐私滑盖（日常播报 / 访客遮蔽 / 硬件 0V 物理断流），前缘磁吸 24 格阻尼 Pebble 旋钮可在餐桌传递并集成长按 2 秒 P0 急停环，与 Three.js `.glb` 数字孪生双向同步。",
            en: "Designed a 242×138×243mm bone-ceramic and acoustic-weave tabletop console with a 3-detent mechanical shutter (On-Air / Guest Veil / Hardware 0V Cut) and a detachable 24-detent magnetic Pebble Dial with a 2-second P0 ring, synced bi-directionally with a Three.js GLB twin.",
          },
          mediaId: "jiahe-exploded-bom",
        },
      ],
      architecture: {
        headline: {
          zh: "四层透明可控系统架构（CoALA + JITAI + A2UI + L4 冻结底线）",
          en: "4-Layer Transparent Agent Architecture (CoALA + JITAI + A2UI + Frozen L4 Bedrock)",
        },
        layers: [
          {
            name: { zh: "L1 多端感知与实体交互层", en: "L1 Multi-Modal Sensing & Tangible Hardware" },
            detail: {
              zh: "桌面终端、三档物理 0V 隐私滑盖、24 格磁吸 Pebble 旋钮（WebHID/BLE）、30Hz MediaPipe 姿态捕捉、离线 Vosk 中文语音与 3D 数字孪生。",
              en: "Tabletop host, 3-detent 0V shutter, 24-detent Pebble Dial (WebHID/BLE), 30Hz MediaPipe Pose, offline Vosk ASR, and live Three.js GLB twin.",
            },
          },
          {
            name: { zh: "L2 主动家庭医生智能体内核", en: "L2 Proactive Family Doctor Core" },
            detail: {
              zh: "DS/DE/HC/HC-CI 四路离线确定性专家并行推理 + Constrained-MDP JITAI 克制调度器（轻提醒 / 改建议 / 静默并记入克制账本）+ 受控 A2UI 卡片编排。",
              en: "4 deterministic offline experts (DS/DE/HC/HC-CI), Constrained-MDP JITAI scheduler with an Auditable Silence Restraint Ledger, and bounded A2UI card rendering.",
            },
          },
          {
            name: { zh: "L3 CoALA 四层成员隔离记忆", en: "L3 CoALA 4-Tier Member-Isolated Memory" },
            detail: {
              zh: "Working 会话缓存、只追加不可变 Episodic 客观生理日志、带版本墓碑的 Semantic 习惯卡片、带零 eval JSON-AST 退场条件的 Procedural 临时护理流。",
              en: "Session Working state, append-only immutable Episodic logs, versioned Semantic habit cards, and zero-eval JSON-AST auto-retiring Procedural care plans.",
            },
          },
          {
            name: { zh: "L4 冻结医疗安全与隐私基座（永不可自进化）", en: "L4 Frozen Clinical Safety & Privacy Bedrock" },
            detail: {
              zh: "22 条冻结红线规则（HTTP 422 拦截，涵盖高血压危象、儿童阿司匹林禁令、ACL ≤90° 限制等）、<35ms P0 熔断与离线直呼 120 边界、CI_Permit 一次性授权自动过期。",
              en: "22 frozen safety invariants (HTTP 422 gate), <35ms P0 circuit breaker with offline 120 emergency boundary, and auto-expiring Contextual Integrity grants.",
            },
          },
        ],
        diagramMediaId: "jiahe-arch-slide",
      },
      outcomes: [
        {
          value: "22 条",
          label: { zh: "L4 冻结医疗安全底线", en: "Frozen L4 Clinical Invariants" },
          note: { zh: "代码级 HTTP 422 强约束，永不随自进化松动", en: "Deterministic HTTP 422 gates immutable to adaptation" },
        },
        {
          value: "6 角色",
          label: { zh: "受控 A2UI 多端工作面", en: "Bounded A2UI Surfaces" },
          note: { zh: "覆盖长者、照护者、儿童、全家围坐、医护 30s 分诊与康复训练", en: "Grandpa, Mom, Child, Shared Table, 30s Clinician & Rehab Studio" },
        },
        {
          value: "3 轮",
          label: { zh: "Kinetic 视觉系统演进", en: "UI System Iterations" },
          note: { zh: "实机 V11 全栈原型 + 8 组 Blender Cycles 渲染已就绪", en: "Running V11 full-stack prototype + 8 Blender Cycles renders" },
        },
      ],
      reflections: [
        {
          zh: "当前处于本科毕业设计开题答辩通过与全栈/硬件原型就绪阶段，两阶段实证验证（N=20–24 透明性 A/B 实验与 6 周多代际配对回放）已内建至 CHI Study Toolbar 并将在春季学期正式采集，系统严格限定为交互适应性与居家健康协同研究，不替代临床诊断与处方。",
          en: "Currently at the defended-proposal and working-prototype milestone; the two planned empirical evaluations (N=20–24 A/B transparency study and 6-week paired replay) are instrumented in the built-in CHI Study Toolbar for upcoming Spring trials. Strictly scoped to interaction adaptability rather than clinical diagnosis.",
        },
        {
          zh: "从 V10 到 V11 的重构让我意识到：在面向长者与家庭的 AI 产品中，把信息层级做减法（去掉多重状态栏与悬浮遮挡、将 3D 孪生收敛为按需抽屉）往往比增加新功能更能建立长期信任。",
          en: "Refactoring V10 to V11 reinforced that subtracting chrome—collapsing stacked bars and floating widgets into a calm two-island layout—builds far more household trust than adding extra agent widgets.",
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "jiahe-hero",
        url: "/images/projects/jiahe-core/hero.webp",
        kind: "image",
        aspectRatio: 1.779,
        alt: {
          zh: "家和 JiaHe Core 桌面硬件 3/4 工作室渲染图",
          en: "JiaHe Core 3/4 warm porcelain studio hardware render",
        },
        caption: {
          zh: "家和 JiaHe Core 桌面实体终端（暖白陶瓷底座 · Kvadrat 声学织物 · 磁吸 Pebble 旋钮）",
          en: "JiaHe Core tabletop hardware (bone ceramic plinth, Kvadrat weave, detachable Pebble Dial)",
        },
        surfaceTone: "light",
        fit: "cover",
        focalPoint: "50% 45%",
        provenance: "render",
      },
      gallery: [
        {
          id: "jiahe-ui-home",
          url: "/images/projects/jiahe-core/01.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "家和 V11 长者端主界面与 JITAI 克制状态栏",
            en: "JiaHe V11 Grandpa morning home UI with embedded Kinetic card and JITAI restraint bar",
          },
          caption: {
            zh: "V11 长者守护主页：大字血压建议、步和康复直达与底部 JITAI 克制明细栏",
            en: "V11 Grandpa home surface with large-type vitals, Kinetic rehab bridge, and JITAI restraint ledger",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "full",
          showInFlight: true,
        },
        {
          id: "jiahe-split-veil",
          url: "/images/projects/jiahe-core/02.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "明日提醒变化分镜对比试算界面",
            en: "JiaHe V11 Tomorrow Split-Veil dry-run comparison scrubber",
          },
          caption: {
            zh: "明日服务分镜预演：拖动分隔线直观对比原计划与纠错后的提醒策略差异",
            en: "Next-Service Split-Veil Simulator previewing before/after notification diffs prior to confirmation",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "jiahe-kinetic-hw",
          url: "/images/projects/jiahe-core/03.webp",
          kind: "image",
          aspectRatio: 1.429,
          alt: {
            zh: "步和 Kinetic V10 双臂桌面主机、无线旋钮与穿戴 IMU 硬件家族渲染",
            en: "Buhe Kinetic V10 studio hardware ecosystem with dual-arm display, coral tactile puck, and IMU arch",
          },
          caption: {
            zh: "前序工作室硬件原型「步和 Kinetic V10」：双臂悬停主机、磁吸珊瑚色旋钮与穿戴 IMU 套件",
            en: "Prior studio hardware origin Buhe Kinetic V10: dual-arm display, coral tactile puck, and wearable IMU arch",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "jiahe-exploded-bom",
          url: "/images/projects/jiahe-core/04.webp",
          kind: "image",
          aspectRatio: 1.778,
          alt: {
            zh: "家和 JiaHe Core 桌面硬件爆炸机械装配与 BOM 渲染图",
            en: "JiaHe Core exploded mechanical assembly and industrial BOM render",
          },
          caption: {
            zh: "家和桌面终端结构爆炸图：显示屏、阻尼双轴悬臂、声学腔体、编码器旋钮与防倾倒陶瓷底座",
            en: "Exploded mechanical stack showing display, articulated arm, acoustic chamber, encoder dial, and weighted plinth",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "jiahe-kinetic-soft",
          url: "/images/projects/jiahe-core/05.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "Kinetic Soft 胜出视觉设计系统：暖瓷白画布与深炭浮岛导航",
            en: "Kinetic Soft winning visual design system (warm porcelain canvas + matte-dark sidebar island)",
          },
          caption: {
            zh: "三轮设计系统演进胜出方向 Kinetic Soft：以低眩光暖瓷白与深炭浮岛导航承接高龄日常使用",
            en: "Winning Kinetic Soft design system uniting warm porcelain canvas and matte-dark sidebar navigation",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "jiahe-arch-slide",
          url: "/images/projects/jiahe-core/06.webp",
          kind: "image",
          aspectRatio: 1.778,
          alt: {
            zh: "家和四层系统架构与人机协同进化闭环图",
            en: "SJTU thesis 4-layer CoALA + JITAI + A2UI + frozen L4 architecture diagram",
          },
          caption: {
            zh: "SJTU 毕设四层技术架构图（L1 实体交互 → L2 主动内核 → L3 隔离记忆 → L4 冻结安全底线）",
            en: "SJTU thesis 4-layer architecture (L1 Physical → L2 Proactive Core → L3 Isolated Memory → L4 Frozen Bedrock)",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "triptych-flow",
      maxGalleryPlates: 3,
    },
    ragPrompts: [
      "家和 JiaHe Core 的 22 条 L4 冻结安全底线是如何约束 AI 自进化的？",
      "为什么在透明性设计中拒绝“黄色错误高亮”而改用等权记忆溯源？",
      "从步和 Kinetic 到家和 V11，视觉系统经历了哪三轮演进？",
    ],
  },

  // ── 02. Managed Agents (ByteDance Seed MaaS / Volcengine Ark) ──
  {
    id: "w-managed-agents",
    slug: "managed-agents",
    serial: "ZM_02_26",
    order: 2,
    disciplineId: "internship",
    categoryLabel: {
      zh: "云端 Agent 基础设施 · 字节跳动实习",
      en: "Cloud Agent Infra · ByteDance Internship",
    },
    year: "2026",
    sortYear: 2026,
    tier: "hero",
    tags: ["Agent Infra", "Developer UX", "Observability", "Volcengine Ark"],
    provenance: {
      source: "pdf-portfolio",
      pdfPages: [13, 17],
      statusBadge: { zh: "字节实习落地", en: "Shipped @ ByteDance" },
    },
    title: {
      zh: "Managed Agents · 火山方舟云端智能体平台",
      en: "Managed Agents — Volcengine Ark Cloud Agent Platform",
    },
    tagline: {
      zh: "将基础模型转化为可运维的云端托管智能体：版本化蓝图、隔离云沙箱与零切页全链路 Trace 调试体验",
      en: "Turning foundation models into production cloud agents with versioned blueprints, isolated sandboxes, and zero-tab-switch Trace Debugging UX",
    },
    summary: {
      zh: "字节跳动 Seed MaaS / 火山方舟 AI 产品经理实习核心项目。参与将托管智能体抽象为 Agent / Session / Environment / Memory / Vault 五大核心 API，主导 Session 详情与 Trace Debugger 执行轨迹重构（上线两周日均 UV +17.32%、详情页 PV +80.62%）及 Webhook 异步长程工具编排（复杂多模态任务耗时降低 30%），并落地内部具身智能 SimReady 工作流实践。",
      en: "Core AI PM internship work at ByteDance Seed MaaS / Volcengine Ark. Co-designed 5 hosted agent APIs (Agent, Session, Environment, Memory, Vault), owned the Session Trace Debugger UX redesign (+17.32% daily UV, +80.62% daily PV), led async Webhook tool orchestration (-30% complex task latency), and built the internal SimReady embodied-AI agent workflow.",
    },
    highlightMetric: "Trace 调试改版 UV +17.32% / PV +80.62% · 长程任务耗时 -30%",
    metadata: {
      role: {
        zh: "AI 产品经理实习生（全职）· Agent 基础设施",
        en: "AI Product Manager Intern (Full-Time) · Agent Infrastructure",
      },
      contributionScope: {
        zh: "核心负责控制台 Surface 03「Trace Debugger 执行轨迹与 JSON 负载调试体验」、Webhook 异步长程执行设计、四平台×七场景 Coding Benchmark 评测归因，以及内部 SimReady 具身智能实践",
        en: "Primary owner of Console Surface 03 (Trace Debugger timeline & JSON payload UX), Webhook async orchestration, 4-platform × 7-scenario Coding Benchmark, and internal SimReady embodied-AI workflow",
      },
      timeline: { zh: "2026.06 – 至今", en: "Jun 2026 – Present" },
      context: {
        zh: "字节跳动 Seed MaaS · 火山方舟（上海）",
        en: "ByteDance Seed MaaS · Volcengine Ark (Shanghai)",
      },
      tools: [
        "Volcengine Ark API",
        "Agent Harness",
        "MCP / Sandbox",
        "Webhook API",
        "Figma",
        "Coding Evals",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "“一个下午做出原型，几个月才能上线生产”——当多步自治 Agent 在云端沙箱静默执行，开发者如何一眼定位失败根因？",
        en: "Prototype in an afternoon, production in months—how can developers audit multi-step autonomous agents in cloud sandboxes without drowning in black-box logs?",
      },
      problem: {
        zh: "业务团队自建生产级 Agent 循环长期陷入三类工程泥潭：（1）断连与长上下文导致多步进度脆弱；（2）约 80% 精力消耗在会话存储、沙箱隔离、崩溃恢复与重试等“水下管道”而非 Agent 体验；（3）服务端黑盒日志割裂了思考、工具调用与错误堆栈，导致开发者无法排查问题、也不敢将关键业务交给自治 Agent。",
        en: "Self-built agent loops sink ~80% of engineering effort into runtime plumbing (history storage, sandboxes, crash recovery) while opaque server logs sever reasoning from tool calls, eroding developer trust during production debugging.",
      },
      approach: {
        zh: "通过四层解耦云平面与三步核心 API（定义版本化 Agent 蓝图 → 声明云沙箱 Environment → 绑定运行持久化 Session）承接底层编排、治理与凭据隔离；在前端 HCI 层面，以“渐进披露 + 时序同步 + 原始取证”重构 Session Trace Debugger，同时推进 Webhook 异步长程工具与四平台 Coding Benchmark 评测闭环。",
        en: "Offloaded orchestration, sandboxing, and vault governance into a decoupled 4-plane cloud runtime behind a 3-call API contract, while redesigning the developer Trace Debugger around progressive disclosure, synchronized Gantt timelines, and docked raw JSON forensics.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "Trace Debugger 三原则：渐进披露、时序同步与零切页 JSON 取证",
            en: "Trace Debugger UX: Progressive Disclosure, Temporal Synchrony & Docked JSON",
          },
          tradeoff: {
            zh: "在聊天流中直接倾倒全量工具日志会摧毁对话可读性；反之把日志藏进独立观测系统又强迫开发者在多标签页间手动对齐时间戳。",
            en: "Dumping raw tool payloads inline breaks chat legibility, whereas isolating logs in an external console forces tedious cross-tab timestamp matching.",
          },
          solution: {
            zh: "对话区保持清爽阅读，仅以单行摘要胶囊揭示「思考 10 次 · 工具调用 5 次（失败 1 次）」；点击展开后，顶部「输入 / 模型 / 工具 / 失败 Span」甘特泳道与下方按时间排序的 Read/Bash 事件流锁定同一时间轴，右侧停靠含不可变 `sevt-...` ID 与 `+08:00` 时间戳的原始 JSON 负载，实现零切页故障定位。",
            en: "Kept conversations clean with a one-line summary pill surfacing failures one click away; expanding locks color-coded Gantt swimlanes (Input/Model/Tool/Failed Span) directly above chronological reasoning and Bash/Read events alongside a docked raw JSON inspector.",
          },
          mediaId: "ma-trace-hero",
        },
        {
          index: "02",
          title: {
            zh: "事件驱动 Webhook API 与异步长程工具编排",
            en: "Event-Driven Webhook API & Long-Horizon Async Execution",
          },
          tradeoff: {
            zh: "同步阻塞式工具调用在视频渲染、3D 重建等耗时多模态步骤中极易超时断连，拖慢整体执行周期。",
            en: "Synchronous blocking tool calls time out on heavy multimodal generation and serialize independent steps.",
          },
          solution: {
            zh: "主导事件驱动 Webhook API 与 Custom Tool 后台执行机制设计，结合会话状态持久化，使多模态生成中的独立子任务得以并行推进，复杂任务端到端完成耗时降低 30%。",
            en: "Led event-driven Webhook API and background Custom Tool execution with session persistence, allowing independent multimodal sub-tasks to run concurrently and cutting complex task completion time by 30%.",
          },
          mediaId: "ma-arch-planes",
        },
        {
          index: "03",
          title: {
            zh: "四平台 × 七场景控制变量 Coding Benchmark 与智能体机制落地",
            en: "4-Platform × 7-Scenario Coding Benchmark & Agentic Harness Mechanisms",
          },
          tradeoff: {
            zh: "盲目堆叠规划工具或记忆模块容易徒增 Token 开销与首字延迟，缺乏跨平台横向归因依据。",
            en: "Adding planning or memory tools blindly inflates token cost and latency without isolating where failures actually originate.",
          },
          solution: {
            zh: "搭建覆盖字节、Qoder、阿里百炼、美团 Catpaw 四平台 × 7 类真实编程场景的控制变量评测集，对 Bad Case 做“模型推理 vs 上下文丢失 vs 工具运行时”三向归因；据此基于 Token/时延权衡推进 `todo_write` 规划工具、轨迹驱动迭代 `Evolving` 与跨会话记忆蒸馏 `Dream` 机制。",
            en: "Built a controlled benchmark across ByteDance, Qoder, Alibaba Bailian, and Meituan Catpaw over 7 coding scenarios with 3-way Bad Case attribution (reasoning vs context loss vs tool runtime), gating `todo_write`, trajectory-driven `Evolving`, and cross-session `Dream` memory distillation.",
          },
          mediaId: "ma-blueprint",
        },
        {
          index: "04",
          title: {
            zh: "内部具身智能实践：基于 Ark 云沙箱的 SimReady 物理资产管线",
            en: "Internal Embodied-AI Practice: SimReady Physics USD Pipeline on Ark",
          },
          tradeoff: {
            zh: "机器人操作仿真数据集高度依赖带精确碰撞体与惯量参数的物理 USD 资产，人工建模和本地依赖配置成本极高。",
            en: "Robotic manipulation simulation requires physics-ready USD assets with accurate collision and inertia, which are slow to build and fragile locally.",
          },
          solution: {
            zh: "以自身产品验证云端托管价值：在 Ark 隔离沙箱内编排两步可复现工具链（单张 RGB 参考图 → Tool 1 `Seed3D` 生成 `MESH.GLB` → Tool 2 `simreadycli` 计算凸包碰撞、质心与摩擦并输出 `+Z UP` `PHYSICS USD` → TOS 持久化），实现零本地依赖配置产出仿真资产。",
            en: "Dogfooded Managed Agents by orchestrating a 2-step sandbox workflow (`RGB` → `Seed3D` `MESH.GLB` → `simreadycli` convex collision/CoM/friction `PHYSICS USD` → TOS persistence) with zero local dependency setup.",
          },
          mediaId: "ma-simready",
        },
      ],
      architecture: {
        headline: {
          zh: "四层解耦云平面 + 三步核心 API 契约（ark.cn-beijing.volces.com）",
          en: "4 Decoupled Cloud Planes + 3-Call Ark API Contract",
        },
        layers: [
          {
            name: { zh: "入口层 · 5 大控制台工作面与 SDK", en: "Entry Surface · 5 Live Console Surfaces & API" },
            detail: {
              zh: "Define Agent（版本蓝图）、Run Session（多步对话）、Inspect Trace（时序与 JSON 调试）、Cloud Sandbox（4C8G 容器配置）、Memory Store（Markdown 记忆库）。",
              en: "Define Agent (v1 blueprints), Run Session, Inspect Trace, Cloud Sandbox (container & network config), and persistent Markdown Memory Store.",
            },
          },
          {
            name: { zh: "接入与编排平面 · 3-Call API", en: "Access & Orchestration · 3-Call API" },
            detail: {
              zh: "`POST /api/v3/agents` 定义版本化蓝图 → `POST /api/v3/environments` 声明云沙箱 → `POST /api/v3/sessions` 绑定运行并持久化事件流。",
              en: "`POST /api/v3/agents` (blueprint) → `POST /api/v3/environments` (sandbox) → `POST /api/v3/sessions` (persisted `agent.tool_use` / `tool_result` stream).",
            },
          },
          {
            name: { zh: "托管执行与治理内核", en: "Managed Execution Core & Governance" },
            detail: {
              zh: "Agent Harness、多轮上下文注入/压缩、高风险工具审批（`always_allow` / `always_ask`）、`vault_ids` 凭据隔离与 `allowed_hosts` 出网控制。",
              en: "Agent Harness, multi-turn context compression, `always_allow`/`always_ask` tool policies, scoped `vault_ids`, and `allowed_hosts` egress governance.",
            },
          },
          {
            name: { zh: "底座资源层", en: "Foundation Layer" },
            detail: {
              zh: "Doubao Seed 系列模型、对象存储 TOS、SkillHub 技能生态、MCP 工具与企业外部 API。",
              en: "Doubao Seed foundation models, TOS artifact persistence, SkillHub skills, MCP servers, and enterprise APIs.",
            },
          },
        ],
        diagramMediaId: "ma-arch-planes",
      },
      outcomes: [
        {
          value: "+17.32%",
          label: { zh: "Session 详情日均 UV 提升", en: "Daily UV Uplift (Post-Redesign)" },
          note: { zh: "上线两周对比前两周（同期平台大盘 +2.06%，超 8 倍大盘增速）", en: "2 weeks post-launch vs prior 2 weeks (>8× platform +2.06% baseline)" },
        },
        {
          value: "+80.62%",
          label: { zh: "调试详情日均 PV 提升", en: "Daily Trace View PV Uplift" },
          note: { zh: "开发者零切页复查执行轨迹与原始 JSON 频次显著提升", en: "Substantially deeper inspection of execution traces and JSON payloads" },
        },
        {
          value: "-30%",
          label: { zh: "复杂多模态任务耗时降低", en: "Complex Multimodal Latency" },
          note: { zh: "通过 Webhook 异步事件驱动与并行工具执行实现", en: "Achieved via event-driven Webhook API and async tool execution" },
        },
        {
          value: "月 → 周",
          label: { zh: "企业客户 Agent 构建周期", en: "Customer Build-to-Launch Cycle" },
          note: { zh: "支持懂车帝及头部教育、货运客户从数月缩短至数周上线", en: "Cut enterprise delivery from months to weeks across auto, edu & freight" },
        },
      ],
      reflections: [
        {
          zh: "在云端 Agent Infra 领域，开发者对“可控感”的需求远高于拟人化动画——能在一屏内把模型思考、工具报错和原始 JSON 负载用同一根时间轴串起来，往往就是团队敢不敢把 Agent 推向生产的分水岭。",
          en: "In cloud Agent Infra, developer trust comes from forensic legibility rather than anthropomorphic polish—locking reasoning, failed spans, and raw JSON onto one shared clock is what lets teams ship agents to production.",
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "ma-trace-hero",
        url: "/images/projects/managed-agents/hero.webp",
        kind: "image",
        aspectRatio: 1.6,
        alt: {
          zh: "火山方舟 Managed Agents Trace Debugger 实机调试界面",
          en: "Volcengine Ark Managed Agents Trace Debugger live console UI",
        },
        caption: {
          zh: "Surface 03 Trace Debugger（核心负责模块）：甘特时序泳道 × 编年事件流 × 原始 JSON 负载同屏审计",
          en: "Surface 03 Trace Debugger (primary design scope): synchronized Gantt swimlanes, event ledger, and docked raw JSON",
        },
        surfaceTone: "light",
        fit: "contain",
        provenance: "live-ui",
      },
      gallery: [
        {
          id: "ma-blueprint",
          url: "/images/projects/managed-agents/01.webp",
          kind: "image",
          aspectRatio: 1.722,
          alt: {
            zh: "Surface 01 版本化 Agent 蓝图配置控制台",
            en: "Ark Console Surface 01: Versioned Agent Blueprint (Prompt, Skills, Tools, MCPs)",
          },
          caption: {
            zh: "Surface 01 Agent 蓝图配置：模型选型、System Prompt、SkillHub 技能与 MCP 统一版本管理",
            en: "Surface 01 Define Agent: versioned blueprint combining foundation models, prompts, SkillHub, and MCPs",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "ma-session",
          url: "/images/projects/managed-agents/02.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "Surface 02 多步会话渐进披露摘要界面",
            en: "Ark Console Surface 02: Progressive-disclosure multi-step agent session conversation",
          },
          caption: {
            zh: "Surface 02 会话运行面：单行折叠摘要即时暴露失败工具调用，一键下钻至 Trace 视图",
            en: "Surface 02 Run Session: compact disclosure capsule flagging tool failures one click above Trace depth",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "ma-iceberg",
          url: "/images/projects/managed-agents/03.webp",
          kind: "image",
          aspectRatio: 1.938,
          alt: {
            zh: "生产级 Agent 基础设施水下冰山结构插图",
            en: "Halftone violet iceberg illustration: agent idea tip vs production cloud infrastructure",
          },
          caption: {
            zh: "自建陷阱：团队约 80% 精力耗费在水下编排、沙箱与观测管道，托管平台将其反转至 85% 聚焦 Agent 体验",
            en: "The Self-Build Trap: shifting teams from ~80% underwater runtime plumbing to ~85% focus on Agent UX",
          },
          surfaceTone: "dark",
          fit: "cover",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "ma-arch-planes",
          url: "/images/projects/managed-agents/04.webp",
          kind: "image",
          aspectRatio: 1.492,
          alt: {
            zh: "Managed Agents 四层解耦云执行架构立体示意图",
            en: "4-plane Managed Agents cloud execution architecture composited on dark studio backdrop",
          },
          caption: {
            zh: "四层解耦云平面架构：应用入口 → 方舟接入与编排平面 → 托管执行沙箱内核 → 模型与企业底座",
            en: "4-plane decoupled cloud runtime separating entry surfaces, Ark orchestration, sandbox core, and foundation services",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "ma-simready",
          url: "/images/projects/managed-agents/05.webp",
          kind: "image",
          aspectRatio: 2.807,
          alt: {
            zh: "内部具身智能实践 SimReady 物理资产生成与机械臂抓取序列",
            en: "SimReady embodied AI pipeline (reference -> Seed3D mesh -> multi-cam sim -> 7-frame grasp rollout)",
          },
          caption: {
            zh: "内部具身智能实践 SimReady：单张 RGB 参考图经云沙箱编排 Seed3D 与 simreadycli 生成物理 USD 并完成多视角仿真抓取",
            en: "Internal SimReady workflow: RGB reference → Seed3D mesh → simreadycli physics USD → 7-frame manipulation rollout",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "right",
      preset: "stacked-duo",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "你在字节火山方舟 Managed Agents 实习中，Trace Debugger 改版是怎么拿到 UV +17.32% 和 PV +80.62% 的？",
      "Managed Agents 的五大核心 API 和 Webhook 异步编排解决了什么痛点？",
      "你在实习中做的四平台 × 七场景 Coding Benchmark 是怎么归因 Bad Case 的？",
    ],
  },

  // ── 03. Softact (PalpationMM) ──
  {
    id: "w-softact",
    slug: "softact",
    serial: "ZM_03_26",
    order: 3,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "医疗触觉传感 · 协作机器人",
      en: "Tactile Medical Sensing & Robotics",
    },
    year: "2024-2026",
    sortYear: 2026,
    tier: "hero",
    tags: ["Tactile Sensing", "Medical Robotics", "Multimodal AI", "Product Design"],
    provenance: {
      source: "pdf-portfolio",
      pdfPages: [23, 27],
      statusBadge: {
        zh: "戴森设计奖全球前 20",
        en: "James Dyson Global Top 20",
      },
    },
    title: {
      zh: "Softact · 触觉乳腺触诊机器人与居家筛查系统",
      en: "Softact — Tactile Breast Palpation System & PalpationMM",
    },
    tagline: {
      zh: "融合六维力/九轴惯性 15 通道传感探头与内容-风格解耦模型，打通临床协作机械臂与居家私密筛查",
      en: "15-channel force/IMU tactile probe and content-style disentangled AI spanning clinical cobot exams and private home care",
    },
    summary: {
      zh: "上海交通大学与上海市第六人民医院医工交叉研究项目。参与迭代 V1→V3 手持 15 通道力-惯性触诊探头及 Softact Pro（JAKA 协作臂端）/ Softact Home（居家底座）工业外壳，执行 40,270 次硅胶体模与离体猪乳腺组织标准化采集，支撑 ICASSP 2026《PalpationMM》跨受试者 96.1% AUROC 验证；基于该研究原型衍生的团队作品 Softact 获 2026 戴森设计大奖中国大陆赛区亚军及全球 20 强。",
      en: "SJTU × Shanghai Sixth People's Hospital medical-engineering collaboration. Iterated the V1–V3 15-channel F/T + IMU palpation probe and Softact Pro/Home enclosures, executed 40,270 phantom & ex-vivo porcine tissue trials supporting the ICASSP 2026 PalpationMM benchmark (96.1% cross-subject AUROC), with the resulting team system Softact named a 2026 James Dyson Award Global Top 20 Finalist.",
    },
    highlightMetric: "戴森奖全球前 20 · ICASSP 2026 · 40,270 次实测 · 96.1% AUROC",
    metadata: {
      role: {
        zh: "研究成员 · 探头与工业原型设计 · 大规模信号采集与验证",
        en: "Research Contributor · Probe & Enclosure Prototyping · Experimental Acquisition",
      },
      contributionScope: {
        zh: "主导 V1→V3 触诊探头结构 CAD 与 Softact Pro/Home 外壳原型迭代，执行 40,270 次体模及离体组织同步传感采集，支撑 ICASSP 2026 实验验证与戴森奖双系统实体展演",
        en: "Probe CAD (V1–V3) and Softact Pro/Home industrial enclosures, standardized 40,270-trial multimodal signal acquisition, ICASSP 2026 validation support, and live Dyson Award exhibition demos",
      },
      timeline: { zh: "2024.07 – 2025.09（2026 获奖与论文发表）", en: "Jul 2024 – Sep 2025 (2026 Award & Publication)" },
      context: {
        zh: "上海交通大学 × 上海市第六人民医院（医工交叉团队项目）",
        en: "Shanghai Jiao Tong University × Shanghai Sixth People's Hospital",
      },
      tools: [
        "SolidWorks",
        "M3714A 6-DOF F/T",
        "9-Axis IMU",
        "JAKA Cobot",
        "3D Printing",
        "Python",
      ],
      awards: [
        {
          zh: "2026 James Dyson Award 全球前 20 强（Global Top 20 Finalist，团队成果）",
          en: "2026 James Dyson Award — Global Top 20 Finalist (Team Outcome)",
        },
        {
          zh: "2026 James Dyson Award 中国大陆赛区亚军（Mainland China Runner-Up）",
          en: "2026 James Dyson Award — Mainland China Runner-Up",
        },
      ],
      publications: [
        {
          venue: "ICASSP 2026",
          title: "PalpationMM: Multimodal Tactile Breast Palpation & Open PalpationDataset (Zenodo)",
          roleOrOrder: "Validation Analysis & 40,270-Trial Acquisition Support",
        },
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "如何将高度依赖医生手感的“主观触诊经验”，转化为可量化、跨操作者泛化的实体探头与居家筛查体验？",
        en: "How can subjective manual breast palpation become a quantitative, examiner-invariant sensing instrument across clinic and home?",
      },
      problem: {
        zh: "传统人工乳腺触诊存在三大临床与居家瓶颈：（1）不同检查者手法、按压力度与倾角差异极大，缺乏标准化记录；（2）直径 7.5–25 mm 的深层早期结节触觉对比度微弱，容易漏检；（3）隐私顾虑与操作不确定感让大量女性抗拒定期居家自检。",
        en: "Manual breast palpation suffers from high inter-examiner variability, weak tactile contrast for buried 7.5–25 mm lumps, zero standardized force/tilt logging, and privacy barriers that deter routine home self-exams.",
      },
      approach: {
        zh: "将工业设计人机迭代与多模态传感解耦结合：硬件端历经 V1→V3 探头构型优化，在 Ø58×108 mm 机身内同轴集成 6 维力/力矩传感器与 9 轴 IMU，并以橡胶隔振环消除线缆侧向剪切干扰；算法端配合 40,270 次大规模跨材质数据集训练 PalpationMM 内容-风格解耦网络，最终衍生为临床机械臂端 Softact Pro 与居家手持端 Softact Home。",
        en: "Co-designed an instrumented V1–V3 probe packing a coaxial 6-DOF F/T load cell and 9-axis IMU with a shear-isolating rubber ring, gathered 40,270 standardized trials to train the examiner-invariant PalpationMM model, and packaged the system into clinical Softact Pro (JAKA cobot) and private Softact Home.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "探头 V1 → V2 → V3 构型演进：从“宽面遮蔽”到 Ø14mm 仿指尖扩口壳体",
            en: "Probe Evolution V1 → V3: Narrowed Ø14mm Fingertip + Flared Palmar Shell",
          },
          tradeoff: {
            zh: "V1 宽头虽分散手部压力，却会“糊平” 7.5–15 mm 小结节的局部应力峰；V2 缩窄探头恢复了分辨力，却在握持上壳产生明显掌心压痛点。",
            en: "V1's broad tip masked 7.5–15 mm lumps; V2's Ø14mm tip restored localized contrast but created upper-shell palmar pressure points.",
          },
          solution: {
            zh: "V3 保留 Ø14 mm 仿指尖接触端面，并将握持段重构为渐扩树脂壳体配橡胶线缆剪切隔振环，显著分散掌压并消除线缆拉力噪点，实测结节辨识度 95%、探尖精度 94%、握持舒适度 93%、施力稳定性 96%。",
            en: "V3 retained the Ø14mm fingertip while flaring the 3D-printed resin body and adding a compliant rubber ring to isolate cable shear torque—reaching 95% lump isolation, 94% tip precision, 93% grip comfort, and 96% force stability.",
          },
          mediaId: "softact-exploded",
        },
        {
          index: "02",
          title: {
            zh: "40,270 次跨体模/离体组织采集与“内容-风格”解耦泛化",
            en: "40,270-Trial Dataset & Content-Style Disentanglement (PalpationMM)",
          },
          tradeoff: {
            zh: "普通时序分类器会过拟合特定操作者的按压习惯（风格），导致换人或迁移到真实生物组织时准确率骤降。",
            en: "Standard time-series models overfit individual examiner pressing habits, failing when transferred to unseen examiners or biological tissue.",
          },
          solution: {
            zh: "由 9 名操作者完成 35,465 次硅胶体模（4 种直径 × 4 种邵氏硬度 × 多深度）与 4,805 次离体猪乳腺组织同步采集；双分支多尺度 TCN 通过内容-风格解耦将不变的组织生物力学特征与操作习惯分离，在 ICASSP 2026 全部 12 项跨受试者指标上超越 LSTM / ResNet / Transformer。",
            en: "9 examiners acquired 35,465 silicone phantom and 4,805 ex-vivo porcine trials; dual-branch Multi-Scale TCN disentangled invariant tissue biomechanics from examiner habits, outperforming LSTM, InceptionTime, ResNet, and Transformer across all 12 cross-subject metrics.",
          },
          mediaId: "softact-signals",
        },
        {
          index: "03",
          title: {
            zh: "一核双态产品化：Softact Pro 临床协作臂 × Softact Home 私密居家底座",
            en: "Dual-System Productization: Softact Pro Cobot × Softact Home Dock",
          },
          tradeoff: {
            zh: "医院需要高重复性、标准路径的客观触诊记录，而家庭场景最在意低心理门槛与私密温和的日常外观。",
            en: "Clinics demand repeatable, logged robotic sweeps, while home users need calm, non-intimidating private self-care.",
          },
          solution: {
            zh: "将同一传感内核模块化封装：Softact Pro 搭载于 JAKA 协作机械臂末端执行标准化临床路径与六维力记录；Softact Home 收敛为柔和温润的手持自检仪与充电底座，在戴森奖现场以双系统实机完整展出。",
            en: "Packaged the shared sensing core into Softact Pro (mounted on a JAKA cobot for standardized clinical sweeps) and Softact Home (a calm handheld self-exam device and dock), demonstrated live as dual working prototypes at the James Dyson Award exhibition.",
          },
          mediaId: "softact-cobot",
        },
      ],
      outcomes: [
        {
          value: "Top 20",
          label: { zh: "2026 戴森设计奖全球前 20", en: "2026 James Dyson Global Top 20" },
          note: { zh: "同步获中国大陆赛区亚军（SJTU × 六院团队成果）", en: "Also Mainland China Runner-Up (SJTU × Sixth Hospital team)" },
        },
        {
          value: "96.1%",
          label: { zh: "跨受试者结节检测 AUROC", en: "Cross-Subject Detection AUROC" },
          note: { zh: "硅胶体模跨人测试；零样本迁移至离体猪组织达 95.7%，5% 微调达 98.9%", en: "95.7% zero-shot silicone→porcine; 98.9% with 5%-shot tuning" },
        },
        {
          value: "40,270",
          label: { zh: "同步 15 通道触诊实测样本", en: "Synchronized 15-Ch Trials" },
          note: { zh: "35,465 次硅胶体模 + 4,805 次离体猪乳腺组织（Zenodo 开源）", en: "35,465 phantom + 4,805 ex-vivo porcine trials (open on Zenodo)" },
        },
      ],
      reflections: [
        {
          zh: "亲手完成上万次体模与离体组织数据采集后，才真正理解机械结构里毫米级的线缆牵拉或握姿偏差如何直接污染传感器信噪比——硬件人体工学本身就是多模态 AI 数据质量的第一道防线。",
          en: "Running tens of thousands of tactile trials taught me firsthand that millimeter-scale cable shear or grip fatigue immediately degrades sensor SNR—physical ergonomics is the first line of defense for multimodal AI data quality.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "softact-hero",
        url: "/images/projects/softact/hero.webp",
        kind: "image",
        aspectRatio: 1.333,
        alt: {
          zh: "Softact Pro 协作机械臂与 Softact Home 居家底座双系统静物图",
          en: "Softact Pro cobot and Softact Home studio hero photo",
        },
        caption: {
          zh: "Softact 双系统实体原型：左侧 Softact Home 居家自检底座，右侧搭载于 JAKA 协作臂的 Softact Pro",
          en: "Softact dual prototypes: Softact Home handheld dock beside Softact Pro mounted on a JAKA cobot",
        },
        surfaceTone: "dark",
        fit: "cover",
        focalPoint: "52% 48%",
        provenance: "prototype",
      },
      gallery: [
        {
          id: "softact-cobot",
          url: "/images/projects/softact/01.webp",
          kind: "image",
          aspectRatio: 2.025,
          alt: {
            zh: "Softact Pro 在硅胶体模上执行标准化触诊测试实拍",
            en: "Softact Pro physical prototype scanning breast phantom",
          },
          caption: {
            zh: "Softact Pro 实体原型：JAKA 协作臂搭载 15 通道力-惯性探头对体模进行标准化触诊采集",
            en: "Softact Pro physical prototype: JAKA cobot pressing the 15-channel probe across a silicone phantom",
          },
          surfaceTone: "light",
          fit: "cover",
          provenance: "prototype",
          layoutHint: "full",
          showInFlight: true,
        },
        {
          id: "softact-exploded",
          url: "/images/projects/softact/02.webp",
          kind: "image",
          aspectRatio: 0.75,
          alt: {
            zh: "Softact V3 探头内部传感堆叠与爆炸结构图",
            en: "Softact V3 instrumented probe exploded CAD assembly",
          },
          caption: {
            zh: "V3 探头内部爆炸结构：9 轴 IMU、扩口树脂壳体、橡胶剪切隔振环、M3714A 六维力传感与 Ø14mm 仿指尖",
            en: "Exploded V3 probe: 9-axis IMU, flared casing, shear-isolating rubber ring, M3714A 6-DOF F/T sensor, and Ø14mm tip",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "softact-exhibition",
          url: "/images/projects/softact/03.webp",
          kind: "image",
          aspectRatio: 2.169,
          alt: {
            zh: "2026 戴森设计大奖现场 Softact 实机展演",
            en: "Softact live exhibition at James Dyson Award 2026",
          },
          caption: {
            zh: "2026 戴森设计大奖现场：Softact Pro 与 Softact Home 双系统联调展演",
            en: "Live dual-system demonstration of Softact Pro and Softact Home at the 2026 James Dyson Award",
          },
          surfaceTone: "neutral",
          fit: "cover",
          focalPoint: "65% 45%",
          provenance: "field-photo",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "softact-signals",
          url: "/images/projects/softact/04.webp",
          kind: "image",
          aspectRatio: 1.202,
          alt: {
            zh: "六维力/力矩同步采集时序波形图",
            en: "Synchronized 6-DOF Force/Torque time-series plot",
          },
          caption: {
            zh: "PalpationDataset 同步 6 维力/力矩采集波形：量化按压力度、切向滑移与结节力学响应",
            en: "Synchronized 6-DOF force/torque traces capturing palpation pressure, shear, and lump mechanical contrast",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "softact-home",
          url: "/images/projects/softact/05.webp",
          kind: "image",
          aspectRatio: 1.706,
          alt: {
            zh: "Softact Home 居家私密手持自检底座实体原型特写",
            en: "Softact Home physical handheld self-exam console close-up",
          },
          caption: {
            zh: "Softact Home 居家手持自检仪与底座：面向日常私密筛查的温和交互形态",
            en: "Softact Home handheld self-care console and charging dock built for calm private self-exams",
          },
          surfaceTone: "light",
          fit: "cover",
          provenance: "prototype",
          layoutHint: "pair",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "你在 Softact 乳腺触诊项目中具体负责了哪几部分工作？",
      "Softact 探头从 V1 到 V3 做了哪些结构与人机工程改进？",
      "PalpationMM 是如何解决跨操作者与跨生物组织泛化问题的？",
    ],
  },

  // ── 04. Re-DirectExo / DyneFlex ──
  {
    id: "w-re-direct-exo",
    slug: "re-direct-exo",
    serial: "ZM_04_25",
    order: 4,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "康复外骨骼 · 具身交互 · ACM ICHEC '25",
      en: "Rehabilitation Robotics · ACM ICHEC '25",
    },
    year: "2024-2025",
    sortYear: 2025,
    tier: "hero",
    tags: ["Wearable Robotics", "Visual Redirection", "sEMG / IMU", "ACM ICHEC '25"],
    provenance: {
      source: "pdf-portfolio",
      pdfPages: [8, 12],
      statusBadge: { zh: "ACM 论文发表", en: "ACM ICHEC '25" },
    },
    title: {
      zh: "Re-DirectExo / DyneFlex · 脑卒中手部康复外骨骼",
      en: "Re-DirectExo / DyneFlex — Post-Stroke Hand Rehab Exoskeleton",
    },
    tagline: {
      zh: "“看得见也感受得到的抓握”：结合五指混合连杆外骨骼、41 通道肌电惯性痉挛评估与视觉重定向幻觉康复",
      en: "A grasp you can see and feel: 5-digit hybrid-linkage exoskeleton, 41-channel spasticity sensing, and rubber-hand visual redirection",
    },
    summary: {
      zh: "上海交通大学与仁济医院临床合作研究，论文发表于 ACM ICHEC '25（Article 38，合著者）。负责 3D 外骨骼五指混合连杆 CAD 建模、9 通道前臂 sEMG 采集与 CNN-BiLSTM 痉挛等级（MAS 0–4）建模辅助、10 小时连续机械耐久台架测试，以及 N=12 被试内实验——视觉重定向使感知自主权显著提升 +2.33（p=0.0017），整体疲劳 Borg RPE 显著降低 -0.83（p=0.0129）。",
      en: "SJTU × Renji Hospital clinical research published at ACM ICHEC '25 (Article 38, co-author). Modeled the 5-digit hybrid-linkage exoskeleton CAD, contributed 9-ch sEMG acquisition for CNN-BiLSTM MAS spasticity estimation, and ran 10-hr bench testing plus an N=12 within-participant study proving +2.33 perceived agency (p=0.0017) and -0.83 Borg RPE fatigue (p=0.0129).",
    },
    highlightMetric: "ACM ICHEC '25 发表 · N=12 自主权 +2.33 (p=0.0017) · 疲劳显著下降",
    metadata: {
      role: {
        zh: "论文合著者（第 5 作者）· 机械 CAD · 生物信号采集 · 用户实验",
        en: "Co-Author (5th of 9) · Mechanical CAD · Biosignal Acquisition · User Study",
      },
      contributionScope: {
        zh: "负责五指四杆/五杆混合手背连杆与前臂托架 3D CAD 建模与装配验证、9 通道前臂 sEMG 数据采集、10 小时台架耐久测试及 N=12 被试内用户研究执行",
        en: "Modeled 5-digit hybrid dorsal linkages & forearm cradle CAD, acquired 9-ch sEMG data for spasticity estimation, and executed the 10-hr durability bench test & N=12 within-participant study",
      },
      timeline: { zh: "2024.12 – 2025.09（2026.05 ACM 出版）", en: "Dec 2024 – Sep 2025 (Published May 2026)" },
      context: {
        zh: "上海交通大学 × 上海交通大学医学院附属仁济医院",
        en: "Shanghai Jiao Tong University × Renji Hospital",
      },
      tools: [
        "SolidWorks",
        "Linear Actuators + PID",
        "9-Ch sEMG",
        "19× 6-Axis IMU",
        "CNN-BiLSTM",
        "Statistical Testing",
      ],
      publications: [
        {
          venue: "ACM ICHEC '25 · Article 38",
          title: "A Preliminary Study of Illusion-Driven Hand Rehabilitation Exoskeleton",
          roleOrOrder: "5th Author of 9 · pp. 1–8 · May 2026",
          doi: "10.1145/3786995.3787023",
          url: "https://doi.org/10.1145/3786995.3787023",
        },
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当机械外骨骼反复被动牵引僵硬的手指，如何用“视觉重定向”把枯燥的被动屈伸还原为居家自主抓握的掌控感？",
        en: "When a robotic exoskeleton repetitively flexes a spastic hand, how can visual redirection restore the lived agency of everyday grasping?",
      },
      problem: {
        zh: "约 70% 脑卒中幸存者存在上肢运动障碍、约 40% 遗留慢性手功能受损，肌张力增高（MAS 1+ 至 4 级）会将手腕与手指锁死在屈曲位。仁济医院临床田野调研指出三大障碍：康复治疗师稀缺、痉挛阻力随状态动态变化需自适应施力、以及纯机械重复牵引导致患者陷入被动抽离、主体感（Agency）严重流失。",
        en: "Roughly 70% of stroke survivors experience upper-limb impairment and spasticity locks the hand in flexion. Renji Hospital fieldwork isolated therapist scarcity, dynamic spastic resistance requiring adaptive torque, and passive disengagement eroding patient agency during repetitive actuation.",
      },
      approach: {
        zh: "软硬一体协同推进：（1）DyneFlex 外骨骼采用 5 路 12V 微型线性推杆（30mm 行程、霍尔闭环 PID）驱动手背耦合四杆近端 + 五杆远端混合连杆，结合 19 颗手背 IMU + 9 通道 sEMG + 13 路掌侧触觉（共 41 通道）通过 CNN-BiLSTM 估计连续 MAS 痉挛等级；（2）受橡胶手错觉启发，以不透明遮罩隐藏冰冷机械，并将外骨骼开合与 7 分钟、5 个居家房间第一人称日常抓握视频同步在统一时间轴上。",
        en: "Paired the DyneFlex 5-actuator hybrid-linkage exoskeleton and 41-channel (19 IMU + 9 sEMG + 13 tactile) CNN-BiLSTM spasticity estimator with a Rubber-Hand-Illusion-inspired tabletop setup: an opaque cover hides the mechanics while synchronizing Open–Close–Open actuation with a 7-minute, 5-room first-person domestic grasping walkthrough.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "手背四杆近端 + 五杆远端混合连杆，防夹手且贴合多指自然弧线",
            en: "Coupled 4-Bar Proximal + 5-Bar Distal Dorsal Hybrid Linkages",
          },
          tradeoff: {
            zh: "单自由度刚性拉杆易在关节屈伸时产生皮肤剪切与压迫，而每指多电机方案又过于沉重、无法佩戴。",
            en: "Single rigid pushrods pinch skin across joint flexion, while multi-motor-per-finger drives are too heavy for paretic wrists.",
          },
          solution: {
            zh: "为五指构建 3D 打印耦合四杆（MCP/PIP）与五杆（DIP）手背混合连杆，由 5 路 12V 霍尔闭环微型推杆（30mm 行程、10mm/s）驱动，配软质无夹伤指套与人体工学前臂托架，并通过 10 小时连续台架循环测试验证机械可靠性。",
            en: "Modeled 3D-printed coupled 4-bar proximal and 5-bar distal dorsal linkages driven by 5× 12V Hall-PID micro linear actuators (30mm stroke, 10mm/s) with pinch-free soft straps and an ergonomic forearm cradle, validated via a 10-hour continuous bench cycling test.",
          },
          mediaId: "exo-cad",
        },
        {
          index: "02",
          title: {
            zh: "橡胶手错觉视觉重定向 × 5 房间居家抓握时间轴同步",
            en: "Visual Redirection × 5-Room Domestic Grasping Timeline",
          },
          tradeoff: {
            zh: "盯着冰冷连杆做上百次抽象“张开-握紧”极易诱发枯燥与疲惫，而沉浸式 VR 头显对卒中患者又伴随眩晕与穿戴负担。",
            en: "Watching bare linkages cycle induces fatigue and detachment, whereas heavy VR headsets add motion sickness and setup friction for stroke patients.",
          },
          solution: {
            zh: "采用低负担桌面遮罩隐藏真实机械手，在前方屏幕上将外骨骼 `OPEN⇄REACH / CLOSE⇄GRASP / OPEN⇄RELEASE` 与 7 分钟居家动线（客厅花瓶、卧室护手霜、浴室漱口杯、书房手机、阳台水瓶）精确对齐，使 N=12 实验中感知自主权大幅提升且疲劳显著降低。",
            en: "Used a lightweight opaque tabletop cover and front display synchronizing assisted Open–Close–Open motion with 5 domestic rooms (vase, hand cream, cup, smartphone, water bottle), significantly boosting agency while reducing perceived exertion.",
          },
          mediaId: "exo-rooms",
        },
        {
          index: "03",
          title: {
            zh: "41 通道多模态传感融合与 CNN-BiLSTM 痉挛等级估计",
            en: "41-Channel Multimodal Sensing & CNN-BiLSTM MAS Estimation",
          },
          tradeoff: {
            zh: "单纯依靠角度位移无法区分“主动发力”与“痉挛抵抗”，容易在肌张力骤增时施加危险扭矩。",
            en: "Position feedback alone cannot distinguish volitional movement from spastic resistance, risking unsafe actuation torque.",
          },
          solution: {
            zh: "融合 19 颗 50Hz 手背六轴 IMU、9 通道前臂 sEMG 与 13 路掌侧触觉传感（共 41 通道），输入 CNN-BiLSTM 时序回归网络估计连续 MAS 0–4 肌张力等级，为自适应闭环力矩调节提供客观依据。",
            en: "Fused 19 dorsal 50Hz IMUs, 9 forearm sEMG channels, and 13 palmar tactile sensors (41 channels total) into a CNN-BiLSTM temporal network estimating continuous MAS 0–4 tone for adaptive torque control.",
          },
          mediaId: "exo-model",
        },
      ],
      outcomes: [
        {
          value: "+2.33",
          label: { zh: "感知自主权（Agency）提升", en: "Perceived Autonomy (Agency)" },
          note: { zh: "1.92±0.90 → 4.25±1.82（N=12，t(11)=4.10，p=0.0017*）", en: "1.92±0.90 → 4.25±1.82 (N=12, t(11)=4.10, p=0.0017*)" },
        },
        {
          value: "-0.83",
          label: { zh: "整体疲劳度（Borg RPE）下降", en: "Overall Exertion (Borg RPE)" },
          note: { zh: "8.83±1.80 → 8.00±1.21（W=4，p=0.0129*）", en: "8.83±1.80 → 8.00±1.21 (W=4, p=0.0129*)" },
        },
        {
          value: "-1.00",
          label: { zh: "精细运动疲劳显著缓解", en: "Fine Motor Fatigue Reduction" },
          note: { zh: "3.58±2.61 → 2.58±1.56（t(11)=-2.71，p=0.0204*）", en: "3.58±2.61 → 2.58±1.56 (t(11)=-2.71, p=0.0204*)" },
        },
      ],
      reflections: [
        {
          zh: "意图匹配度（+0.50, p=0.455）与控制信心（+0.67, p=0.306）在 N=12 健康成年人初探中呈现正向趋势但未达统计显著，下一阶段需在仁济医院面向真实卒中患者群体开展更大样本与多周期康复随访验证。",
          en: "Intention matching (+0.50, p=0.455) and control confidence (+0.67, p=0.306) showed directional gains in the N=12 healthy-adult study; larger-scale longitudinal clinical trials with stroke patients at Renji Hospital are the key next step.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "exo-hero",
        url: "/images/projects/re-direct-exo/hero.webp",
        kind: "image",
        aspectRatio: 1.333,
        alt: {
          zh: "Re-DirectExo / DyneFlex 手部康复外骨骼与前臂 sEMG 穿戴原型",
          en: "Re-DirectExo / DyneFlex full forearm and hand exoskeleton with dorsal IMUs and 9-ch sEMG cuff",
        },
        caption: {
          zh: "DyneFlex 手部康复外骨骼：手背混合连杆、IMU 传感阵列与 9 通道前臂 sEMG 绑带",
          en: "DyneFlex exoskeleton featuring dorsal hybrid linkages, IMU array, and 9-channel forearm sEMG cuff",
        },
        surfaceTone: "light",
        fit: "contain",
        focalPoint: "50% 45%",
        provenance: "prototype",
      },
      gallery: [
        {
          id: "exo-dorsal",
          url: "/images/projects/re-direct-exo/01.webp",
          kind: "image",
          aspectRatio: 0.75,
          alt: {
            zh: "DyneFlex 手背外骨骼五路线性推杆与五指混合连杆实物图",
            en: "Dorsal hand exoskeleton showing 5 brushed-aluminum linear actuators and hybrid finger linkages",
          },
          caption: {
            zh: "手背驱动模组实物：5 路 12V 霍尔闭环微型线性推杆与碳黑五指耦合混合连杆",
            en: "Dorsal actuation module: 5× 12V Hall-PID micro linear actuators driving coupled hybrid finger linkages",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "prototype",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "exo-cad",
          url: "/images/projects/re-direct-exo/02.webp",
          kind: "image",
          aspectRatio: 1.44,
          alt: {
            zh: "DyneFlex 手部外骨骼 3D 结构 CAD 模型",
            en: "DyneFlex 3D orthotic CAD assembly rendered on dark clinical studio backdrop",
          },
          caption: {
            zh: "3D CAD 结构设计：五指耦合四杆/五杆手背连杆与人体工学前臂托架",
            en: "3D CAD assembly of the 5-digit coupled 4-bar/5-bar dorsal linkages and ergonomic forearm cradle",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "exo-rooms",
          url: "/images/projects/re-direct-exo/03.webp",
          kind: "image",
          aspectRatio: 1.5,
          alt: {
            zh: "五房间第一人称居家抓握视觉重定向动线图",
            en: "Five-room home walkthrough visual-redirection grasping route map",
          },
          caption: {
            zh: "7 分钟五房间第一人称抓握动线（客厅 → 卧室 → 浴室 → 书房 → 阳台），与外骨骼开合精准同步",
            en: "7-minute 5-room domestic walkthrough synchronized with assisted Open–Close–Open exoskeleton actuation",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "exo-model",
          url: "/images/projects/re-direct-exo/04.webp",
          kind: "image",
          aspectRatio: 2.113,
          alt: {
            zh: "CNN-BiLSTM 时序痉挛等级估计网络架构图",
            en: "CNN-BiLSTM temporal network architecture for MAS 0-4 clinical hand spasticity estimation",
          },
          caption: {
            zh: "CNN-BiLSTM 多模态时序融合网络：将 41 通道手部运动/肌电/触觉信号映射为连续 MAS 肌张力评估",
            en: "CNN-BiLSTM temporal architecture mapping 41-channel kinematics, sEMG, and tactile signals to MAS spasticity",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "exo-paper",
          url: "/images/projects/re-direct-exo/05.webp",
          kind: "image",
          aspectRatio: 2.662,
          alt: {
            zh: "ACM ICHEC '25 发表论文与个人工程贡献研究展板",
            en: "ACM ICHEC '25 published research paper spread and DyneFlex engineering contribution board",
          },
          caption: {
            zh: "ACM ICHEC '25（Article 38）论文发表与个人负责的 CAD 建模、9 通道 sEMG 采集及 N=12 实验实拍",
            en: "ACM ICHEC '25 Article 38 publication summary and personal CAD, 9-ch sEMG, and N=12 study documentation",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "pdf-spread",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [
      {
        kind: "article",
        label: { zh: "ACM ICHEC '25 论文 (DOI)", en: "ACM Paper (DOI)" },
        url: "https://doi.org/10.1145/3786995.3787023",
      },
    ],
    flight: {
      showInFlight: true,
      textSide: "right",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "Re-DirectExo 的视觉重定向实验是如何设计并验证感知自主权提升的？",
      "你在 Re-DirectExo / DyneFlex 论文项目中具体负责了哪些硬件与实验环节？",
    ],
  },

  // ── 05. Day in Pieces ──
  {
    id: "w-day-in-pieces",
    slug: "day-in-pieces",
    serial: "ZM_05_26",
    order: 5,
    disciplineId: "hci-ai",
    categoryLabel: {
      zh: "可穿戴记忆硬件 · 固件与桌面 AI",
      en: "Wearable Hardware · Firmware & AI App",
    },
    year: "2025-2026",
    sortYear: 2026,
    tier: "hero",
    tags: ["ESP32-S3", "PCB V1→V2", "FreeRTOS", "PySide6 AI"],
    provenance: {
      source: "pdf-portfolio",
      pdfPages: [3, 7],
      statusBadge: { zh: "独立全栈软硬原型", en: "Solo HW + FW + SW" },
    },
    title: {
      zh: "Day in Pieces · 可穿戴记忆相机与 AI 日志管线",
      en: "Day in Pieces — Wearable Memory Camera & AI Journal",
    },
    tagline: {
      zh: "一枚透明可穿戴相机与桌面蒸馏软件：以单日多模态片段而非全天候监控，把普通一天酿成可回看的日记",
      en: "A transparent wearable camera and desktop distiller turning occasional visual, audio, and motion fragments into a daily journal",
    },
    summary: {
      zh: "历时五个月独自完成硬件原理图与 V1→V2 双版 PCB 设计、手工贴片焊接、透明光敏树脂外壳、ESP32-S3 FreeRTOS 原子同步固件，以及 PySide6 六阶段桌面 AI 日志应用（Day Distiller）。明确提出“偶发记录而非全天候监控、先还原情境再做解读、只写单日日记不做长期画像”三条产品伦理边界。",
      en: "Five-month solo build spanning schematic & V1→V2 PCB revision, hand SMD soldering, transparent resin enclosure, ESP32-S3 FreeRTOS atomic-sync firmware, and a 6-stage PySide6 desktop AI pipeline (Day Distiller). Grounded in three ethical boundaries: occasional capture, context before interpretation, and a single-day journal rather than a long-term profile.",
    },
    highlightMetric: "独立软硬全栈 · PCB V1→V2 · FreeRTOS 原子落盘 · 6 阶段桌面 AI",
    metadata: {
      role: {
        zh: "独立作者 · 硬件/PCB · 嵌入式固件 · 工业外观 · 桌面 AI 应用",
        en: "Solo Creator · Electronics/PCB · Firmware · Enclosure · Desktop AI App",
      },
      contributionScope: {
        zh: "全栈一人完成：竞品洞察与伦理边界定义、ESP32-S3 原理图与 V1/V2 PCB 迭代、手工 SMD 焊接、7 磁铁透明树脂壳体、FreeRTOS 多传感器同步固件及 PySide6 桌面 AI 管线",
        en: "100% individual execution across schematic & V1/V2 PCB, hand SMD soldering, 7-magnet transparent resin shell, FreeRTOS sync firmware, and PySide6 6-stage desktop AI software",
      },
      timeline: { zh: "2025 – 2026（历时 5 个月）", en: "2025 – 2026 (5 Months)" },
      context: { zh: "个人独立软硬件实验项目", en: "Independent Hardware & AI Systems Project" },
      tools: [
        "ESP32-S3 / ESP-IDF",
        "FreeRTOS (C)",
        "EasyEDA PCB",
        "OV5640 + I2S + IMU",
        "Python / PySide6",
        "FFmpeg",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "在不停下生活去写日记的前提下，如何把零散的影像、声音与动作片段酿成有温度的单日回忆，而不滑向全天候监控？",
        en: "How can everyday visual, audio, and motion fragments become a reflective daily journal without pausing life—or turning into surveillance?",
      },
      problem: {
        zh: "对标 Looki L1（全时视觉剪辑）、Omi（持续对话转待办）与 Day One（纯手动写作）后发现：纯手动日记难以坚持，而现有 AI 穿戴硬件倾向于持续录制与长期性格画像，在隐私边界、情境还原与人类审阅控制权之间存在尖锐张力。",
        en: "Benchmarking Looki L1, Omi, and Day One showed manual journaling fails on adherence while always-on AI wearables lean toward continuous capture and invasive profiling, eroding situational context and user agency.",
      },
      approach: {
        zh: "确立三条产品边界：（1）偶发记录而非持续监听；（2）先保留声音、运动与时间情境再做语义总结；（3）严格限定单日日记而非长期人格画像。围绕此边界协同打磨 V2 透明硬件、FreeRTOS 原子同步固件与可解释六阶段本地优先桌面 AI 蒸馏管线。",
        en: "Set three boundaries—occasional not continuous, context before interpretation, and a journal not a profile—then co-engineered the V2 transparent camera, atomic FreeRTOS capture firmware, and an inspectable 6-stage local-first desktop AI pipeline.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "PCB V1 → V2 声学与结构协同改版：裸露电路即美学，同时隔绝电源底噪",
            en: "Hardware & PCB Co-Design (V1 → V2): Optical Centering & Mic Isolation",
          },
          tradeoff: {
            zh: "透明树脂壳体直接展示元器件排列，但 V1 版存在镜头偏心、数字 I2S 麦克风紧邻大电流电源线引入噪声、以及 USB-C 接口受力干涉等问题。",
            en: "A transparent shell exposes every component, yet V1 suffered lens offset against the aperture, power-trace interference on the I2S mic, and USB-C enclosure stress.",
          },
          solution: {
            zh: "V2 版将 OV5640 光学模组居中对齐壳体开窗，物理隔离数字 I2S 麦克风与电源走线，并重排 USB-C、三颗顶部蓝色状态 LED、LiPo 电池仓与背部 7 磁铁衣领夹片，实现齐平透明装配。",
            en: "Centered the OV5640 behind the shell aperture, isolated the digital I2S mic from high-current rails, and shifted USB-C, 3 top status LEDs, LiPo pocket, and the 7-magnet clothing backplate for flush transparent assembly.",
          },
          mediaId: "dip-pcb",
        },
        {
          index: "02",
          title: {
            zh: "FreeRTOS Event Group 单调时钟对齐与原子落盘（`recorder.c`）",
            en: "FreeRTOS Event-Group Epoch Alignment & Atomic Storage Commit",
          },
          tradeoff: {
            zh: "摄像头、麦克风与六轴 IMU 各自异步采样极易出现时间戳漂移，异常断电还会留下损坏的半截媒体文件。",
            en: "Asynchronous camera, audio, and IMU tasks drift out of sync, and sudden power loss leaves corrupt half-written records.",
          },
          solution: {
            zh: "固件通过 `xEventGroupWaitBits(REC_BITS_READY)` 将视频、音频与 IMU 对齐至统一 `esp_timer_get_time()` 单调纪元，并执行两阶段原子提交（`day_record_metadata_write_atomic` → `day_storage_finalize_record`）保障 microSD 数据完整。",
            en: "Synchronized camera, I2S audio, and 6-axis IMU via FreeRTOS `xEventGroupWaitBits` onto one monotonic `esp_timer_get_time()` epoch, committing metadata and media atomically to microSD.",
          },
          mediaId: "dip-shell",
        },
        {
          index: "03",
          title: {
            zh: "六阶段可解释桌面 AI 管线：显式权重评分 + 哈希去重 + 交付后安全清理",
            en: "6-Stage Auditable Desktop AI Pipeline (SHA-256 → Heuristic Score → Safe Cleanup)",
          },
          tradeoff: {
            zh: "把全天原始素材直接丢给黑盒大模型既昂贵又难以复核，且若在成稿送达前清理 SD 卡将带来不可逆记忆丢失。",
            en: "Sending raw footage to a black-box LLM is opaque and costly, and premature cleanup risks irreversible loss of personal memories.",
          },
          solution: {
            zh: "在 PySide6 桌面端实现 6 步本地优先管线：①路径 containment 与 SHA-256 校验导入 → ②本地音视频探测 → ③FFmpeg 抽取 `0.5s/2.5s/4.5s`（≤1280px）关键帧 → ④向用户公开的 6 因子启发式评分（`0.30*semantic + 0.20*novelty + 0.15*motion + 0.15*audio + 0.10*memory + 0.10*media`）→ ⑤感知哈希去重（Hamming > 4 bits）→ ⑥原始清理严格锁在 HTML+PDF 日记确认交付之后。",
            en: "Built a 6-stage PySide6 pipeline: SHA-256 verified import → media probing → FFmpeg keyframes (0.5/2.5/4.5s, ≤1280px) → exposed 6-factor clamped heuristic score → perceptual aHash dedup (Hamming > 4 bits) → raw cleanup strictly gated behind confirmed HTML+PDF delivery.",
          },
          mediaId: "dip-app",
        },
      ],
      architecture: {
        headline: {
          zh: "端云协同记忆蒸馏流水线（ESP32-S3 硬件终端 → PySide6 桌面蒸馏器）",
          en: "End-to-End Capture-to-Journal Pipeline (ESP32-S3 Wearable → PySide6 Distiller)",
        },
        layers: [
          {
            name: { zh: "硬件传感终端（V2 透明实体）", en: "Wearable Hardware (V2 Transparent Build)" },
            detail: {
              zh: "ESP32-S3 双核 MCU、OV5640（8-bit DVP）、数字 I2S 麦克风、6 轴 IMU、硬件 RTC、microSD（SDMMC）、LiPo 电量计与 7 磁铁透明树脂壳。",
              en: "ESP32-S3, OV5640 (8-bit DVP), I2S mic, 6-axis IMU, hardware RTC, microSD (SDMMC), LiPo + fuel gauge, and 7-magnet clear resin shell.",
            },
          },
          {
            name: { zh: "嵌入式同步固件（C / FreeRTOS）", en: "Embedded Sync Firmware (C / FreeRTOS)" },
            detail: {
              zh: "Event Group 多传感器纪元对齐 + 原子化元数据与片段存储落盘，USB 接入即导出。",
              en: "Event-group multi-sensor epoch alignment and atomic record finalization for clean USB import.",
            },
          },
          {
            name: { zh: "桌面 AI 日志管线（Python / PySide6 / FFmpeg）", en: "Desktop AI Pipeline (Python / PySide6 / FFmpeg)" },
            detail: {
              zh: "校验导入 → 关键帧抽样 → 显式 6 因子筛选评分 → 感知哈希去重 → 单日日记生成与安全清理门控。",
              en: "Verified import → keyframe extraction → inspectable 6-factor selection → aHash dedup → HTML+PDF journal delivery & gated cleanup.",
            },
          },
        ],
      },
      outcomes: [
        {
          value: "V1 → V2",
          label: { zh: "完整实机硬件与 PCB 迭代", en: "Working Transparent Hardware" },
          note: { zh: "独立完成原理图、双版 PCB、贴片焊接与 3D 透明树脂装配", en: "Solo schematic, 2 PCB revisions, hand soldering & clear enclosure" },
        },
        {
          value: "6 阶段",
          label: { zh: "可审计桌面 AI 日志管线", en: "Auditable Desktop AI Stages" },
          note: { zh: "含 SHA-256 校验、显式 6 因子评分与交付后清理门控", en: "SHA-256 verification, exposed heuristic weights & safe cleanup gate" },
        },
      ],
      reflections: [
        {
          zh: "诚实边界：全天候真实佩戴续航仍有待长周期实测验证；当前 6 因子筛选权重是面向人工审阅的透明启发式参数而非大规模标注真值。下一阶段计划加入单条片段手动编辑与日常佩戴田野测试。",
          en: "Honest limitations: full-day battery longevity still needs everyday field testing, and the 6-factor weights are transparent review heuristics rather than ground-truth learned weights. Next step is user fragment editing and everyday wear testing.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "dip-hero",
        url: "/images/projects/day-in-pieces/hero.webp",
        kind: "image",
        aspectRatio: 1.781,
        alt: {
          zh: "Day in Pieces 透明亚克力可穿戴记忆相机暖亚麻桌面主视图",
          en: "Day in Pieces transparent wearable memory camera on bright warm linen",
        },
        caption: {
          zh: "Day in Pieces 透明可穿戴记忆相机：以极简物理外观融入日常衣物而非监控设备",
          en: "Day in Pieces transparent wearable memory camera photographed on bright warm linen",
        },
        surfaceTone: "light",
        fit: "cover",
        focalPoint: "62% 50%",
        provenance: "prototype",
      },
      gallery: [
        {
          id: "dip-triptych",
          url: "/images/projects/day-in-pieces/01.webp",
          kind: "image",
          aspectRatio: 2.667,
          alt: {
            zh: "Day in Pieces 透明可穿戴相机 V2 实体原型三视图",
            en: "Final wearable camera prototype triptych: front lens + PCB, rear 7-magnet array, powered blue status LEDs",
          },
          caption: {
            zh: "V2 透明实体原型三视图：正面镜头与 PCB、背部 7 磁铁衣领吸附板、通电蓝光状态指示",
            en: "V2 transparent prototype triptych: front optics & PCB, rear 7-magnet plate, and powered status LEDs",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "prototype",
          layoutHint: "full",
          showInFlight: true,
        },
        {
          id: "dip-macro",
          url: "/images/projects/day-in-pieces/02.webp",
          kind: "image",
          aspectRatio: 2.667,
          alt: {
            zh: "Day in Pieces 透明光敏树脂壳体与黑色哑光主板微距实拍",
            en: "3/4 isometric macro photo of transparent resin enclosure and black matte PCB",
          },
          caption: {
            zh: "3/4 微距视角：裸露黑色哑光 V2.0 主板与透明光敏树脂壳体的齐平精密装配",
            en: "Macro 3/4 view highlighting the flush transparent resin enclosure over the matte-black V2.0 PCB",
          },
          surfaceTone: "neutral",
          fit: "cover",
          focalPoint: "78% 50%",
          provenance: "prototype",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "dip-pcb",
          url: "/images/projects/day-in-pieces/03.webp",
          kind: "image",
          aspectRatio: 2.022,
          alt: {
            zh: "DAY DISTILLER V2.0 正反双面定制 PCB 走线布局图",
            en: "Custom Day Distiller V2.0 PCB front and rear routing plates (ESP32-S3, OV5640 FPC, RTC, microSD)",
          },
          caption: {
            zh: "V2.0 定制双面 PCB 走线：居中对齐 OV5640 FPC 并物理隔离数字 I2S 麦克风与供电回路",
            en: "V2.0 front & rear PCB layouts centering the OV5640 FPC and isolating the digital I2S mic from power rails",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "dip-app",
          url: "/images/projects/day-in-pieces/04.webp",
          kind: "image",
          aspectRatio: 1.589,
          alt: {
            zh: "Day Distiller PySide6 桌面端 AI 日志应用主界面",
            en: "Day Distiller PySide6 desktop AI workflow application UI",
          },
          caption: {
            zh: "Day Distiller 桌面应用（PySide6/Qt）：USB 校验导入、6 阶段流水线处理与单日海报式日志归档",
            en: "Day Distiller PySide6 desktop app: verified USB import, 6-stage AI pipeline, and daily memory archive",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "dip-shell",
          url: "/images/projects/day-in-pieces/05.webp",
          kind: "image",
          aspectRatio: 1.778,
          alt: {
            zh: "透明光敏树脂壳体与手工焊接黑色主板装配试配实拍",
            en: "Physical hand fit check of soldered PCB assembly beside frosted resin prototype shell",
          },
          caption: {
            zh: "手工贴片焊接主板与透明树脂外壳实拍试配，验证镜头开窗与 USB-C 端口公差",
            en: "Hand fit check of the soldered PCB assembly beside the frosted transparent resin prototype shell",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "field-photo",
          layoutHint: "pair",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "Day in Pieces 为什么提出“只写单日日记、不做长期画像”的产品边界？",
      "Day in Pieces 的硬件从 V1 到 V2 解决了哪些声学与装配问题？",
    ],
  },

  // ── 06. MushroomQ ──
  {
    id: "w-mushroomq",
    slug: "mushroomq",
    serial: "ZM_06_25",
    order: 6,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "农业巡检机器人 · 恒泽科技 × DMP",
      en: "Agricultural Robotics · Hengze × DMP",
    },
    year: "2024-2026",
    sortYear: 2025,
    tier: "featured",
    tags: ["Agricultural Robotics", "Industrial Design", "Computer Vision", "Human-in-the-Loop"],
    provenance: {
      source: "pdf-portfolio",
      pdfPages: [18, 22],
      statusBadge: { zh: "中荷合作意向书 (LOI)", en: "DMP LOI Signed" },
    },
    title: {
      zh: "MushroomQ · 双孢菇农业巡检与靶向施治机器人",
      en: "MushroomQ — Button Mushroom Inspection & Treatment Robot",
    },
    tagline: {
      zh: "面向 1.4m 窄巷道多层菇房的 6-DOF 移动巡检机械臂：风险分级闭环、出菇期零农药互锁与模块化快换药仓",
      en: "Narrow-aisle 6-DOF agricultural robot for multi-tier mushroom farms with risk-gated diagnostics, fruiting-stage pesticide lockout, and modular cartridges",
    },
    summary: {
      zh: "源于上海恒泽科技 8 个月研发工程助理实习并延展为整机工业架构与人机闭环设计：梳理双孢菇 6 类高发传染病害并参与构建视觉检测与机械臂训练任务，提出 0.65×0.85m 窄巷道四轮转向底盘、3.2m 四层菇架 6-DOF 光学喷施臂及出菇期硬件 0% 农药互锁（MARA）；2026 年 4 月配合团队完成荷兰 Dutch Mushroom Projects（DMP）现场末端执行器技术评审并推动智慧农业合作意向书签署。",
      en: "Originated from an 8-month R&D internship at Hengze Technology (Shanghai) and expanded into a full 9-module machine architecture: mapped 6 button mushroom diseases for CV detection and multi-station arm training, designed a 0.65×0.85m 4WD chassis with a 3.2m 6-DOF optical/micro-spray head and fruiting-stage 0% pesticide lockout, culminating in an April 2026 on-site end-effector review and Smart-Agriculture LOI with Dutch Mushroom Projects (DMP).",
    },
    highlightMetric: "DMP 智慧农业 LOI · 1.4m 窄巷道 4 层菇架 · 出菇期 0% 农药锁",
    metadata: {
      role: {
        zh: "研发工程助理实习生 → 机器人整机产品与架构设计",
        en: "R&D Engineering Assistant Intern → Robotics Product & Architecture Design",
      },
      contributionScope: {
        zh: "田野调研双孢菇栽培周期与 6 类病害视觉定义、多工位农业机械臂训练任务支持、菇房温湿光环控芯片研发协助、9 模块整机三视图架构设计及 DMP 现场技术交流支持",
        en: "Cultivation & 6-disease CV task definition, multi-station robotic arm training, environmental control chip R&D support, 9-module orthographic machine architecture, and DMP technical exchange",
      },
      timeline: { zh: "2023.12 – 2024.07（2026.04 DMP 评审签约）", en: "Dec 2023 – Jul 2024 (Apr 2026 DMP Review & LOI)" },
      context: {
        zh: "上海恒泽科技（Hengze Technology）× 荷兰 Dutch Mushroom Projects (DMP)",
        en: "Hengze Technology (Shanghai) × Dutch Mushroom Projects (DMP)",
      },
      tools: [
        "SolidWorks / Rhino",
        "6-DOF Robotic Arm",
        "RGB-D + Macro CV",
        "Industrial Orthographics",
        "Field Research",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "在潮湿狭窄的 1.4 米四层立体菇房里，如何既在孢子扩散前精准拦截病斑，又绝对守住出菇期食品安全红线？",
        en: "Inside humid 1.4m multi-tier mushroom aisles, how can a robot stop fast-spreading mold early without risking chemical contamination during fruiting?",
      },
      problem: {
        zh: "工厂化多层双孢菇栽培节奏紧凑，人工肉眼巡检往往在绿霉、蛛网病、湿泡/干泡等 6 类病害孢子扩散后才察觉；而传统整房大面积喷药既带来严峻的农残食品安全风险，也容易造成整批菇床减产。",
        en: "Commercial multi-tier Agaricus bisporus farms face six rapid diseases (Green Mold, Cobweb, Wet/Dry Bubble, Bacterial Blotch, Viral Complex). Manual rounds catch outbreaks after spore spread, while broad room spraying endangers food safety.",
      },
      approach: {
        zh: "基于 33 视角病害样本库、10 万+ 标注菇盘记录与 24 节气多模态农业模型，设计 6 阶段风险门控人机闭环，并围绕 1.40m 商用巷道与 4 层 3.2m 菇架构建 9 模块可维护整机结构与防交叉污染药液管路。",
        en: "Combined a 33-view disease sample library, 100,000+ annotated tray records, and a 6-stage risk-gated human-in-the-loop workflow with a 9-module narrow-aisle robot and closed-line serviceable cartridge core.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "MARA 出菇期硬件零农药互锁与 6 阶段风险分级闭环",
            en: "MARA Fruiting-Stage 0% Pesticide Lockout & 6-Stage Risk Triage",
          },
          tradeoff: {
            zh: "全自动无条件喷施虽追求无人化，但在出菇期一旦误判就会直接污染可食用子实体，农场主绝不敢放权。",
            en: "Unconditional autonomous spraying risks contaminating harvestable flushes, making growers reject automation outright.",
          },
          solution: {
            zh: "建立「感知 → 视觉识别 → 风险分级 → 派发坐标（如 B/03/T07）→ 核验执行 → 审计同步」闭环：出菇期硬件锁定 0% 化学喷施（高危病斑仅留存微距证据并触发人工隔离与 PCR 复检），出菇前 T2–T3 局部微喷必须经种植师二次确认。",
            en: "Implemented a 6-stage closed loop where active fruiting locks out chemical actuation at the hardware level (archiving macro proof and alerting growers), while pre-fruiting localized micro-spray requires verified grower sign-off.",
          },
          mediaId: "mq-envelope",
        },
        {
          index: "02",
          title: {
            zh: "9 模块窄巷道机架与防眩光同轴光学末端",
            en: "9-Module Narrow-Aisle Chassis & Coaxial Anti-Glare Optical Head",
          },
          tradeoff: {
            zh: "湿润菇帽表面强反光会严重干扰病斑识别，且 1.4m 巷道、3.2m 四层高度对底盘转弯与换药清洁提出苛刻限制。",
            en: "Wet mushroom caps cause specular glare that blinds cameras, while 1.4m aisles and 4-tier 3.2m racks tightly constrain chassis clearance and maintenance.",
          },
          solution: {
            zh: "采用 0.65×0.85m 四轮转向底盘（1.4m 巷道双侧各留 0.37m 冗余 + 1.75m 激光雷达安全停机），搭载 3.2m 覆盖 4 层的 6-DOF 臂与漫射环形灯同轴 RGB-D 微距头；侧置 UV 联锁舱集成 A/B/C 模块化药盒与独立冲洗废液管路，杜绝跨配方污染。",
            en: "Engineered a 0.65×0.85m 4WD steering base (0.37m side clearance in 1.4m aisles + 1.75m LiDAR safe stop), a 3.2m 6-DOF arm with diffused-ring coaxial RGB-D optics, and a UV-interlocked side bay separating modular A/B/C cartridges with dedicated line-purge flushing.",
          },
          mediaId: "mq-spec",
        },
      ],
      outcomes: [
        {
          value: "LOI",
          label: { zh: "中荷智慧农业合作意向书", en: "Smart-Agriculture LOI (DMP)" },
          note: { zh: "2026 年 4 月荷兰 DMP 工程师上海现场评审末端执行器后签署", en: "Signed Apr 2026 following on-site end-effector review by DMP engineers" },
        },
        {
          value: "100K+",
          label: { zh: "标注菇盘记录与 33 视角样本库", en: "Annotated Tray Records" },
          note: { zh: "联动 10.1 GB / 2.1B+ token 多模态农业语料支撑视觉诊断", en: "Backing the 10.1 GB / 2.1B+ token multimodal agriculture model" },
        },
        {
          value: "0%",
          label: { zh: "出菇期硬件农药互锁", en: "Fruiting-Stage Chemical Lockout" },
          note: { zh: "MARA 安全闸门保障鲜菇采收期零化学喷施接触", en: "Hardware-locked MARA safety gate during active fruiting flush" },
        },
      ],
      reflections: [
        {
          zh: "在真实菇房与工厂化实验室反复沟通后，我更深刻体会到农业机器人不是实验室炫技——易冲洗、防交叉污染、能在湿热窄巷道安全绕开工人，往往比自由度数量更决定能否进入农场试点。",
          en: "Fieldwork in commercial mushroom farms showed that washability, cross-contamination prevention, and narrow-aisle operator safety decide pilot adoption far more than raw actuator specs.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "mq-hero",
        url: "/images/projects/mushroomq/hero.webp",
        kind: "image",
        aspectRatio: 1.417,
        alt: {
          zh: "MushroomQ 双孢菇农业巡检机器人菇房巷道主视角渲染",
          en: "MushroomQ agricultural robot inspecting multi-tier mushroom racks",
        },
        caption: {
          zh: "MushroomQ 4WD 移动巡检机械臂：面向 1.4m 商业多层双孢菇巷道的光学巡检与靶向施治方案",
          en: "MushroomQ 4WD mobile 6-DOF robot operating inside a multi-tier commercial button mushroom aisle",
        },
        surfaceTone: "dark",
        fit: "cover",
        focalPoint: "55% 48%",
        provenance: "render",
      },
      gallery: [
        {
          id: "mq-spec",
          url: "/images/projects/mushroomq/01.webp",
          kind: "image",
          aspectRatio: 1.151,
          alt: {
            zh: "MushroomQ 整机三视图、光学末端与侧置药盒舱工程图",
            en: "MushroomQ complete industrial orthographic and service-bay spec sheet",
          },
          caption: {
            zh: "9 模块工业设计工程图：三视图尺寸包络、漫射同轴光学头与 UV 联锁可换药盒舱剖视",
            en: "9-module industrial design spec sheet: orthographics, coaxial optical head, and closed-line cartridge bay",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "mq-cutout",
          url: "/images/projects/mushroomq/02.webp",
          kind: "image",
          aspectRatio: 0.875,
          alt: {
            zh: "MushroomQ 6-DOF 农业巡检机器人整机形态研究渲染",
            en: "Isolated 6-DOF MushroomQ agricultural robot hardware study on warm studio matte",
          },
          caption: {
            zh: "整机工业造型研究：0.65×0.85m 窄巷道底盘与 3.2m 覆盖四层菇架的 6-DOF 机械臂比例",
            en: "Industrial form study balancing a 0.65×0.85m narrow-aisle base with a 3.2m 6-DOF arm",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "mq-envelope",
          url: "/images/projects/mushroomq/03.webp",
          kind: "image",
          aspectRatio: 1.823,
          alt: {
            zh: "四层菇架窄巷道光学扫描锁定目标托盘渲染图",
            en: "Narrow-aisle 4-tier rack optical scan locking onto target tray B/03/T07",
          },
          caption: {
            zh: "3.2m 四层菇架作业包络与目标菇盘（B/03/T07）高精度光学定位示意",
            en: "3.2m four-tier rack reach envelope with optical lock targeting tray B/03/T07",
          },
          surfaceTone: "dark",
          fit: "cover",
          provenance: "render",
          layoutHint: "full",
          showInFlight: false,
        },
        {
          id: "mq-dmp",
          url: "/images/projects/mushroomq/04.webp",
          kind: "image",
          aspectRatio: 1.333,
          alt: {
            zh: "2026 年 4 月荷兰 DMP 工程师上海现场末端执行器技术评审实拍",
            en: "April 2026 on-site end-effector technical review with Dutch Mushroom Projects",
          },
          caption: {
            zh: "2026 年 4 月上海实验室现场：荷兰 Dutch Mushroom Projects（DMP）团队检视末端执行器并签署合作意向书",
            en: "On-site Shanghai lab review with Dutch Mushroom Projects (DMP) engineers leading to the April 2026 LOI",
          },
          surfaceTone: "light",
          fit: "cover",
          provenance: "field-photo",
          layoutHint: "pair",
          showInFlight: true,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "right",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "MushroomQ 在出菇期如何防止农药误喷污染鲜菇？",
      "你在恒泽科技实习期间具体参与了哪些农业机器人研发工作？",
    ],
  },

  // ── 07. JAKA Robotics Internship ──
  {
    id: "w-jaka-internship",
    slug: "jaka-internship",
    serial: "ZM_07_26",
    order: 7,
    disciplineId: "internship",
    categoryLabel: {
      zh: "工业机器人软件 · 节卡机器人实习",
      en: "Industrial Robotics UX · JAKA Internship",
    },
    year: "2025-2026",
    sortYear: 2026,
    tier: "featured",
    tags: ["B2B Robotics", "IA Redesign", "Voice AI / RAG", "HITL"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "产线工具上线", en: "Shipped @ JAKA" },
    },
    title: {
      zh: "JAKA 机器人 · 虚拟仿真重构与 Cobopi 语音助手",
      en: "JAKA Robotics — Studio IA Redesign & Cobopi Voice AI",
    },
    tagline: {
      zh: "重构协作机械臂离线仿真软件信息架构缩短核心操作路径 36%，并从 0 到 1 落地本地部署语音 AI 助手",
      en: "Flattened offline robot simulation IA to cut key operation paths by 36%, and shipped the local Qwen3-30B Cobopi Voice AI assistant from 0 to 1",
    },
    summary: {
      zh: "节卡机器人（JAKA Robotics）交互设计实习生（全职，2025.12–2026.04）。深度访谈一线应用工程师，重构离线仿真软件 JAKA Studio 信息架构（核心层级由 4 级压平至 2 级，操作路径缩短 30%–36%），设计拍照转 3D 工件导入标定流程；主导 Cobopi Web 端语音 AI 助手从 0 到 1 落地（本地 Qwen3-30B + BGE-M3 双路检索 Top-3 召回 85%，前置确认机制将执行转化率提升至 70%+，上线后语音入口使用率达 30%–40%）。",
      en: "Full-time Interaction Design Intern at JAKA Robotics (Dec 2025–Apr 2026). Reorganized JAKA Studio's offline simulation IA around frontline engineer frequency (cutting key operation paths by 30%–36%), designed an Image-to-3D workpiece setup flow, and led the Cobopi Web Voice AI assistant from 0 to 1 (local Qwen3-30B + BGE-M3 85% Top-3 recall, pre-execution confirmation lifting conversion to 70%+, 30%–40% voice entry usage).",
    },
    highlightMetric: "操作路径 -36% · BGE-M3 Top-3 召回 85% · 语音入口使用率 30–40%",
    metadata: {
      role: {
        zh: "交互设计实习生（全职）· JAKA Studio & Cobopi",
        en: "Interaction Design Intern (Full-Time) · JAKA Studio & Cobopi",
      },
      contributionScope: {
        zh: "负责 JAKA Studio 离线仿真信息架构重构与交互规范统一、照片转 3D 工件标定 0→1 流程设计，以及 Cobopi 语音 AI 助手场景界定、24 小时原型验证、二次确认信任机制与埋点漏斗设计",
        en: "JAKA Studio IA redesign & unified design baseline, 0→1 photo-to-3D workpiece calibration flow, and Cobopi Voice AI MVP scoping, 24h rapid prototyping, HITL confirmation loop, and analytics funnel",
      },
      timeline: { zh: "2025.12 – 2026.04", en: "Dec 2025 – Apr 2026" },
      context: { zh: "节卡机器人（JAKA Robotics · 上海）", en: "JAKA Robotics (Shanghai)" },
      tools: [
        "Figma",
        "Qwen3-30B (Local)",
        "BGE-M3 Hybrid RAG",
        "User Journey Mapping",
        "Usability Testing",
        "Event Funnel",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当工业机械臂编程软件沉淀了数十个深层模块，如何用“动口不动手”降低门槛，又不牺牲工厂产线的物理安全？",
        en: "When industrial robot software spans dozens of deep modules, how can voice AI lower friction without compromising factory-floor safety?",
      },
      problem: {
        zh: "离线仿真软件 V0.1 存在信息架构深埋、核心任务路径冗长与界面风格割裂问题；同时在线图形化编程软件模块密集，用户频繁在内部群询问“某功能在哪”，新工程师上手门槛高、操作打断感强。",
        en: "JAKA Studio V0.1 buried frequent tasks four levels deep under fragmented UI patterns, while dense graphical programming modules left users constantly asking support chats where functions lived.",
      },
      approach: {
        zh: "双线并进：在仿真侧基于工程师任务频次将核心层级从 4 级压平至 2 级并建立统一设计基线，同步设计“照片→3D 模型→尺寸标定→仿真预览→人工确认→真机执行”人机协同闭环；在 Cobopi 侧主动放弃高语义歧义的纯语音写代码，以高频低风险的“功能查找与直达”作为 MVP 切入点。",
        en: "Flattened JAKA Studio navigation from 4 levels to 2 by task frequency with a unified baseline and a safe AI-code → simulation preview → human confirmation → physical execution loop; on Cobopi, scoped MVP specifically to high-frequency feature discovery rather than risky raw voice coding.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "JAKA Studio 信息架构重构：按一线工程师任务频次将 4 级菜单压平至 2 级",
            en: "Frequency-Driven IA Flattening: 4 Levels → 2 Levels in JAKA Studio",
          },
          tradeoff: {
            zh: "按底层算法模块罗列菜单对研发最省事，却让产线调试工程师在导入工件、标定坐标系与仿真运行间反复折返。",
            en: "Mirroring backend modules in menus saves engineering mapping effort but forces field engineers to bounce across buried tabs during cell setup.",
          },
          solution: {
            zh: "结合现场观察与频次统计重排主工作区，统一图标、色彩与交互控件规范，使关键操作路径缩短 30%–36%，规范被团队采纳为后续版本基线；并补齐 0→1 照片转 3D 工件导入与尺寸标定链路。",
            en: "Reorganized the workspace around frontline task frequency and unified icons, colors, and controls—shortening key paths by 30%–36% (adopted as release baseline) and shipping the 0→1 photo-to-3D workpiece import & calibration workflow.",
          },
          mediaId: "jaka-old",
        },
        {
          index: "02",
          title: {
            zh: "Cobopi 语音 AI 选型与 MVP 边界：以“功能查找”切入，隔离高风险指令",
            en: "Cobopi Voice MVP Scoping: Feature Discovery First + Local Qwen3-30B Hybrid RAG",
          },
          tradeoff: {
            zh: "直接支持复杂多轮语音生成机械臂坐标代码极易因语义歧义引发产线碰撞风险。",
            en: "Unconstrained voice-to-robot-coordinate execution carries severe semantic ambiguity and collision risk.",
          },
          solution: {
            zh: "明确 P0/P1/P2 边界，优先攻克高频“功能查找与跳转”场景；24 小时内借助 AI 搭出可测原型验证专业术语识别，配合本地部署 Qwen3-30B 与 BGE-M3 双路混合检索达成 85% Top-3 召回率，通过提问重写与 Prompt 强约束将功能答疑忠实度推至 90%。",
            en: "Prioritized high-frequency feature lookup as P0, built a 24-hour interactive voice prototype to verify industrial jargon recognition, and paired local Qwen3-30B with BGE-M3 hybrid retrieval (85% Top-3 recall) plus query rewriting (90% Q&A faithfulness).",
          },
          mediaId: "jaka-rag",
        },
        {
          index: "03",
          title: {
            zh: "四步可视化反馈与执行前二次确认，击穿工业语音“敢问不敢执行”瓶颈",
            en: "4-Step Visual Loop & Pre-Execution Confirmation to Earn Industrial Trust",
          },
          tradeoff: {
            zh: "早期测试中语音识别准确率已达标，但 40%–50% 用户仍因害怕误触发机械臂动作而不敢放手执行。",
            en: "Even when speech recognition succeeded, nearly half of early testers hesitated to let voice directly trigger industrial software actions.",
          },
          solution: {
            zh: "设计「听到 → 理解 → 确认 → 执行」四步显性反馈与执行前二次确认，并同步上线 `voice_activated → voice_recognized → voice_executed` 极简漏斗埋点，使执行转化率从约 50% 跃升至 70%+。",
            en: "Designed a visible Heard → Understood → Confirm → Execute loop with pre-execution confirmation and a 3-step funnel (`activated → recognized → executed`), lifting execution conversion from ~50% to 70%+.",
          },
        },
      ],
      outcomes: [
        {
          value: "-36%",
          label: { zh: "JAKA Studio 核心操作路径", en: "Key Operation Path Reduction" },
          note: { zh: "核心功能平均层级由 4 级压平至 2 级（V0.1 阶段已缩短 30%+）", en: "Flattened core hierarchy from 4 levels to 2 (baseline adopted)" },
        },
        {
          value: "85% / 90%",
          label: { zh: "Top-3 召回率 / 答疑忠实度", en: "Top-3 Recall / Q&A Faithfulness" },
          note: { zh: "本地部署 Qwen3-30B + BGE-M3 双路混合检索与提问重写", en: "Local Qwen3-30B + BGE-M3 hybrid RAG & query rewriting" },
        },
        {
          value: "30%–40%",
          label: { zh: "上线后语音入口使用率", en: "Post-Launch Voice Usage Rate" },
          note: { zh: "识别成功率 ~80%，二次确认将执行转化率由 ~50% 提升至 70%+", en: "~80% recognition; pre-execution confirm lifted conversion to 70%+" },
        },
      ],
      reflections: [
        {
          zh: "这段实习让我形成了一个清晰的工业 AI 判断：复杂 B 端工具应当坚持“GUI 为主、语音为辅”，AI 的价值不在于替代工程师做最终拍板，而在于压缩寻路摩擦并把每一步执行交给可预演、可确认的安全闭环。",
          en: "Industrial B2B software works best as GUI-primary, voice-assisted: AI creates real value by removing navigation friction while keeping every physical or irreversible step inside a preview-and-confirm human loop.",
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "jaka-new",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780665212206_主页.webp",
        kind: "image",
        aspectRatio: 1.667,
        alt: {
          zh: "JAKA 虚拟仿真软件信息架构重构后的新版主界面",
          en: "Redesigned JAKA Studio offline robot simulation interface",
        },
        caption: {
          zh: "JAKA 虚拟仿真软件（重构新版）：扁平化任务导航与统一设计基线",
          en: "JAKA Studio (Redesigned): frequency-driven 2-level navigation and unified design system",
        },
        surfaceTone: "dark",
        fit: "contain",
        provenance: "live-ui",
      },
      gallery: [
        {
          id: "jaka-old",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780666244195_之前.webp",
          kind: "image",
          aspectRatio: 1.667,
          alt: {
            zh: "JAKA 虚拟仿真软件重构前 V0.1 旧版界面",
            en: "JAKA Studio V0.1 legacy interface before IA redesign",
          },
          caption: {
            zh: "对比参照 · JAKA 虚拟仿真软件（旧版 V0.1）：重构前的深层菜单与割裂视觉风格",
            en: "Before · JAKA Studio V0.1 legacy UI showing deep menu nesting and fragmented visual hierarchy",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "jaka-rag",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780871388830_rag.webp",
          kind: "image",
          aspectRatio: 1.667,
          alt: {
            zh: "Cobopi 机器人 Web 端语音 AI 助手与 RAG 检索闭环",
            en: "Cobopi Web AI voice assistant and hybrid RAG workflow",
          },
          caption: {
            zh: "Cobopi 语音 AI 助手：本地 Qwen3-30B + BGE-M3 双路检索与执行前二次确认机制",
            en: "Cobopi Voice AI assistant powered by local Qwen3-30B, BGE-M3 hybrid RAG, and HITL confirmation",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: true,
        },
      ],
    },
    links: [
      {
        kind: "article",
        label: { zh: "相关报道 / 复盘", en: "Related Article" },
        url: "https://mp.weixin.qq.com/s/3dwoV9TsAneJKModn0wqVA",
      },
    ],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "stacked-duo",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "你在 JAKA 做 Cobopi 语音助手时，怎么解决用户“识别对了却不敢执行”的问题？",
      "JAKA 虚拟仿真软件从旧版到新版的信息架构重构具体缩短了哪些路径？",
    ],
  },

  // ── 08. PolarArk 极地方舟 (legacySlug: modular-speaker) ──
  {
    id: "w-polar-ark",
    slug: "polar-ark",
    legacySlugs: ["modular-speaker"],
    serial: "ZM_08_25",
    order: 8,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "交通工具与感官体验设计",
      en: "Mobility & Sensory Industrial Design",
    },
    year: "2025",
    sortYear: 2025,
    tier: "featured",
    tags: ["Mobility Design", "Industrial Design", "CMF", "Sensory UX"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "课程高分 97/100", en: "SJTU 97/100" },
    },
    title: {
      zh: "PolarArk 极地方舟",
      en: "PolarArk — High-Latitude Sensory Mobility",
    },
    tagline: {
      zh: "从“生存”到“生活”：面向低感官变化高纬度冬季的暖舱式交通工具内外饰设计",
      en: "From survival to quality of life: warm ambient mobility designed to counter high-latitude winter monotony",
    },
    summary: {
      zh: "上海交通大学工业设计《产品设计 III：交通工具设计》团队核心作品（5 人组长，课程成绩 97/100）。灵感源自北方漫长寒冬候车的低感官单调体验：通过饱满导流外饰庇护比例、暖调触感内饰与随天光车速微调的座舱氛围节律，缓解高纬度居民日常通勤的倦怠感，探索极地载具从“抗寒工具”向“生活空间”的品质跃迁。",
      en: "SJTU Transportation Design studio project (5-member team leader, graded 97/100). Inspired by long, monotonous northern winter commutes, PolarArk pairs a soft snow-shedding shelter silhouette with warm tactile interiors and subtle ambient light rhythms to elevate cold-climate mobility from survival to daily warmth.",
    },
    highlightMetric: "SJTU 交通工具设计 97/100 · 5 人团队组长 · 完整内外饰与动态表现",
    metadata: {
      role: {
        zh: "团队组长（5 人）· 概念定义 · 内外饰建模与渲染",
        en: "Team Leader (5 Members) · Concept · Exterior/Interior CAD & Visualization",
      },
      contributionScope: {
        zh: "主导高纬度低感官变化命题定义、整车外饰体量推敲、座舱温馨感官内饰方案与关键视角静态/动态视觉表现",
        en: "Led research framing, exterior volume proportions, warm interior sensory cabin design, and final static/motion visualization",
      },
      timeline: { zh: "2025", en: "2025" },
      context: {
        zh: "上海交通大学工业设计 · 产品设计 III：交通工具设计（97/100）",
        en: "SJTU Industrial Design · Product Design III: Transportation Design (97/100)",
      },
      tools: ["Rhino", "Blender", "KeyShot", "Figma"],
    },
    caseStudy: {
      insightHeadline: {
        zh: "在漫长、色彩单一的高纬度冬季，交通工具如何不止于运送身体，而成为通勤途中的情绪暖舱？",
        en: "Through long, monochrome high-latitude winters, how can a commuter vehicle move beyond mechanical survival to become an emotional warm shelter?",
      },
      problem: {
        zh: "高纬度地区冬季昼短夜长、地貌与光线变化极少，传统极地载具一味强调硬核装甲感与通过性，却忽视居民在低感官刺激通勤中长期累积的单调与情绪耗竭。",
        en: "High-latitude winters expose commuters to months of muted landscapes and minimal daylight. Conventional polar vehicles emphasize rugged armor over passenger well-being, overlooking sensory fatigue.",
      },
      approach: {
        zh: "确立“从生存到生活”的设计主张：外观舍弃尖锐攻击性的极地机甲线条，改用柔和饱满的风雪导流曲面建立视觉庇护感；座舱内部以暖色漫射灯光、织物触感与温和的空间包裹感营造自然温馨的微感官变化。",
        en: "Guided by the shift from survival to living, we replaced aggressive armored styling with soft, wind-shedding dome volumes and designed a warm, tactile cabin whose subtle illumination responds gently to exterior winter twilight.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "外冷内暖的双层体量比例：在风雪中呈现温柔的庇护信号",
            en: "Shelter-First Proportions: Soft Exterior Volume Framing a Warm Cabin",
          },
          tradeoff: {
            zh: "棱角分明的硬派越野语言在渲染图上更具视觉冲击力，但会强化“与自然对抗”的冰冷疏离感。",
            en: "Angular military-inspired styling reads dramatically in renders but reinforces an adversarial, cold tone.",
          },
          solution: {
            zh: "采用整体包裹式圆润穹顶与高透暖光座舱视窗，在苍白雪景中透出如壁炉般克制的暖色灯光信号，建立归属与安心感。",
            en: "Sculpted a smooth wind-deflecting shell surrounding a warmly illuminated panoramic cabin that acts as a gentle visual beacon across snowfields.",
          },
          mediaId: "polar-ext-1",
        },
        {
          index: "02",
          title: {
            zh: "面向低感官疲劳的座舱材质与微光节律设计",
            en: "Tactile Cabin CMF & Subtle Ambient Light Rhythm",
          },
          tradeoff: {
            zh: "高饱和度炫彩氛围灯在短时展示抓眼，但长时间乘车反而造成视觉疲劳。",
            en: "High-saturation RGB lighting grabs attention briefly yet intensifies fatigue over daily commutes.",
          },
          solution: {
            zh: "选用低反射暖灰织物、木质肌理与柔和间接灯带，使车厢内部像移动客厅而非工业驾驶舱。",
            en: "Paired matte warm textiles, wood-toned accents, and soft indirect lighting so the interior reads like a calm mobile living room rather than an industrial cockpit.",
          },
          mediaId: "polar-int",
        },
      ],
      outcomes: [
        {
          value: "97 / 100",
          label: { zh: "SJTU 交通工具设计课程成绩", en: "SJTU Studio Course Grade" },
          note: { zh: "5 人团队组长，完成整车内外饰建模、材质体系与动态演示", en: "5-member team leader across exterior/interior CAD & motion film" },
        },
      ],
      reflections: [
        {
          zh: "PolarArk 让我第一次把“从生存到生活”从口号落到形体比例与光影细节上——好的工业设计不是堆砌夸张造型，而是诚实地回应人在特定环境里的情绪处境。",
          en: "PolarArk crystallized 'from survival to living' in concrete proportion and lighting choices—good industrial design responds honestly to how people feel inside their environment.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "polar-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1779973991086_image_1033.png",
        kind: "image",
        aspectRatio: 1.79,
        alt: {
          zh: "PolarArk 极地方舟高纬度交通工具主视角外饰渲染",
          en: "PolarArk high-latitude mobility hero exterior render",
        },
        caption: {
          zh: "PolarArk 极地方舟主视角渲染：风雪导流曲面与暖调透光座舱",
          en: "PolarArk primary exterior render combining snow-shedding curves with a warm illuminated cabin",
        },
        surfaceTone: "neutral",
        fit: "cover",
        provenance: "render",
      },
      gallery: [
        {
          id: "polar-ext-1",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1779973996030_外饰13.png",
          kind: "image",
          aspectRatio: 1.778,
          alt: {
            zh: "PolarArk 外饰侧视体量与比例研究渲染",
            en: "PolarArk exterior side volume and stance render",
          },
          caption: {
            zh: "外饰体量研究：圆润庇护比例与大面积全景座舱视窗",
            en: "Exterior volume study emphasizing smooth shelter geometry and panoramic glazing",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "polar-ext-2",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780131519601_外饰12.png",
          kind: "image",
          aspectRatio: 1.778,
          alt: {
            zh: "PolarArk 极地雪景环境外饰渲染",
            en: "PolarArk snowfield context exterior render",
          },
          caption: {
            zh: "极地环境光影下的车身外观与暖色灯光辨识度",
            en: "Exterior presence and warm cabin beacon in low-contrast winter terrain",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "polar-int",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1779973999623_内饰图.png",
          kind: "image",
          aspectRatio: 1.5,
          alt: {
            zh: "PolarArk 暖调触感座舱内饰设计渲染",
            en: "PolarArk warm tactile cabin interior design",
          },
          caption: {
            zh: "内饰设计：柔和漫射光影与低疲劳暖调织物座舱",
            en: "Interior cabin design with soft indirect lighting and warm tactile upholstery",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "render",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "polar-video",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780250950546_Video_Pc2.mp4",
          posterUrl: "/images/projects/polar-ark/video-poster.webp",
          kind: "video",
          aspectRatio: 1.778,
          alt: {
            zh: "PolarArk 极地方舟三维动态演示视频",
            en: "PolarArk 3D motion showcase video",
          },
          caption: {
            zh: "PolarArk 极地方舟动态镜头与光影演示",
            en: "PolarArk motion study showcasing exterior curves and cabin illumination",
          },
          surfaceTone: "dark",
          fit: "cover",
          provenance: "demo-video",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "right",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "PolarArk 极地方舟是如何体现“从生存到生活”的设计理念的？",
    ],
  },

  // ── 09. WooJob!!! ──
  {
    id: "w-woojob",
    slug: "woojob",
    serial: "ZM_09_25",
    order: 9,
    disciplineId: "software",
    categoryLabel: {
      zh: "独立全栈 AI 应用 · 在线部署",
      en: "Full-Stack AI Web App · Live",
    },
    year: "2025-2026",
    sortYear: 2026,
    tier: "featured",
    tags: ["Next.js", "Supabase", "AI Agent", "Full-Stack"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "已上线 Live", en: "Live Deployed" },
    },
    title: {
      zh: "WooJob!!! 求职伙伴",
      en: "WooJob!!! — All-in-One AI Job Search Copilot",
    },
    tagline: {
      zh: "面向高校毕业生与年轻白领的 AI 求职全生命周期工作台：六阶段敏捷看板、日程引擎与三大 AI Agent 工作流",
      en: "All-in-one AI job application workspace combining a 6-stage Kanban, calendar schedule engine, and 3 AI Agent workflows",
    },
    summary: {
      zh: "独立完成产品定义、数据库设计、AI Agent 编排与全栈上线部署（woo-job.vercel.app）。针对秋招/春招投递数十家公司导致的状态混乱与准备无方向痛点，基于 Next.js + Supabase + Zustand 构建 6 阶段拖拽求职看板、日历联动日程引擎与多态底部工作台，集成截图 NLU 极速建档、RAG 语义岗位匹配及简历+JD 双向模拟面试三大 AI 工作流。",
      en: "Independently designed, built, and deployed (woo-job.vercel.app) using Next.js, Supabase, and Zustand. Tackles multi-company recruiting chaos with a 6-stage drag-and-drop Kanban, calendar-linked schedule engine, dual-mode bottom workspace, and three AI Agent workflows: screenshot NLU fast-entry, RAG semantic job matching, and resume-vs-JD mock interviewing.",
    },
    highlightMetric: "已部署上线 · 6 阶段敏捷看板 · 3 大 AI Agent 工作流",
    metadata: {
      role: {
        zh: "独立发起人 · 产品设计 · 全栈开发 · AI 工程",
        en: "Solo Creator · Product Design · Full-Stack & AI Engineering",
      },
      contributionScope: {
        zh: "从 0 到 1 独立完成求职痛点拆解、交互与视觉设计系统、Supabase PostgreSQL 数据建模、Server Actions 全栈实现、3 条 AI Agent 工作流集成及 Vercel 线上部署",
        en: "Solo execution from recruiting workflow analysis and design system to Supabase PostgreSQL schema, Next.js Server Actions, 3 AI Agent workflows, and Vercel production deployment",
      },
      timeline: { zh: "2025 – 2026（持续迭代中）", en: "2025 – 2026 (Live MVP)" },
      context: { zh: "独立全栈开源与上线产品", en: "Independent Deployed Product" },
      tools: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase / PostgreSQL",
        "Zustand",
        "RAG / LLM Agents",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当求职季同时推进 50–100 家投递，如何把碎片化的笔试链接、JD 截图与面试复盘收敛成一个低摩擦 AI 工作台？",
        en: "When managing 50–100 simultaneous job applications, how can scattered screenshots, exam links, and interview prep become one low-friction workspace?",
      },
      problem: {
        zh: "高校求职者在秋招/春招中通常用 Excel + 日历 + 微信收藏夹拼凑管理：手动录入几十个岗位信息极其繁琐、状态流转容易遗漏、笔面试前临时翻找 JD 与简历匹配点耗费大量心智。",
        en: "Graduates juggle spreadsheets, calendars, and chat bookmarks across dozens of applications—manual entry is tedious, interview links get buried, and last-minute JD-to-resume prep lacks structure.",
      },
      approach: {
        zh: "围绕“减少手工录入 + 高频状态一眼可见 + 面试针对性复盘”三条主线，构建看板、日程与 AI 助手三位一体的 Web 工作台，用 NLU 截图解析替代填表，用简历+JD 双向问答承接真实模拟面试。",
        en: "Unified Kanban tracking, schedule linking, and AI coaching into one web workspace—replacing manual form filling with screenshot NLU parsing and grounding mock interviews directly in each saved JD and resume.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "NLU 极速建档：直接拖入招聘截图自动建岗并拆解待办任务",
            en: "Screenshot NLU Fast-Entry Eliminating Manual Form Fatigue",
          },
          tradeoff: {
            zh: "传统求职看板虽然视图清晰，但每投一家就要手动填写公司、岗位、薪资、地点与链接，用户往往坚持不过一周。",
            en: "Classic Kanban boards stay clean only if users type dozens of fields per job—causing rapid abandonment.",
          },
          solution: {
            zh: "设计 NLU 解析流，支持直接粘贴文本或招聘截图，自动抽取结构化岗位元数据并生成对应的投递与跟进待办，把建档耗时从数分钟压到数秒。",
            en: "Added an NLU ingestion flow parsing pasted text or screenshots directly into structured job records and follow-up tasks within seconds.",
          },
        },
        {
          index: "02",
          title: {
            zh: "六阶段敏捷看板 × 多态底部工作台（阅读/编辑双态防呆）",
            en: "6-Stage Kanban + Dual-Mode Bottom Workspace with Cascade Safeguards",
          },
          tradeoff: {
            zh: "在窄屏或密集看板里反复弹窗查看岗位详情会割裂全局进度感，且误编辑易覆盖重要面试记录。",
            en: "Modal-heavy boards hide pipeline context, while always-editable fields invite accidental overwrites of interview notes.",
          },
          solution: {
            zh: "构建 6 阶段拖拽看板与动态进度条，联动日历日程引擎直达腾讯会议/笔试入口；底部抽屉采用阅读/编辑双态切换与级联防呆校验，兼顾速览效率与数据安全。",
            en: "Paired a 6-stage drag-and-drop Kanban and calendar engine (direct exam/meeting links) with a dual-mode read/edit bottom drawer and cascade safeguards.",
          },
        },
        {
          index: "03",
          title: {
            zh: "RAG 语义岗位匹配 + 简历/JD 双向多轮模拟面试",
            en: "RAG Semantic Matching & Bidirectional Resume-vs-JD Mock Interview",
          },
          tradeoff: {
            zh: "泛泛而谈的通用 AI 面试题脱离目标岗位要求，对真实面试帮助有限。",
            en: "Generic AI interview questions ignore the specific competencies and gaps of a target JD.",
          },
          solution: {
            zh: "基于向量检索提供语义岗位匹配与推送，并针对单个卡片的简历与 JD 差异生成多轮追问式模拟面试与结构化复盘报告。",
            en: "Used vector RAG for semantic role matching and grounded multi-turn mock interviews directly in the gap between the user's resume and the target JD, outputting structured review reports.",
          },
        },
      ],
      architecture: {
        headline: {
          zh: "全栈 Web + Supabase + 多 Agent 工作流架构",
          en: "Next.js + Supabase + Multi-Agent Workflow Architecture",
        },
        layers: [
          {
            name: { zh: "前端交互层", en: "Frontend Layer" },
            detail: {
              zh: "Next.js App Router + React + Tailwind CSS + Zustand 状态管理，提供 6 阶段敏捷看板、日历日程与多态详情工作台。",
              en: "Next.js App Router, React, Tailwind CSS, and Zustand powering the 6-stage Kanban, schedule engine, and dual-mode drawer.",
            },
          },
          {
            name: { zh: "后端与数据层", en: "Backend & Persistence" },
            detail: {
              zh: "Supabase PostgreSQL + Server Actions，管理用户鉴权、岗位状态机、日程关联与向量检索存储。",
              en: "Supabase PostgreSQL & Server Actions managing auth, job pipeline state, schedules, and vector embeddings.",
            },
          },
          {
            name: { zh: "AI Agent 工作流层", en: "AI Agent Workflows" },
            detail: {
              zh: "NLU 截图建档解析、RAG 语义岗位匹配、简历+JD 双向模拟面试与复盘生成。",
              en: "Screenshot NLU parser, RAG job matcher, and resume+JD bidirectional mock interview evaluator.",
            },
          },
        ],
      },
      outcomes: [
        {
          value: "Live",
          label: { zh: "Vercel 生产环境在线可访问", en: "Deployed Live on Vercel" },
          note: { zh: "完整闭环全栈 MVP，源码公开于 GitHub", en: "Working full-stack MVP with public GitHub repository" },
        },
        {
          value: "3 条",
          label: { zh: "AI Agent 求职工作流", en: "AI Agent Workflows" },
          note: { zh: "覆盖 NLU 建档、RAG 匹配与简历/JD 模拟面试", en: "NLU fast-entry, RAG matching, and mock interview coaching" },
        },
      ],
      reflections: [
        {
          zh: "自己做独立产品最大的收获是直面“留存现实”——再聪明的 AI 能力，如果前置建档和日程录入不够顺手，用户就不会把真实数据留下来。先打磨好低摩擦核心看板，AI 才能长在真实数据上。",
          en: "Shipping a solo product proves that AI features only shine once core data entry is effortless—polishing the low-friction Kanban and NLU capture matters before anything else.",
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "woojob-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780248187314_Video_P.mp4",
        posterUrl: "/images/projects/woojob/poster.webp",
        kind: "video",
        aspectRatio: 1.789,
        alt: {
          zh: "WooJob!!! AI 求职全生命周期管理平台实机演示视频",
          en: "WooJob!!! AI job search copilot live demo video",
        },
        caption: {
          zh: "WooJob!!! 实机交互演示：敏捷求职看板、日程引擎与 AI 辅助流转",
          en: "WooJob!!! live demo: 6-stage Kanban, calendar schedule engine, and AI workflows",
        },
        surfaceTone: "light",
        fit: "cover",
        focalPoint: "50% 25%",
        provenance: "demo-video",
      },
      gallery: [],
    },
    links: [
      {
        kind: "live",
        label: { zh: "打开在线应用", en: "Open Live App" },
        url: "https://woo-job.vercel.app/",
      },
      {
        kind: "github",
        label: { zh: "GitHub 源码", en: "GitHub Repo" },
        url: "https://github.com/mistake-12/WooJob",
      },
    ],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "panoramic-solo",
      maxGalleryPlates: 0,
    },
    ragPrompts: [
      "WooJob 里设计了哪三条 AI Agent 工作流，各自解决什么求职痛点？",
      "WooJob 的全栈技术架构是如何选型的？",
    ],
  },

  // ── 10. 多模态生理数据实时监视平台 (PRP) ──
  {
    id: "w-prp-sensor-platform",
    slug: "prp-sensor-platform",
    serial: "ZM_10_24",
    order: 10,
    disciplineId: "software",
    categoryLabel: {
      zh: "软硬件生理数据可视化 · 校企合作",
      en: "Real-Time Biosignal Telemetry · SJTU PRP",
    },
    year: "2024",
    sortYear: 2024,
    tier: "featured",
    tags: ["Vue 3", "ThinkPHP 8", "WebSocket 10Hz", "EMG & HR"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "SJTU 优秀 PRP 项目", en: "SJTU Excellent PRP" },
    },
    title: {
      zh: "多模态生理数据实时监视平台",
      en: "Multimodal Physiological Telemetry Platform",
    },
    tagline: {
      zh: "面向荣泰按摩椅舒适度量化研究的 10Hz 肌电与心率实时 WebSocket 可视化全栈平台",
      en: "10Hz WebSocket EMG & heart-rate visualization platform quantifying massage chair comfort for Rongtai R&D",
    },
    summary: {
      zh: "上海交通大学优秀 PRP 校企合作项目（荣泰按摩椅）。针对按摩舒适度高度主观、企业迭代缺乏量化生理依据的痛点，从 0 到 1 规划实时监测、数据分析、历史报告与用户管理四大模块；主导 Vue 3 + UniApp 前端与 ThinkPHP 8 + GatewayWorker 后端选型，通过 10Hz WebSocket 实现心率曲线、肌电波形与热力图的实时采集与回溯分析。",
      en: "Awarded SJTU Excellent PRP Project (Rongtai massage chair industry collaboration). Defined and delivered four core modules—real-time monitoring, analytics, historical reports, and user management—using Vue 3 + UniApp and ThinkPHP 8 + GatewayWorker WebSocket streaming at 10Hz for live HR curves, EMG waveforms, and heatmaps.",
    },
    highlightMetric: "上海交通大学优秀 PRP 项目 · 10Hz WebSocket 实时推送",
    metadata: {
      role: {
        zh: "产品定义 · 架构选型 · 全栈开发交付",
        en: "Product Definition · Architecture · Full-Stack Delivery",
      },
      contributionScope: {
        zh: "从 0 到 1 定义四大核心模块、主导前后端技术栈与 GatewayWorker 实时推送架构、完成多维生理图表可视化与前后端联调交付",
        en: "Defined all 4 modules, led Vue 3 / ThinkPHP 8 / GatewayWorker architecture, implemented multi-chart biosignal views, and completed end-to-end integration",
      },
      timeline: { zh: "2024", en: "2024" },
      context: {
        zh: "上海交通大学 × 荣泰健康（SJTU 优秀 PRP 校企合作项目）",
        en: "SJTU × Rongtai Health (SJTU Excellent PRP Industry Project)",
      },
      tools: ["Vue 3", "UniApp", "ThinkPHP 8", "GatewayWorker", "WebSocket", "SCSS"],
      awards: [
        {
          zh: "上海交通大学优秀 PRP 项目",
          en: "Shanghai Jiao Tong University Excellent PRP Project",
        },
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "“按摩舒不舒服”原本只是主观口头评价，如何用 10Hz 实时生理波形为硬件团队提供客观可复盘的迭代刻度？",
        en: "Massage comfort is deeply subjective—how can 10Hz real-time EMG and heart-rate telemetry give hardware engineers an objective iteration yardstick?",
      },
      problem: {
        zh: "企业在按摩椅算法与机芯迭代中依赖受试者事后打分，颗粒度粗且滞后；同时肌电与心率传感数据分散在孤立硬件端，研发人员在测试现场无法同步观察生理响应变化与回溯历史实验报告。",
        en: "Post-session questionnaires were coarse and delayed, while raw EMG and heart-rate streams remained siloed in test hardware without live visualization or historical comparison.",
      },
      approach: {
        zh: "搭建软硬件协同的多模态实时可视化 Web 平台：以 GatewayWorker 长连接承接 10Hz 传感器推送，在前端同屏呈现心率趋势、多通道肌电波形与区域热力图，并沉淀可按受试者检索的历史报告库。",
        en: "Built a unified real-time telemetry platform using GatewayWorker WebSockets at 10Hz to stream heart-rate curves, EMG waveforms, and body heatmaps live alongside searchable subject report archives.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "ThinkPHP 8 + GatewayWorker 10Hz WebSocket 实时链路",
            en: "ThinkPHP 8 + GatewayWorker for 10Hz Live Telemetry",
          },
          tradeoff: {
            zh: "常规 HTTP 短轮询在 10Hz 多通道生理波形下延迟抖动明显且服务端开销高，而引入重型流处理集群又超出校企原型周期预算。",
            en: "HTTP polling jitters at 10Hz multi-channel rates, while heavy streaming infrastructure was overkill for an R&D bench tool.",
          },
          solution: {
            zh: "以 ThinkPHP 8 承接用户与报告业务接口，配合 GatewayWorker 建立轻量持久化 WebSocket 推送通道，在开发效率与 10Hz 波形流畅度间取得平衡。",
            en: "Combined ThinkPHP 8 REST APIs for report/user workflows with GatewayWorker persistent WebSocket channels, delivering smooth 10Hz live waveforms with lean deployment overhead.",
          },
          mediaId: "prp-video",
        },
        {
          index: "02",
          title: {
            zh: "心率曲线 × 肌电波形 × 热力图同屏多维视图",
            en: "Unified Heart-Rate, EMG Waveform & Heatmap Dashboard",
          },
          tradeoff: {
            zh: "原始数值表难以让结构与算法工程师在按摩手法切换瞬间看出肌肉放松度变化。",
            en: "Raw numeric tables hide transient muscular relaxation shifts during massage mode transitions.",
          },
          solution: {
            zh: "设计深色实验室监视大屏，将瞬时心率、肌电振幅与热力分布并列排版，支持实验现场实时观察与结束后一键回看历史报告。",
            en: "Built a dark-surface telemetry console aligning live HR curves, EMG waveforms, and comfort heatmaps for instant bench inspection and post-test report playback.",
          },
        },
      ],
      outcomes: [
        {
          value: "优秀 PRP",
          label: { zh: "上海交通大学优秀 PRP 评定", en: "SJTU Excellent PRP Award" },
          note: { zh: "完成软硬件联调与校企验收交付", en: "Completed hardware-software integration and industry review" },
        },
        {
          value: "10 Hz",
          label: { zh: "多模态传感器实时刷新率", en: "Real-Time WebSocket Stream" },
          note: { zh: "同步渲染肌电波形、心率曲线与舒适度热力图", en: "Streaming live EMG, HR curves, and heatmaps simultaneously" },
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "prp-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780242102793_UI.png",
        kind: "image",
        aspectRatio: 1.78,
        alt: {
          zh: "多模态生理数据实时监视平台主监控大屏界面",
          en: "Multimodal physiological data real-time monitoring dashboard UI",
        },
        caption: {
          zh: "实时监视大屏：心率曲线、肌电波形、热力图与受试者管理一体化界面",
          en: "Live telemetry dashboard integrating heart-rate curves, EMG waveforms, heatmaps, and subject management",
        },
        surfaceTone: "dark",
        fit: "contain",
        provenance: "live-ui",
      },
      gallery: [
        {
          id: "prp-video",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780245116935_Video_Project_1.mp4",
          posterUrl: "/images/projects/prp-sensor-platform/video-poster.webp",
          kind: "video",
          aspectRatio: 2.069,
          alt: {
            zh: "10Hz WebSocket 实时生理波形采集与可视化运行录像",
            en: "10Hz WebSocket real-time physiological waveform demo video",
          },
          caption: {
            zh: "10Hz WebSocket 实时数据采集与多维图表动态演示",
            en: "Live 10Hz WebSocket acquisition and real-time multi-chart rendering demo",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "demo-video",
          layoutHint: "full",
          showInFlight: true,
        },
      ],
    },
    links: [
      {
        kind: "github",
        label: { zh: "GitHub 源码", en: "GitHub Repo" },
        url: "https://github.com/mistake-12/prp-project",
      },
    ],
    flight: {
      showInFlight: true,
      textSide: "right",
      preset: "staggered-pair",
      maxGalleryPlates: 1,
    },
    ragPrompts: [
      "多模态生理数据监视平台为什么选用 Vue 3 + ThinkPHP 8 + GatewayWorker？",
    ],
  },

  // ── 11. 交汇桥 (Intersection Bridge) ──
  {
    id: "w-intersection-bridge",
    slug: "intersection-bridge",
    serial: "ZM_11_24",
    order: 11,
    disciplineId: "other",
    categoryLabel: {
      zh: "建筑结构与空间设计",
      en: "Architecture & Structural Design",
    },
    year: "2024",
    sortYear: 2024,
    tier: "featured",
    tags: ["Architecture", "Multi-Arch Structure", "Destructive Test", "Tectonics"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "建筑期结构实验", en: "Structural Model Verified" },
    },
    title: {
      zh: "交汇桥 · 多拱交叉空间结构设计",
      en: "Intersection Bridge — Multi-Arch Structural Pavilion",
    },
    tagline: {
      zh: "由四条拱曲线围合交叉生成桥屋空间，历经物理模型破坏实验验证的轻盈结构建筑",
      en: "Four intersecting structural arches generating a glazed pedestrian pavilion, validated through physical destruction testing",
    },
    summary: {
      zh: "上海交通大学建筑学训练阶段代表作品（4 人团队）。从拱桥力学原型出发，将拱抽象为曲线并由四条曲线交叉围合生成 4 米宽桥屋空间；通过多轮物理模型 10kg 荷载破坏实验暴露减重后的水平扭转与河岸侧弱点，迭代采用 6 号截面与“纺锤形”局部加固节点，最终配以透明玻璃围护、斜拉杆穿玻璃定制细部、折叠门与折线贴合座椅，实现“形式追随力”的体态轻盈。",
      en: "Flagship work from SJTU Architecture training (4-member team). Abstracted the masonry/timber arch into four intersecting curves generating a 4m-wide bridge pavilion. Physical 10kg destructive load tests exposed post-lightening torsional weakness and abutment stress, driving iteration to cross-section #6 and spindle reinforcement nodes paired with glass railings and custom tension-rod joints.",
    },
    highlightMetric: "10kg 物理模型破坏实验验证 · 纺锤形节点加固 · 全细部构造",
    metadata: {
      role: {
        zh: "建筑设计团队成员（4 人）· 结构模型与细部构造",
        en: "Architecture Team Member (4 Members) · Structural Testing & Tectonics",
      },
      contributionScope: {
        zh: "参与多拱空间概念抽象、物理结构模型制作与 10kg 破坏实验复盘、截面与纺锤节点优化、及玻璃栏杆穿拉杆细部与定制折线家具推敲",
        en: "Arch abstraction, physical model fabrication & 10kg destructive load tests, cross-section & spindle node optimization, and custom rod-through-glass enclosure detailing",
      },
      timeline: { zh: "2024", en: "2024" },
      context: {
        zh: "上海交通大学建筑系设计工作室（团队：黄珀、唐元东、张礼辉、马子航）",
        en: "SJTU Architecture Studio (Team: Po Huang, Yuandong Tang, Lihui Zhang, Zihang Ma)",
      },
      tools: ["Physical Load Testing", "Rhino", "Structural Detailing", "Timber & Steel Joints"],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当拱不再只是承重梁，如何让四条交叉曲线同时完成诚实的传力路径与轻盈通透的桥上停留空间？",
        en: "When arches evolve from pure load paths into four intersecting curves, how does structural honesty shape an airy public space?",
      },
      problem: {
        zh: "初期方案曾先后因“跨中弯矩最大处截面反而最薄”（违背力学）与“距水面过近、形态过于接近既有参考案例”被否决；随后在 4 米有限桥宽内，既要让模型减重保持体态轻盈，又要同时解决抗水平扭转、河岸侧薄弱点与末端空间狭窄等矛盾。",
        en: "Early schemes failed due to structural misproportion (thinnest section at peak mid-span bending moment) and derivative form. Within a tight 4m deck width, lightening the arch exposed horizontal torsion, riverbank weak points, and cramped ends.",
      },
      approach: {
        zh: "以“拱 → 单曲线 → 双曲线围合 → 四曲线交叉”生成独立平面原型，借助真实物理模型破坏实验量化每轮减重代价，并让围护、开窗、折叠门与定制座椅全部顺应四拱交汇的折线几何生长。",
        en: "Derived an original four-arch intersecting plan, validated every weight reduction via 10kg physical destructive testing, and aligned glass enclosures, folding doors, and polyline seating directly to the intersecting arch geometry.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "10kg 物理破坏实验驱动截面切换（方案 6）与河岸侧“纺锤形”加固节点",
            en: "10kg Destructive Testing Driving Section #6 & Spindle Riverbank Nodes",
          },
          tradeoff: {
            zh: "首轮模型虽轻松承受 10kg 竖向荷载，但结构厚重；直接减重后第二稿却在实验中暴露出抗水平扭转不足与河岸端失稳。",
            en: "Iteration 1 passed 10kg vertical load but looked heavy; lightening it in Iteration 2 revealed horizontal torsional buckling and abutment weakness.",
          },
          solution: {
            zh: "对比截面方案 6 与 7 后锁定方案 6 解决抗扭转并提升节点精细度，同时在不破坏拱体连续曲线的前提下于河岸侧增设“纺锤形”局部加固节点，最终获得纤细轻盈的立面比例。",
            en: "Selected cross-section #6 to resolve torsion and refine joints, and introduced slender spindle-shaped reinforcement nodes near riverbanks without interrupting the continuous arch silhouette.",
          },
          mediaId: "bridge-struct",
        },
        {
          index: "02",
          title: {
            zh: "斜拉杆穿透明玻璃细部、折叠门与折线定制座椅的空间协同",
            en: "Angled Rod-Through-Glass Joints, Folding Doors & Polyline Seating",
          },
          tradeoff: {
            zh: "实体栏板会遮挡精心推敲的多拱曲线，而平面调整后末端扩宽又让原推拉门与常规直排座椅失效。",
            en: "Opaque railings would conceal the sculptural arches, and widening the deck ends broke conventional sliding doors and straight benches.",
          },
          solution: {
            zh: "选用透明玻璃栏板并针对不同倾角的拉杆专门设计“拉杆穿过玻璃围栏”定制节点；随平面折线将门改为折叠门，并将外露休憩区重塑为贴合折线边界的 V 型/折线定制座椅，兼顾行人流线与桥面抗风。",
            en: "Used clear glass guards with bespoke angled tension-rod pass-through joints, switched to folding doors fitting the revised geometry, and shaped V-profile custom seating along the faceted deck perimeter.",
          },
          mediaId: "bridge-detail",
        },
      ],
      outcomes: [
        {
          value: "10 kg",
          label: { zh: "物理模型破坏荷载实测", en: "Physical Model Load Verified" },
          note: { zh: "经两轮减重与抗水平扭转结构优化，达成轻盈且稳固的实体比例", en: "Validated across two lightening & anti-torsion structural iterations" },
        },
        {
          value: "4 m",
          label: { zh: "多拱交叉桥屋净宽与全细部", en: "4m Multi-Arch Bridge Pavilion" },
          note: { zh: "涵盖基座 U 型金属节点、斜拉杆穿玻璃细部、折叠门与定制座椅", en: "Detailed from U-bracket timber-steel joints to rod-through-glass guards" },
        },
      ],
      reflections: [
        {
          zh: "这两年建筑训练赋予了我一套受用至今的底层方法论——“优雅的形态源于诚实的受力”。后来转向工业设计与复杂 AI 软件系统时，我依然习惯先画出底层传力路径与约束边界，再谈表层造型。",
          en: "Those two years of architectural training gave me a lasting principle: elegant form comes from honest force paths. Even in software and AI systems today, I still map structural constraints before surface styling.",
        },
      ],
      detailVariant: "architecture",
    },
    media: {
      hero: {
        id: "bridge-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780827059905_40e8d3190eb4f410b993ea9500f4c64b.webp",
        kind: "image",
        aspectRatio: 1.5,
        alt: {
          zh: "交汇桥四拱交叉整体建筑效果渲染图",
          en: "Intersection Bridge overall four-arch architectural render",
        },
        caption: {
          zh: "交汇桥整体效果：四条曲线交叉围合形成的轻盈木拱与玻璃桥屋",
          en: "Overall view of Intersection Bridge formed by four intersecting timber arches and clear glazing",
        },
        surfaceTone: "neutral",
        fit: "cover",
        provenance: "render",
      },
      gallery: [
        {
          id: "bridge-struct",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780827057536_4c729785bba0f41541062268b9f5af68.webp",
          kind: "image",
          aspectRatio: 1.5,
          alt: {
            zh: "交汇桥结构体系与空间演进分析图",
            en: "Intersection Bridge structural system and spatial evolution",
          },
          caption: {
            zh: "结构受力与空间演进：多拱交叉投影、抗扭截面与河岸纺锤加固节点",
            en: "Structural evolution showing multi-arch projection, torsional section, and spindle reinforcement",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "bridge-detail",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780827062370_c8c12be69d224ebaa031eb7c727e9cfb.webp",
          kind: "image",
          aspectRatio: 0.5625,
          alt: {
            zh: "交汇桥局部构造节点与细部图",
            en: "Intersection Bridge tectonic joint and enclosure detail",
          },
          caption: {
            zh: "细部构造：U 型金属连接件、斜拉杆穿玻璃围栏节点与定制折线座椅",
            en: "Tectonic details: U-shaped metal joints, angled rods passing through glass guards, and custom seating",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: true,
        },
        {
          id: "bridge-video",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780832110049_9e5dfd10821d968e06bdcb167feba106.mp4",
          posterUrl: "/images/projects/intersection-bridge/video-poster.webp",
          kind: "video",
          aspectRatio: 1.765,
          alt: {
            zh: "交汇桥物理拱桥结构模型荷载测试与空间演示视频",
            en: "Intersection Bridge physical arch model structural load testing video",
          },
          caption: {
            zh: "交汇桥物理模型荷载实验与空间尺度动态演示",
            en: "Physical arch model load testing and spatial walkthrough demo",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "demo-video",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: true,
      textSide: "left",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "交汇桥在 10 公斤破坏实验中发现了什么结构弱点，后来怎么改的？",
      "两年建筑学训练对你后来做工业设计和 AI 产品有什么影响？",
    ],
  },

  // ── 12. 无忧萌环 (Overview / Detail) ──
  {
    id: "w-epilepsy-monitor-watch",
    slug: "epilepsy-monitor-watch",
    serial: "ZM_12_25",
    order: 12,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "医疗可穿戴设计 · 儿童健康",
      en: "Pediatric Medical Wearable",
    },
    year: "2025",
    sortYear: 2025,
    tier: "featured",
    tags: ["Medical Wearable", "EMG + HR", "Pediatric UX", "Prototyping"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "外观 + 功能双模型", en: "Form + Functional Models" },
    },
    title: {
      zh: "无忧萌环 · 儿童癫痫肌电心率监测手表",
      en: "CareFree Band — Pediatric Epilepsy EMG & HR Watch",
    },
    tagline: {
      zh: "面向儿童局灶性运动性癫痫的日常肌电+心率穿戴监测手表，让夜间与日常发作不再悄无声息",
      en: "An EMG + heart-rate smartwatch for pediatric focal-motor epilepsy, bringing continuous daytime and nocturnal monitoring to families",
    },
    summary: {
      zh: "针对局灶性运动性癫痫儿童日常（尤其是夜间）肢体抽动难以及时察觉、临床脑电检测儿童配合度低等真实困境，设计基于表面肌电（EMG）与心率传感的友好型儿童穿戴手表及外观/功能双模型，连接家长实时预警与医生随访诊疗体系。",
      en: "Designed for children with focal-motor epilepsy whose brief limb twitching often goes unnoticed—especially at night—while clinical EEG meets strong child resistance. Combines surface EMG + heart-rate sensing in a playful wearable with both appearance and functional prototypes linking parents and clinicians.",
    },
    highlightMetric: "肌电 + 心率双传感 · 外观模型与功能模型实作",
    metadata: {
      role: {
        zh: "产品定义 · 工业外观设计 · 功能样机搭建",
        en: "Product Definition · Industrial Design · Functional Prototyping",
      },
      contributionScope: {
        zh: "癫痫患儿家庭痛点研究、儿童去医疗化表体外观模型与肌电/心率监测功能原型搭建",
        en: "Pediatric family research, non-stigmatizing wearable form model, and EMG/HR functional prototype",
      },
      timeline: { zh: "2025", en: "2025" },
      context: { zh: "上海交通大学工业设计医疗产品课题", en: "SJTU Industrial Design Medical Studio" },
      tools: ["Rhino", "KeyShot", "EMG + HR Sensors", "3D Printing", "Figma"],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当癫痫患儿抗拒冰冷的医院脑电帽，如何用一枚孩子愿意每天戴着睡觉的手表，帮家长守住夜间盲区？",
        en: "When children resist hospital EEG caps, how can an approachable everyday watch help parents detect quiet nocturnal seizures?",
      },
      problem: {
        zh: "儿童局灶性运动性癫痫多表现为短暂肢体抽动，白天易被忽略、夜间更难及时发现；而现有医疗诊断高度依赖医院脑电（EEG），佩戴侵入感强、儿童意愿差，缺乏温和的日常连续监测手段。",
        en: "Focal-motor seizures manifest as brief limb twitches easily missed during sleep, yet hospital EEG is invasive and poorly tolerated by children for daily monitoring.",
      },
      approach: {
        zh: "将监测手段下沉至无创腕部肌电（EMG）与心率双通道融合，外观采用柔和圆润的儿童友好造型消除校园病耻感，并同步制作高保真外观模型与可采集信号的功能模型验证穿戴贴合度。",
        en: "Shifted daily monitoring to non-invasive wrist EMG + heart-rate sensing inside a soft, playful watch silhouette that removes school stigma, validated via separate appearance and working functional models.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "去医疗化的圆润“萌环”造型与夜间亲肤贴合",
            en: "Stigma-Free Playful Silhouette & Overnight Skin Contact",
          },
          tradeoff: {
            zh: "表背电极需要稳定贴合手腕皮肤以保证肌电信号质量，但过紧的传统医用腕带会让儿童睡眠不适并抗拒佩戴。",
            en: "EMG electrodes require steady skin contact, yet tight medical straps cause overnight discomfort and refusal to wear.",
          },
          solution: {
            zh: "采用轻量化亲肤软胶表带与贴合腕骨弧度的微凸电极面，外观以柔和色彩和趣味交互弱化“医疗器械”标签，提高日常与夜间连续佩戴意愿。",
            en: "Combined a soft skin-safe strap with a gently contoured electrode backplate and friendly color accents so the watch feels like a companion accessory rather than medical gear.",
          },
          mediaId: "watch-func",
        },
        {
          index: "02",
          title: {
            zh: "发作实时预警 × 医患联动随访记录",
            en: "Real-Time Caregiver Alerts Linked to Clinician Follow-Up",
          },
          tradeoff: {
            zh: "单向发出刺耳警报会制造家庭焦虑，而仅记录后台日志又错失夜间黄金处置时机。",
            en: "Harsh standalone alarms heighten family anxiety, while passive logging misses urgent nocturnal episodes.",
          },
          solution: {
            zh: "发作时向家长端即时推送柔和明确的状态预警，同时将抽动时段肌电与心率特征沉淀为结构化病历片段，辅助复诊医生调整治疗方案。",
            en: "Dispatches immediate, clear alerts to parents upon suspected episodes while archiving structured EMG/HR episode snippets to support follow-up clinician consultations.",
          },
          mediaId: "watch-ui",
        },
      ],
      outcomes: [
        {
          value: "双模型",
          label: { zh: "外观模型 + 功能模型实物交付", en: "Appearance + Functional Models" },
          note: { zh: "同步验证儿童佩戴人机形态与肌电/心率信号采集可行性", en: "Validated both child-friendly ergonomics and EMG/HR acquisition" },
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "watch-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780826586986_image1.webp",
        kind: "image",
        aspectRatio: 1.5,
        alt: {
          zh: "无忧萌环儿童癫痫监测手表外观模型主视图",
          en: "CareFree Band pediatric epilepsy watch appearance model",
        },
        caption: {
          zh: "无忧萌环外观模型：去医疗化的儿童友好造型与柔和色彩",
          en: "CareFree Band appearance model designed for stigma-free daily and overnight pediatric wear",
        },
        surfaceTone: "light",
        fit: "cover",
        provenance: "prototype",
      },
      gallery: [
        {
          id: "watch-ui",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780229654021_image_157.png",
          kind: "image",
          aspectRatio: 1.76,
          alt: {
            zh: "无忧萌环家长端与医患联动系统界面展示",
            en: "CareFree Band parent and clinician companion interface",
          },
          caption: {
            zh: "医患联动界面：实时肌电/心率异常预警与发作记录回溯",
            en: "Caregiver & clinician companion UI surfacing real-time alerts and structured seizure logs",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "watch-func",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780229654941_image_156.png",
          kind: "image",
          aspectRatio: 1.5,
          alt: {
            zh: "无忧萌环肌电与心率传感功能模型实拍",
            en: "CareFree Band functional EMG + HR prototype",
          },
          caption: {
            zh: "功能模型：集成肌电与心率传感模块的实测原型",
            en: "Functional hardware prototype integrating wrist EMG and heart-rate sensing",
          },
          surfaceTone: "neutral",
          fit: "cover",
          provenance: "prototype",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "watch-wear",
          url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780229649522_image_155.png",
          kind: "image",
          aspectRatio: 1.33,
          alt: {
            zh: "无忧萌环佩戴细节与结构视图",
            en: "CareFree Band wearability and detail view",
          },
          caption: {
            zh: "腕部贴合细节与结构示意",
            en: "Wrist ergonomics and enclosure detail",
          },
          surfaceTone: "light",
          fit: "cover",
          provenance: "prototype",
          layoutHint: "pair",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: false,
      textSide: "left",
      preset: "staggered-pair",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "无忧萌环为什么选择用腕部肌电和心率来补充儿童癫痫监测？",
    ],
  },

  // ── 13. Reso-Mate 共振伙伴 (Overview / Detail) ──
  {
    id: "w-reso-mate",
    slug: "reso-mate",
    serial: "ZM_13_25",
    order: 13,
    disciplineId: "industrial",
    categoryLabel: {
      zh: "包容性交互产品 · 情感设计",
      en: "Inclusive Tactile Interaction",
    },
    year: "2025",
    sortYear: 2025,
    tier: "featured",
    tags: ["Inclusive Design", "Tactile UX", "Audio Interaction", "Industrial Design"],
    provenance: {
      source: "web-existing",
      statusBadge: { zh: "包容性交互设计", en: "Inclusive Product" },
    },
    title: {
      zh: "Reso-Mate 共振伙伴 · 自闭症儿童节律交互器",
      en: "Reso-Mate — Tactile Rhythm Instrument for Autistic Children",
    },
    tagline: {
      zh: "属于自闭症儿童的触觉“打碟机”：将重复性自我刺激动作转化为安全、可调节情绪的节律音乐创作",
      en: "A tactile rhythm console reframing autistic children's repetitive stimming gestures into safe, expressive musical self-regulation",
    },
    summary: {
      zh: "一句概括：属于自闭症儿童的打碟机。通过阻尼旋钮旋转、按压与轻拍等直觉触觉交互，将常被外界污名化的重复“自我刺激（Stimming）”行为，温和转化为富有秩序感的节律音乐创作过程，为情绪释放与感官安抚提供安全、受尊重的实体出口。",
      en: "In one line: a tactile DJ console for autistic children. By translating rotary turns and rhythmic presses into structured musical beats, Reso-Mate reframes stigmatized repetitive stimming behaviors into a dignified, calming outlet for emotional self-regulation.",
    },
    highlightMetric: "非矫正性包容设计 · 刻板行为 → 节律音乐自调节",
    metadata: {
      role: {
        zh: "概念定义 · 触觉交互与外观造型设计",
        en: "Concept Definition · Tactile Interaction & Form Design",
      },
      contributionScope: {
        zh: "自闭症群体自我刺激行为文献洞察、非矫正性交互映射设计、实体旋钮/按压反馈界面与整机造型表现",
        en: "Stimming behavior framing, non-corrective gesture-to-rhythm mapping, tactile control layout, and industrial rendering",
      },
      timeline: { zh: "2025", en: "2025" },
      context: { zh: "上海交通大学工业设计包容性课题", en: "SJTU Inclusive Industrial Design Studio" },
      tools: ["Rhino", "KeyShot", "Tactile Interaction", "Figma"],
    },
    caseStudy: {
      insightHeadline: {
        zh: "与其强行“纠正”自闭症儿童的重复动作，不如顺应他们的感官节律，把自我刺激变成受尊重的音乐表达？",
        en: "Instead of trying to suppress an autistic child's repetitive movements, what if a tactile instrument honored that rhythm as music?",
      },
      problem: {
        zh: "自闭症儿童的重复性自我刺激动作（如反复旋转物体、规律敲击）本质上是调节感官过载与焦虑的自救机制，却常在公共场合被误解和制止，反而加剧情绪失控。",
        en: "Repetitive stimming (spinning, tapping, pressing) helps autistic children regulate sensory overload, yet social stigma frequently pushes adults to stop it—intensifying distress.",
      },
      approach: {
        zh: "借鉴打碟机直观的物理操控反馈，将旋转、按压与拍击映射为清晰可预期的节奏与温和音色：不要求理解复杂乐理，也不评判对错，让每一次重复动作都能立即得到可控、愉悦的听觉共振。",
        en: "Borrowed the immediate physical affordances of a DJ deck to map turning and tapping directly into predictable, soothing rhythmic loops—requiring zero music theory and giving every gesture calm, controllable acoustic resonance.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "纯物理阻尼操控，消除屏幕过载与误解门槛",
            en: "Screen-Free Physical Controls Avoiding Sensory Overload",
          },
          tradeoff: {
            zh: "平板音乐 App 虽易于实现丰富音色，但高频视觉动画与复杂层级界面极易对感官敏感儿童造成额外刺激。",
            en: "Tablet music apps offer rich menus but flashing visuals and nested UIs can trigger sensory overload.",
          },
          solution: {
            zh: "采用大尺寸实体旋钮、分区触感按键与低刺激柔和指示灯，让孩子闭眼也能凭手部肌肉记忆与听觉节拍完成自我安抚。",
            en: "Used oversized tactile dials, distinct physical pads, and muted status lighting so children can self-regulate through muscle memory and acoustic rhythm alone.",
          },
        },
      ],
      outcomes: [],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "resomate-hero",
        url: "https://cloudflare-imgbed-b9a.pages.dev/file/1780230766014_aa6a45f1fab4cf93e70c21c7636cdb48.png",
        kind: "image",
        aspectRatio: 1.78,
        alt: {
          zh: "Reso-Mate 共振伙伴触觉节律音乐交互器渲染图",
          en: "Reso-Mate tactile rhythm instrument product render",
        },
        caption: {
          zh: "Reso-Mate 共振伙伴：通过实体旋钮与按压交互将重复动作转化为节律音乐",
          en: "Reso-Mate physical rhythm console turning tactile rotary and press gestures into music",
        },
        surfaceTone: "neutral",
        fit: "cover",
        provenance: "render",
      },
      gallery: [],
    },
    links: [],
    flight: {
      showInFlight: false,
      textSide: "left",
      preset: "panoramic-solo",
      maxGalleryPlates: 0,
    },
    ragPrompts: [
      "Reso-Mate 共振伙伴的设计出发点和传统自闭症干预工具有什么不同？",
    ],
  },

  // ── 14. AI Systems Visual Lab (Archive) ──
  {
    id: "w-ai-mastery-lab",
    slug: "ai-mastery-lab",
    serial: "ZM_14_26",
    order: 14,
    disciplineId: "software",
    categoryLabel: {
      zh: "交互式 AI 原理可视化实验室",
      en: "Interactive AI Systems Simulators",
    },
    year: "2026",
    sortYear: 2026,
    tier: "archive",
    tags: ["LLM Systems", "Interactive SVG", "FlashAttention / vLLM", "Agent Runtime"],
    provenance: {
      source: "local-agy",
      statusBadge: { zh: "28 个离线交互实验室", en: "28 Standalone Labs" },
    },
    title: {
      zh: "AI Systems Visual Lab · 28 个大模型与 Agent 原理模拟器",
      en: "AI Systems Visual Lab — 28 Interactive LLM & Agent Simulators",
    },
    tagline: {
      zh: "零外部依赖的 28 个单文件 HTML/JS/SVG 交互式模拟器，把底层 GPU 显存、注意力分块与 Agent 会话树做成可动手拆解的沙盒",
      en: "28 zero-dependency interactive HTML/JS/SVG laboratories turning LLM inference physics, GPU memory tiling, and agent session trees into hands-on sandboxes",
    },
    summary: {
      zh: "一套围绕大模型系统工程与 Agent 运行时架构构建的交互式可视化实验集（共 28 个零依赖独立 HTML 实验室，其中 24 个含实时滑块与交互沙盒、16 个含动态数据流 SVG）。涵盖 Transformer 参数量与 H100 Roofline 成本计算器、FlashAttention 1/2/3 SRAM 分块模拟器、vLLM PagedAttention 物理显存块表透视，以及 Pi JSONL 会话树时间旅行与 KV Prefix Cache 命中沙盒。",
      en: "A collection of 28 zero-dependency standalone HTML/JS/SVG visual simulators (24 with live interactive controls, 16 with dynamic SVGs) dissecting LLM systems and agent runtimes—including a Transformer 6ND & H100 Roofline cost calculator, FlashAttention SRAM-vs-HBM lab, vLLM PagedAttention block-table X-ray, and a JSONL Session Tree time-travel sandbox.",
    },
    highlightMetric: "28 个零依赖交互实验室 · 覆盖 LLM 推理物理与 Agent 运行时",
    metadata: {
      role: {
        zh: "独立设计与开发 · 系统可视化建模",
        en: "Solo Designer & Developer · Systems Visualization",
      },
      contributionScope: {
        zh: "独立编排三轨道系统知识图谱，并构建 28 个零外部依赖的交互式单文件 HTML/JS/SVG 原理模拟器",
        en: "Authored the 3-track systems curriculum and built 28 zero-dependency standalone HTML/JS/SVG interactive visual simulators",
      },
      timeline: { zh: "2026.12", en: "Dec 2026" },
      context: {
        zh: "个人 AI 系统工程与 Agent 架构可视化实验项目",
        en: "Personal AI Systems & Agent Architecture Visual Lab",
      },
      tools: ["Vanilla TypeScript/JS", "Dynamic SVG", "HTML5 / CSS3", "Roofline Modeling"],
    },
    caseStudy: {
      insightHeadline: {
        zh: "阅读论文里的显存带宽公式与 Agent 状态机总隔着一层纸，能否把每一个底层机制做成拖动滑块就能直观看见因果的交互沙盒？",
        en: "Static equations in systems papers hide causal trade-offs—what if every GPU memory bottleneck and agent session tree became a hands-on interactive sandbox?",
      },
      problem: {
        zh: "理解 LLM 推理（TTFT/TPOT、KV Cache 碎片、SRAM 分块）与 Coding Agent 运行时（工具并发、非破坏性压缩、Prefix Cache 失效）需要同时串联数学公式、内存布局与时序状态，纯文字笔记难以建立直觉。",
        en: "Mastering LLM inference physics (TTFT/TPOT, KV fragmentation, SRAM tiling) and agent runtimes (session trees, compaction, prefix-cache invalidation) requires linking math, memory layout, and time—something static prose struggles to convey.",
      },
      approach: {
        zh: "采用“一课一沙盒”的零依赖单文件 HTML 架构，用纯原生 JS 与动态 SVG 将核心公式和数据结构绑定到实时控件上，让任何参数改动都能在毫秒内反馈到显存块表、屋顶线图或会话有向无环图上。",
        en: "Built each topic as a self-contained zero-CDN HTML file binding exact systems formulas and data structures to live sliders, block tables, and synchronized DAG views.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "三栏联动会话树沙盒（B14）：实时映射磁盘 JSONL、有向树与 KV Prefix Cache",
            en: "3-Pane Session Tree Sandbox (B14): Syncing JSONL Disk, DAG & KV Cache",
          },
          tradeoff: {
            zh: "仅画静态树状图无法直观体现 `/fork` 分支摘要与非破坏性压缩对 LLM 上下文投影及前缀缓存命中率的影响。",
            en: "Static tree diagrams fail to show how `/fork`, branch summaries, and non-destructive compaction alter the projected LLM context and KV prefix reuse.",
          },
          solution: {
            zh: "左侧展示只追加 `session.jsonl` 磁盘日志，中间渲染可点击时间旅行的有向树，右侧即时重算投影上下文与 `KV Prefix HIT` 状态标签。",
            en: "Synchronized an append-only `session.jsonl` view, an interactive time-travel DAG, and a live `buildSessionContext()` pane tracking KV Prefix Cache hits.",
          },
          mediaId: "lab-hero",
        },
        {
          index: "02",
          title: {
            zh: "可交互硬件物理面板：Transformer 6ND 成本、FlashAttention SRAM 与 vLLM 块表",
            en: "Interactive Hardware Labs: Transformer 6ND Cost, FlashAttention & vLLM Blocks",
          },
          tradeoff: {
            zh: "不同模型规模（如 Llama-3 8B/70B 与 DeepSeek-V3 671B MoE）在预填充与解码阶段的算力/带宽瓶颈截然不同。",
            en: "Dense and MoE models hit radically different compute vs bandwidth ceilings across prefill and decode.",
          },
          solution: {
            zh: "构建实时参数分解与 H100 Roofline 成本模拟器（A13）、HBM vs On-Chip SRAM 在线 Softmax 65.8× 访存缩减对比（A08），以及 32 块 GPU HBM 物理显存池 PagedAttention + APC 写时复制透视（A11）。",
            en: "Built live model-preset calculators for 6ND FLOPs & H100 Roofline economics (A13), FlashAttention SRAM tiling vs HBM traffic (A08), and a 32-block GPU HBM pool contrasting static fragmentation against PagedAttention + APC (A11).",
          },
          mediaId: "lab-vllm",
        },
      ],
      outcomes: [
        {
          value: "28 个",
          label: { zh: "独立零依赖交互 HTML 实验室", en: "Standalone Interactive HTML Labs" },
          note: { zh: "24 个含实时控件模拟器，16 个含自定义动态 SVG", en: "24 with live interactive controls, 16 with dynamic custom SVGs" },
        },
        {
          value: "0 CDN",
          label: { zh: "纯原生离线单文件运行", en: "Zero External Runtime Dependencies" },
          note: { zh: "13KB–40KB 单文件即开即跑，毫秒级交互响应", en: "13–40 KB self-contained files running offline at 60fps" },
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "lab-hero",
        url: "/images/projects/ai-mastery-lab/hero.webp",
        kind: "image",
        aspectRatio: 1.6,
        alt: {
          zh: "B14 Pi SessionManager JSONL 会话树时间旅行与 KV 缓存交互沙盒",
          en: "B14 Pi SessionManager JSONL session tree and KV cache sandbox",
        },
        caption: {
          zh: "B14 会话树时间旅行沙盒：磁盘 JSONL 日志 × 有向树分支 × LLM 上下文与 KV Prefix 命中实时联动",
          en: "B14 Session Tree Sandbox syncing append-only JSONL disk log, directed DAG, and live KV Prefix Cache projection",
        },
        surfaceTone: "dark",
        fit: "contain",
        provenance: "live-ui",
      },
      gallery: [
        {
          id: "lab-a13",
          url: "/images/projects/ai-mastery-lab/01.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "A13 Transformer 参数分解、6ND 算力与 H100 成本计算器",
            en: "A13 Transformer parameter breakdown, 6ND FLOPs and H100 cost calculator",
          },
          caption: {
            zh: "A13 Transformer 物理与算力成本计算器：多模型预设、参数占比条与 6ND GPU-Hours 实时估算",
            en: "A13 Transformer Physics & Cost Calculator spanning dense/MoE presets, 6ND FLOPs, and Roofline economics",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "lab-flash",
          url: "/images/projects/ai-mastery-lab/02.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "A08 FlashAttention SRAM vs HBM 分块与在线 Softmax 模拟器",
            en: "A08 FlashAttention 1/2/3 HBM vs On-Chip SRAM tiling and online softmax simulator",
          },
          caption: {
            zh: "A08 FlashAttention SRAM 分块实验：动态调节序列长度观测 HBM 访存量级缩减",
            en: "A08 FlashAttention SRAM tiling simulator demonstrating live HBM traffic reduction",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "lab-vllm",
          url: "/images/projects/ai-mastery-lab/03.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "A11 vLLM PagedAttention 32 块物理显存池与 PD 分离透视实验室",
            en: "A11 vLLM PagedAttention physical KV block table and PD disaggregation X-ray lab",
          },
          caption: {
            zh: "A11 vLLM PagedAttention × APC 显存透视：直观对比静态分配碎片与分页块表共享",
            en: "A11 vLLM PagedAttention X-Ray contrasting static fragmentation against paged block-table sharing",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: false,
      textSide: "left",
      preset: "stacked-duo",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "AI Systems Visual Lab 里最具代表性的几个交互模拟器分别可视化了什么机制？",
    ],
  },

  // ── 15. Mosquito-Hunter (Archive — Phase 1 Firmware MVP) ──
  {
    id: "w-mosquito-hunter",
    slug: "mosquito-hunter",
    serial: "ZM_15_26",
    order: 15,
    disciplineId: "other",
    categoryLabel: {
      zh: "双芯嵌入式视觉固件 · Phase 1 MVP",
      en: "Dual-Chip Embedded Vision · Phase 1 MVP",
    },
    year: "2026",
    sortYear: 2026,
    tier: "archive",
    tags: ["ESP32-P4", "MIPI-CSI / ISP", "FreeRTOS C", "Hardware Bring-Up"],
    provenance: {
      source: "local-agy",
      statusBadge: { zh: "Phase 1 固件已编译", en: "Phase 1 Firmware MVP" },
    },
    title: {
      zh: "Mosquito-Hunter · 水面孑孓搜寻微机器人（Phase 1 固件）",
      en: "Mosquito-Hunter — ESP32-P4 Edge-Vision Firmware (Phase 1)",
    },
    tagline: {
      zh: "面向景观水域定向防蚊微机器人的 Phase 1 硬件点亮固件：ESP32-P4 + C6 双芯 SDIO 联网与 OV5647 MIPI-CSI 硬件 ISP 图传",
      en: "Phase 1 embedded bring-up for an autonomous pond-larvae micro-robot: ESP32-P4 + C6 SDIO Wi-Fi bridge and OV5647 MIPI-CSI hardware ISP MJPEG streaming",
    },
    summary: {
      zh: "面向人工湖与景观池塘定向识别孑孓（5–10cm 微距）并微剂量投药的自主水面机器人研发项目。目前诚实交付 **Phase 1 边缘视觉与双芯通信固件 MVP**（~1,271 行定制 C 代码，ESP-IDF v5.5.4 编译产出 733 KB 固件）：打通无板载 Wi-Fi 的 RISC-V ESP32-P4 与 ESP32-C6-MINI-1 协处理器 SDIO 桥接、OV5647 2-lane MIPI-CSI（800×800 RAW8 @ 50fps）→ 硬件 ISP → DMA 对齐 PSRAM → 硬件 JPEG 编码 → 80 端口 MJPEG 实时图传与遥测控制台。",
      en: "R&D project for an autonomous micro-surface robot targeting mosquito larvae in ornamental ponds. Honestly scoped to its completed **Phase 1 Firmware MVP** (~1,271 LOC C, compiled 733 KB ESP-IDF v5.5.4 binary): implements SDIO Wi-Fi 6 bridging between RISC-V ESP32-P4 and ESP32-C6-MINI-1, OV5647 2-lane MIPI-CSI (800×800 RAW8 @ 50fps) → HW ISP → DMA-aligned PSRAM → HW JPEG → port-80 MJPEG stream & telemetry UI.",
    },
    highlightMetric: "Phase 1 固件已编译 (733 KB) · ESP32-P4+C6 · MIPI-CSI 50fps HW-ISP",
    metadata: {
      role: {
        zh: "嵌入式固件与系统架构独立开发",
        en: "Solo Embedded Firmware & Hardware Bring-Up Engineer",
      },
      contributionScope: {
        zh: "完成 Phase 1 全部底层固件编写与硬件点亮排查（C6 SDIO Wi-Fi 桥接、OV5647 MIPI-CSI 回调与 DMA PSRAM 分配、硬件 ISP/JPEG 管线、HTTP MJPEG 流与暗色监控界面）；Phase 2–4 视觉模型与推进投药明确列为后续规划",
        en: "Implemented complete Phase 1 firmware (C6 SDIO bridge, OV5647 MIPI-CSI DMA/ISP/HW-JPEG pipeline, HTTP MJPEG server & web console) and silicon bring-up debugging; Phases 2–4 explicitly marked as roadmap",
      },
      timeline: { zh: "2026.04 – 2026.05（Phase 1 完成）", en: "Apr – May 2026 (Phase 1 Complete)" },
      context: { zh: "个人嵌入式机器人与边缘视觉研发实验", en: "Personal Embedded Vision & Robotics R&D" },
      tools: [
        "C / C++",
        "ESP-IDF v5.5.4",
        "FreeRTOS",
        "ESP32-P4 + C6-MINI-1",
        "OV5647 MIPI-CSI",
        "HW ISP & JPEG",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "如何在一块无板载 Wi-Fi 的 RISC-V ESP32-P4 开发板上，打通高速 MIPI-CSI 原始采集、硬件 ISP 转码与无线低延迟图传？",
        en: "How do you bring up a 2-lane MIPI-CSI camera, hardware ISP/JPEG pipeline, and wireless MJPEG streaming on a Wi-Fi-less RISC-V ESP32-P4?",
      },
      problem: {
        zh: "景观水体蚊虫防治普遍采用大面积广谱洒药，对生态不友好；要实现“巡航 → 5–10cm 微距识别孑孓 → 微型蠕动泵精准投药”的自主防卫艇，第一步必须攻克边缘端高帧率图像采集与无线采集/标定回传。",
        en: "Broad-spectrum pond pesticides harm aquatic ecology. Building an autonomous macro-vision micro-dosing boat first requires reliable high-throughput camera capture and wireless image collection on low-power edge silicon.",
      },
      approach: {
        zh: "分四阶段务实推进，在 Phase 1 彻底跑通 Waveshare ESP32-P4-WIFI6-KIT 双芯硬件底座：通过 SDIO 桥接 ESP32-C6-MINI-1 解决联网，以 ISR 驱动 DMA 双缓冲串联 OV5647、硬件 ISP 与硬件 JPEG 编码器，暴露 `/stream`、`/snapshot` 与 `/status` 供后续数据集采集。",
        en: "Scoped a 4-phase engineering roadmap and focused Phase 1 on solid silicon bring-up: SDIO Wi-Fi bridging to ESP32-C6-MINI-1, ISR-driven DMA capture from OV5647 through hardware ISP and JPEG encoder, and an embedded HTTP MJPEG/telemetry console for dataset capture.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "ESP32-P4 ↔ SDIO ↔ ESP32-C6 双芯主机-协处理器联网桥接",
            en: "Dual-Chip ESP32-P4 ↔ SDIO ↔ ESP32-C6 Host/Co-Processor Bridge",
          },
          tradeoff: {
            zh: "ESP32-P4 拥有强算力双核 RISC-V、硬件 ISP 与 32MB PSRAM，但芯片本身不包含 Wi-Fi 射频。",
            en: "ESP32-P4 brings dual-core RISC-V, HW ISP, and 32MB PSRAM but lacks onboard Wi-Fi.",
          },
          solution: {
            zh: "在 `c6_sdio_bridge.c` 基于 `esp_wifi_remote v0.14` 与 `esp_hosted v1.4` 实现 SDIO 主从联网桥接、Kconfig 凭证配置与 FreeRTOS 事件组自动重连。",
            en: "Implemented `c6_sdio_bridge.c` over `esp_wifi_remote v0.14` and `esp_hosted v1.4` with Kconfig auth thresholds and FreeRTOS event-group reconnection.",
          },
        },
        {
          index: "02",
          title: {
            zh: "DMA 对齐 PSRAM 与硬件 ISP/JPEG 全硬件零拷贝链路",
            en: "DMA-Aligned PSRAM & Zero-Copy Hardware ISP → JPEG Pipeline",
          },
          tradeoff: {
            zh: "纯软件 Bayer 解马赛克与 JPEG 压缩会瞬间打满 MCU CPU；而普通 `malloc` 缓冲区在 ESP32-P4 硬件编码器上会直接触发 DMA 对齐异常。",
            en: "Software demosaicing and JPEG encoding saturate MCU cores, while unaligned heap buffers fault the hardware JPEG DMA engine.",
          },
          solution: {
            zh: "在 `camera_subsystem.c` 中通过 SCCB/I2C 配置 OV5647（2-lane MIPI-CSI 256Mbps，800×800 RAW8 @ 50fps），采用信号量同步 `on_trans_finished` 回调、硬件 ISP Bayer→RGB565、专用 `jpeg_alloc_encoder_mem` 分配 DMA 对齐 PSRAM，经硬件 JPEG（Q=80）直送端口 80 MJPEG 服务。",
            en: "Configured OV5647 over SCCB/I2C for 2-lane MIPI-CSI (800×800 RAW8 @ 50fps), synchronized ISR callbacks via FreeRTOS semaphores, routed frames through hardware ISP and `jpeg_alloc_encoder_mem`-aligned PSRAM to the hardware JPEG encoder, and streamed MJPEG over `esp_http_server`.",
          },
        },
      ],
      architecture: {
        headline: {
          zh: "Phase 1 实装双芯视觉管线与 Phase 2–4 闭环规划边界",
          en: "Phase 1 Implemented Dual-Chip Pipeline & Phases 2–4 Roadmap",
        },
        layers: [
          {
            name: { zh: "传感与硬件加速层（Phase 1 已实装）", en: "Capture & HW Acceleration (Phase 1 Implemented)" },
            detail: {
              zh: "OV5647 5MP 微距摄像头（2-lane MIPI-CSI 50fps）→ ESP32-P4 硬件 ISP（Bayer→RGB565）→ DMA 对齐 32MB PSRAM → 硬件 JPEG 编码器（Q=80）。",
              en: "OV5647 macro camera (2-lane MIPI-CSI 50fps) → ESP32-P4 HW ISP → DMA-aligned PSRAM → HW JPEG encoder (Q=80).",
            },
          },
          {
            name: { zh: "双芯网络与监控服务层（Phase 1 已实装）", en: "Dual-Chip Networking & HTTP Server (Phase 1 Implemented)" },
            detail: {
              zh: "SDIO 桥接 ESP32-C6-MINI-1 Wi-Fi 6 + `esp_http_server` 端口 80（`/stream` MJPEG、`/snapshot` 单帧抓取、`/status` PSRAM/Heap JSON 遥测与内嵌暗色控制台）。",
              en: "SDIO bridge to ESP32-C6-MINI-1 Wi-Fi 6 + port-80 `esp_http_server` (`/stream`, `/snapshot`, `/status` JSON telemetry, and inline dark console).",
            },
          },
          {
            name: { zh: "后续规划路线（Phase 2–4 未实装）", en: "Planned Roadmap (Phases 2–4 Not Yet Built)" },
            detail: {
              zh: "Phase 2 真实池塘孑孓数据集与 INT8 YOLOv8 量化 → Phase 3 ESP-DL 端侧 1–2 FPS 推理 → Phase 4 L298N 差速风扇推进与蠕动泵精准投药闭环。",
              en: "Phase 2 pond larva dataset & INT8 YOLOv8 quantization → Phase 3 on-device ESP-DL inference → Phase 4 L298N differential propulsion & peristaltic micro-dosing.",
            },
          },
        ],
      },
      outcomes: [
        {
          value: "733 KB",
          label: { zh: "Phase 1 可烧录固件产物", en: "Compiled Phase 1 Binary" },
          note: { zh: "~1,271 行定制 C 代码，ESP-IDF v5.5.4 编译通过（解决 P4 v1.3 硅版兼容）", en: "~1,271 LOC custom C built cleanly on ESP-IDF v5.5.4 (resolved rev v1.3 silicon boot)" },
        },
        {
          value: "50 fps",
          label: { zh: "OV5647 MIPI-CSI 原始采集", en: "OV5647 MIPI-CSI Capture" },
          note: { zh: "800×800 RAW8 2-lane 256Mbps + 硬件 ISP & JPEG 管线", en: "800×800 RAW8 2-lane @ 256Mbps + HW ISP & HW JPEG" },
        },
      ],
      reflections: [
        {
          zh: "诚实说明：该项目当前止步于 Phase 1 嵌入式视觉图传与硬件点亮验证，尚未完成真实水域孑孓数据集采集、端侧模型推理与船体推进投药闭环。排查 ESP32-P4 v1.3 芯片版本 bootloader 兼容与 CSI 回调注册的过程，成为极具价值的底层硬件排障积累。",
          en: "Honest scope: completed through Phase 1 hardware bring-up and MJPEG streaming; dataset collection, on-device inference, and hull/pump actuation remain unimplemented roadmap phases. Debugging ESP32-P4 rev v1.3 bootloaders and CSI DMA callbacks built solid embedded depth.",
        },
      ],
      detailVariant: "industrial-hardware",
    },
    media: {
      hero: {
        id: "mh-hero",
        url: "/images/projects/mosquito-hunter/hero.webp",
        kind: "image",
        aspectRatio: 1.6,
        alt: {
          zh: "Mosquito-Hunter ESP32-P4 与 C6 双芯边缘视觉硬件固件架构图",
          en: "Mosquito-Hunter ESP32-P4 + ESP32-C6-MINI-1 SDIO + OV5647 MIPI-CSI hardware ISP & MJPEG dataflow plate",
        },
        caption: {
          zh: "Phase 1 实装双芯视觉架构图：OV5647 MIPI-CSI → 硬件 ISP/JPEG → SDIO C6 无线图传与数据流",
          en: "Phase 1 dual-chip architecture: OV5647 MIPI-CSI → HW ISP/JPEG → SDIO C6 Wi-Fi MJPEG pipeline",
        },
        surfaceTone: "dark",
        fit: "contain",
        provenance: "diagram",
      },
      gallery: [
        {
          id: "mh-modules",
          url: "/images/projects/mosquito-hunter/01.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "Mosquito-Hunter Phase 1 固件模块、硅版点亮排查日志与四阶段自治状态机",
            en: "Phase 1 firmware C modules (1,271 LOC), hardware bring-up debugging log & closed-loop autonomy state machine",
          },
          caption: {
            zh: "Phase 1 定制 C 模块结构（1,271 LOC）、ESP32-P4 v1.3 硅版点亮排障记录与后续 Phase 2–4 闭环规划",
            en: "Phase 1 C module breakdown (1,271 LOC), silicon rev v1.3 bring-up log, and Phases 2–4 autonomy roadmap",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "diagram",
          layoutHint: "full",
          showInFlight: false,
        },
      ],
    },
    links: [],
    flight: {
      showInFlight: false,
      textSide: "left",
      preset: "panoramic-solo",
      maxGalleryPlates: 0,
    },
    ragPrompts: [
      "Mosquito-Hunter 的 ESP32-P4 + C6 双芯固件目前实际完成了哪些部分，还有哪些处于规划阶段？",
    ],
  },

  // ── 16. Persona Memorial Review Deck (Archive — OSS Feature Contribution) ──
  {
    id: "w-persona-memorial-inbox",
    slug: "persona-memorial-inbox",
    serial: "ZM_16_26",
    order: 16,
    disciplineId: "software",
    categoryLabel: {
      zh: "开源特性贡献 · AI 决策批阅交互",
      en: "Open-Source Feature Prototype · AI Triage UX",
    },
    year: "2026",
    sortYear: 2026,
    tier: "archive",
    tags: ["OSS Contribution", "Keyboard UX", "React 19", "Design Systems"],
    provenance: {
      source: "local-agy",
      statusBadge: { zh: "开源分支特性原型", en: "OSS Fork Feature" },
    },
    title: {
      zh: "Memorial Review Deck · 键盘优先 AI 批阅工作台（OSS）",
      en: "Memorial Review Deck — Keyboard-First AI Triage Mode (OSS)",
    },
    tagline: {
      zh: "为开源 SuperAgent 平台 nwverse/persona 贡献的单卡“奏折批阅”收件箱模式：AI 扫读摘要、三阶语气草稿与全键盘 6 秒可撤回流式决策",
      en: "An open-source feature mode contributed atop nwverse/persona Web Inbox: single-folio AI briefs, 3-tone reply drafts, and IME-safe keyboard triage with 6s undo",
    },
    summary: {
      zh: "基于开源项目 `nwverse/persona` Web 客户端（非整站原创，明确界定为 `mistake-12/persona` 分支 `feat/zouzhe-inbox-demo` 特性贡献，~3,000 行新增代码 + 430 行 Vitest 测试 + 3 语种 i18n）设计的轻量化单卡批阅工作台。将飞书、邮件、日历与 GitHub 待办收敛为「AI 扫读摘要 + 1–3 阶语气可编辑草稿 + 全键盘快批（J/K, 1–3, ⌘↵, D/S/E, Z）」体验，并在迭代中主动删去初期猎奇印章动效，全面对齐宿主原生设计系统 Token。",
      en: "A focused open-source feature contribution on fork `mistake-12/persona` (`feat/zouzhe-inbox-demo`, ~3k LOC + 430-line Vitest suite + 3-locale i18n) built atop upstream `nwverse/persona` Web client. Replaces dense multi-channel lists with a single-folio triage desk featuring AI scan briefs, 1–3 tone-stratified reply drafts, and IME-safe keyboard shortcuts with 6-second undo—deliberately stripping an early skeuomorphic stamp to honor the host design system.",
    },
    highlightMetric: "开源分支特性 (~3K LOC) · 3 语种 i18n · 430 行 Vitest 测试",
    metadata: {
      role: {
        zh: "开源分支特性交互设计与前端工程师（Fork Contributor）",
        en: "Feature Interaction Designer & Frontend Engineer (Fork Contributor)",
      },
      contributionScope: {
        zh: "明确界定为上游开源平台 `nwverse/persona` 的单模块特性贡献：负责 `MemorialDesk` 单卡批阅视图、双源适配器（Live Hub + 6 场景演示卡组）、IME 安全键盘编排、三语本地化与 Vitest 集成测试",
        en: "Explicitly scoped feature contribution atop upstream `nwverse/persona`: `MemorialDesk` review mode, Live Hub + 6-item demo adapter, IME-safe keyboard choreography, zh/en/ja i18n, and Vitest suite",
      },
      timeline: { zh: "2026.12", en: "Dec 2026" },
      context: {
        zh: "开源特性原型（基于上游 `nwverse/persona` Web 客户端）",
        en: "Open-Source Feature Prototype (Fork of `nwverse/persona` Web Client)",
      },
      tools: [
        "React 19",
        "TypeScript 5.9",
        "Tailwind CSS v4",
        "Vite 8",
        "Vitest + jsdom",
        "3-Locale i18n",
      ],
    },
    caseStudy: {
      insightHeadline: {
        zh: "当 AI 已经聚合了飞书、邮件、日历与 GitHub，为什么还要让用户盯着密密麻麻的列表逐条切换上下文？",
        en: "Once an AI agent aggregates Feishu, mail, calendar, and GitHub, why force users to hunt through dense master-detail lists?",
      },
      problem: {
        zh: "传统跨平台聚合收件箱依然沿用传统邮件客户端的左列表/右正文布局，决策者需要自己从冗长上下文里提炼“为什么需要我拍板”，并反复手打不同语气的回复。",
        en: "Aggregated inboxes still dump messages into dense master-detail lists, forcing busy decision-makers to extract why an item needs their call and draft replies from scratch.",
      },
      approach: {
        zh: "借鉴“批阅奏折”的单卡专注心智模型，在 Persona 原生 `Inbox.tsx` 内提供可一键回切的「批阅」模式：统一归一化每条待办为“摘要 + 为何需你拍板 + 折叠原文 + 1–3 阶语气可编辑草稿”，并以零延迟全键盘与 20 层可撤回栈保障快批安心感。",
        en: "Introduced a toggleable 'Review / 批阅' mode inside Persona's native `Inbox.tsx` normalizing every channel into one scannable decision folio—AI summary, why-it-needs-you callout, lazy original thread, and 1–3 editable tone drafts driven by zero-latency keyboard shortcuts.",
      },
      decisions: [
        {
          index: "01",
          title: {
            zh: "设计克制迭代：主动删除初期猎奇朱红印章动效（-142 LOC），100% 对齐宿主原生 Token",
            en: "Design-System Restraint: Deleting an Early Skeuomorphic Seal (-142 LOC)",
          },
          tradeoff: {
            zh: "首版原型实现了带朱红印泥动效的 `VermilionSeal.tsx`，演示抓眼但破坏了上游 Persona 冷静现代的生产力设计语言与暗黑模式对比度。",
            en: "The first commit shipped an ornate `VermilionSeal.tsx` ink stamp that caught attention in demos but clashed with Persona's clean host tokens and dark-mode contrast.",
          },
          solution: {
            zh: "在次轮精修中整块删去 `VermilionSeal.tsx`，将 `memorial.css` 压缩至 60 行纯 GPU 200ms 过渡（完整响应 `prefers-reduced-motion`），100% 复用宿主 `bg-surface / border-line / Pill / Kbd / SourceAvatar` 语义组件并实现简中/英/日三语（110 keys × 3）及浅深双主题 WCAG AA 对比度。",
            en: "Deleted `VermilionSeal.tsx` completely, trimmed custom CSS to 60 lines of reduced-motion-safe 200ms transitions, and migrated 100% of UI surfaces onto Persona's native semantic tokens across Light/Dark themes and zh-Hans/en/ja locales.",
          },
          mediaId: "persona-dark",
        },
        {
          index: "02",
          title: {
            zh: "IME 安全全键盘批阅编排 + 6 秒悬停暂停可撤回栈",
            en: "IME-Safe Keyboard Choreography + 6-Second Hover-Paused Undo Stack",
          },
          tradeoff: {
            zh: "高频快批容易因中文输入法选词冲突或误触发送导致真实消息发错；而直接操作生产 API 若不可撤回会让用户不敢使用快捷键。",
            en: "Rapid keyboard triage collides with CJK IME composition and causes accidental sends unless strictly guarded and reversible.",
          },
          solution: {
            zh: "所有热键（`J/K` 切卡、`1/2/3` 选语气草稿、`⌘↵` 回复、`D` 转交 Agent、`S` 延后、`E` 已读、`Z` 撤回）均加入 `e.isComposing` 守卫与只读源拦截（`useItemReadOnly`），内置 20 层撤销栈与 6 秒悬停暂停 Toast，并支持在 Live Hub 端重新打开已归档项。",
            en: "Guarded every shortcut (`J/K`, `1–3`, `⌘↵`, `D/S/E`, `Z`) against CJK IME composition and read-only channels (`useItemReadOnly`), backed by a 20-deep undo stack and 6-second hover-paused toast that even reopens resolved live Hub items.",
          },
          mediaId: "persona-sealed",
        },
      ],
      outcomes: [
        {
          value: "~3K LOC",
          label: { zh: "生产级开源特性模块代码", en: "Production Feature Module" },
          note: { zh: "10 个核心模块 + 430 行 Vitest 单元/集成测试 + 110×3 三语词条", en: "10 modules, 430-line Vitest suite, and 110 keys × 3 locales" },
        },
        {
          value: "双源兼容",
          label: { zh: "Live Hub API + 6 场景演示卡组", en: "Live Hub + 6-Item Demo Deck" },
          note: { zh: "直连 Persona 生产接口，空收件箱时平滑切换至 6 组中文职场样例", en: "Wired to Persona live APIs with seamless fallback to 6 demo briefs" },
        },
      ],
      reflections: [
        {
          zh: "开源协作里最难的不是写出炫酷独立组件，而是懂得克制自己——删掉那个初看有趣的朱红盖章组件，把每一像素对齐上游宿主的设计系统与快捷键习惯，才算真正对产品负责。",
          en: "The hardest craft skill in open-source feature work is restraint: deleting a clever novelty stamp so every pixel and shortcut feels native to the host product.",
        },
      ],
      detailVariant: "software-hci",
    },
    media: {
      hero: {
        id: "persona-hero",
        url: "/images/projects/persona-memorial-inbox/hero.webp",
        kind: "image",
        aspectRatio: 1.6,
        alt: {
          zh: "Persona 批阅工作台 MemorialDesk 浅色主题主界面",
          en: "Persona MemorialDesk AI triage interface in light theme",
        },
        caption: {
          zh: "MemorialDesk 批阅模式（浅色主题）：左侧队列导览 × 右侧 AI 扫读摘要、三阶语气草稿与全键盘操作栏",
          en: "MemorialDesk (Light): queue rail alongside AI scan brief, 3 tone-stratified reply drafts, and keyboard bar",
        },
        surfaceTone: "light",
        fit: "contain",
        provenance: "live-ui",
      },
      gallery: [
        {
          id: "persona-dark",
          url: "/images/projects/persona-memorial-inbox/01.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "Persona 批阅工作台深色主题对齐原生语义 Token 界面",
            en: "Persona MemorialDesk dark theme aligned to native tokens",
          },
          caption: {
            zh: "深色主题对齐：移除猎奇装饰后 100% 承接宿主原生语义 Token 与高对比度排版",
            en: "Dark theme parity achieved by migrating 100% onto Persona's native semantic design tokens",
          },
          surfaceTone: "dark",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: false,
        },
        {
          id: "persona-sealed",
          url: "/images/projects/persona-memorial-inbox/02.webp",
          kind: "image",
          aspectRatio: 1.6,
          alt: {
            zh: "批阅完成态与撤销并重批可逆交互界面",
            en: "Resolved triage state with undo-and-reopen confirmation",
          },
          caption: {
            zh: "已批阅完成态与可逆保障：清晰反馈已发送回复，支持一键「撤销并重批」回退状态",
            en: "Post-dispatch confirmation state featuring reversible undo-and-reopen recovery",
          },
          surfaceTone: "light",
          fit: "contain",
          provenance: "live-ui",
          layoutHint: "pair",
          showInFlight: false,
        },
      ],
    },
    links: [
      {
        kind: "github",
        label: { zh: "GitHub 开源分支 (Fork)", en: "GitHub Fork" },
        url: "https://github.com/mistake-12/persona",
      },
    ],
    flight: {
      showInFlight: false,
      textSide: "left",
      preset: "stacked-duo",
      maxGalleryPlates: 2,
    },
    ragPrompts: [
      "你在给开源项目 Persona 做 Memorial Review Deck 批阅工作台时，为什么最后删掉了朱红印章动效？",
    ],
  },
];

const sortedWorks: Work[] = [...works].sort((a, b) => a.order - b.order);

export function getWorkBySlug(slug: string): Work | undefined {
  return sortedWorks.find(
    (w) => w.slug === slug || (w.legacySlugs?.includes(slug) ?? false),
  );
}

export function getAllStaticSlugs(): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const w of sortedWorks) {
    if (!seen.has(w.slug)) {
      seen.add(w.slug);
      result.push(w.slug);
    }
    if (w.legacySlugs) {
      for (const alias of w.legacySlugs) {
        if (!seen.has(alias)) {
          seen.add(alias);
          result.push(alias);
        }
      }
    }
  }
  return result;
}

export function getFlightWorks(): Work[] {
  return sortedWorks.filter((w) => w.flight.showInFlight);
}

export function getOverviewWorks(): Work[] {
  return sortedWorks;
}

export function getAdjacentWorks(slug: string): { prev: Work; next: Work } {
  const list = sortedWorks;
  const target = getWorkBySlug(slug);
  const idx = target ? list.findIndex((w) => w.slug === target.slug) : 0;
  const safeIdx = idx >= 0 ? idx : 0;
  const prev = list[(safeIdx - 1 + list.length) % list.length];
  const next = list[(safeIdx + 1) % list.length];
  return { prev, next };
}
