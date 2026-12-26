import { getFlightController } from "@/lib/flightTimeline";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollWindowTo(top: number, immediate = false): void {
  if (typeof window === "undefined") return;
  const behavior: ScrollBehavior =
    immediate || prefersReducedMotion() ? "auto" : "smooth";
  window.scrollTo({ top: Math.max(0, Math.round(top)), behavior });
}

function scrollElementIntoView(el: HTMLElement, immediate = false): void {
  const behavior: ScrollBehavior =
    immediate || prefersReducedMotion() ? "auto" : "smooth";
  el.scrollIntoView({ behavior, block: "start" });
}

/**
 * 跳转至首屏 3D 剧场指定阶段（Stage 1: 欢迎 / Stage 2: 个人简介 / Stage 3: 学科目录）
 * 自动适配桌面端 GSAP 横向时间线与移动端竖向原生滚动。
 */
export function scrollToStage(stage: 1 | 2 | 3): void {
  if (typeof window === "undefined") return;

  const controller = getFlightController();
  if (controller?.isHorizontalActive()) {
    if (stage === 1) {
      scrollWindowTo(0);
      return;
    }
    const targetY = controller.getScrollYForLabel(`stage-${stage}`);
    if (targetY !== null) {
      scrollWindowTo(targetY);
      return;
    }
  }

  if (stage === 1) {
    scrollWindowTo(0);
    return;
  }

  const stageEl = document.getElementById(`stage${stage}`);
  if (stageEl) {
    scrollElementIntoView(stageEl);
  }
}

/**
 * 跳转至指定学科分类章节页（如 "hci-ai" | "industrial" | "software" | "internship" | "other" | "about" | "home"）
 */
export function scrollToCategory(target: string): void {
  if (typeof window === "undefined") return;

  const normalized = target.trim();
  if (!normalized || normalized === "home") {
    scrollToStage(1);
    return;
  }

  const targetEl =
    document.getElementById(`category-${normalized}`) ??
    document.getElementById(normalized);
  if (!targetEl) return;

  const controller = getFlightController();
  if (controller?.isHorizontalActive()) {
    const targetY = controller.getScrollYForElement(targetEl, "start");
    if (targetY !== null) {
      scrollWindowTo(targetY);
      return;
    }
  }

  scrollElementIntoView(targetEl);
}

/**
 * 跳转至指定作品节点（支持 work.id、work.slug 或 legacySlug）
 */
export function scrollToWork(
  slugOrId: string,
  options?: { immediate?: boolean },
): void {
  if (typeof window === "undefined") return;

  const immediate = Boolean(options?.immediate);
  const controller = getFlightController();

  let targetEl = controller?.resolveWorkElement(slugOrId) ?? null;
  if (!targetEl) {
    const stripped = slugOrId.trim().replace(/^work-/, "");
    targetEl =
      document.getElementById(`work-${stripped}`) ??
      document.getElementById(slugOrId.trim());
  }
  if (!targetEl) return;

  controller?.revealElement(targetEl);

  if (controller?.isHorizontalActive()) {
    const targetY = controller.getScrollYForElement(targetEl, "start");
    if (targetY !== null) {
      scrollWindowTo(targetY, immediate);
      return;
    }
  }

  scrollElementIntoView(targetEl, immediate);
}
