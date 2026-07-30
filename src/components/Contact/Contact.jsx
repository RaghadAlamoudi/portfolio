import { motion } from 'framer-motion';
import { IconGitHub, IconLinkedIn, IconMail } from '../icons/Icons.jsx';
import { PROFILE } from '../../data/profile.js';
import { fadeUp, stagger, viewportConfig } from '../../motion/variants.js';
import styles from './Contact.module.css';

/**
 * The icon replaces the plain text label on each card. The label still exists
 * for screen readers, since an envelope glyph alone says nothing out loud.
 */
const CHANNELS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, Icon: IconMail },
  {
    label: 'LinkedIn',
    value: PROFILE.linkedin.label,
    href: PROFILE.linkedin.href,
    Icon: IconLinkedIn,
  },
  {
    label: 'GitHub',
    value: PROFILE.github.label,
    href: PROFILE.github.href,
    Icon: IconGitHub,
  },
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
              <span className={styles.channelIcon} aria-hidden="true">
                <channel.Icon size={17} />
              </span>
              <span className={styles.channelBody}>
                <span className="srOnly">{channel.label}</span>
                <span className={styles.channelValue}>{channel.value}</span>
              </span>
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
            <IconMail size={15} />
            Send an email
          </a>
        </motion.div>
      </div>
    </section>
  );
}
