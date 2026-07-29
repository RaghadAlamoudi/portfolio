import { motion } from 'framer-motion';
import { IconSeal } from '../icons/Icons.jsx';
import { CERTIFICATIONS } from '../../data/certifications.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Certifications.module.css';

export default function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p className="sectionLabel" variants={fadeUp}>
            Certifications
          </motion.p>
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            Credentials
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {CERTIFICATIONS.map((certification) => (
            <motion.article
              key={certification.name}
              className={styles.card}
              variants={fadeUp}
            >
              <span className={styles.year}>
                <IconSeal size={14} />
                {certification.year}
              </span>
              <h3 className={styles.name}>{certification.name}</h3>
              <p className={styles.issuer}>{certification.issuer}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
