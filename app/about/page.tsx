import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import Reveal from "@/components/Reveal";
import { BILIBILI_URL, DOUYIN_URL, QQ_GROUP } from "@/lib/constants";
import "../explore/explore.css";

export const metadata: Metadata = {
  title: "关于绛洢 | 绛洢Jin_ 官方网站",
  description:
    "「绛洢Jin_」—— SpRing 所属的混沌养成系虚拟主播。于尘世灰烬中诞生，相信欢愉是唯一不灭的星火。",
};

const facts = [
  { label: "所属社团", value: "SpRing" },
  { label: "属性", value: "混沌养成系" },
  { label: "粉丝群", value: QQ_GROUP },
  { label: "主阵地", value: "B站 @绛洢Jin_" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="explore-page">
        <div className="explore-container">
          <div className="explore-header">
            <h1 className="explore-title">关于绛洢</h1>
            <p className="explore-subtitle">
              于尘世灰烬中诞生的一簇星火。混沌养成系，SpRing 所属。
            </p>
          </div>

          <div className="explore-sections">
            <Reveal from="up">
              <div className="explore-card">
                <div className="card-header">
                  <div className="card-icon">
                    <i className="fas fa-fire"></i>
                  </div>
                  <h2 className="card-title">「于尘世灰烬中，欢愉是唯一不灭的星火。」</h2>
                </div>
                <div className="card-text">
                  <p>
                    「绛洢 Jin_」是 SpRing 社团所属的混沌养成系虚拟主播。
                    名字取自「绛」与「洢」——绛是余烬未熄的深红，洢是水与土之间的沉静。
                    两者合在一起，像是灰烬里落下的一滴水。
                  </p>
                  <p>
                    她相信欢愉不必依附于任何宏大的意义，它本身就是意义。
                    于是她唱歌、跳舞、聊天、直播，在每一次回应里把「开发属性的更多可能」
                    变成一件具体的小事——而这些小事汇聚起来，就是星火同行者看到的全部。
                  </p>
                  <ul className="feature-list">
                    <li>混沌养成系 · SpRing 社团所属</li>
                    <li>会永远努力开发「属性」的更多可能</li>
                    <li>直播回放、切片与歌切持续更新</li>
                    <li>粉丝群 {QQ_GROUP} 欢迎新星火加入</li>
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal from="up" delay={120}>
              <div className="explore-card">
                <div className="card-header">
                  <div className="card-icon">
                    <i className="fas fa-circle-info"></i>
                  </div>
                  <h2 className="card-title">基本资料</h2>
                </div>
                <div className="card-text">
                  <ul className="feature-list">
                    {facts.map((f) => (
                      <li key={f.label}>
                        {f.label}：{f.value}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal from="up">
            <div className="cta-section">
              <h2 className="cta-title">想更近一点？</h2>
              <p className="cta-text">
                前往 B 站关注绛洢Jin_，或加入粉丝群 —— 灰烬里的每一簇星火都算数
              </p>
              <a href={BILIBILI_URL} target="_blank" rel="noopener noreferrer" className="cta-btn">
                前往 B 站关注
              </a>
              <CursorGlow className="cta-glow-wrap">
                <p style={{ marginTop: "16px" }}>
                  <a href={DOUYIN_URL} className="cta-btn" style={{ padding: "10px 28px", fontSize: "0.95em" }}>
                    抖音主页
                  </a>
                </p>
              </CursorGlow>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
