import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { skills } from "../../data/mock";

const NUMERALS = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌"];

export default function TechniquesSection({ chapter, index }) {
  const groups = Object.values(skills);
  return (
    <Chapter chapter={chapter} index={index}>
      <ul className="tech-grid">
        {groups.map((g, i) => (
          <Panel as="li" key={g.title} tilt={i % 2 ? 0.8 : -0.8} delay={i * 70} className="tech-card">
            <p className="tech-form" aria-hidden="true">
              {NUMERALS[i] ?? i + 1}
            </p>
            <h3 className="tech-title">
              <span className="tech-num">Form {i + 1}</span>
              {g.title}
            </h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </ul>
    </Chapter>
  );
}
