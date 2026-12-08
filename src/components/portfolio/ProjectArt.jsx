import React from "react";

// Hand-authored line-art diagrams, one per project.
//
// Why inline SVG instead of screenshots: a portfolio aimed at developers is read
// in seconds, and a topology sketch communicates *what the system is* faster than
// a UI screenshot does. They also stay crisp, weigh ~2 kB, need no lazy-loading,
// no alt-text guesswork and no image hosting. Everything is stroked with the
// current text colour so both themes work without a second asset set.

const STROKE = "currentColor";

const box = (x, y, w = 54, h = 26) => (
  <rect
    key={`${x}-${y}`}
    x={x}
    y={y}
    width={w}
    height={h}
    fill="none"
    stroke={STROKE}
    strokeWidth="1.2"
  />
);

const label = (x, y, text) => (
  <text
    key={`${x}-${y}-${text}`}
    x={x}
    y={y}
    fill={STROKE}
    fontSize="6"
    fontFamily="'JetBrains Mono', ui-monospace, monospace"
    letterSpacing="0.4"
    textAnchor="middle"
  >
    {text}
  </text>
);

const line = (x1, y1, x2, y2, dashed = false) => (
  <line
    key={`${x1}-${y1}-${x2}-${y2}`}
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={STROKE}
    strokeWidth="1"
    strokeDasharray={dashed ? "2 3" : undefined}
    opacity={dashed ? 0.5 : 1}
  />
);

const diagrams = {
  // WhatsApp bot: webhook -> state machine -> DB, with the admin dashboard reading the same store.
  whatsapp: [
    line(78, 30, 116, 30),
    line(78, 44, 116, 56),
    line(170, 30, 208, 30),
    line(170, 56, 196, 56),
    line(196, 56, 196, 44),
    line(196, 44, 208, 44),
    box(24, 22, 54, 16),
    label(51, 33, "WHATSAPP"),
    box(116, 22, 54, 16),
    label(143, 33, "WEBHOOK"),
    box(116, 48, 54, 16),
    label(143, 59, "STATE"),
    box(208, 22, 54, 16),
    label(235, 33, "MONGO"),
    box(208, 36, 54, 16),
    label(235, 47, "PANEL"),
  ],
  // TickSync: client -> API -> two stores, with the websocket fan-out above.
  ticksync: [
    line(78, 44, 116, 44),
    line(170, 44, 208, 30),
    line(170, 44, 208, 58),
    line(143, 64, 143, 90),
    line(235, 30, 235, 90),
    line(143, 90, 235, 90, true),
    box(24, 36, 54, 16),
    label(51, 47, "CLIENT"),
    box(116, 36, 54, 16),
    label(143, 47, ".NET API"),
    box(208, 22, 54, 16),
    label(235, 33, "SQL"),
    box(208, 50, 54, 16),
    label(235, 61, "RAZORPAY"),
    label(189, 84, "WS LOCK"),
  ],
  // Device monitoring: telemetry in, fan-out out to the topology view.
  device: [
    line(30, 30, 58, 30),
    line(30, 46, 58, 46),
    line(30, 62, 58, 62),
    line(112, 46, 140, 46),
    line(140, 46, 140, 30),
    line(140, 46, 140, 62),
    line(194, 30, 222, 30),
    box(58, 22, 54, 16),
    label(85, 33, "MESH"),
    box(58, 54, 54, 16),
    label(85, 65, "POLLER"),
    box(140, 22, 54, 16),
    label(167, 33, "GRAPHQL"),
    box(140, 54, 54, 16),
    label(167, 65, "WS HUB"),
    box(222, 22, 54, 16),
    label(249, 33, "GOJS"),
    box(222, 54, 54, 16),
    label(249, 65, "ALARMS"),
  ],
  // eShop: services on a broker bus.
  eshop: [
    line(24, 92, 276, 92),
    line(51, 92, 51, 66),
    line(115, 92, 115, 66),
    line(179, 92, 179, 66),
    line(243, 92, 243, 66),
    box(24, 50, 54, 16),
    label(51, 61, "CATALOG"),
    box(88, 50, 54, 16),
    label(115, 61, "BASKET"),
    box(152, 50, 54, 16),
    label(179, 61, "ORDER"),
    box(216, 50, 54, 16),
    label(243, 61, "PAYMENT"),
    label(150, 88, "RABBITMQ"),
  ],
};

/**
 * Decorative system-topology sketch for a project card.
 *
 * Marked aria-hidden because the card's heading and description already carry the
 * meaning; the diagram is a scanning aid for sighted users, not content.
 */
const ProjectArt = ({ name, className = "" }) => {
  const nodes = diagrams[name];
  if (!nodes) return null;

  return (
    <svg
      viewBox="0 0 300 108"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      className={`w-full h-auto text-brand-accent/45 group-hover:text-brand-accent/75 transition-colors duration-300 ${className}`}
    >
      {nodes}
    </svg>
  );
};

export default ProjectArt;
