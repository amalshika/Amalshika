import { useRef, useState } from 'react'
import { projects } from '../data/content'
import Reveal from './Reveal'
import './Projects.css'

function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(e) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -6, y: px * 8 })
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <Reveal direction="up" delay={index * 0.1}>
      <div
        ref={cardRef}
        className="project-card glass-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="project-card__image" aria-hidden="true">
          <span className="project-card__image-glyph">{project.title.charAt(0)}</span>
        </div>

        <div className="project-card__body">
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>

          <div className="project-card__tech">
            {project.tech.map((t) => (
              <span key={t} className="project-card__tech-tag">{t}</span>
            ))}
          </div>

          <div className="project-card__actions">
            <a href={project.github} className="project-card__link">
              GitHub ↗
            </a>
            <a href={project.demo} className="project-card__link project-card__link--primary">
              Live Demo ↗
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="section-title">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="section-intro">
            A mix of practical systems and creative builds — each one a step in learning by
            doing.
          </p>
        </Reveal>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
