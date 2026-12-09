"use client";

import { useEffect, useRef } from "react";
import BilibiliIcon from "@/components/BilibiliIcon";
import Reveal from "@/components/Reveal";
import { BILIBILI_URL, DOUYIN_URL } from "@/lib/constants";
import { useCursorGlow } from "@/lib/useCursorGlow";

// 火星粒子参数：left(%) / 尺寸(px) / 时长(s) / 延迟(s) / 水平漂移(px)
const particles = [
  { left: 4, size: 5, duration: 11, delay: 0, drift: 60 },
  { left: 11, size: 3, duration: 14, delay: 2.5, drift: -40 },
  { left: 18, size: 6, duration: 10, delay: 5, drift: 80 },
  { left: 26, size: 4, duration: 13, delay: 1.2, drift: -70 },
  { left: 33, size: 5, duration: 12, delay: 7, drift: 50 },
  { left: 41, size: 3, duration: 15, delay: 3.8, drift: -30 },
  { left: 48, size: 7, duration: 9.5, delay: 0.8, drift: 90 },
  { left: 56, size: 4, duration: 12.5, delay: 6.2, drift: -55 },
  { left: 63, size: 5, duration: 10.5, delay: 2, drift: 65 },
  { left: 71, size: 3, duration: 14.5, delay: 8.5, drift: -45 },
  { left: 79, size: 6, duration: 11, delay: 4.4, drift: 75 },
  { left: 86, size: 4, duration: 13.5, delay: 9.6, drift: -60 },
  { left: 93, size: 5, duration: 12, delay: 1.6, drift: 55 },
  { left: 97, size: 3, duration: 15, delay: 5.5, drift: -35 },
];

export default function Hero() {
  const { ref: glowRef, onPointerMove, onPointerLeave } = useCursorGlow();
  const particlesRef = useRef<HTMLDivElement | null>(null);

  // 粒子层视差：随光标做小幅整体偏移
  useEffect(() => {
    const layer = particlesRef.current;
    if (!layer) return;

    if (
      typeof window.matchMedia === "function" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !window.matchMedia("(hover: hover)").matches)
    ) {
      return;
    }

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        layer.style.setProperty("--px", `${(-x * 16).toFixed(2)}px`);
        layer.style.setProperty("--py", `${(-y * 10).toFixed(2)}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="home" className="hero">
      {/* 漂浮火星 */}
      <div className="ember-particles" aria-hidden="true" ref={particlesRef}>
        {particles.map((p, i) => (
          <span
            key={i}
            className="ember-particle"
            style={
              {
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                "--drift": `${p.drift}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <Reveal from="scale" className="hero-title-wrap">
        <h1 className="dream-title">绛洢 Jin_</h1>
      </Reveal>
      <Reveal from="up" delay={140}>
        <p className="subtitle">
          <span className="quote">「于尘世灰烬中，欢愉是唯一不灭的星火。」</span>
          <span className="tagline">混沌养成系 VUP · SpRing 所属</span>
        </p>
      </Reveal>

      <Reveal from="up" delay={280} className="hero-actions-wrap">
        <div
          className="hero-actions"
          ref={glowRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <a
            href={BILIBILI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="dream-btn"
          >
            <BilibiliIcon /> B站主页 · 点燃星火
          </a>
          <a href={DOUYIN_URL} className="dream-btn ghost">
            <i className="fab fa-tiktok"></i> 抖音
          </a>
        </div>
      </Reveal>

      {/* 左下角社交按钮 */}
      <div className="social-float-left">
        <a
          href={DOUYIN_URL}
          className="social-float-btn douyin"
          title="抖音"
        >
          <i className="fab fa-tiktok"></i>
        </a>
        <a
          href={BILIBILI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-float-btn bilibili"
          title="B站"
        >
          <BilibiliIcon size="20px" />
        </a>
      </div>
    </section>
  );
}
