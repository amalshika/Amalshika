import { profile } from '../data/content'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__credit">
          Designed and Developed by <span className="gradient-text">{profile.name}</span>
        </p>

        <div className="footer__social">
          <a href={`mailto:${profile.email}`} aria-label="Email">✉</a>
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
          <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">⌥</a>
        </div>

        <p className="footer__copyright">© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
