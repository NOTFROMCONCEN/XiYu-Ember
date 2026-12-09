"use client";

import { useCursorGlow } from "@/lib/useCursorGlow";

interface CursorGlowProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "span";
}

/**
 * 光标高亮区域包装器
 * 内部元素的 CSS 变量 --mx / --my 会跟随光标更新，
 * 由各组件的 ::before 径向渐变消费。
 */
export default function CursorGlow({
  children,
  className = "",
  as: Tag = "div",
}: CursorGlowProps) {
  const { ref, onPointerMove, onPointerLeave } = useCursorGlow();

  return (
    <Tag
      ref={ref as never}
      className={className}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </Tag>
  );
}
