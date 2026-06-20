import { aboutTimeline, profile } from '../data/content'
import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title">
            The person behind the <span className="gradient-text">code</span>
          </h2>
        </Reveal>

        <div className="about__grid">
          <Reveal direction="left" delay={0.1}>
            <div className="glass-card about__card">
              <p className="about__text">
                Hello! I am <strong>{profile.name}</strong>, a third-year Computer Science
                Engineering student at {profile.college}. I am passionate about web
                development, creative design, and digital artworks. I actively participate in
                technical events, PPT presentations, internships, and workshops to enhance my
                knowledge and skills.
              </p>

              <div className="about__facts">
                <div className="about__fact">
                  <span className="about__fact-label">Degree</span>
                  <span className="about__fact-value">B.E. Computer Science Engineering</span>
                </div>
                <div className="about__fact">
                  <span className="about__fact-label">College</span>
                  <span className="about__fact-value">{profile.college}</span>
                </div>
                <div className="about__fact">
                  <span className="about__fact-label">Standing</span>
                  <span className="about__fact-value">{profile.year}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.2}>
            <div className="about__timeline">
              {aboutTimeline.map((item, i) => (
                <div className="about__timeline-item" key={item.title}>
                  <div className="about__timeline-marker">
                    <span />
                  </div>
                  <div className="about__timeline-content">
                    <span className="about__timeline-year">{item.year}</span>
                    <h3 className="about__timeline-title">{item.title}</h3>
                    <p className="about__timeline-detail">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
