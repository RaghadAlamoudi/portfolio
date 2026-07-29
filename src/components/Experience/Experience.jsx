import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/experience.js';
import { drawRail, fadeLeft, fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Experience.module.css';

/**
 * Flattens the company/role data into a single ordered list of timeline
 * nodes, so every company header and every position sits on one shared rail.
 *
 * `linked` marks a role that connects to another role at the same company.
 * That segment of the rail is drawn in the accent color, which is what makes
 * the Resal promotion read as one progression rather than two separate jobs.
 */
function buildTimeline(experience) {
  const items = [];

  experience.forEach((entry) => {
    items.push({
      kind: 'company',
      key: `company-${entry.company}`,
      company: entry.company,
      note: entry.note,
    });

    entry.roles.forEach((role, roleIndex) => {
      items.push({
        kind: 'role',
        key: `${entry.company}-${role.title}-${role.period}`,
        role,
        linked: roleIndex < entry.roles.length - 1,
      });
    });
  });

  return items;
}

export default function Experience() {
  const items = buildTimeline(EXPERIENCE);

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

        <div className={styles.timelineWrap}>
          {/* One continuous rail behind every node. amount: 0 keeps it drawn
              while any part of the section is on screen. */}
          <motion.span
            className={styles.rail}
            aria-hidden="true"
            variants={drawRail}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0 }}
          />

          <ol className={styles.timeline}>
            {items.map((item) =>
              item.kind === 'company' ? (
                <motion.li
                  key={item.key}
                  className={styles.companyItem}
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  <span className={styles.companyDot} aria-hidden="true" />
                  <h3 className={styles.companyName}>{item.company}</h3>
                  {item.note && <p className={styles.companyNote}>{item.note}</p>}
                </motion.li>
              ) : (
                <motion.li
                  key={item.key}
                  className={styles.roleItem}
                  variants={fadeLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportConfig}
                >
                  {/* Accent rail segment linking one role to the next at the
                      same company: the promotion step. */}
                  {item.linked && <span className={styles.segment} aria-hidden="true" />}
                  <span className={styles.roleDot} aria-hidden="true" />

                  <div className={styles.roleHead}>
                    <h4 className={styles.roleTitle}>{item.role.title}</h4>
                    <span className={styles.period}>{item.role.period}</span>
                  </div>

                  <ul className={styles.bullets}>
                    {item.role.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </motion.li>
              )
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}
