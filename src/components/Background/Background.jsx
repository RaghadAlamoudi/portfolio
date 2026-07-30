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

      {/* Grain as sparse speckle rather than a flat gray veil.
          The turbulence luminance is pushed into the ALPHA channel, so roughly
          half the pixels end up fully transparent and the rest carry ink at
          varying strength. That matters because a full-coverage gray field has
          to be blended, and every blend mode loses almost all of its range
          against a near-white backdrop. Speckle with normal compositing has no
          such ceiling: the ink color comes from the rect fill, which is themed,
          so light mode gets dark specks and dark mode light ones. */}
      <svg className={styles.grain} xmlns="http://www.w3.org/2000/svg">
        <filter id="grain-filter" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="4"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    1 0 0 0 -0.42"
            result="speckle"
          />
          <feComposite in="SourceGraphic" in2="speckle" operator="in" />
        </filter>
        <rect className={styles.grainInk} width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>

      <div ref={glowRef} className={styles.glow} />
    </div>
  );
}
