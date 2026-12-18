import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { projects } from "../../data/mock";

export default function BattlesSection({ chapter, index }) {
  return (
    <Chapter chapter={chapter} index={index}>
      <div className="battles">
        {projects.map((p, i) => (
          <Panel
            as="article"
            key={p.title}
            tone={i === 0 ? "ink" : "paper"}
            tilt={[-1, 0.7, -0.4, 1][i % 4]}
            delay={i * 80}
            className={`battle ${i === 0 ? "battle--feature" : ""}`}
          >
            <p className="battle-no" aria-hidden="true">
              #{String(i + 1).padStart(2, "0")}
            </p>
            <header>
              <p className="battle-year">{p.year}</p>
              <h3 className="battle-title">{p.title}</h3>
            </header>

            {p.metrics?.length > 0 && (
              <dl className="battle-metrics">
                {p.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {p.descriptions.map((d) => (
              <p key={d} className="battle-desc">
                {d}
              </p>
            ))}

            <ul className="chips chips--small" aria-label="Tech used">
              {p.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>

            <p className="battle-links">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  {p.frontend ? "Backend code" : "Source code"} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> for {p.title} (opens in new tab)</span>
                </a>
              )}
              {p.frontend && (
                <a href={p.frontend} target="_blank" rel="noopener noreferrer">
                  Frontend code <span aria-hidden="true">↗</span>
                  <span className="sr-only"> for {p.title} (opens in new tab)</span>
                </a>
              )}
            </p>
          </Panel>
        ))}
      </div>
    </Chapter>
  );
}
