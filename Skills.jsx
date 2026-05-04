// pages/Skills.jsx
// Uses our custom useScrollReveal hook to animate on scroll

import { skills } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Skills.module.css'

export default function Skills() {
  // useScrollReveal returns [ref, isVisible]
  // Attach ref to the section — when it scrolls into view, isVisible becomes true
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="skills" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className="section-label"><span>02 — skills</span></div>
        <h2 className="section-title">What I build with</h2>
        <p className={styles.subtitle}>
          Technologies I use daily to build production applications.
        </p>

        {/*
          isVisible controls whether we add the "visible" class
          The CSS uses this to trigger the animation
        */}
        <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
          {skills.map((skillGroup, i) => (
            <SkillCard key={skillGroup.id} group={skillGroup} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ group, index }) {
  return (
    // style prop for inline CSS — used here for staggered animation delay
    <div
      className={styles.card}
      style={{ '--delay': `${index * 0.1}s` }}
    >
      <div className={styles.icon}>{group.icon}</div>
      <h3 className={styles.cardTitle}>{group.category}</h3>
      <div className={styles.tags}>
        {group.items.map(item => (
          <span key={item} className={`tag ${group.variant === 'teal' ? 'teal' : group.variant === 'coral' ? 'coral' : ''}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
