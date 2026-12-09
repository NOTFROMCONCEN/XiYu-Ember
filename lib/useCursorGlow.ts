"use client";

import { useCallback, useRef, type PointerEvent as ReactPointerEvent } from "react";

/**
 * 让元素内的径向高光跟随光标位置
 * 通过 CSS 变量 --mx / --my 暴露坐标（像素），
 * 由 CSS 的 radial-gradient 使用。
 *
 * 移动端无悬停不启用；事件处理器直接闭包持有 ref，不在渲染期访问 ref.current。
 */
export function useCursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    if (e.pointerType === "touch") return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  const onPointerLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--mx", "50%");
    node.style.setProperty("--my", "50%");
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
