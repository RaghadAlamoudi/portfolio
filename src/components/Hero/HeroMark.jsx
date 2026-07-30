import { motion } from 'framer-motion';
import styles from './HeroMark.module.css';

/**
 * Abstract line-drawn mark for the hero: a short bar series, a dashed trend
 * line rising across it, and a terminal dot. Every stroke and fill resolves
 * from --accent, so it themes itself.
 *
 * Two kinds of motion here. The baseline and bars use variants, so they ride
 * the hero's reveal and replay whenever the section scrolls back into view.
 * The dashed line and the terminal dot run their own continuous loops, which
 * keeps the mark alive once the entrance has finished.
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

const baselineVariants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const barVariants = {
  hidden: { scaleY: 0, opacity: 0 },
  visible: (index) => ({
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.15 + index * 0.08 },
  }),
};

const endpointVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: 'easeOut', delay: 0.62 } },
};

export default function HeroMark() {
  return (
    <svg
      className={styles.mark}
      viewBox="0 0 224 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <motion.line
        className={styles.baseline}
        x1="12"
        y1={BASELINE}
        x2="212"
        y2={BASELINE}
        variants={baselineVariants}
      />

      {BARS.map((bar, index) => (
        <motion.rect
          key={bar.x}
          className={styles.bar}
          x={bar.x}
          y={BASELINE - bar.height}
          width="24"
          height={bar.height}
          rx="4"
          style={{ fillOpacity: bar.opacity }}
          variants={barVariants}
          custom={index}
        />
      ))}

      {/* Dashes travel along the path, so the trend keeps moving. */}
      <motion.path
        className={styles.trend}
        d="M18 150C64 141 84 100 124 90S184 72 202 56"
        animate={{ strokeDashoffset: [0, -22] }}
        transition={{ duration: 1.9, ease: 'linear', repeat: Infinity }}
      />

      <motion.circle
        className={styles.ring}
        cx="202"
        cy="56"
        r="11"
        variants={endpointVariants}
      />
      <motion.circle
        className={styles.ringPulse}
        cx="202"
        cy="56"
        r="11"
        animate={{ scale: [1, 1.45, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.circle
        className={styles.dot}
        cx="202"
        cy="56"
        r="4.5"
        variants={endpointVariants}
      />
    </svg>
  );
}
