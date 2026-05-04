// pages/Contact.jsx
// ==========================================
// This uses a controlled form — another skill
// on your resume. Every input is controlled by
// React state, which you can use for validation.
// ==========================================

import { useState } from 'react'
import { personalInfo } from '../data/portfolio'
import { useScrollReveal } from '../hooks/useScrollReveal'
import styles from './Contact.module.css'

export default function Contact() {
  const [ref, isVisible] = useScrollReveal()

  // Controlled form state — React owns every field value
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent' | 'error'

  // One handler for ALL inputs — reusable pattern
  // e.target.name matches the input's name attribute
  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,            // spread keeps existing values
      [e.target.name]: e.target.value  // update only the changed field
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault() // Prevent page reload (default form behavior)
    setStatus('sending')

    // In a real app, you'd call an API here:
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
    //
    // For now, we simulate it — replace with Formspree, EmailJS, or your own API

    // Simulate network delay
    await new Promise(r => setTimeout(r, 1000))

    // For real deployment: use https://formspree.io (free, no backend needed)
    // Or use EmailJS: https://emailjs.com
    setStatus('sent')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section" ref={ref}>
      <div className="container">
        <div className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}>

          {/* Left — CTA copy */}
          <div className={styles.left}>
            <div className="section-label"><span>05 — contact</span></div>
            <h2 className={`section-title ${styles.heading}`}>
              Let's build<br />something.
            </h2>
            <p className={styles.desc}>
              Open to full-time roles, freelance projects, and exciting collaborations.
              Based in Pune — open to remote.
            </p>

            {/* Direct contact links */}
            <div className={styles.links}>
              <a href={`mailto:${personalInfo.email}`} className={styles.contactLink}>
                <span className={styles.linkIcon}>✉</span>
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} className={styles.contactLink}>
                <span className={styles.linkIcon}>☏</span>
                {personalInfo.phone}
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span className={styles.linkIcon}>in</span>
                LinkedIn ↗
              </a>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span className={styles.linkIcon}>gh</span>
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right — Contact form */}
          <div className={styles.right}>
            {status === 'sent' ? (
              <div className={styles.successMsg}>
                <div className={styles.successIcon}>✓</div>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                <button className="btn-ghost" onClick={() => setStatus(null)}>Send another</button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="name">Name</label>
                  {/* Controlled input — value comes from state, onChange updates state */}
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={styles.input}
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={styles.input}
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="Tell me about the role or project..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status === 'sending'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {status === 'sending' ? 'Sending...' : 'Send message →'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
