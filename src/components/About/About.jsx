import { motion } from 'framer-motion';
import { IconGitHub, IconLinkedIn, ImpactIcon } from '../icons/Icons.jsx';
import { IMPACT, PROFILE } from '../../data/profile.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './About.module.css';

/**
 * Triggers are scoped to compact clusters rather than one wrapper around the
 * whole section. With `once: false`, a wrapper taller than the viewport can
 * drop back to hidden while the reader is still inside it.
 */
export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            About
          </motion.h2>

          <motion.p className={styles.body} variants={fadeUp}>
            {PROFILE.about}
          </motion.p>

          <motion.div className={styles.links} variants={fadeUp}>
            <a
              className={styles.link}
              href={PROFILE.github.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.linkIcon} aria-hidden="true">
                <IconGitHub size={17} />
              </span>
              <span className={styles.linkText}>
                <span className={styles.linkLabel}>GitHub</span>
                <span className={styles.linkValue}>{PROFILE.github.label}</span>
              </span>
            </a>
            <a
              className={styles.link}
              href={PROFILE.linkedin.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.linkIcon} aria-hidden="true">
                <IconLinkedIn size={17} />
              </span>
              <span className={styles.linkText}>
                <span className={styles.linkLabel}>LinkedIn</span>
                <span className={styles.linkValue}>{PROFILE.linkedin.label}</span>
              </span>
            </a>
          </motion.div>
        </motion.div>

        <motion.h3
          className={styles.impactHeading}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          What I bring
        </motion.h3>

        <motion.ul
          className={styles.impactGrid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {IMPACT.map((item, index) => (
            <motion.li key={item.label} className={styles.impactItem} variants={fadeUp}>
              <div className={styles.impactTop}>
                <span className={styles.impactIcon} aria-hidden="true">
                  <ImpactIcon name={item.icon} />
                </span>
                <span className={styles.impactIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className={styles.impactText}>
                <strong className={styles.impactLabel}>{item.label}:</strong> {item.text}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
