import Chapter from "../components/Chapter";
import Panel from "../components/Panel";
import { personalInfo } from "../../data/mock";

/** Last path segment of a profile URL, for display. */
const handle = (url) => url.replace(/\/+$/, "").split("/").pop();

export default function CrewSection({ chapter, index }) {
  const links = [
    { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: "LinkedIn", value: handle(personalInfo.linkedin), href: personalInfo.linkedin, external: true },
    { label: "GitHub", value: handle(personalInfo.github), href: personalInfo.github, external: true },
    { label: "Resume", value: "Download PDF", href: "/Premal_Kadam_Resume.pdf", external: true },
  ];

  return (
    <Chapter chapter={chapter} index={index} className="chapter--crew">
      <Panel tone="ink" className="crew">
        <p className="crew-lead">
          Have a role, a project or a hard problem worth cutting through? Send me a message.
        </p>
        <ul className="crew-links">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="crew-link"
              >
                <span className="crew-label">{l.label}</span>
                <span className="crew-value">{l.value}</span>
                <span aria-hidden="true" className="crew-arrow">
                  →
                </span>
                {l.external && <span className="sr-only"> (opens in new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </Panel>
    </Chapter>
  );
}
