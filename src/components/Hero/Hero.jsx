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
      <div className={`container ${styles.grid}`}>
        {/* Copy and mark reveal as two short chains side by side rather than
            one long one. A single stagger over the whole section swept in the
            mark's internal shapes too, which pushed the buttons and the mark
            to the tail of an ~18 element chain. */}
        <motion.div
          className={styles.copy}
          variants={heroStagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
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

        <motion.div
          className={styles.markWrap}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <HeroMark />
        </motion.div>
      </div>
    </section>
  );
}
