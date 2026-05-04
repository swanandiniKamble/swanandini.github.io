// components/ProjectCard.jsx
// ==========================================
// PROPS — how components receive data
//
// Instead of hardcoding project data INSIDE
// the card, we pass it as "props" (properties).
// This means ONE card component can display
// ANY project — you just pass different data.
//
// Think of props like function arguments.
// ==========================================

import styles from './ProjectCard.module.css'

// Destructuring props — instead of writing props.project,
// props.index etc., we destructure them directly
export default function ProjectCard({ project, index }) {

  // index is used to stagger the animation delay
  // Card 0 appears first, then 1, then 2, etc.
  const animationDelay = `${index * 0.1}s`

  const handleClick = () => {
    if (project.url) {
      window.open(project.url, '_blank', 'noopener noreferrer')
      // noopener noreferrer = security best practice for external links
    }
  }

  return (
    <article
      className={`${styles.card} ${project.featured ? styles.featured : ''}`}
      onClick={handleClick}
      style={{ animationDelay }}
      // role and aria-label make it accessible to screen readers
      role={project.url ? 'link' : 'article'}
      aria-label={`${project.title} — ${project.category}`}
    >
      {/* Card Header */}
      <div className={styles.header}>
        <div>
          <span className={styles.number}>{project.number}</span>
          <span className={styles.category}>{project.category}</span>
        </div>
        {/* Only show the arrow if there's a URL */}
        {project.url && (
          <span className={styles.arrow} aria-hidden="true">↗</span>
        )}
      </div>

      {/* Card Body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.desc}>{project.description}</p>

        {/* Performance highlight badge — only shown if exists */}
        {project.highlight && (
          <div className={styles.highlight}>
            <span className={styles.highlightDot} />
            {project.highlight}
          </div>
        )}

        {/* Tech stack tags */}
        <div className={styles.tags}>
          {project.tags.map(tag => (
            // key prop is REQUIRED when rendering lists in React
            // React uses it to track which items changed
            <span key={tag} className="tag teal">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
