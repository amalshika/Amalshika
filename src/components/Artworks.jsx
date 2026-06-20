import { useState } from 'react'
import { artworks } from '../data/content'
import Reveal from './Reveal'
import './Artworks.css'

export default function Artworks() {
  const [activeIndex, setActiveIndex] = useState(null)

  function close() {
    setActiveIndex(null)
  }

  return (
    <section id="artworks" className="section artworks">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Creative Artworks</p>
          <h2 className="section-title">
            Where design meets <span className="gradient-text">imagination</span>
          </h2>
          <p className="section-intro">
            A small gallery of digital artworks, UI concepts, and posters — the creative side
            that runs alongside the code.
          </p>
        </Reveal>

        <div className="artworks__masonry">
          {artworks.map((art, i) => (
            <Reveal
              key={art.title}
              direction="scale"
              delay={i * 0.07}
              className={`artworks__item artworks__item--${art.size}`}
            >
              <button
                className="artworks__tile"
                onClick={() => setActiveIndex(i)}
                aria-label={`Open preview: ${art.title}`}
              >
                <div className="artworks__tile-surface">
                  <span className="artworks__tile-glyph">✦</span>
                </div>
                <div className="artworks__tile-caption">
                  <span className="artworks__tile-category">{art.category}</span>
                  <span className="artworks__tile-title">{art.title}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div className="artworks__lightbox" onClick={close}>
          <button className="artworks__lightbox-close" onClick={close} aria-label="Close preview">
            ✕
          </button>
          <div className="artworks__lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="artworks__lightbox-surface">
              <span className="artworks__tile-glyph artworks__tile-glyph--large">✦</span>
            </div>
            <span className="artworks__tile-category">{artworks[activeIndex].category}</span>
            <h3>{artworks[activeIndex].title}</h3>
          </div>
        </div>
      )}
    </section>
  )
}
