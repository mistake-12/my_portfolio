# 项目经历总览（16 项真实作品）

## 01. 家和 JiaHe Core × 步和 Kinetic（2026，上海交通大学本科毕业设计）
透明自进化 AI 家庭医生与桌面实体硬件系统（导师：刘钊，2026 年 12 月开题答辩通过，全栈与硬件原型就绪）。由前序工作室原型「步和 Kinetic」骨科术后居家康复系统（经历 kinetic-dashboard 暗色 Bento → kinetic-a 暖黑编辑风 → kinetic-soft 瓷白软工业风三轮视觉演进）升级为面向多代际家庭的 V10/V11 全栈与桌面硬件系统。
- 核心机制：CoALA 四层成员隔离记忆（Working / 不可变 Episodic / 版本化 Semantic / 自动退场 Procedural）、22 条代码级冻结 L4 医疗安全底线（HTTP 422 强约束与 <35ms P0 红旗熔断）、贝叶斯例外/习惯门控、明日 07:30 分镜推演（NextServiceSimulator）、双轨外科回滚（保留 100% 客观生理日志 EIPR=1.0）、等权记忆溯源与「点错人了 · 移交」、Constrained-MDP JITAI 克制账本。
- 六角色受控 A2UI 工作面：爷爷大字护眼视图、妈妈照护负荷均衡台、儿童无焦虑监护锁、全家围坐涟漪图、30 秒医护白盒分诊台、30Hz MediaPipe 步和康复训练室。
- 硬件设计：242×138×243mm 暖白陶瓷底座 + Kvadrat 声学织物 + 三档物理 0V 隐私滑盖 + 可拆卸 24 格磁吸 Pebble 旋钮（与 Three.js `.glb` 数字孪生双向同步），已完成 8 组 Blender Cycles  studio/lifestyle/爆炸图渲染。两阶段实证实验（N=20–24 A/B 透明性实验 + 6 周配对回放）已内建至 CHI Study Toolbar 待春季采集。

## 02. Managed Agents · 火山方舟云端智能体平台（2026.06–至今，字节跳动 Seed MaaS 实习）
字节跳动 Seed MaaS / 火山方舟 AI 产品经理实习核心项目。将托管云端智能体抽象为 Agent / Session / Environment / Memory / Vault 五大核心 API 及三步核心调用契约，承接编排、隔离沙箱与权限治理，助力懂车帝及头部教育、货运客户将自定义 Agent 构建周期从数月缩短至数周。
- 核心负责模块：控制台 Surface 03「Trace Debugger 执行轨迹与 JSON 负载调试体验」重构，以渐进披露摘要 + 输入/模型/工具/失败甘特泳道 + 右侧停靠原始 JSON 负载实现零切页排障。上线两周对比前两周：Session 详情日均 UV 提升 +17.32%（同期大盘 +2.06%，超 8 倍大盘增速），详情页日均 PV 提升 +80.62%。
- 长程异步与评测：主导事件驱动 Webhook API 与 Custom Tool 后台执行，将复杂多模态任务完成耗时降低 30%；构建字节、Qoder、阿里百炼、美团 Catpaw 4 平台 × 7 场景控制变量 Coding Benchmark 与 Bad Case 归因体系，推进 `todo_write`、`Evolving`、`Dream` 机制；并基于 Ark 云沙箱落地内部具身智能 SimReady（RGB → Seed3D → simreadycli → 物理 USD）工作流。

## 03. Softact · 触觉乳腺触诊机器人与居家筛查系统（2024.07–2025.09，2026 获奖与论文）
上海交通大学 × 上海市第六人民医院医工交叉项目。基于该多模态触诊探头研究原型，团队进一步开发的 Softact 获 **2026 James Dyson Award 戴森设计大奖中国大陆赛区亚军（2026.09）与全球前 20 强（Global Top 20 Finalist，2026.10）**；支撑 **ICASSP 2026**《PalpationMM》论文与 Zenodo 开源数据集 `PalpationDataset`。
- 个人贡献：负责 V1→V2→V3 手持 15 通道传感探头（同轴 M3714A 六维力/力矩 + 九轴 IMU，缩窄至 Ø14mm 仿指尖端面、扩口树脂壳体与橡胶剪切隔振环，V3 结节辨识 95% / 精度 94% / 握持 93% / 稳定性 96%）与 Softact Pro（JAKA 协作臂端）/ Softact Home（居家底座）工业外壳迭代；执行 40,270 次标准化采集（35,465 次硅胶体模 + 4,805 次离体猪乳腺组织）。
- 模型验证：PalpationMM 内容-风格解耦网络在 ICASSP 2026 基准达成跨受试者硅胶检测 96.1% AUROC、零样本迁移离体猪组织 95.7% AUROC、5% 微调 98.9% AUROC。

## 04. Re-DirectExo / DyneFlex · 脑卒中手部康复外骨骼（2024.12–2025.09，ACM ICHEC '25）
上海交通大学 × 仁济医院临床研究，论文 *"A Preliminary Study of Illusion-Driven Hand Rehabilitation Exoskeleton"* 发表于 **ACM ICHEC '25（Article 38，pp. 1–8，2026 年 5 月出版，DOI: 10.1145/3786995.3787023，9 名作者中第 5 作者）**。
- 个人贡献：负责五指四杆近端 + 五杆远端混合手背连杆与前臂托架 SolidWorks 3D CAD 建模、9 通道前臂 sEMG 采集（协同 19 颗手背 IMU + 13 路掌侧触觉共 41 通道输入 CNN-BiLSTM 估计 MAS 0–4 痉挛等级）、10 小时连续台架耐久测试与 N=12 被试内实验执行。
- 实验结果（N=12）：受橡胶手错觉启发的 7 分钟五房间第一人称视觉重定向使感知自主权显著提升 +2.33（1.92→4.25，t(11)=4.10，p=0.0017），整体疲劳 Borg RPE 显著降低 -0.83（8.83→8.00，W=4，p=0.0129），精细运动疲劳显著降低 -1.00（3.58→2.58，t(11)=-2.71，p=0.0204）。

## 05. Day in Pieces · 可穿戴记忆相机与 AI 日志管线（2025–2026，5 个月独立软硬全栈）
独立完成原理图、V1→V2 双版 PCB 设计、手工 SMD 焊接、透明 3D 打印树脂外壳（7 磁铁衣领吸附）、ESP32-S3 FreeRTOS C 固件与 PySide6 桌面 AI 日志应用（Day Distiller）。
- 硬件与固件：ESP32-S3 + OV5640 + 数字 I2S 麦克风（V2 与电源走线物理隔离）+ 6 轴 IMU + 硬件 RTC + microSD + LiPo；FreeRTOS Event Group 单调时钟对齐多传感采集并原子落盘。
- 桌面 6 阶段可解释管线：SHA-256 校验导入 → 本地音视频探测 → FFmpeg 关键帧抽样 → 公开 6 因子启发式评分 → 感知哈希去重（Hamming > 4 bits）→ 原始清理严格锁在 HTML+PDF 日记交付之后。坚守“偶发记录、情境优先、只写单日日记不做长期画像”三条原则。

## 06. MushroomQ · 双孢菇农业巡检与靶向施治机器人（2023.12–2024.07 实习 → 2026.04 DMP 签约）
源于上海恒泽科技（Hengze Technology）8 个月研发工程助理实习并延伸为整机架构设计。梳理双孢菇 6 类常见病害与 33 视角样本库，协助农业机械臂多工位训练与菇房环控芯片研发；提出 0.65×0.85m 窄巷道 4WD 底盘、3.2m 四层菇架 6-DOF 同轴光学喷施臂、侧置 UV 联锁可换药盒舱及 MARA 出菇期 0% 化学喷施硬件互锁。2026 年 4 月协助完成荷兰 Dutch Mushroom Projects（DMP）上海现场末端执行器技术评审并推动智慧农业合作意向书（LOI）签署。

## 07. JAKA 机器人 · 虚拟仿真重构与 Cobopi 语音助手（2025.12–2026.04，节卡机器人全职实习）
交互设计实习生（JAKA Studio & Cobopi）。基于一线工程师访谈重构离线仿真软件信息架构，核心层级由 4 级压平至 2 级、关键操作路径缩短 30%–36%，设计规范被采纳为后续基线，并完成 0→1 拍照转 3D 工件导入与标定流程；主导 Cobopi Web 端语音 AI 助手从 0 到 1 落地（本地 Qwen3-30B + BGE-M3 双路检索 Top-3 召回 85%、提问重写忠实度 90%，执行前二次确认将执行转化率由 ~50% 提升至 70%+，上线后语音入口使用率 30%–40%）。相关链接：https://mp.weixin.qq.com/s/3dwoV9TsAneJKModn0wqVA

## 08. PolarArk 极地方舟（2025，SJTU 交通工具设计 97/100）
工业设计核心课题（5 人团队组长，课程成绩 97/100）。针对低感官变化高纬度冬季通勤单调感，以“从生存到生活”为核心理念，通过柔和导流庇护外饰、暖调触感座舱内饰与温和环境光节律营造情绪暖舱体验。

## 09. WooJob!!! 求职伙伴（2025–2026，独立全栈部署上线）
All-in-One AI 求职全生命周期管理平台。基于 Next.js + Supabase PostgreSQL + Zustand + AI Agent 架构，提供 6 阶段敏捷求职看板、日历联动日程引擎、多态底部工作台及三大 AI 工作流（截图 NLU 极速建档、RAG 语义岗位匹配、简历+JD 双向模拟面试）。在线地址：https://woo-job.vercel.app/ · GitHub：https://github.com/mistake-12/WooJob

## 10. 多模态生理数据实时监视平台（2024，上海交通大学优秀 PRP 项目）
校企合作项目（荣泰按摩椅舒适度量化研究）。Vue 3 + UniApp 前端与 ThinkPHP 8 + GatewayWorker 后端，10Hz WebSocket 实时推送肌电波形、心率曲线与热力图，含用户管理与历史报告回溯。GitHub：https://github.com/mistake-12/prp-project

## 11. 交汇桥（2024，建筑学结构与空间设计）
SJTU 建筑时期 4 人团队作品。将拱桥抽象为四条交叉曲线生成 4 米宽玻璃木拱桥屋，经两轮 10kg 物理模型破坏实验优化至 6 号抗扭截面与河岸侧纺锤形加固节点，并细化斜拉杆穿玻璃栏板、折叠门与定制折线座椅构造。

## 12. 无忧萌环（2025，儿童癫痫监测手表）
面向儿童局灶性运动性癫痫的腕部肌电（EMG）+ 心率日常与夜间监测手表，以去医疗化造型提升儿童佩戴意愿，已完成外观模型与功能模型双实体搭建。

## 13. Reso-Mate 共振伙伴（2025，自闭症儿童节律交互器）
“属于自闭症儿童的打碟机”：以无屏幕物理阻尼旋钮与按压反馈，将重复性自我刺激动作温和转化为可控的节律音乐创作，为情绪自我调节提供尊重与安全出口。

## 14. AI Systems Visual Lab（2026，28 个交互式大模型原理模拟器）
面向 LLM 推理物理与 Agent 运行时的 28 个零依赖独立单文件 HTML/JS/SVG 交互模拟器（24 个含实时控件、16 个含动态 SVG），涵盖 Transformer 参数量与 H100 Roofline 成本计算（A13）、FlashAttention SRAM 分块（A08）、vLLM PagedAttention 物理块表（A11）及 JSONL 会话树时间旅行与 KV Prefix Cache 沙盒（B14）。

## 15. Mosquito-Hunter 水面智能防卫艇（2026.04–05，Phase 1 边缘视觉固件 MVP）
ESP32-P4（双核 RISC-V）+ ESP32-C6-MINI-1 双芯微距视觉固件（~1,271 行 C，ESP-IDF v5.5.4 编译产出 733 KB 固件）：打通 SDIO Wi-Fi 6 桥接、OV5647 2-lane MIPI-CSI（800×800 RAW8 @ 50fps）→ 硬件 ISP → DMA 对齐 PSRAM → 硬件 JPEG → 端口 80 MJPEG 实时图传与遥测界面。Phase 2–4 孑孓数据集、端侧推理与推进投药为后续规划。

## 16. Memorial Review Deck 批阅工作台（2026.12，Persona 开源分支特性贡献）
基于上游开源项目 `nwverse/persona` Web 客户端的分支特性原型（`mistake-12/persona`，`feat/zouzhe-inbox-demo`，~3K LOC + 430 行 Vitest 测试 + 简中/英/日三语 i18n，明确界定为单模块开源特性贡献而非整站原创）。将跨平台收件箱收敛为单卡「AI 扫读摘要 + 三阶语气草稿 + IME 安全全键盘快批 + 6 秒可撤回」流式批阅体验，并在迭代中主动删去初期朱红印章装饰以 100% 遵循宿主原生设计系统。GitHub Fork：https://github.com/mistake-12/persona
