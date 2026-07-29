/* ==================================================================
   RECOMMENDATIONS SECTION - ready to switch on, not live yet.

   To enable:
     1. Fill the RECOMMENDATIONS array in src/data/recommendations.js.
     2. In src/App.jsx, uncomment the import and the <Recommendations />
        tag (it sits between <Certifications /> and <Contact />).
     3. Add { id: 'recommendations', label: 'Recommendations' } to
        NAV_LINKS in src/data/navLinks.js.

   The markup below already matches the card styling and the Framer Motion
   reveal pattern used by the rest of the site, so nothing here should need
   rewriting.
   ================================================================== */

import { motion } from 'framer-motion';
import { RECOMMENDATIONS } from '../../data/recommendations.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Recommendations.module.css';

export default function Recommendations() {
  // Renders nothing until there is at least one quote to show.
  if (RECOMMENDATIONS.length === 0) return null;

  return (
    <section className="section" id="recommendations">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p className="sectionLabel" variants={fadeUp}>
            Recommendations
          </motion.p>
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            What people say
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
            <motion.figure key={item.name} className={styles.card} variants={fadeUp}>
              <blockquote className={styles.quote}>{item.quote}</blockquote>
              <figcaption className={styles.attribution}>
                <span className={styles.name}>{item.name}</span>
                <span className={styles.role}>
                  {item.role}
                  {item.company ? `, ${item.company}` : ''}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
