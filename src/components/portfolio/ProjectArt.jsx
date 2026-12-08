import React from "react";

/**
 * Inline architecture diagrams, one per project.
 *
 * Why inline SVG instead of screenshots or a diagramming dependency: a portfolio
 * aimed at developers is read in seconds, and a topology communicates *what the
 * system is* faster than any screenshot. These weigh ~2 kB each, need no host, no
 * lazy-loading and no alt-text guesswork.
 *
 * Coordinates are hand-placed on a 1120 × 210 canvas. Adding a project means adding
 * one entry below, not touching the renderer.
 */

const node = (x, y, w, h, primary = false) => ({
  kind: "node", x, y, w, h, primary,
});
/** Solid = synchronous request. Dashed = event / push channel. */
const link = (x1, y1, x2, y2, dashed = false) => ({
  kind: "link", x1, y1, x2, y2, dashed,
});
const label = (x, y, text, emphasis = false) => ({
  kind: "label", x, y, text, emphasis,
});

const diagrams = {
  // ── TickSync: clients → API holding a seat-lock registry → SQL + Razorpay
  ticksync: {
    aria:
      "TickSync architecture: the Next.js web client and the admin panel both call a .NET 8 API over HTTP. The API holds a native seat-lock registry reached over a persistent WebSocket, and talks to SQL Server through EF Core and to Razorpay for payments. Commits and releases flow back into the registry. Outcome: zero double bookings.",
    parts: [
      node(10, 46, 118, 40),
      label(30, 71, "Next.js web", true),
      node(10, 126, 118, 40),
      label(30, 151, "Admin panel", true),

      link(128, 66, 214, 96),
      link(128, 146, 214, 96),

      node(214, 58, 176, 76, true),
      label(234, 84, ".NET 8 API", true),
      label(234, 104, "Filters · RBAC · JWT"),
      label(234, 120, "EF Core"),

      link(302, 58, 470, 46, true),
      label(330, 16, "WebSocket · persistent"),

      node(470, 46, 150, 44),
      label(490, 66, "Seat-lock registry", true),
      label(490, 81, "native, no polling"),

      link(390, 78, 486, 96),
      node(486, 76, 140, 40),
      label(506, 101, "SQL Server", true),

      link(390, 116, 486, 156),
      node(486, 136, 140, 40),
      label(506, 161, "Razorpay", true),

      link(545, 90, 480, 134, true),
      label(556, 122, "commit / release"),

      node(690, 96, 166, 40),
      label(710, 121, "Zero double-books", true),
      link(626, 96, 690, 116),
      link(670, 96, 690, 116),
    ],
  },

  // ── Device monitoring: telemetry in, GraphQL + WS fan-out, GoJS + alarms out
  device: {
    aria:
      "Device Monitoring architecture: a mesh of devices and a poller feed a GraphQL endpoint and a WebSocket hub. The API exposes live topology data to a GoJS visualisation and raises alarms. Telemetry reaches the dashboard in under 200 milliseconds.",
    parts: [
      label(12, 30, "Probes"),
      link(58, 30, 100, 46),
      link(58, 46, 100, 46),
      link(58, 62, 100, 46),

      node(100, 38, 160, 16),
      label(126, 49, "Device mesh", true),
      node(100, 70, 160, 16),
      label(126, 81, "Poller"),

      link(260, 46, 300, 46, true),
      link(260, 78, 300, 46),

      node(300, 22, 176, 48, true),
      label(320, 42, "GraphQL API", true),
      label(320, 60, "Hot Chocolate"),

      link(476, 34, 540, 34, true),
      node(540, 22, 150, 44),
      label(560, 42, "WS hub", true),
      label(560, 57, "sub-200ms push"),

      link(476, 62, 540, 96),
      node(540, 76, 150, 40),
      label(560, 101, "GoJS canvas", true),

      link(476, 46, 540, 156),
      node(540, 136, 150, 40),
      label(560, 161, "Alarm rules", true),
    ],
  },

  // ── eShop: services on a broker bus
  eshop: {
    aria:
      "eShop Microservices architecture: four independently deployable services — Catalog, Basket, Ordering and Payment — communicate asynchronously over a RabbitMQ bus, with code-first EF Core migrations and Docker Compose orchestration.",
    parts: [
      label(12, 30, "Services"),
      link(10, 92, 1090, 92),
      label(150, 88, "RabbitMQ bus"),

      link(51, 92, 51, 66),
      node(24, 50, 54, 16),
      label(51, 61, "Catalog", true),

      link(115, 92, 115, 66),
      node(88, 50, 54, 16),
      label(115, 61, "Basket", true),

      link(179, 92, 179, 66),
      node(152, 50, 54, 16),
      label(179, 61, "Ordering", true),

      link(243, 92, 243, 66),
      node(216, 50, 54, 16),
      label(243, 61, "Payment", true),

      node(494, 130, 176, 40),
      label(514, 155, "Docker Compose", true),
      link(51, 66, 494, 140, true),
      link(243, 66, 670, 140, true),
    ],
  },

  // ── WhatsApp bot: webhook → state machine → store, admin panel reads the store
  whatsapp: {
    aria:
      "WhatsApp ordering bot architecture: the WhatsApp Cloud API delivers inbound messages to a Node.js webhook, which drives an order state machine. Orders and the menu persist to MongoDB, and a React admin dashboard reads the same store for analytics and CSV export.",
    parts: [
      node(24, 22, 54, 16),
      label(51, 33, "WhatsApp", true),
      link(78, 30, 116, 30),
      link(78, 44, 116, 56),

      node(116, 22, 54, 16),
      label(143, 33, "Webhook", true),
      node(116, 48, 54, 16),
      label(143, 59, "State", true),

      link(170, 30, 208, 30),
      link(170, 56, 196, 56),
      link(196, 56, 196, 44),
      link(196, 44, 208, 44),

      node(208, 22, 54, 16),
      label(235, 33, "MongoDB", true),
      node(208, 36, 54, 16),
      label(235, 47, "Panel", true),
    ],
  },
};

const HAIRLINE = "rgb(244,241,234)";
const MUTED = "rgb(156,151,136)";
const MONO = "'JetBrains Mono', ui-monospace, monospace";

const renderPart = (part, i) => {
  if (part.kind === "node") {
    return (
      <rect
        key={i}
        x={part.x}
        y={part.y}
        width={part.w}
        height={part.h}
        fill="none"
        stroke={HAIRLINE}
        strokeOpacity={part.primary ? 0.9 : 0.42}
        strokeWidth={part.primary ? 1.6 : 1.3}
      />
    );
  }
  if (part.kind === "link") {
    return (
      <line
        key={i}
        x1={part.x1}
        y1={part.y1}
        x2={part.x2}
        y2={part.y2}
        stroke={MUTED}
        strokeWidth="1.1"
        strokeDasharray={part.dashed ? "3 4" : undefined}
        opacity={part.dashed ? 0.75 : 1}
      />
    );
  }
  return (
    <text
      key={i}
      x={part.x}
      y={part.y}
      fill={part.emphasis ? HAIRLINE : MUTED}
      fontFamily={MONO}
      fontSize={part.emphasis ? 11.5 : 9.5}
      fontWeight={part.emphasis ? 600 : 400}
      letterSpacing={part.emphasis ? "0.06em" : "0.13em"}
    >
      {part.text}
    </text>
  );
};

/**
 * System-topology sketch for a project card.
 *
 * Carries an `aria-label` rather than aria-hidden: the diagram conveys real
 * architecture information, so a screen-reader user deserves the same summary a
 * sighted user reads off the picture.
 */
const ProjectArt = ({ name }) => {
  const diagram = diagrams[name];
  if (!diagram) return null;

  return (
    <svg
      viewBox="0 0 1120 210"
      role="img"
      aria-label={diagram.aria}
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-auto opacity-55 transition-opacity duration-enter ease-token group-hover:opacity-90"
    >
      {diagram.parts.map(renderPart)}
    </svg>
  );
};

export default ProjectArt;
