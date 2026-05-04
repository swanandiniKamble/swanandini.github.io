// pages/Projects.jsx
// ==========================================
// This section demonstrates LAZY LOADING —
// a skill listed on your resume.
//
// React.lazy() + Suspense means the ProjectCard
// component only loads when the user reaches
// this section, not on initial page load.
// This is code splitting — another resume skill.
// ==========================================

import { lazy, Suspense } from 'react'
import { projects } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Projects.module.css'

// React.lazy — this is code splitting!
// ProjectCard is loaded in a SEPARATE JS chunk
// The browser only downloads it when Suspense renders it
const ProjectCard = lazy(() => import('../components/ProjectCard'))

export default function Projects() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <div className="section-label"><span>03 — projects</span></div>
        <h2 className="section-title">Live work</h2>
        <p className={styles.subtitle}>
          All projects are live in production — click any card to visit.
        </p>

        {/*
          Suspense is the boundary for lazy-loaded components.
          While ProjectCard is loading, it shows the fallback.
          Once loaded, it shows the actual cards.
        */}
        <Suspense fallback={<ProjectsSkeleton />}>
          <div className={`${styles.grid} ${isVisible ? styles.visible : ''}`}>
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </Suspense>
      </div>
    </section>
  )
}

// Skeleton loader — shown while lazy components load
// This is better UX than a blank screen
function ProjectsSkeleton() {
  return (
    <div className={styles.grid}>
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className={styles.skeleton} />
      ))}
    </div>
  )
}
