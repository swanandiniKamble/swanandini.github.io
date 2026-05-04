// pages/Hero.jsx
// ==========================================
// The HERO section — first thing visitors see.
// This is your 3-second pitch to a hiring manager.
//
// Key decisions:
// 1. "Available" badge — signals you're hireable NOW
// 2. Stats (7+, 90+, 8.48) — proof over claims
// 3. Code window — shows you think like a developer
// 4. Two CTAs — "View work" (primary) and "Contact" (secondary)
// ==========================================

import { personalInfo } from '../data/portfolio'
import styles from './Hero.module.css'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>

        {/* LEFT COLUMN — Text content */}
        <div className={styles.left}>

          {/* Available badge — the pulsing green dot signals you're actively looking */}
          <div className={styles.badge}>
            <span className={styles.pulse} />
            Available for opportunities
          </div>

          {/* Main heading — clamp() makes font size responsive without media queries */}
          <h1 className={styles.heading}>
            <span className={styles.name}>{personalInfo.name.split(' ')[0]}</span>
            <br />
            {/* Outline text — creates visual interest */}
            <span className={styles.outline}>{personalInfo.name.split(' ')[1]}.</span>
          </h1>

          <p className={styles.desc}>{personalInfo.description}</p>

          {/* Action buttons */}
          <div className={styles.actions}>
            <button className="btn-primary" onClick={() => scrollTo('projects')}>
              View my work →
            </button>
            <button className="btn-ghost" onClick={() => scrollTo('contact')}>
              Get in touch
            </button>
          </div>

          {/* Stats row — numbers tell a story faster than paragraphs */}
          <div className={styles.stats}>
            <Stat number="7+" label="Live projects" />
            <div className={styles.divider} />
            <Stat number="90+" label="Lighthouse score" />
            <div className={styles.divider} />
            <Stat number="8.48" label="MCA SGPA" />
          </div>
        </div>

        {/* RIGHT COLUMN — Code window visual */}
        <div className={styles.right}>
          <CodeWindow />
        </div>

      </div>
    </section>
  )
}

// ==========================================
// SUB-COMPONENTS
// Small components defined in the same file
// when they're ONLY used by this component.
// If you need them elsewhere, move to /components
// ==========================================

// Stat — reusable number + label pair
function Stat({ number, label }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statNum}>{number}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

// CodeWindow — the code editor visual in the hero
// This is purely decorative but signals "developer mindset"
function CodeWindow() {
  return (
    <div className={styles.window}>
      {/* Window title bar with traffic light dots */}
      <div className={styles.titleBar}>
        <span className={`${styles.dot} ${styles.red}`} />
        <span className={`${styles.dot} ${styles.yellow}`} />
        <span className={`${styles.dot} ${styles.green}`} />
        <span className={styles.filename}>developer.js</span>
      </div>

      {/* Code content — each line is a span for syntax highlighting */}
      <div className={styles.code}>
        <Line tokens={[
          { t: 'keyword', v: 'const ' },
          { t: 'var', v: 'developer' },
          { t: 'op', v: ' = {' },
        ]} />
        <Line indent tokens={[
          { t: 'key', v: 'name' },
          { t: 'op', v: ': ' },
          { t: 'str', v: "'Swanandini Kamble'" },
          { t: 'op', v: ',' },
        ]} />
        <Line indent tokens={[
          { t: 'key', v: 'role' },
          { t: 'op', v: ': ' },
          { t: 'str', v: "'Front-End Developer'" },
          { t: 'op', v: ',' },
        ]} />
        <Line indent tokens={[
          { t: 'key', v: 'stack' },
          { t: 'op', v: ': [' },
          { t: 'str', v: "'React'" },
          { t: 'op', v: ', ' },
          { t: 'str', v: "'Node'" },
          { t: 'op', v: ', ' },
          { t: 'str', v: "'TypeScript'" },
          { t: 'op', v: '],' },
        ]} />
        <Line indent tokens={[
          { t: 'key', v: 'available' },
          { t: 'op', v: ': ' },
          { t: 'bool', v: 'true' },
        ]} />
        <Line tokens={[{ t: 'op', v: '}' }]} />

        <div className={styles.spacer} />

        {/* Performance meter section */}
        <Line tokens={[{ t: 'comment', v: '// Lighthouse performance' }]} />
        <PerfBar label="Before" value={65} max={100} bad />
        <PerfBar label="After" value={92} max={100} />
      </div>
    </div>
  )
}

// Line — renders one line of code with syntax tokens
function Line({ tokens = [], indent = false }) {
  return (
    <div className={`${styles.line} ${indent ? styles.indent : ''}`}>
      {tokens.map((token, i) => (
        <span key={i} className={styles[`t_${token.t}`]}>{token.v}</span>
      ))}
    </div>
  )
}

// PerfBar — animated bar showing Lighthouse score improvement
function PerfBar({ label, value, max, bad }) {
  return (
    <div className={styles.perfBar}>
      <span className={styles.perfLabel}>{label}</span>
      <div className={styles.barTrack}>
        <div
          className={`${styles.barFill} ${bad ? styles.barBad : styles.barGood}`}
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <span className={styles.perfVal}>{value}</span>
    </div>
  )
}
