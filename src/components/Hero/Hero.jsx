import { motion } from 'framer-motion';
import HeroMark from './HeroMark.jsx';
import { IconArrowRight, IconDownload } from '../icons/Icons.jsx';
import { PROFILE } from '../../data/profile.js';
import { fadeUp, heroStagger, heroWord, viewportConfig } from '../../motion/variants.js';
import styles from './Hero.module.css';

/**
 * The name is the kinetic headline: each word rises into place, word by word.
 * The section reveals on `whileInView` with `once: false`, same as every other
 * section, so it plays on load (it starts in view) and replays whenever you
 * scroll back up to it.
 */
const NAME_WORDS = [
  { text: 'Raghad', emphasis: false },
  { text: 'Alamoudi', emphasis: true },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* The scroll trigger lives here, on the outer grid, rather than on
          .copy below. .copy gets `display: contents` on mobile so its
          children can be reordered alongside the mark (see the mobile media
          query in Hero.module.css). An element with `display: contents`
          generates no box, and IntersectionObserver can never report a
          boxless element as intersecting - so a `whileInView` trigger placed
          on .copy itself would never fire on mobile, leaving the whole text
          column stuck at opacity 0. The outer grid always keeps a real box,
          so the trigger stays reliable regardless of what happens to .copy. */}
      <motion.div
        className={`container ${styles.grid}`}
        variants={heroStagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {/* .copy only relays the variant state via `variants` (no trigger of
            its own) and orchestrates its own children's stagger. */}
        <motion.div className={styles.copy} variants={heroStagger}>
          <motion.h1 className={styles.name} variants={heroStagger}>
            {NAME_WORDS.map((word) => (
              <motion.span
                key={word.text}
                className={word.emphasis ? styles.wordAccent : undefined}
                variants={heroWord}
              >
                {word.text}
              </motion.span>
            ))}
          </motion.h1>

          {/* Short accent bar under the name only. */}
          <motion.span className={styles.underline} variants={fadeUp} aria-hidden="true" />

          <motion.p className={styles.title} variants={fadeUp}>
            {PROFILE.title}
          </motion.p>

          <motion.p className={styles.subtitle} variants={fadeUp}>
            {PROFILE.subtitle}
          </motion.p>

          <motion.p className={styles.description} variants={fadeUp}>
            {PROFILE.heroDescription}
          </motion.p>

          <motion.div className={styles.actions} variants={fadeUp}>
            {/* Served from public/Raghad-Alamoudi-CV.pdf. To swap in a newer
                CV, replace that file and keep the name. */}
            <a className="btn btnGhost" href="/Raghad-Alamoudi-CV.pdf" download>
              <IconDownload size={15} />
              Download CV
            </a>
            <a className="btn btnPrimary" href="#contact">
              Get in Touch
              <IconArrowRight size={15} />
            </a>
          </motion.div>
        </motion.div>

        {/* Kept as its own independent trigger, unchanged: HeroMark has its
            own internal chain of animated shapes, and folding it into the
            outer grid's single stagger would push those shapes (and this
            wrapper) to the tail of one long chain again. */}
        <motion.div
          className={styles.markWrap}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <HeroMark />
        </motion.div>
      </motion.div>
    </section>
  );
}
