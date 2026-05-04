// components/Navbar.jsx
// ==========================================
// WHY A SEPARATE COMPONENT?
// Because the Navbar appears on EVERY page.
// If it were copied into each page, updating
// it means editing 5 files. As a component,
// you edit ONE file.
//
// This is the core principle of React:
// Don't Repeat Yourself (DRY)
// ==========================================

import { useState, useEffect } from 'react'
import { personalInfo } from '../data/portfolio'
import styles from './Navbar.module.css'

// CSS Modules (*.module.css) — class names are scoped to THIS component only
// So `.nav` here won't conflict with `.nav` in another component
// Vite automatically hashes the class names to make them unique

export default function Navbar() {
  // State for whether the user has scrolled down (adds background blur)
  const [scrolled, setScrolled] = useState(false)

  // State for mobile menu open/closed
  const [menuOpen, setMenuOpen] = useState(false)

  // useEffect runs AFTER the component renders
  // This one adds a scroll listener to the window
  useEffect(() => {
    const handleScroll = () => {
      // If scrolled more than 50px, add the "scrolled" class
      setScrolled(window.scrollY > 50)
    }

    // addEventListener attaches the function to the scroll event
    window.addEventListener('scroll', handleScroll)

    // CLEANUP — very important!
    // When the component unmounts, remove the listener
    // Without this, you'd have memory leaks
    return () => window.removeEventListener('scroll', handleScroll)
  }, []) // Empty array = run once on mount only

  // Smooth scroll to section by ID
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false) // Close mobile menu after clicking
  }

  const navLinks = ['skills', 'projects', 'experience', 'contact']

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>

        {/* Logo — clicking it scrolls back to top */}
        <button className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          SK<span className={styles.dot}>.</span>
        </button>

        {/* Desktop links */}
        <ul className={styles.links}>
          {navLinks.map(link => (
            <li key={link}>
              {/* Each link is a button that calls scrollTo — no page reload */}
              <button onClick={() => scrollTo(link)} className={styles.link}>
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          className={styles.hireBtn}
          onClick={() => scrollTo('contact')}
        >
          Hire me
        </button>

        {/* Hamburger menu for mobile */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile dropdown menu — only visible when menuOpen is true */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map(link => (
            <button key={link} onClick={() => scrollTo(link)} className={styles.mobileLink}>
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
