import styles from './HeroMark.module.css';

/**
 * Abstract line-drawn mark for the hero: a short bar series, a dashed trend
 * line rising across it, and a terminal dot. Every stroke and fill resolves
 * from --accent, so it themes itself.
 *
 * Decorative only, so it is hidden from assistive tech.
 */
const BARS = [
  { x: 20, height: 56, opacity: 0.1 },
  { x: 60, height: 92, opacity: 0.18 },
  { x: 100, height: 44, opacity: 0.12 },
  { x: 140, height: 124, opacity: 0.28 },
  { x: 180, height: 78, opacity: 0.16 },
];

const BASELINE = 176;

export default function HeroMark() {
  return (
    <svg
      className={styles.mark}
      viewBox="0 0 224 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <line className={styles.baseline} x1="12" y1={BASELINE} x2="212" y2={BASELINE} />

      {BARS.map((bar) => (
        <rect
          key={bar.x}
          className={styles.bar}
          x={bar.x}
          y={BASELINE - bar.height}
          width="24"
          height={bar.height}
          rx="4"
          style={{ fillOpacity: bar.opacity }}
        />
      ))}

      <path
        className={styles.trend}
        d="M18 150C64 141 84 100 124 90S184 72 202 56"
      />

      <circle className={styles.ring} cx="202" cy="56" r="11" />
      <circle className={styles.dot} cx="202" cy="56" r="4.5" />
    </svg>
  );
}
