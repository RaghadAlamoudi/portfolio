import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import ProjectPreview from './ProjectPreview.jsx';
import { TagIcon } from '../icons/Icons.jsx';
import { fadeUp, viewportConfig } from '../../motion/variants.js';
import styles from './ProjectCard.module.css';

/**
 * Preview area: a carousel when the project has more than one screenshot,
 * a single still when it has one, and the hand-built SVG when it has none.
 * Dot clicks stop propagation so they do not also toggle the card open.
 */
function Preview({ project }) {
  const images = project.images ?? [];
  const [index, setIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className={styles.preview} aria-hidden="true">
        <ProjectPreview variant={project.preview} />
      </div>
    );
  }

  const isCarousel = images.length > 1;

  return (
    <div className={`${styles.preview} ${styles.previewImage}`}>
      <div className={styles.frame}>
        {images.map((image, imageIndex) => (
          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            initial={false}
            animate={{ opacity: imageIndex === index ? 1 : 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{ pointerEvents: imageIndex === index ? 'auto' : 'none' }}
          />
        ))}
      </div>

      {isCarousel && (
        <div className={styles.dots}>
          {images.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              className={`${styles.dot} ${imageIndex === index ? styles.dotActive : ''}`}
              aria-label={image.caption}
              aria-current={imageIndex === index}
              onClick={(event) => {
                event.stopPropagation();
                setIndex(imageIndex);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [isOpen, setIsOpen] = useState(false);
  const bodyId = useId();

  const toggle = () => setIsOpen((open) => !open);

  return (
    <motion.article
      className={`${styles.card} ${isOpen ? styles.cardOpen : ''}`}
      onClick={toggle}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >
      {/* Window chrome */}
      <div className={styles.chrome}>
        <span className={styles.dotsChrome} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.address}>{project.chrome}</span>
      </div>

      <Preview project={project} />

      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>

        <div
          id={bodyId}
          className={`${styles.body} ${isOpen ? styles.bodyOpen : ''}`}
          inert={!isOpen}
        >
          <p className={styles.description}>{project.description}</p>

          <div className={styles.links}>
            {project.links.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  className={styles.link}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  {link.label}
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </a>
              ) : (
                /* Placeholder until the real URL is added in src/data/projects.js */
                <span key={link.label} className={styles.linkPending}>
                  {link.label}
                </span>
              )
            )}
          </div>
        </div>

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              <TagIcon tag={tag} />
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={bodyId}
          onClick={(event) => {
            event.stopPropagation();
            toggle();
          }}
        >
          {isOpen ? 'Show less' : 'Read more'}
          <svg
            className={styles.chevron}
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 9l7 7 7-7" />
          </svg>
        </button>
      </div>
    </motion.article>
  );
}
