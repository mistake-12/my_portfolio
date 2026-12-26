# 马子航（Zihang Ma）-- 2026 个人简历

## 教育背景
- **学校与学院**：上海交通大学（Shanghai Jiao Tong University）| 设计学院
- **专业与学位**：工业设计 · 工学学士（2022.09 – 2027.06 预计，2027 届本科）
- **转专业背景**：2022 年入读五年制建筑学，接受两年结构与空间训练（2022–2024）；2024 年 9 月转入工业设计专业，将建筑的结构理性与以人为中心的软硬件工程落地结合。
- **学业成绩**：GPA 3.37 / 4.3；核心课程：产品设计 III（交通工具设计 PolarArk）97/100、创意编程 93.6/100、交互技术 90/100；英语：IELTS 6.0。

## 实习经历

### 1. 字节跳动 · Seed MaaS / 火山方舟（2026.06 – 至今，上海，全职）
**职位**：AI 产品经理实习生 · Agent 基础设施（Managed Agents）
- **云端托管智能体与核心 API**：解耦推理规划与云端隔离沙箱执行，将托管智能体抽象为 Agent、Session、Environment、Memory、Vault 五大可配置核心 API，协同打磨 Agent Harness、多轮上下文注入/压缩与沙箱权限隔离（凭据隔离、高风险工具审批），支持懂车帝及头部教育、货运客户将定制 Agent 从构想到上线周期从数月缩短至数周。
- **Session 详情与 Trace Debugger 执行轨迹重构（核心负责人）**：结合开发者访谈与埋点数据定位云沙箱“黑盒执行”痛点，推出统一执行轨迹调试视图（Thinking 耗时、Token 消耗、工具 I/O 甘特泳道、上下文流与停靠式原始 JSON 负载）及并发消息排队与引导授权。上线两周对比前两周：**日均 UV +17.32%（同期大盘 +2.06%，超 8 倍大盘增速），日均详情浏览量 PV +80.62%**。
- **长程异步执行与 Webhook API**：主导事件驱动 Webhook API 设计，推进后台工具执行、Custom Tool 与会话持久化，使多模态生成独立步骤并行执行，**复杂任务完成耗时降低 30%**。
- **智能体机制与四平台 Coding Benchmark**：搭建覆盖字节、Qoder、阿里百炼、美团 Catpaw 4 平台 × 7 编程场景的控制变量评测与 Bad Case 归因体系，基于 Token/延迟权衡落地 `todo_write`、`Evolving`（轨迹驱动技能迭代）与 `Dream`（跨会话记忆蒸馏）机制；并基于 Ark 沙箱落地内部具身智能 SimReady 物理资产生成实践。

### 2. 节卡机器人 · JAKA Robotics（2025.12 – 2026.04，上海，全职）
**职位**：交互设计实习生 · JAKA Studio & Cobopi
- **JAKA Studio 离线仿真信息架构重构**：调研一线工程师工作流，按任务频次将核心功能层级由 4 级压平至 2 级，**核心操作路径缩短 30%–36%**，统一交互规范成为后续版本基线；从 0 到 1 设计拍照转 3D 工件导入、尺寸标定与工作空间配置流程。
- **Cobopi Web 端语音 AI 助手（0→1）**：明确“功能查找”MVP 边界，24 小时内搭建可交互语音原型验证术语识别，协同落地本地部署 Qwen3-30B + BGE-M3 双路混合检索（**Top-3 召回率 85%**，提问重写与强约束将答疑忠实度提升至 **90%**）；设计“听到→理解→确认→执行”四步可视化反馈与执行前二次确认机制（将执行转化率从 ~50% 提升至 **70%+**），上线后**语音入口使用率达 30%–40%**、识别成功率 ~80%。相关链接：https://mp.weixin.qq.com/s/3dwoV9TsAneJKModn0wqVA

### 3. 恒泽科技 · Hengze Technology（2023.12 – 2024.07，上海，兼职每周 3 天）
**职位**：研发工程助理实习生（智慧农业机器人初创企业）
- 梳理工业化双孢菇栽培阶段与 6 类视觉病害症状（绿霉、蛛网病、湿/干泡等），定义计算机视觉检测任务并协助多工位农业机械臂训练及菇房温湿光环境控制芯片研发。
- 协助与荷兰 Dutch Mushroom Projects（DMP）团队开展技术沟通与末端执行器演示，并延伸为整机概念作品 **MushroomQ**（2026 年 4 月现场评审后签署智慧农业合作意向书 LOI）。

## 科研与学术成果

### 1. Re-DirectExo / DyneFlex 脑卒中手部康复外骨骼（2024.12 – 2025.09，SJTU × 仁济医院）
- **论文发表**：ACM ICHEC '25, Article 38, pp. 1–8（2026 年 5 月出版，DOI: https://doi.org/10.1145/3786995.3787023），*A Preliminary Study of Illusion-Driven Hand Rehabilitation Exoskeleton*，合著者（第 5 作者）。
- **核心贡献**：SolidWorks 建模五指四杆近端+五杆远端混合连杆外骨骼；参与 9 通道 sEMG + 19 颗 IMU + 13 路触觉共 41 通道采集与 CNN-BiLSTM 痉挛等级（MAS 0–4）建模；执行 10 小时耐久台架测试及 N=12 被试内实验，验证视觉重定向使感知自主权显著提升 +2.33（p=0.0017）、整体疲劳 Borg RPE 降低 -0.83（p=0.0129）、精细运动疲劳降低 -1.00（p=0.0204）。

### 2. Softact / PalpationMM 多模态乳腺触诊系统（2024.07 – 2025.09，SJTU × 上海市第六人民医院）
- **荣誉与发表**：基于该多模态触诊探头研究原型，团队进一步开发的 **Softact** 获 **2026 James Dyson Award 戴森设计大奖中国大陆赛区亚军（2026.09）与全球前 20 强（2026.10）**；支撑 **ICASSP 2026**《PalpationMM》论文验证分析与 Zenodo 开源数据集。
- **核心贡献**：迭代 V1→V3 手持 15 通道传感探头（6 轴力/力矩 + 9 轴 IMU）及 Softact Pro/Home 外壳；完成 40,270 次体模（35,465）与离体猪乳腺组织（4,805）标准化采集，支撑 96.1% 跨受试者检测 AUROC 与 95.7% 零样本迁移验证。

## 代表项目
- **家和 JiaHe Core × 步和 Kinetic（2026 毕业设计）**：面向多代际家庭的透明自进化 AI 家庭医生与桌面陶瓷硬件（CoALA 四层记忆、22 条 L4 冻结底线、明日 07:30 分镜推演、双轨回滚、物理 0V 滑盖、Three.js 数字孪生），开题答辩通过且 V11 原型就绪。
- **Day in Pieces（2025–2026 独立全栈硬件）**：5 个月独自完成 ESP32-S3 + OV5640 原理图、V1→V2 PCB、手工焊接、透明树脂外壳、FreeRTOS 原子同步固件与 PySide6 六阶段桌面 AI 日志应用。
- **WooJob!!! 求职伙伴（2025–2026）**：Next.js + Supabase + AI Agent 全栈求职工作台（已部署 https://woo-job.vercel.app/ · https://github.com/mistake-12/WooJob）。
- **多模态生理数据实时监视平台（2024，上海交通大学优秀 PRP 项目）**：荣泰按摩椅校企合作，Vue 3 + ThinkPHP 8 + 10Hz WebSocket 实时肌电/心率监测（https://github.com/mistake-12/prp-project）。
- **PolarArk 极地方舟（2025，97/100）**、**交汇桥（2024）**、**AI Systems Visual Lab（2026，28 个交互模拟器）**、**Mosquito-Hunter（2026，ESP32-P4+C6 Phase 1 视觉固件）**、**Persona Memorial Review Deck（2026，基于 nwverse/persona 的单卡批阅开源分支特性贡献）**。

## 技能矩阵
- **Agent 基础设施与评测**：Managed Agents（Agent/Session/Environment/Memory/Vault APIs）、Agent Harness、Context Engineering、沙箱权限治理、Webhook 异步编排、Trace 可观测性、MCP、四平台控制变量 Coding Benchmark 与 Bad Case 归因。
- **全栈软件与 AI Coding**：TypeScript, React, Next.js, Tailwind CSS, Vue 3, Three.js, GSAP, Node.js, Python (PySide6/Qt, NumPy, FFmpeg), Supabase / PostgreSQL, PHP (ThinkPHP), WebSocket；熟练使用 Claude Code、Codex、Cursor 加速原型与全栈交付。
- **工程与硬件原型**：ESP32-S3 / ESP32-P4, C / ESP-IDF (FreeRTOS), EasyEDA 原理图与 PCB 设计, 手工贴片焊接, SolidWorks, Rhino, Blender, KeyShot。
- **产品设计与 HCI 研究**：Figma 原型、复杂 B 端/开发者信息架构、Human-in-the-Loop 交互、用户访谈、埋点漏斗分析、被试内统计检验（Shapiro-Wilk, t-test, Wilcoxon）。

## 联系方式与偏好
- **邮箱**：mazihang2005@163.com（学术邮箱：mzh07.10@sjtu.edu.cn）
- **GitHub**：https://github.com/mistake-12
- **个人网站**：https://my-portfolio-mistake-12s-projects.vercel.app
- **工作地点偏好**：对上海、深圳、杭州都持开放态度，具体看机会与团队。
- **个人兴趣**：户外运动、野外生存、健身、半程与全程马拉松、桌游、流行演唱。
