import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Contact.module.css';

const CHANNELS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: 'LinkedIn', value: PROFILE.linkedin.label, href: PROFILE.linkedin.href },
  { label: 'GitHub', value: PROFILE.github.label, href: PROFILE.github.href },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p className="sectionLabel" variants={fadeUp}>
            Contact
          </motion.p>
          <motion.h2 className="sectionTitle" variants={fadeUp}>
            Say <em className={styles.emphasis}>hello</em>
          </motion.h2>
          <motion.p className="sectionIntro" variants={fadeUp}>
            {PROFILE.availability}
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.channels}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {CHANNELS.map((channel) => (
            <motion.a
              key={channel.label}
              className={styles.channel}
              href={channel.href}
              variants={fadeUp}
              {...(channel.label === 'Email' ? {} : { target: '_blank', rel: 'noreferrer' })}
            >
              <span className={styles.channelLabel}>{channel.label}</span>
              <span className={styles.channelValue}>{channel.value}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className={styles.cta}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <a className="btn btnPrimary" href={`mailto:${PROFILE.email}`}>
            Send an email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
