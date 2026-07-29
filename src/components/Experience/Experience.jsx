import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/experience.js';
import { drawRail, fadeLeft, fadeUp, popIn, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Experience.module.css';

/**
 * Each piece carries its own whileInView rather than the whole company block
 * sharing one. A single trigger on the <li> put the last role at the end of a
 * long stagger chain, and because `once: false` re-hides an element once it
 * leaves the viewport, a block taller than the screen could fade itself out
 * while the reader was still scrolling through it.
 */
export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p className="sectionLabel" variants={fadeUp}>
            Experience
          </motion.p>
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            Where I have worked
          </motion.h2>
        </motion.div>

        <ol className={styles.timeline}>
          {EXPERIENCE.map((entry) => (
            <li key={entry.company} className={styles.company}>
              {/* The rail draws downward, then the marker pops in. */}
              <motion.span
                className={styles.rail}
                aria-hidden="true"
                variants={drawRail}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0 }}
              />
              <motion.span
                className={styles.marker}
                aria-hidden="true"
                variants={popIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0 }}
              />

              <motion.h3
                className={styles.companyName}
                variants={fadeLeft}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
              >
                {entry.company}
              </motion.h3>

              {entry.note && (
                <motion.p
                  className={styles.companyNote}
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  {entry.note}
                </motion.p>
              )}

              <div className={styles.roles}>
                {entry.roles.map((role) => (
                  <motion.div
                    key={role.title + role.period}
                    className={styles.role}
                    variants={fadeLeft}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                  >
                    <div className={styles.roleHead}>
                      <h4 className={styles.roleTitle}>{role.title}</h4>
                      <span className={styles.period}>{role.period}</span>
                    </div>
                    <ul className={styles.bullets}>
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
