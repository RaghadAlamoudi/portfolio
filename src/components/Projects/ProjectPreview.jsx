import styles from './ProjectPreview.module.css';

/**
 * One hand-built visual per project, drawn in the accent color.
 * No images and no external assets, so both themes stay in sync for free.
 * Purely decorative, hidden from assistive tech.
 */

function Lineage() {
  // dbt style DAG: raw sources into staging models into one mart.
  return (
    <svg className={styles.svg} viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      <path className={styles.edge} d="M68 35C97 35 97 55 126 55" />
      <path className={styles.edge} d="M68 75C97 75 97 55 126 55" />
      <path className={styles.edge} d="M68 75C97 75 97 95 126 95" />
      <path className={styles.edge} d="M68 115C97 115 97 95 126 95" />
      <path className={styles.edge} d="M180 55C208 55 208 75 236 75" />
      <path className={styles.edge} d="M180 95C208 95 208 75 236 75" />

      <rect className={styles.node} x="14" y="22" width="54" height="26" rx="5" />
      <rect className={styles.node} x="14" y="62" width="54" height="26" rx="5" />
      <rect className={styles.node} x="14" y="102" width="54" height="26" rx="5" />
      <text className={styles.label} x="41" y="38" textAnchor="middle">raw</text>
      <text className={styles.label} x="41" y="78" textAnchor="middle">raw</text>
      <text className={styles.label} x="41" y="118" textAnchor="middle">raw</text>

      <rect className={styles.node} x="126" y="42" width="54" height="26" rx="5" />
      <rect className={styles.node} x="126" y="82" width="54" height="26" rx="5" />
      <text className={styles.labelAccent} x="153" y="58" textAnchor="middle">stg</text>
      <text className={styles.labelAccent} x="153" y="98" textAnchor="middle">stg</text>

      <rect className={styles.nodeStrong} x="236" y="62" width="68" height="26" rx="5" />
      <text className={styles.labelOn} x="270" y="78" textAnchor="middle">mart</text>
    </svg>
  );
}

function Bars() {
  // Grouped comparison across four periods.
  const groups = [
    { x: 34, a: 72, b: 46 },
    { x: 104, a: 82, b: 52 },
    { x: 174, a: 63, b: 59 },
    { x: 244, a: 90, b: 41 },
  ];
  const baseline = 126;

  return (
    <svg className={styles.svg} viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      <line className={styles.grid} x1="18" y1="46" x2="302" y2="46" />
      <line className={styles.grid} x1="18" y1="86" x2="302" y2="86" />
      <line className={styles.axis} x1="18" y1={baseline} x2="302" y2={baseline} />

      {groups.map((group) => (
        <g key={group.x}>
          <rect
            className={styles.bar}
            x={group.x}
            y={baseline - group.a}
            width="22"
            height={group.a}
            rx="2"
          />
          <rect
            className={styles.barAlt}
            x={group.x + 26}
            y={baseline - group.b}
            width="22"
            height={group.b}
            rx="2"
          />
        </g>
      ))}

      <rect className={styles.bar} x="18" y="14" width="9" height="9" rx="2" />
      <text className={styles.label} x="32" y="22">nationals</text>
      <rect className={styles.barAlt} x="92" y="14" width="9" height="9" rx="2" />
      <text className={styles.label} x="106" y="22">expatriates</text>
    </svg>
  );
}

function Pipeline() {
  // Nested JSON, transformed in Python, landed in the warehouse.
  return (
    <svg className={styles.svg} viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      <path className={styles.edge} d="M96 75h20" />
      <path className={styles.edge} d="M110 70l7 5-7 5" />
      <path className={styles.edge} d="M204 75h20" />
      <path className={styles.edge} d="M218 70l7 5-7 5" />

      <rect className={styles.node} x="16" y="49" width="80" height="52" rx="7" />
      <text className={styles.labelAccent} x="56" y="72" textAnchor="middle" fontSize="13">
        {'{ }'}
      </text>
      <text className={styles.label} x="56" y="88" textAnchor="middle">json</text>

      <rect className={styles.node} x="124" y="49" width="80" height="52" rx="7" />
      <circle className={styles.dot} cx="146" cy="70" r="2.5" />
      <circle className={styles.dot} cx="156" cy="70" r="2.5" />
      <circle className={styles.dot} cx="166" cy="70" r="2.5" />
      <text className={styles.label} x="164" y="88" textAnchor="middle">transform</text>

      <rect className={styles.nodeStrong} x="232" y="49" width="80" height="52" rx="7" />
      <path
        d="M272 62v26M262 68l20 12M282 68l-20 12"
        stroke="var(--bg)"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />

      <text className={styles.label} x="56" y="122" textAnchor="middle">extract</text>
      <text className={styles.label} x="164" y="122" textAnchor="middle">python</text>
      <text className={styles.label} x="272" y="122" textAnchor="middle">snowflake</text>
    </svg>
  );
}

function Router() {
  // One feedback stream, classified, fanned out to four teams.
  const targets = [
    { y: 29, label: 'product' },
    { y: 63, label: 'cs' },
    { y: 97, label: 'growth' },
    { y: 131, label: 'finance' },
  ];

  return (
    <svg className={styles.svg} viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      {targets.map((target) => (
        <path
          key={target.label}
          className={styles.edge}
          d={`M172 75C202 75 202 ${target.y} 232 ${target.y}`}
        />
      ))}
      <path className={styles.edge} d="M80 75h28" />

      <rect className={styles.node} x="12" y="60" width="68" height="30" rx="6" />
      <text className={styles.label} x="46" y="79" textAnchor="middle">feedback</text>

      <rect className={styles.nodeStrong} x="108" y="60" width="64" height="30" rx="6" />
      <text className={styles.labelOn} x="140" y="79" textAnchor="middle">classify</text>

      {targets.map((target) => (
        <g key={target.label}>
          <rect
            className={styles.node}
            x="232"
            y={target.y - 11}
            width="76"
            height="22"
            rx="5"
          />
          <text className={styles.label} x="270" y={target.y + 3} textAnchor="middle">
            {target.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Dashboard() {
  // KPI row, revenue trend, category breakdown.
  const categories = [
    { y: 66, width: 78 },
    { y: 84, width: 62 },
    { y: 102, width: 44 },
    { y: 120, width: 30 },
  ];

  return (
    <svg className={styles.svg} viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet">
      {[12, 110, 208].map((x) => (
        <g key={x}>
          <rect className={styles.tile} x={x} y="12" width="100" height="34" rx="6" />
          <rect className={styles.bar} x={x + 10} y="21" width="26" height="5" rx="2.5" />
          <rect className={styles.barAlt} x={x + 10} y="32" width="52" height="5" rx="2.5" />
        </g>
      ))}

      <rect className={styles.tile} x="12" y="56" width="180" height="82" rx="6" />
      <path
        className={styles.area}
        d="M26 122L56 106L86 112L116 88L146 96L176 72V128H26Z"
      />
      <path className={styles.line} d="M26 122L56 106L86 112L116 88L146 96L176 72" />
      <circle className={styles.dot} cx="176" cy="72" r="2.8" />

      <rect className={styles.tile} x="200" y="56" width="108" height="82" rx="6" />
      {categories.map((category, index) => (
        <rect
          key={category.y}
          className={index === 0 ? styles.bar : styles.barAlt}
          x="212"
          y={category.y}
          width={category.width}
          height="8"
          rx="4"
        />
      ))}
    </svg>
  );
}

const VARIANTS = {
  lineage: Lineage,
  bars: Bars,
  pipeline: Pipeline,
  router: Router,
  dashboard: Dashboard,
};

export default function ProjectPreview({ variant }) {
  const Visual = VARIANTS[variant];
  if (!Visual) return null;
  return <Visual />;
}
