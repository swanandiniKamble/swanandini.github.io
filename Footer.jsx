// components/Footer.jsx

import { personalInfo } from '../data/portfolio'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear() // Always shows current year

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.name}>
          {personalInfo.name}
        </span>
        <span className={styles.copy}>
          © {year} · Built with React + Vite · Deployed on Vercel
        </span>
        <div className={styles.socials}>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social}>
            LinkedIn
          </a>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={styles.social}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
