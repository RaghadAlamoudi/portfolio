import { useEffect } from 'react';

/**
 * Moves a soft accent glow with the pointer by writing --glow-x / --glow-y
 * straight to the element, so React never re-renders on mousemove.
 *
 * Detection note: this used to bail on `(pointer: coarse)`, which is true on
 * any touchscreen laptop even when a mouse is plugged in, so the glow never
 * appeared on those machines. `(any-pointer: fine)` asks the question that
 * actually matters: is a precise pointing device available at all.
 */
export function useCursorGlow(ref) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const hasFinePointer =
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(any-pointer: fine)').matches;
    if (!hasFinePointer) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const paint = () => {
      frame = 0;
      node.style.setProperty('--glow-x', `${x}px`);
      node.style.setProperty('--glow-y', `${y}px`);
      node.style.opacity = '1';
    };

    const onMove = (event) => {
      // Ignore touch contacts, which would park the glow where a finger last was.
      if (event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      node.style.opacity = '0';
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}
