import Link from "next/link";
import BilibiliIcon from "@/components/BilibiliIcon";
import { BILIBILI_URL, DOUYIN_URL, DANGANLIB_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="social-icons">
        <a
          href={BILIBILI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          title="B站 · 绛洢Jin_"
        >
          <BilibiliIcon />
        </a>
        <a href={DOUYIN_URL} className="social-icon" title="抖音 · 绛洢Jin_">
          <i className="fab fa-tiktok"></i>
        </a>
        <a href="#" className="social-icon" title="粉丝群 1053630553">
          <i className="fab fa-qq"></i>
        </a>
      </div>
      <div className="footer-links">
        <Link href="/">首页</Link>
        <Link href="/explore">走进绛洢</Link>
        <Link href="/about">关于</Link>
        <a href={DANGANLIB_URL}>档案馆</a>
      </div>
      <p className="copyright">
        © 2026 绛洢Jin_ · SpRing <span className="motto">｜ 于尘世灰烬中，欢愉是唯一不灭的星火</span>
      </p>
      <p className="copyright" style={{ marginTop: "0.4rem", fontSize: "0.85em", opacity: 0.78 }}>
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "inherit", textDecoration: "none" }}
        >
          鲁ICP备19054621号
        </a>
      </p>
    </footer>
  );
}
