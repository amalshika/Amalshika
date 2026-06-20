import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { profile, typingSequence } from '../data/content'
import ConstellationField from './ConstellationField'
import './Hero.css'

export default function Hero() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <ConstellationField density={80} />

      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />

      <div className="hero__shape hero__shape--ring" aria-hidden="true" />
      <div className="hero__shape hero__shape--square" aria-hidden="true" />
      <div className="hero__shape hero__shape--triangle" aria-hidden="true" />

      <div className="container hero__content">
        <motion.p
          className="eyebrow hero__eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.college}
        </motion.p>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.div
          className="hero__role"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <TypeAnimation
            sequence={typingSequence}
            wrapper="span"
            repeat={Infinity}
            cursor
          />
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            View Projects
          </button>
          <a className="btn btn-ghost" href="/resume.pdf" download>
            Download Resume
          </a>
          <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>
            Contact Me
          </button>
        </motion.div>
      </div>

      <button
        className="hero__scroll-cue"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
      >
        <span className="hero__scroll-cue-line" />
        Scroll
      </button>
    </section>
  )
}
