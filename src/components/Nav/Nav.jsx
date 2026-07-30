import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../data/navLinks.js';
import { useTheme } from '../../hooks/useTheme.js';
import styles from './Nav.module.css';

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.6v2.2M12 19.2v2.2M21.4 12h-2.2M4.8 12H2.6M18.6 5.4l-1.6 1.6M7 17l-1.6 1.6M18.6 18.6L17 17M7 7L5.4 5.4" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.6 8.6 0 1 0 10.9 10.9z" />
    </svg>
  );
}

/* The brand types itself out on load, then keeps a blinking caret. */
const BRAND_FIRST = 'Raghad ';
const BRAND_LAST = 'Alamoudi';
const BRAND_FULL = BRAND_FIRST + BRAND_LAST;

function useTypedBrand(speed = 70) {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (typed >= BRAND_FULL.length) return undefined;
    const timer = setTimeout(() => setTyped((count) => count + 1), speed);
    return () => clearTimeout(timer);
  }, [typed, speed]);

  return typed;
}

export default function Nav() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const typed = useTypedBrand();
  const headerRef = useRef(null);

  // Nav background state. Always listening, independent of the menu.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dismissing the open menu. Only attached while it is open.
  //
  // iOS Safari is the reason this is not just one scroll listener. During a
  // touch drag it can withhold `scroll` on window, so `touchmove` is what
  // actually catches the gesture there. The document listener uses capture,
  // since `scroll` does not bubble and would otherwise be a duplicate of the
  // window one rather than catching scrolls from nested scrollers.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const close = () => setMenuOpen(false);

    // Guarded: a tap on the hamburger itself involves tiny finger movement,
    // which fires touchmove and would slam the menu shut as it opened. A drag
    // that scrolls the page still closes it via the scroll listeners.
    const onTouchMove = (event) => {
      if (headerRef.current?.contains(event.target)) return;
      close();
    };

    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) close();
    };

    window.addEventListener('scroll', close, { passive: true });
    document.addEventListener('scroll', close, { passive: true, capture: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);

    return () => {
      window.removeEventListener('scroll', close);
      document.removeEventListener('scroll', close, { capture: true });
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  // Esc closes the mobile menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <motion.header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <nav className={styles.nav} aria-label="Main">
        {/* Real name on the link for assistive tech; the animated copy is
            decorative so it is not read out character by character. */}
        <a href="#hero" className={styles.brand} aria-label={BRAND_FULL}>
          <span className={styles.brandText} aria-hidden="true">
            {BRAND_FIRST.slice(0, typed)}
            <em>{BRAND_LAST.slice(0, Math.max(0, typed - BRAND_FIRST.length))}</em>
          </span>
          <span className={styles.caret} aria-hidden="true" />
        </a>

        <ul className={styles.links}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a className={styles.link} href={`#${link.id}`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />}
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        hidden={!menuOpen}
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </motion.header>
  );
}
