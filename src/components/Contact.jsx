import { useState } from 'react'
import { profile } from '../data/content'
import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1100)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">
            Let's build something <span className="gradient-text">together</span>
          </h2>
          <p className="section-intro">
            Open to internships, collaborations, and conversations about design and
            development. Reach out below.
          </p>
        </Reveal>

        <div className="contact__grid">
          <Reveal direction="left" delay={0.1}>
            <form className="contact__form glass-card" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your idea or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact__submit ${status === 'sending' ? 'contact__submit--loading' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="contact__success" role="status">
                  ✦ Message sent — thank you for reaching out!
                </p>
              )}
            </form>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="contact__side">
              <div className="contact__side-card glass-card">
                <h3>Find me online</h3>
                <div className="contact__links">
                  <a href={`mailto:${profile.email}`} className="contact__link">
                    <span className="contact__link-icon">✉</span>
                    Email
                  </a>
                  <a href={profile.linkedin} className="contact__link" target="_blank" rel="noreferrer">
                    <span className="contact__link-icon">in</span>
                    LinkedIn
                  </a>
                  <a href={profile.github} className="contact__link" target="_blank" rel="noreferrer">
                    <span className="contact__link-icon">⌥</span>
                    GitHub
                  </a>
                </div>
              </div>
              <div className="contact__side-note glass-card">
                <p>
                  Currently a {profile.year} student at {profile.college}, always glad to
                  connect with recruiters, mentors, and fellow builders.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
