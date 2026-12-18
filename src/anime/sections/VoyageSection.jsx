import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { experience } from "../../data/mock";

export default function VoyageSection({ chapter, index }) {
  return (
    <Chapter chapter={chapter} index={index}>
      <ol className="voyage">
        {experience.map((job, i) => (
          <li key={job.company} className="voyage-item">
            <span className={`voyage-pin ${job.current ? "is-current" : ""}`} aria-hidden="true" />
            <Panel as="article" tilt={i % 2 ? 0.5 : -0.5} delay={i * 100}>
              <header className="voyage-head">
                <p className="voyage-period">
                  {job.period}
                  {job.current && <span className="badge">Current</span>}
                </p>
                <h3 className="voyage-role">{job.role}</h3>
                <p className="voyage-company">{job.company}</p>
              </header>
              <ul className="voyage-points">
                {job.descriptions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="chips chips--small" aria-label="Tech used">
                {job.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
