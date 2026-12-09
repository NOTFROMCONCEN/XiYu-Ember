"use client";

import { useEffect, useRef } from "react";

interface CountUpProps {
  /** 目标值 */
  value: number;
  /** 动画时长（毫秒） */
  duration?: number;
  /** 小数位数 */
  decimals?: number;
  /** 千分位分隔 */
  separator?: boolean;
  className?: string;
}

// easeOutExpo：起步快、收尾稳，数字滚动观感最好
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function format(value: number, decimals: number, separator: boolean): string {
  if (!separator) return value.toFixed(decimals);
  return value.toLocaleString("zh-CN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * 数字递增动画
 *
 * 设计要点：
 * - 服务端渲染时输出最终值，禁用 JS 或爬虫看到的是真实数字而非 0
 * - 动画通过直接写 DOM textContent 实现，避免逐帧 React 重渲染
 * - prefers-reduced-motion 下不做任何动画，保持最终值
 */
export default function CountUp({
  value,
  duration = 1400,
  decimals = 0,
  separator = true,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      return; // 保持服务端输出的最终值
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);

          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const current =
              progress < 1 ? value * easeOutExpo(progress) : value;
            node.textContent = format(current, decimals, separator);
            if (progress < 1) {
              frame = requestAnimationFrame(tick);
            }
          };
          frame = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value, duration, decimals, separator]);

  return (
    <span ref={ref} className={className}>
      {format(value, decimals, separator)}
    </span>
  );
}
