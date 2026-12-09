import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import Reveal from "@/components/Reveal";
import { BILIBILI_URL } from "@/lib/constants";
import "./explore.css";

export const metadata: Metadata = {
  title: "走进绛洢 | 绛洢Jin_ 官方网站",
  description:
    "从星火燃起的地方踏入，发现「绛洢Jin_」的完整世界——档案、影像、直播之约与棉花糖互动空间。",
};

const exploreItems = [
  {
    icon: "fa-user",
    title: "绛洢档案",
    desc: "认识「绛洢Jin_」—— SpRing 所属的混沌养成系虚拟主播。于尘世灰烬中诞生，相信欢愉是唯一不灭的星火，会永远努力开发属性的更多可能。",
    features: [
      "混沌养成系的成长记录",
      "SpRing 社团所属",
      "「开发属性的更多可能」的持续挑战",
      "一个会永远努力的 Jin",
    ],
  },
  {
    icon: "fa-film",
    title: "烬火碎片",
    desc: "散落在 B 站的珍贵影像，捕捉绛洢的每一个欢愉瞬间。直播回放、精彩切片与歌切，每一片碎片都是不灭星火的证明。",
    features: [
      "直播回放与精彩切片",
      "歌切与名场面集锦",
      "混沌属性的名场面现场收藏",
      "新人快来补课指南",
    ],
  },
  {
    icon: "fa-calendar-alt",
    title: "星火之约",
    desc: "锁定绛洢的直播日程，预约开播提醒，不错过任何一场灰烬中的欢愉聚会。关注 B 站账号即可接收动态推送。",
    features: [
      "B站直播预约提醒",
      "动态更新实时推送",
      "粉丝群 1053630553 内通知",
      "重要纪念日活动预告",
    ],
  },
  {
    icon: "fa-candy-cane",
    title: "棉花糖",
    desc: "甜蜜的互动空间，在这里向绛洢分享你的想法和感受，与其他星火伙伴建立温暖的连接，一起在灰烬中取暖。",
    features: [
      "棉花糖投稿与读信",
      "粉丝群交流互动",
      "二创作品征集展示",
      "温暖的星火社区氛围",
    ],
  },
];

export default function ExplorePage() {
  return (
    <>
      <Header />
      <main className="explore-page">
        <div className="explore-container">
          <div className="explore-header">
            <Reveal from="up">
              <h1 className="explore-title">走进绛洢</h1>
              <p className="explore-subtitle">
                从星火燃起的地方踏入，发现「绛洢Jin_」的完整世界。档案、影像、之约与棉花糖，都在这里等你。
              </p>
            </Reveal>
          </div>

          <div className="explore-sections">
            {exploreItems.map((item, i) => (
              <Reveal key={item.title} from="up" delay={i * 90}>
                <div className="explore-card">
                  <div className="card-header">
                    <div className="card-icon">
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <h2 className="card-title">{item.title}</h2>
                  </div>
                  <div className="card-text">
                    <p>{item.desc}</p>
                    <ul className="feature-list">
                      {item.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal from="up">
            <div className="cta-section">
              <h2 className="cta-title">准备好点亮你的星火了吗？</h2>
              <p className="cta-text">
                于尘世灰烬中，欢愉是唯一不灭的星火 —— 立即前往 B 站关注绛洢Jin_
              </p>
              <CursorGlow className="cta-glow-wrap">
                <a href={BILIBILI_URL} target="_blank" rel="noopener noreferrer" className="cta-btn">
                  前往 B 站关注
                </a>
              </CursorGlow>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
