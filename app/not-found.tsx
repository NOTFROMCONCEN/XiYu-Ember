import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./explore/explore.css";

export const metadata = {
  title: "页面未找到 | 绛洢Jin_ 官方网站",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="explore-page">
        <div className="explore-container">
          <div className="explore-header">
            <h1 className="explore-title">404</h1>
            <p className="explore-subtitle">
              这簇星火还没被点燃 —— 你要找的页面不存在，或已被灰烬掩埋。
            </p>
          </div>

          <div className="cta-section">
            <h2 className="cta-title">回到还在燃烧的地方</h2>
            <p className="cta-text">首页、走进绛洢、关于 —— 灰烬之外仍有星火</p>
            <p style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/" className="cta-btn">
                回到首页
              </Link>
              <Link href="/explore" className="cta-btn" style={{ padding: "16px 32px" }}>
                走进绛洢
              </Link>
              <Link href="/about" className="cta-btn" style={{ padding: "16px 32px" }}>
                关于
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
