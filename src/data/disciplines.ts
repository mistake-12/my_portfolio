export type DisciplineId =
  | "hci-ai"
  | "industrial"
  | "software"
  | "internship"
  | "other";

export interface LocalizedText {
  zh: string;
  en?: string;
}

export interface Discipline {
  id: DisciplineId;
  number: string;
  title: LocalizedText;
  intro: LocalizedText;
  keylineColor: string;
  flightSpacerPx?: number;
}

export const disciplines: Discipline[] = [
  {
    id: "hci-ai",
    number: "01",
    title: { zh: "智能交互", en: "AI & HCI" },
    intro: {
      zh: "探索人机双面工效学（ACI × HCI）——将多智能体推理、临床安全边界与温润界面融合为可信赖的日常系统。",
      en: "Dual-surface ergonomics across AI agents and human interfaces — turning complex reasoning and safety boundaries into calm, legible daily systems.",
    },
    keylineColor: "#FF4D00",
  },
  {
    id: "industrial",
    number: "02",
    title: { zh: "工业设计", en: "Industrial Design" },
    intro: {
      zh: "以人为中心的实体产品与硬件系统——在形态、材质、传感与情感之间，追问从生存到生活的品质跃迁。",
      en: "Human-centered physical products and embedded hardware — where form, sensing, and materiality elevate everyday living.",
    },
    keylineColor: "#2563EB",
  },
  {
    id: "software",
    number: "03",
    title: { zh: "软件开发", en: "Software Development" },
    intro: {
      zh: "产品思维驱动的独立全栈构建——从数据库建模、实时通信到 AI 工作流，把每个构想推向真实可用。",
      en: "Product-driven full-stack engineering — shipping real tools from schema and real-time pipelines to interactive interfaces.",
    },
    keylineColor: "#0D9488",
  },
  {
    id: "internship",
    number: "04",
    title: { zh: "实习经历", en: "Internship Experience" },
    intro: {
      zh: "在真实工业场景与跨职能团队中拆解复杂 B 端系统，以可验证的业务指标推动产品落地。",
      en: "Bridging design judgment and engineering constraints inside real industry teams with measurable product outcomes.",
    },
    keylineColor: "#7C3AED",
  },
  {
    id: "other",
    number: "05",
    title: { zh: "跨界实验", en: "Cross-Disciplinary" },
    intro: {
      zh: "源于两年建筑学训练的结构理性，以及超越学科边界的交互与工具实验。",
      en: "Structural thinking rooted in architectural training alongside cross-disciplinary experiments.",
    },
    keylineColor: "#D97706",
  },
];

export function getDisciplineById(id: DisciplineId): Discipline {
  return disciplines.find((d) => d.id === id) ?? disciplines[0];
}
