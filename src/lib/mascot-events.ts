/** 吉祥物对话气泡与 AI 对话事件总线（跨组件解耦，§D.3 冻结接口） */

import { mascotQuotes } from "@/data/mascot-quotes";

const shownIndices = new Set<number>();

export function getRandomQuote(): string {
  if (mascotQuotes.length === 0) return "你好，欢迎来到我的作品集。";

  const remaining: number[] = [];
  for (let i = 0; i < mascotQuotes.length; i++) {
    if (!shownIndices.has(i)) remaining.push(i);
  }

  if (remaining.length === 0) {
    shownIndices.clear();
    const idx = Math.floor(Math.random() * mascotQuotes.length);
    shownIndices.add(idx);
    return mascotQuotes[idx];
  }

  const idx = remaining[Math.floor(Math.random() * remaining.length)];
  shownIndices.add(idx);
  return mascotQuotes[idx];
}

type MascotListener = (msg: string, force?: boolean) => void;
let mascotListeners: MascotListener[] = [];

export function showMascotMessage(msg: string, force = false): void {
  mascotListeners.forEach((fn) => fn(msg, force));
}

export function onMascotMessage(fn: MascotListener): () => void {
  mascotListeners.push(fn);
  return () => {
    mascotListeners = mascotListeners.filter((l) => l !== fn);
  };
}

type RagChatListener = (prefillQuestion?: string) => void;
let ragChatListeners: RagChatListener[] = [];
let pendingRagOpen: { hasPending: boolean; prefillQuestion?: string } = {
  hasPending: false,
};

export function openRagChat(prefillQuestion?: string): void {
  if (ragChatListeners.length === 0) {
    pendingRagOpen = { hasPending: true, prefillQuestion };
    return;
  }
  ragChatListeners.forEach((fn) => fn(prefillQuestion));
}

export function onOpenRagChat(fn: RagChatListener): () => void {
  ragChatListeners.push(fn);
  if (pendingRagOpen.hasPending) {
    const q = pendingRagOpen.prefillQuestion;
    pendingRagOpen = { hasPending: false };
    fn(q);
  }
  return () => {
    ragChatListeners = ragChatListeners.filter((l) => l !== fn);
  };
}
