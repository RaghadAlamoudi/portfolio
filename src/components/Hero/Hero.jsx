import { motion } from 'framer-motion';
import HeroMark from './HeroMark.jsx';
import { IconArrowRight, IconDownload } from '../icons/Icons.jsx';
import { PROFILE } from '../../data/profile.js';
import { fadeUp, heroStagger, heroWord } from '../../motion/variants.js';
import styles from './Hero.module.css';

/**
 * The name is the kinetic headline: each word rises into place, word by word.
 * It runs on `animate` rather than `whileInView` because the hero is already
 * in view at load, and it plays exactly once.
 */
const NAME_WORDS = [
  { text: 'Raghad', emphasis: false },
  { text: 'Alamoudi', emphasis: true },
];

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <motion.div
        className={`container ${styles.grid}`}
        variants={heroStagger}
        initial="hidden"
        animate="visible"
      >
        <div className={styles.copy}>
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
            {/* TODO: drop the CV PDF into /public as Raghad-Alamoudi-CV.pdf.
                Until then this link 404s, so it is the one thing to wire up
                before sharing the site. */}
            <a className="btn btnGhost" href="/Raghad-Alamoudi-CV.pdf" download>
              <IconDownload size={15} />
              Download CV
            </a>
            <a className="btn btnPrimary" href="#contact">
              Get in Touch
              <IconArrowRight size={15} />
            </a>
          </motion.div>
        </div>

        <motion.div className={styles.markWrap} variants={fadeUp}>
          <HeroMark />
        </motion.div>
      </motion.div>
    </section>
  );
}
