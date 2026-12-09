import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

const honorData = [
  { value: 1771, label: "位星火同行者", desc: "B站粉丝，与绛洢一同燃烧" },
  { value: 6101, label: "次欢愉的点亮", desc: "每一赞都是不灭的星火" },
  { value: 23, label: "个烬火碎片", desc: "投稿作品持续更新中" },
  { value: null, label: "所属社团", desc: "混沌养成系 · 开发属性更多可能", text: "SpRing" },
];

export default function Honor() {
  return (
    <section id="honor" className="honor-section">
      <div className="honor-container">
        <Reveal from="up">
          <h2 className="honor-title">烬火印记</h2>
          <p className="honor-subtitle">
            于尘世灰烬中，每一簇星火都是与你共处的证明
          </p>
        </Reveal>

        <div className="honor-grid">
          {honorData.map((item, i) => (
            <Reveal key={item.label} from="up" delay={i * 90}>
              <div className="honor-card">
                <div className="honor-number">
                  {item.value !== null ? (
                    <CountUp value={item.value} />
                  ) : (
                    item.text
                  )}
                </div>
                <div className="honor-label">{item.label}</div>
                <div className="honor-desc">{item.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
