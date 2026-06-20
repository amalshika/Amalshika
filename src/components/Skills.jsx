import { useEffect, useRef, useState } from 'react'
import { skills } from '../data/content'
import Reveal from './Reveal'
import { useReveal } from '../hooks/useReveal'
import './Skills.css'

function SkillBar({ name, level, delay }) {
  const [ref, visible] = useReveal(0.4)

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__top">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{visible ? level : 0}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{
            width: visible ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

function SkillCard({ category, items, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(e) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 10 })
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <Reveal direction="up" delay={index * 0.12}>
      <div
        ref={cardRef}
        className="skill-card glass-card glow-on-hover"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <h3 className="skill-card__title">{category}</h3>
        <div className="skill-card__bars">
          {items.map((item, i) => (
            <SkillBar key={item.name} name={item.name} level={item.level} delay={i * 120} />
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">
            Tools I reach for <span className="gradient-text">most</span>
          </h2>
          <p className="section-intro">
            A blend of core programming, modern web technologies, and the creative skills that
            shape how things look and feel.
          </p>
        </Reveal>

        <div className="skills__grid">
          {Object.entries(skills).map(([category, items], i) => (
            <SkillCard key={category} category={category} items={items} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
