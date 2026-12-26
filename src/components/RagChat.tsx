"use client";

import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { onOpenRagChat, openRagChat } from "@/lib/mascot-events";

export { openRagChat };

interface Message {
  role: "user" | "assistant";
  content: string;
  offlineFallback?: boolean;
}

const STARTER_PROMPTS = [
  "介绍一下你的核心代表项目",
  "你在 JAKA 机器人实习负责了什么？",
  "你的设计背景与技术栈是什么？",
];

/** 静态部署（GitHub Pages）或 API 暂不可用时的本地知识库兜底 */
const LOCAL_FALLBACK_KB: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ["jaka", "节卡", "实习", "cobopi", "语音", "机器人", "b端"],
    answer:
      "我在 JAKA 节卡机器人担任软件产品经理实习生，主导了虚拟仿真软件 V0.1 的信息架构重构，并从 0 到 1 定义落地了 Cobopi AI 语音助手（Qwen3-30B 本地部署 + BGE-M3 双路混合检索，Top-3 召回率 85%，答疑忠实度 90%，语音入口使用率 30%-40%）。",
  },
  {
    keywords: ["家和", "jiahe", "步和", "kinetic", "毕设", "毕业", "康复", "医生", "coala"],
    answer:
      "家和 JiaHe Core × 步和 Kinetic 是我在上海交大的本科毕业设计旗舰项目：面向术后居家康复与家庭健康管理，提出“双面人机协同（ACI × HCI）”、CoALA 四层记忆与 22 条 L4 冻结医疗安全底线，并配套完成了桌面实体硬件设计与全栈交互原型。",
  },
  {
    keywords: ["woojob", "求职", "招聘", "supabase", "next"],
    answer:
      "WooJob 是我独立全栈构建的 AI 求职全生命周期管理平台（Next.js + Supabase + AI Agent），提供敏捷投递看板、待办日程引擎、NLU 极速建档与 AI 面试指导，MVP 已部署上线（woo-job.vercel.app）。",
  },
  {
    keywords: ["polar", "方舟", "极地", "交通", "车", "无忧", "癫痫", "手表", "reso", "自闭症", "工业"],
    answer:
      "工业与硬件方向我做过 PolarArk 极地方舟（高纬度低感官变化交通工具设计）、无忧萌环（肌电+心率儿童癫痫检测手表）与 Reso-Mate 共振伙伴（帮助自闭症儿童把刻板动作转化为音乐创作的交互打碟机），核心关注“从生存到生活”的体验跃迁。",
  },
  {
    keywords: ["persona", "奏折", "ai mastery", "sim", "camera", "esp32", "交汇桥", "建筑"],
    answer:
      "除了旗舰工业与全栈作品，我还在做 Persona 奏折批阅 Agent 协同桌面、AI Mastery Hub 交互式系统仿真实验室、ESP32 端侧视觉硬件以及本科前两年的建筑结构作品《交汇桥》——可以在全览模式（Overview）里按学科查看每个完整案例。",
  },
  {
    keywords: ["技术", "栈", "技能", "会什么", "工具", "背景", "交大", "sjtu", "学校", "教育"],
    answer:
      "我目前就读于上海交通大学工业设计专业（前两年为建筑学训练）。设计侧常用 Figma、Blender、Rhino、KeyShot；开发侧能独立完成 React / Next.js / TypeScript / Tailwind / GSAP / Vue 3、Node.js / Supabase / WebSocket 以及 RAG 与 AI Agent 工作流全栈交付。",
  },
  {
    keywords: ["联系", "微信", "邮箱", "github", "地点", "城市", "上海", "深圳", "杭州", "入职", "薪资"],
    answer:
      "我对上海、深圳、杭州的机会都持开放态度，具体入职时间与合作方式欢迎直接通过 GitHub (mistake-12) 或网站底部联系方式与我本人交流！",
  },
];

function getLocalFallbackAnswer(question: string): string {
  const lower = question.toLowerCase();
  let bestAnswer: string | null = null;
  let bestScore = 0;

  for (const item of LOCAL_FALLBACK_KB) {
    let score = 0;
    for (const kw of item.keywords) {
      if (lower.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = item.answer;
    }
  }

  if (bestAnswer) return bestAnswer;

  return "当前处于离线静态预览模式，在线 AI 对话接口暂未连接。我叫马子航（上海交通大学工业设计，兼具全栈开发与 AI 产品落地经验），代表项目包括家和 JiaHe Core × 步和 Kinetic、JAKA 机器人 Cobopi AI 助手、WooJob 及 PolarArk 等——欢迎点击「全览」查看全部完整案例，或通过 GitHub (mistake-12) 联系我！";
}

export default function RagChat() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const loadingRef = useRef(false);
  const messagesRef = useRef<Message[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const closeDialog = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    loadingRef.current = false;
    setLoading(false);
    setOpen(false);
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && typeof prev.focus === "function") {
      window.requestAnimationFrame(() => prev.focus({ preventScroll: true }));
    }
  }, []);

  const sendMessage = useCallback(async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loadingRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    const historySnapshot = messagesRef.current
      .slice(-10)
      .filter((m) => m.content.trim().length > 0)
      .map((m) => ({ role: m.role, content: m.content }));

    const nextMessages: Message[] = [
      ...messagesRef.current,
      { role: "user", content: question },
    ];
    messagesRef.current = nextMessages;
    setMessages(nextMessages);
    setInput("");

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch("/api/rag/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: historySnapshot }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const fallbackText = getLocalFallbackAnswer(question);
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: fallbackText, offlineFallback: true },
        ]);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let lineBuffer = "";
      let assistantContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      const processLine = (rawLine: string) => {
        const line = rawLine.trim();
        if (!line.startsWith("data: ")) return;
        const payload = line.slice(6);
        if (payload === "[DONE]") return;
        try {
          const parsed = JSON.parse(payload) as { text?: string };
          if (typeof parsed.text === "string" && parsed.text.length > 0) {
            assistantContent += parsed.text;
            setMessages((prev) => {
              const updated = [...prev];
              if (updated.length > 0) {
                updated[updated.length - 1] = {
                  role: "assistant",
                  content: assistantContent,
                };
              }
              return updated;
            });
          }
        } catch {
          // 跳过异常分片，保留跨 chunk 缓冲已处理的完整行
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          lineBuffer += decoder.decode();
          break;
        }
        lineBuffer += decoder.decode(value, { stream: true });
        const lines = lineBuffer.split(/\r?\n/);
        lineBuffer = lines.pop() ?? "";
        for (const line of lines) {
          processLine(line);
        }
      }

      if (lineBuffer.trim()) {
        processLine(lineBuffer);
      }

      if (!assistantContent.trim()) {
        const fallbackText = getLocalFallbackAnswer(question);
        setMessages((prev) => {
          const updated = [...prev];
          if (updated.length > 0) {
            updated[updated.length - 1] = {
              role: "assistant",
              content: fallbackText,
              offlineFallback: true,
            };
          }
          return updated;
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      const fallbackText = getLocalFallbackAnswer(question);
      setMessages((prev) => {
        const updated = [...prev];
        if (
          updated.length > 0 &&
          updated[updated.length - 1].role === "assistant" &&
          updated[updated.length - 1].content === ""
        ) {
          updated[updated.length - 1] = {
            role: "assistant",
            content: fallbackText,
            offlineFallback: true,
          };
        } else {
          updated.push({
            role: "assistant",
            content: fallbackText,
            offlineFallback: true,
          });
        }
        return updated;
      });
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  // 订阅全局事件总线 openRagChat(prefillQuestion?)
  useEffect(() => {
    return onOpenRagChat((prefillQuestion) => {
      if (!open && document.activeElement instanceof HTMLElement) {
        previousFocusRef.current = document.activeElement;
      }
      setOpen(true);

      const trimmed = prefillQuestion?.trim();
      if (trimmed) {
        if (loadingRef.current) {
          setInput(trimmed);
        } else {
          void sendMessage(trimmed);
        }
      }
    });
  }, [open, sendMessage]);

  // The dialog is portaled to body. Follow the transformed HUD only while it is visible.
  useLayoutEffect(() => {
    const panel = dialogRef.current;
    const mascot = document.getElementById("flying-mascot");
    if (!mounted || !open || !panel || !mascot) return;

    const position = () => {
      const rect = mascot.getBoundingClientRect();
      const style = window.getComputedStyle(mascot);
      const left = rect.right + 18;
      const margin = 16;
      const canAnchor = rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight &&
        style.visibility === "visible" && Number(style.opacity) > 0 &&
        left + panel.offsetWidth <= window.innerWidth - margin;

      if (!canAnchor) {
        panel.style.removeProperty("left");
        panel.style.removeProperty("top");
        return;
      }

      const centered = rect.top + (rect.height - panel.offsetHeight) / 2;
      const maxTop = window.innerHeight - panel.offsetHeight - margin;
      panel.style.left = Math.round(left) + "px";
      panel.style.top = Math.round(Math.max(margin, Math.min(centered, maxTop))) + "px";
    };

    position();
    // A scroll tween may still be settling when the visitor opens the dialog.
    const observer = new MutationObserver(position);
    observer.observe(mascot, { attributes: true, attributeFilter: ["style", "class"] });
    window.addEventListener("resize", position);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", position);
    };
  }, [mounted, open]);

  // 打开时聚焦输入框 & 监听 Escape 键关闭
  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 180);

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
      }
    };
    // React delegates wheel passively. Keep the track still while the message list scrolls.
    const blockTrackScroll = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (event.target instanceof Element && event.target.closest(".rag-messages")) return;
      event.preventDefault();
    };
    window.addEventListener("wheel", blockTrackScroll, { passive: false, capture: true });
    window.addEventListener("keydown", handleGlobalKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("wheel", blockTrackScroll, true);
      window.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [open, closeDialog]);

  // 新消息自动滚到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
        e.preventDefault();
        void sendMessage(input);
      }
    },
    [input, sendMessage],
  );

  if (!mounted || !open) return null;

  return createPortal(
    <>
      {/* 透明遮罩：点击关闭并阻断滚轮渗透至底层 GSAP 轨道 */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-[199] bg-black/25 md:bg-transparent touch-none"
        onClick={closeDialog}
      />

      {/* 桌面优先贴近角色，其他入口保留默认浮窗或移动端抽屉 */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rag-chat-title"
        onWheel={(e) => e.stopPropagation()}
        className="rag-chat-panel fixed inset-x-3 bottom-3 z-[200] flex h-[min(74dvh,520px)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#18181B]/95 text-white shadow-[0_20px_56px_rgba(0,0,0,0.52)] backdrop-blur-xl select-text md:inset-x-auto md:right-5 md:bottom-5 md:h-[min(540px,calc(100dvh-96px))] md:w-[min(400px,calc(100vw-32px))]"
      >
        {/* 顶栏 */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-white/10 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#FF4D00]" />
            <h2
              id="rag-chat-title"
              className="font-sans text-sm font-semibold tracking-wide text-white"
            >
              Ask 马子航
            </h2>
            <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
              AI RAG
            </span>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="关闭对话（Esc）"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* 消息流（overscroll-contain 隔离滚动） */}
        <div className="rag-messages flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
          {messages.length === 0 && (
            <div className="mt-4 flex flex-col gap-4">
              <p className="text-center text-xs leading-relaxed text-zinc-300">
                你好，我是马子航的数字分身。你可以问我关于教育背景、实习项目、全栈技术或设计思考的问题。
              </p>
              <div className="flex flex-col gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-left text-xs text-white transition-colors hover:border-[#FF4D00]/70 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
                  >
                    {prompt} →
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={`${msg.role}-${i}`}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[86%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  msg.role === "user"
                    ? "rounded-br-sm bg-[#FF4D00] text-white"
                    : "rounded-bl-sm border border-white/10 bg-white/5 text-white"
                }`}
              >
                {msg.content ||
                  (loading && i === messages.length - 1 ? (
                    <span className="inline-flex items-center gap-1 py-1">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:180ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:360ms]" />
                    </span>
                  ) : null)}
                {msg.offlineFallback && (
                  <div className="mt-2 border-t border-white/10 pt-1.5 font-mono text-[11px] text-zinc-400">
                    离线知识库摘要 · Static Fallback
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading &&
            messages.length > 0 &&
            messages[messages.length - 1].role === "user" && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/5 px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1 py-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:180ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60 [animation-delay:360ms]" />
                  </span>
                </div>
              </div>
            )}

          <div ref={messagesEndRef} />
        </div>

        {/* 底部输入栏 */}
        <div className="flex flex-shrink-0 items-center gap-2 border-t border-white/10 px-3.5 py-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="输入问题……（Esc 关闭）"
            disabled={loading}
            maxLength={500}
            className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] text-white placeholder:text-zinc-400 outline-none transition-colors focus:border-[#FF4D00] disabled:opacity-60"
          />
          <button
            type="button"
            onClick={() => void sendMessage(input)}
            disabled={loading || !input.trim()}
            aria-label="发送问题"
            className="flex h-9 w-9 flex-shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FF4D00] text-white transition-all hover:scale-105 hover:bg-[#D93E00] disabled:cursor-default disabled:bg-white/10 disabled:opacity-40 disabled:hover:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF4D00]"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M2 8L14 2L8 14L6.5 9.5L2 8Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </>,
    document.body,
  );
}
