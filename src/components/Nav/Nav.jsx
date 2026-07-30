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

  // Scrolling always dismisses the menu, so it can never hang over the page.
  // Setting it closed when it already is bails out inside React, so this stays
  // cheap to run on every scroll event.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setMenuOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A tap anywhere outside the header closes it. pointerdown rather than click
  // so it fires on touch without waiting for the tap to complete.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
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
