import { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { IconQuote } from '../icons/Icons.jsx';
import { RECOMMENDATIONS } from '../../data/recommendations.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Recommendations.module.css';

/**
 * Safety net for the scroll reveal: if `whileInView` never fires for
 * whatever reason (a browser without a working IntersectionObserver, the tab
 * losing focus at the wrong moment, anything), this flips true after a few
 * seconds so the caller can force full visibility another way.
 *
 * This does NOT force visibility by layering an `animate` prop over
 * `whileInView` - measured that directly and it does not work as you'd
 * expect. `whileInView`'s "not currently in view" state is not the same as
 * "inactive", so it keeps holding the hidden variant even once `animate`
 * says otherwise; the element stayed at opacity 0 long past the fallback
 * delay. Forcing it instead applies `styles.forceVisible`, a CSS class with
 * `!important`, which wins the cascade over Framer's inline style
 * regardless of what Framer's engine is doing internally - a plain style
 * recalculation, not dependent on animation frames actually running.
 */
function useRevealFallback(delay = 2500) {
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setForced(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return forced;
}

/**
 * A `quote` entry is either a plain paragraph string, or a labelled list
 * (Ahmed's five qualities). Index is a safe key here since these arrays are
 * static content, never reordered or mutated at runtime.
 */
function QuoteBody({ paragraphs }) {
  return paragraphs.map((paragraph, index) => {
    if (typeof paragraph === 'string') {
      return <p key={index}>{paragraph}</p>;
    }

    return (
      <ul key={index} className={styles.qualitiesList}>
        {paragraph.items.map((quality) => (
          <li key={quality.label}>
            <strong>{quality.label}</strong> {quality.text}
          </li>
        ))}
      </ul>
    );
  });
}

function RecommendationCard({ item, forceVisible }) {
  const [isOpen, setIsOpen] = useState(false);
  const bodyId = useId();
  const isClamped = item.expandable && !isOpen;

  return (
    <motion.figure
      className={`${styles.card} ${forceVisible ? styles.forceVisible : ''}`}
      variants={fadeUp}
    >
      <span className={styles.quoteIcon} aria-hidden="true">
        <IconQuote size={24} />
      </span>

      <blockquote
        id={bodyId}
        className={`${styles.quote} ${isClamped ? styles.quoteClamped : ''}`}
      >
        <QuoteBody paragraphs={item.quote} />
      </blockquote>

      {item.expandable && (
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={bodyId}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Show less' : 'Read more'}
          <svg
            className={styles.chevron}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 9l7 7 7-7" />
          </svg>
        </button>
      )}

      <span className={styles.divider} aria-hidden="true" />

      <figcaption className={styles.attribution}>
        <span className={styles.name}>{item.name}</span>
        {item.roleLines.map((line) => (
          <span
            key={line.text}
            className={line.small ? styles.roleSmall : styles.role}
          >
            {line.text}
          </span>
        ))}
      </figcaption>
    </motion.figure>
  );
}

export default function Recommendations() {
  const forceVisible = useRevealFallback();

  return (
    <section className="section" id="recommendations">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p
            className={`sectionLabel ${forceVisible ? styles.forceVisible : ''}`}
            variants={fadeUp}
          >
            Recommendations
          </motion.p>
          <motion.h2
            className={`sectionTitle ${forceVisible ? styles.forceVisible : ''}`}
            variants={fadeUp}
          >
            In their words
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {RECOMMENDATIONS.map((item) => (
            <RecommendationCard key={item.id} item={item} forceVisible={forceVisible} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
