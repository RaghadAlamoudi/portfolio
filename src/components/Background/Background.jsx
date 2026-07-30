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
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
          {/* Drop the color speckle, then flatten alpha to 1 so the noise is a
              solid grayscale field. Raw feTurbulence output is semi
              transparent, which washes the grain out before it ever blends. */}
          <feColorMatrix type="saturate" values="0" />
          {/* fractalNoise clusters tightly around mid gray. Stretching the
              channels widens that into a usable range, otherwise the texture
              is too flat to read once it is down at 6% opacity. */}
          <feComponentTransfer>
            <feFuncR type="linear" slope="2.4" intercept="-0.7" />
            <feFuncG type="linear" slope="2.4" intercept="-0.7" />
            <feFuncB type="linear" slope="2.4" intercept="-0.7" />
            <feFuncA type="linear" slope="0" intercept="1" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-filter)" />
      </svg>

      <div ref={glowRef} className={styles.glow} />
    </div>
  );
}
