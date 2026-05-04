// pages/Experience.jsx

import { experience, education, certifications } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Experience.module.css'

export default function Experience() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="experience" className={`section ${styles.section}`} ref={ref}>
      <div className="container">
        <div className="section-label"><span>04 — experience</span></div>
        <h2 className="section-title">Where I've worked</h2>

        <div className={`${styles.layout} ${isVisible ? styles.visible : ''}`}>
          {/* Left — Work Experience */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Work</h3>
            <div className={styles.timeline}>
              {experience.map((job) => (
                <ExperienceItem key={job.id} job={job} />
              ))}
            </div>
          </div>

          {/* Right — Education */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Education</h3>
            <div className={styles.timeline}>
              {education.map((edu) => (
                <EducationItem key={edu.id} edu={edu} />
              ))}
            </div>

            <h3 className={`${styles.colTitle} ${styles.certTitle}`}>Certifications</h3>
            <div className={styles.certs}>
              {certifications.map((cert) => (
                <div key={cert} className={styles.cert}>
                  <span className={styles.certIcon}>✓</span>
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceItem({ job }) {
  return (
    <div className={styles.item}>
      <div className={styles.dot} />
      <div className={styles.content}>
        <span className={styles.period}>{job.period}</span>
        {job.current && <span className={styles.currentBadge}>Current</span>}
        <h4 className={styles.role}>{job.role}</h4>
        <p className={styles.company}>{job.company} · {job.location}</p>
        <ul className={styles.bullets}>
          {job.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function EducationItem({ edu }) {
  return (
    <div className={styles.item}>
      <div className={`${styles.dot} ${styles.dotMuted}`} />
      <div className={styles.content}>
        <span className={styles.period}>{edu.period}</span>
        <h4 className={styles.role}>{edu.degree}</h4>
        <p className={styles.company}>{edu.institution}</p>
        <p className={styles.score}>{edu.score}</p>
        {edu.courses && (
          <p className={styles.courses}>{edu.courses}</p>
        )}
      </div>
    </div>
  )
}
