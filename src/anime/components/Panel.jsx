/**
 * Manga panel: paper card, heavy ink border, halftone corner, slight tilt.
 * `tone="ink"` gives the inverted (black) panel. `as` lets it be an <article>,
 * <li>, etc. so lists stay semantic.
 */
export default function Panel({ as: Tag = "div", tone = "paper", tilt = 0, delay = 0, className = "", children, ...rest }) {
  return (
    <Tag
      className={`panel panel--${tone} ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
