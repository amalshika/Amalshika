import { experience } from '../data/content'
import Reveal from './Reveal'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experience &amp; Learning</p>
          <h2 className="section-title">
            Always learning, <span className="gradient-text">always building</span>
          </h2>
          <p className="section-intro">
            Internships, workshops, and courses that have shaped a practical, hands-on
            foundation.
          </p>
        </Reveal>

        <div className="experience__grid">
          {experience.map((item, i) => (
            <Reveal key={item.title} direction="up" delay={i * 0.1}>
              <div className="experience__card glass-card glow-on-hover">
                <span className="experience__type">{item.type}</span>
                <h3 className="experience__title">{item.title}</h3>
                <span className="experience__duration">{item.duration}</span>
                <div className="experience__skills">
                  {item.skills.map((s) => (
                    <span key={s} className="experience__skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
