// components/SplashScreen.jsx
// ==========================================
// WHAT IS THIS?
// A full-screen loading animation shown when
// the site first loads. After ~4 seconds (or
// when the user clicks "Enter"), it fades out
// and reveals the actual portfolio.
//
// REACT CONCEPTS USED HERE:
// - useEffect   → runs canvas animation + progress timer
// - useState    → tracks progress %, status message, done state
// - useRef      → reference to the <canvas> DOM element
// - useCallback → stable function reference for animation loop
// - CSS Modules → scoped styles
// ==========================================

import { useEffect, useRef, useState, useCallback } from 'react'
import styles from './SplashScreen.module.css'

export default function SplashScreen({ onComplete }) {
  // onComplete is a prop — a function passed from App.jsx
  // When called, it tells the parent "splash is done, show the portfolio"

  const canvasRef = useRef(null)          // ref to the <canvas> element
  const animFrameRef = useRef(null)       // ref to requestAnimationFrame ID (for cleanup)
  const [progress, setProgress] = useState(0)
  const [statusMsg, setStatusMsg] = useState('initializing...')
  const [showEnter, setShowEnter] = useState(false)
  const [exiting, setExiting] = useState(false)

  // ── PARTICLE CANVAS ANIMATION ──────────────────
  // useCallback memoizes this function so it doesn't
  // get recreated on every render (important for animation loops)
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    // Make canvas fill its parent exactly
    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles — each has position, velocity, and opacity
    const particles = Array.from({ length: 60 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.8 + 0.3,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      a:  Math.random() * 0.5 + 0.15,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw each particle
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(124, 110, 234, ${p.a})`
        ctx.fill()

        // Move particle
        p.x += p.vx
        p.y += p.vy

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      })

      // Draw connection lines between nearby particles
      particles.forEach((p, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x
          const dy = p.y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(particles[j].x, particles[j].y)
            // Fade line based on distance (closer = more visible)
            ctx.strokeStyle = `rgba(124, 110, 234, ${0.1 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      // Store the frame ID so we can cancel it on unmount
      animFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    // Return cleanup function
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  // ── RUN CANVAS ON MOUNT ────────────────────────
  useEffect(() => {
    const cleanup = initCanvas()
    return cleanup
  }, [initCanvas])

  // ── PROGRESS BAR + STATUS MESSAGES ────────────
  useEffect(() => {
    const statusMessages = [
      { at: 0,   msg: 'initializing...' },
      { at: 25,  msg: 'loading components...' },
      { at: 50,  msg: 'bundling assets...' },
      { at: 75,  msg: 'optimizing performance...' },
      { at: 95,  msg: 'ready!' },
    ]

    // setInterval runs every 120ms and increments progress
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = Math.min(prev + Math.random() * 6 + 2, 100)

        // Update status message based on progress
        const match = statusMessages.filter(s => s.at <= next).pop()
        if (match) setStatusMsg(match.msg)

        // When done, show the enter button
        if (next >= 100) {
          clearInterval(timer)
          setTimeout(() => setShowEnter(true), 300)
        }

        return next
      })
    }, 120)

    return () => clearInterval(timer)
  }, [])

  // ── EXIT ANIMATION ─────────────────────────────
  const handleEnter = () => {
    setExiting(true)
    // Wait for CSS exit animation to finish, then call onComplete
    setTimeout(onComplete, 700)
  }

  return (
    <div className={`${styles.splash} ${exiting ? styles.exiting : ''}`}>

      {/* Particle canvas — fills the background */}
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Main content — centered over canvas */}
      <div className={styles.content}>

        {/* Animated initials circle */}
        <div className={styles.avatar}>
          SK
          <span className={styles.ring1} />
          <span className={styles.ring2} />
        </div>

        {/* Name with staggered animation */}
        <h1 className={styles.name}>
          Swanandini <span className={styles.nameOutline}>Kamble</span>
        </h1>

        <p className={styles.role}>Front-End Developer</p>

        <p className={styles.tagline}>
          React &nbsp;·&nbsp; Node.js &nbsp;·&nbsp; TypeScript
        </p>

        {/* Progress bar */}
        <div className={styles.progressWrap}>
          <div className={styles.progressMeta}>
            <span>Loading portfolio</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className={styles.track}>
            {/* Inline style here because progress is dynamic — CSS can't know it */}
            <div className={styles.fill} style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Animated dots while loading */}
        {!showEnter && (
          <div className={styles.dots}>
            <span className={styles.dot} />
            <span className={`${styles.dot} ${styles.dot2}`} />
            <span className={`${styles.dot} ${styles.dot3}`} />
          </div>
        )}

        {/* Enter button — appears when loading is done */}
        {showEnter && (
          <button className={styles.enterBtn} onClick={handleEnter}>
            Enter portfolio →
          </button>
        )}
      </div>

      {/* Status text at bottom */}
      <p className={styles.status}>{statusMsg}</p>
    </div>
  )
}