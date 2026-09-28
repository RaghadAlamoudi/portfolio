/**
 * Hand-written inline SVG icons. No icon library.
 *
 * Everything is stroke-based on a 24x24 grid and draws with `currentColor`,
 * so an icon picks up whatever color its container sets and works in both
 * themes with no per-mode overrides. The two brand marks (LinkedIn, GitHub)
 * are the exception and use fills, since their glyphs are not line shapes.
 */

function Line({ size = 16, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

/* ---------- "What I bring" ---------- */

export const IconLayers = (props) => (
  <Line {...props}>
    <path d="M12 3l8 4-8 4-8-4 8-4z" />
    <path d="M4 12l8 4 8-4" />
    <path d="M4 17l8 4 8-4" />
  </Line>
);

export const IconShieldCheck = (props) => (
  <Line {...props}>
    <path d="M12 3l7 3v5.5c0 4.3-3 7.7-7 9.5-4-1.8-7-5.2-7-9.5V6l7-3z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </Line>
);

export const IconChat = (props) => (
  <Line {...props}>
    <path d="M4 5h16v10H10l-6 4V5z" />
    <path d="M8 9h8" />
    <path d="M8 12h5" />
  </Line>
);

export const IconDatabase = (props) => (
  <Line {...props}>
    <path d="M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3z" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
    <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </Line>
);

/* ---------- Certifications ---------- */

export const IconSeal = (props) => (
  <Line {...props}>
    <circle cx="12" cy="9" r="5.5" />
    <path d="M8.5 13.6L7 21l5-2.6L17 21l-1.5-7.4" />
  </Line>
);

/* ---------- Contact ---------- */

export const IconMail = (props) => (
  <Line {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7.5l8.5 6 8.5-6" />
  </Line>
);

/* The standard LinkedIn "in" mark: dotted i on the left, n on the right. */
export const IconLinkedIn = ({ size = 16, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M5.37 3.5a2.37 2.37 0 1 1 0 4.74 2.37 2.37 0 0 1 0-4.74z" />
    <path d="M3.3 9.85h4.15V21H3.3V9.85z" />
    <path d="M10.05 9.85h3.98v1.52h.06c.55-1.05 1.91-2.15 3.93-2.15 4.2 0 4.98 2.77 4.98 6.37V21h-4.15v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4.15V9.85z" />
  </svg>
);

export const IconGitHub = ({ size = 16, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.55 9.55 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0012 2z" />
  </svg>
);

/* ---------- Recommendations ---------- */

/* Filled rather than stroked, like the brand marks above: a pair of thin
   comma hooks reads as "quote" far more clearly filled than outlined at the
   small sizes this renders at. */
export const IconQuote = ({ size = 22, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M9.6 6.4C6.3 7.7 4.3 10.1 4.3 13.1c0 2.2 1.6 3.9 3.6 3.9 1.8 0 3.3-1.4 3.3-3.3 0-1.7-1.2-3.1-2.9-3.3.5-1.6 1.7-2.9 3.2-3.6L9.6 6.4z" />
    <path d="M18.8 6.4c-3.3 1.3-5.3 3.7-5.3 6.7 0 2.2 1.6 3.9 3.6 3.9 1.8 0 3.3-1.4 3.3-3.3 0-1.7-1.2-3.1-2.9-3.3.5-1.6 1.7-2.9 3.2-3.6l-1.9-.4z" />
  </svg>
);

/* Diagonal box-arrow used for outbound links. Duplicated from the inline
   markup ProjectCard renders for its own links (kept untouched there per its
   own file) rather than shared, so nothing about ProjectCard changes here. */
export const IconExternalLink = ({ size = 11, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);

/* ---------- Buttons ---------- */

export const IconDownload = (props) => (
  <Line {...props}>
    <path d="M12 3.5v11" />
    <path d="M7.5 10.5L12 15l4.5-4.5" />
    <path d="M4.5 19.5h15" />
  </Line>
);

export const IconArrowRight = (props) => (
  <Line {...props}>
    <path d="M4.5 12h14" />
    <path d="M13 6.5l5.5 5.5-5.5 5.5" />
  </Line>
);

/* ---------- Tag pills ---------- */

const IconCode = (props) => (
  <Line {...props}>
    <path d="M9 7l-5 5 5 5" />
    <path d="M15 7l5 5-5 5" />
  </Line>
);

const IconTable = (props) => (
  <Line {...props}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17" />
    <path d="M9.5 9.5v10" />
  </Line>
);

const IconChart = (props) => (
  <Line {...props}>
    <path d="M4 20V10" />
    <path d="M10 20V4" />
    <path d="M16 20v-7" />
    <path d="M21 20H3" />
  </Line>
);

const IconBranch = (props) => (
  <Line {...props}>
    <circle cx="6" cy="6" r="2.2" />
    <circle cx="18" cy="6" r="2.2" />
    <circle cx="12" cy="18" r="2.2" />
    <path d="M6 8.2v2.3a2 2 0 002 2h8a2 2 0 002-2V8.2" />
    <path d="M12 12.5v3.3" />
  </Line>
);

const IconWorkflow = (props) => (
  <Line {...props}>
    <rect x="3" y="4" width="6" height="5" rx="1.5" />
    <rect x="15" y="15" width="6" height="5" rx="1.5" />
    <path d="M9 6.5h4a2 2 0 012 2v9" />
  </Line>
);

const IconSparkle = (props) => (
  <Line {...props}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
  </Line>
);

const IconSnowflake = (props) => (
  <Line {...props}>
    <path d="M12 3v18" />
    <path d="M4.2 7.5l15.6 9" />
    <path d="M19.8 7.5l-15.6 9" />
    <path d="M9.5 4.8L12 6.4l2.5-1.6" />
    <path d="M9.5 19.2L12 17.6l2.5 1.6" />
  </Line>
);

const IconArrows = (props) => (
  <Line {...props}>
    <path d="M4 8h13" />
    <path d="M14 5l3 3-3 3" />
    <path d="M20 16H7" />
    <path d="M10 13l-3 3 3 3" />
  </Line>
);

const IconBraces = (props) => (
  <Line {...props}>
    <path d="M9 4c-2 0-2.5 1-2.5 3v2c0 1.5-.8 3-2 3 1.2 0 2 1.5 2 3v2c0 2 .5 3 2.5 3" />
    <path d="M15 4c2 0 2.5 1 2.5 3v2c0 1.5.8 3 2 3-1.2 0-2 1.5-2 3v2c0 2-.5 3-2.5 3" />
  </Line>
);

const IconHash = (props) => (
  <Line {...props}>
    <path d="M9 4L7.5 20" />
    <path d="M16.5 4L15 20" />
    <path d="M4.5 9h15" />
    <path d="M3.8 15h15" />
  </Line>
);

const IconDocument = (props) => (
  <Line {...props}>
    <path d="M13.5 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8.5L13.5 3z" />
    <path d="M13.5 3v5.5H19" />
    <path d="M9 13h6" />
    <path d="M9 16.5h4" />
  </Line>
);

const IconDot = (props) => (
  <Line {...props}>
    <circle cx="12" cy="12" r="5" />
  </Line>
);

/**
 * Maps every tag used in src/data/projects.js onto an icon. Unknown tags fall
 * back to a neutral glyph so a newly added tag still renders consistently.
 */
const TAG_ICONS = {
  SQL: IconDatabase,
  CTEs: IconDatabase,
  'Window Functions': IconDatabase,
  DuckDB: IconDatabase,
  'Data Modeling': IconLayers,
  'dbt Core': IconBranch,
  Snowflake: IconSnowflake,
  Python: IconCode,
  pandas: IconTable,
  Plotly: IconChart,
  'Power BI': IconChart,
  GASTAT: IconDocument,
  n8n: IconWorkflow,
  Automation: IconWorkflow,
  'AI Routing': IconSparkle,
  Slack: IconHash,
  Email: IconMail,
  ETL: IconArrows,
  JSON: IconBraces,
};

export function TagIcon({ tag, size = 13 }) {
  const Icon = TAG_ICONS[tag] ?? IconDot;
  return <Icon size={size} />;
}

/**
 * Resolves the `icon` key set on each entry in src/data/profile.js.
 * Exported as a component rather than a plain map so this module only ever
 * exports components, which is what keeps fast refresh working.
 */
const IMPACT_ICON_MAP = {
  layers: IconLayers,
  shield: IconShieldCheck,
  chat: IconChat,
  stack: IconDatabase,
};

export function ImpactIcon({ name, size = 19 }) {
  const Icon = IMPACT_ICON_MAP[name] ?? IconLayers;
  return <Icon size={size} />;
}
