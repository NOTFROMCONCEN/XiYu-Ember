import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingButton from "@/components/FloatingButton";

// 仅加载拉丁子集的装饰字体（体积小，用于英文标题/数字）
// 中文字体走系统字体栈，避免打包 10MB+ 的中文子集
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "绛洢Jin_ | 于尘世灰烬中，欢愉是唯一不灭的星火",
  description:
    "虚拟主播「绛洢Jin_」官方网站 —— SpRing 所属 · 混沌养成系。于尘世灰烬中，欢愉是唯一不灭的星火。B站 / 抖音 @绛洢Jin_",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={playfair.variable}>
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/images/logo1.PNG" />
        <link rel="apple-touch-icon" href="/images/logo1.PNG" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');setTimeout(function(){document.querySelectorAll('.reveal:not(.is-visible)').forEach(function(el){el.classList.add('is-visible')})},3000);`,
          }}
        />
      </head>
      <body>
        {children}
        {/* 全局悬浮按钮 */}
        <FloatingButton />
      </body>
    </html>
  );
}
