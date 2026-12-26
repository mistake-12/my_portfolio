export interface Profile {
  name: string;
  greeting: string;
  bio: string;
  location: string;
  focus: string;
  status: string;
  image: string;
  tagline?: string;
  education?: string;
  currentRole?: string;
  email?: string;
  academicEmail?: string;
  github?: string;
  portfolioUrl?: string;
}

export const profile: Profile = {
  name: "JONY MA.",
  greeting: "Hello, I'm Zihang",
  bio: "欢迎来到我的个人作品集，我是马子航，上海交通大学工业设计专业 2027 届本科生（大一大二建筑学，后转入工业设计），目前在字节跳动 Seed MaaS / 火山方舟担任 AI 产品经理实习生，负责云端 Managed Agents 基础设施与开发者调试体验；此前曾在节卡机器人（JAKA）与恒泽科技参与工业仿真、语音 AI 助手及农业机器人研发。我关注「人机双面工效学（ACI × HCI）」——既让智能体在长程自治中稳定可靠，也让人在关键节点看得清、控得住。工作之外，我热爱半程与全程马拉松、徒步与健身，始终相信好的设计与工程都生长在积极而诚实的生活节奏里。",
  location: "Shanghai, China",
  focus: "Agent Infra · HCI · Hardware",
  status: "ByteDance Seed MaaS · AI PM Intern",
  image: "/images/profile/portrait-bw.webp",
  tagline: "Building Agent Infra products, embodied hardware, and interactive systems.",
  education: "上海交通大学 · 工业设计（2022–2027）",
  currentRole: "字节跳动 Seed MaaS / 火山方舟 · AI 产品经理实习生",
  email: "mazihang2005@163.com",
  academicEmail: "mzh07.10@sjtu.edu.cn",
  github: "https://github.com/mistake-12",
  portfolioUrl: "https://my-portfolio-mistake-12s-projects.vercel.app",
};
