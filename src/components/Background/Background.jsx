import { useRef } from 'react';
import { useCursorGlow } from '../../hooks/useCursorGlow.js';
import styles from './Background.module.css';

/**
 * Everything ambient behind the page, in one fixed layer:
 * two blurred accent blobs at opposite corners, a fine grain overlay,
 * and the glow that trails the cursor.
 */
export default function Background() {
  const glowRef = useRef(null);
  useCursorGlow(glowRef);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blobTop}`} />
      <div className={`${styles.blob} ${styles.blobBottom}`} />

      <svg className={styles.grain} xmlns="http://www.w3.org/2000/svg">
        <filter id="grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>

      <div ref={glowRef} className={styles.glow} />
    </div>
  );
}
