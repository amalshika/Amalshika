import { achievements } from '../data/content'
import Reveal from './Reveal'
import './Achievements.css'

const icons = {
  Presentations: '◈',
  Internships: '◆',
  Workshops: '◇',
  Growth: '✦',
}

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Achievements</p>
          <h2 className="section-title">
            Moments that shaped <span className="gradient-text">the journey</span>
          </h2>
          <p className="section-intro">
            From competitions to internships to workshops — every experience has added a
            new layer of skill and confidence.
          </p>
        </Reveal>

        <div className="achievements__timeline">
          {achievements.map((item, i) => (
            <Reveal key={item.title} direction={i % 2 === 0 ? 'left' : 'right'} delay={0.1}>
              <div className="achievements__item">
                <div className="achievements__icon" aria-hidden="true">
                  {icons[item.category] || '✦'}
                </div>
                <div className="achievements__body glass-card glow-on-hover">
                  <span className="achievements__category">{item.category}</span>
                  <h3 className="achievements__title">{item.title}</h3>
                  <p className="achievements__detail">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
