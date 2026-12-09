// 内联 Bilibili 图标（Font Awesome Free 不含 bilibili）
// viewBox 来自 bilibili 官方 logo 轮廓的简化版本
export default function BilibiliIcon({
  size = "1em",
  className,
}: {
  size?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ verticalAlign: "-0.125em" }}
    >
      {/* 电视机框 */}
      <path d="M17.813 4.653l.854-1.604a.72.72 0 0 0-1.272-.677l-.86 1.616a10.7 10.7 0 0 0-2.724-.354h-1.62a10.7 10.7 0 0 0-2.723.354l-.86-1.616a.72.72 0 0 0-1.272.677l.854 1.604C4.338 6.127 2.4 8.28 2.4 10.72v5.6c0 2.87 2.62 5.2 5.854 5.2h7.492c3.234 0 5.854-2.33 5.854-5.2v-5.6c0-2.44-1.938-4.593-4.787-6.067zM7.08 13.92a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88zm9.84 0a1.44 1.44 0 1 1 0-2.88 1.44 1.44 0 0 1 0 2.88z" />
    </svg>
  );
}
