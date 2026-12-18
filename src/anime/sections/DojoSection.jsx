import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { education, certifications } from "../../data/mock";

export default function DojoSection({ chapter, index }) {
  return (
    <Chapter chapter={chapter} index={index}>
      <div className="dojo">
        <Panel as="div" tone="ink" tilt={-0.8} className="dojo-edu">
          <h3 className="dojo-h">Education</h3>
          <ul className="dojo-list">
            {education.map((e) => (
              <li key={e.institution}>
                <p className="dojo-name">{e.degree}</p>
                <p className="dojo-meta">
                  {e.institution} · {e.period} · {e.score}
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel as="div" tilt={0.6} delay={120} className="dojo-certs">
          <h3 className="dojo-h">Certifications</h3>
          <ul className="dojo-list">
            {certifications.map((c) => (
              <li key={c.name}>
                <p className="dojo-name">
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noopener noreferrer">
                      {c.name} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in new tab)</span>
                    </a>
                  ) : (
                    c.name
                  )}
                </p>
                <p className="dojo-meta">
                  {c.issuer} · {c.date}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Chapter>
  );
}
