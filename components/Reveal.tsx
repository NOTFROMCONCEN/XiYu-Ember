"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** 延迟毫秒数，用于同组元素依次入场 */
  delay?: number;
  /** 入场方向 */
  from?: "up" | "down" | "left" | "right" | "scale";
  className?: string;
  as?: "div" | "section" | "li" | "article";
}

/**
 * 视口入场动画容器
 *
 * 设计要点：
 * - 服务端渲染输出最终可见状态，禁用 JS 时内容始终可见（no-flash）
 * - 隐藏初始状态由 html.js 标记控制（layout.tsx 内联脚本）
 * - is-visible 类通过直接操作 DOM 切换，避免 effect 内同步 setState
 * - prefers-reduced-motion 下 CSS 直接呈现最终状态
 */
export default function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = ["reveal", `reveal-from-${from}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      ref={ref as never}
      className={classes}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
