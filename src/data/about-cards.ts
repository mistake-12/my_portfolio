export interface AboutCard {
  id: string;
  title: string;
  emoji: string;
  description: string;
  tags: string[];
  mascotLine: string;
  position: "above" | "below";
  tilt: number;
  width: string;
  offsetX?: string;
  year?: string;
  link?: string;
  linkLabel?: string;
}

export const aboutCards: AboutCard[] = [
  {
    id: "ac1",
    title: "建筑训练",
    emoji: "🏗️",
    description:
      "两年建筑学训练给了我底层的结构思维——先理解力的传递路径，再赋予形态。从「交汇桥」的 10kg 物理模型破坏实验中学会了：优雅的形态源于诚实的受力。空间感、尺度感与构造逻辑，至今是我拆解一切复杂软硬件系统的起点。",
    tags: ["结构思维", "系统视角", "形式追随力"],
    mascotLine: "那两年教会我：好的设计自己会站立，不需要多余的装饰。",
    position: "above",
    tilt: -2.5,
    width: "39vw",
    year: "2022-2024",
  },
  {
    id: "ac2",
    title: "工业设计与医工交叉",
    emoji: "🎨",
    description:
      "2024 年转入上海交大工业设计后，尺度从建筑缩小到手掌与餐桌，追问也从形式转向「谁在用、在什么场景、有什么感受」。在仁济医院与市六医院的医工合作中，共同发表 ACM ICHEC '25 康复外骨骼论文，团队基于触觉乳腺触诊研究原型打造的 Softact 获 2026 戴森设计奖全球前 20 强。",
    tags: ["ACM ICHEC '25", "戴森奖全球前 20", "原型验证"],
    mascotLine: "从造房子到做医疗硬件与交互系统，尺度变了，但那个追问没变——它真的让人的生活变好了一点吗？",
    position: "below",
    tilt: 3,
    width: "39vw",
    offsetX: "10vw",
    year: "2024-2027",
  },
  {
    id: "ac3",
    title: "产业实习与 Agent Infra",
    emoji: "🧠",
    description:
      "能把模糊的「不好用」拆解成可执行的产品与工程方案。在字节跳动 Seed MaaS（火山方舟）负责 Managed Agents 执行轨迹 Trace 调试体验与 Webhook 异步编排，改版后日均 UV +17.32%、详情 PV +80.62%；此前在节卡机器人将仿真核心路径缩短 36% 并落地 Cobopi 语音 AI，在恒泽科技参与农业机器人研发。",
    tags: ["ByteDance Seed", "JAKA Robotics", "产品落地"],
    mascotLine: "我的核心习惯就一条：拿到一个模糊的问题，先画出边界，再给出一套能跑的方案。",
    position: "above",
    tilt: -3.5,
    width: "39vw",
    offsetX: "0vw",
    year: "2024-2026",
  },
  {
    id: "ac4",
    title: "软硬全栈工具箱",
    emoji: "🛠️",
    description:
      "设计 & 硬件：Figma · Blender · SolidWorks · Rhino · EasyEDA PCB · ESP32-S3 / FreeRTOS。前端 & 后端：React · Next.js · TypeScript · Tailwind CSS · Three.js · GSAP · Python / PySide6 · Node.js · Supabase。AI 工程：Managed Agents · Context Engineering · Hybrid RAG · Coding Benchmark。",
    tags: ["ACI × HCI", "软硬一体", "全栈交付"],
    mascotLine: "设计让我看见人的真实处境，代码和电路让我把解法推到最后一公里。",
    position: "below",
    tilt: 2.5,
    width: "39vw",
    offsetX: "10vw",
  },
  {
    id: "ac5",
    title: "联系与交流",
    emoji: "📮",
    description:
      "对上海、深圳、杭州的 AI 产品与交互工程机会持开放态度。平时也跑半马和全马、喜欢徒步与桌游。欢迎通过 GitHub 或邮件 mazihang2005@163.com 聊聊 Agent Infra、具身硬件或任何有趣的想法。",
    tags: ["Shanghai · SZ · HZ", "mazihang2005@163.com"],
    mascotLine: "如果这些作品刚好击中了你在思考的问题——来找我聊聊吧！",
    position: "above",
    tilt: -2,
    width: "39vw",
    offsetX: "10vw",
    link: "https://github.com/mistake-12",
    linkLabel: "GitHub",
  },
];
