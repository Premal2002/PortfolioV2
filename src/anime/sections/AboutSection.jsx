import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { personalInfo, experience, education } from "../../data/mock";

export default function AboutSection({ chapter, index }) {
  const current = experience.find((e) => e.current) ?? experience[0];
  const degree = education[0];

  const record = [
    { k: "Role", v: current ? `${current.role} @ ${current.company}` : personalInfo.title },
    { k: "Base", v: personalInfo.location },
    degree && { k: "Training", v: `${degree.degree} · ${degree.score}` },
  ].filter(Boolean);

  return (
    <Chapter chapter={chapter} index={index}>
      <div className="about-grid">
        <Panel tilt={-0.6} className="about-story">
          <p className="lead">{personalInfo.summary}</p>
          <p>{personalInfo.summaryExtended}</p>
        </Panel>

        <Panel as="aside" tone="ink" tilt={1.2} delay={120} className="record" aria-label="Quick facts">
          <p className="record-stamp" aria-hidden="true">
            記録
          </p>
          <p className="record-title">Swordsman record</p>
          <p className="record-name">{personalInfo.name}</p>
          <dl className="record-list">
            {record.map((r) => (
              <div key={r.k}>
                <dt>{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </Chapter>
  );
}
