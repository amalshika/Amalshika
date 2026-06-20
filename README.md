# A. Amalshika — Portfolio

A dark, glassmorphic React portfolio with scroll reveals, a hero typing animation,
and a hand-built constellation cursor effect.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/      One component + matching CSS file per section
  data/content.js   All text content lives here — edit this file to update copy
  hooks/useReveal.js Scroll-reveal + active-nav-section hooks
  styles/index.css  Design tokens (colors, type, spacing) + shared utility classes
```

## Customizing

- **Text & data** — almost everything (name, skills, projects, achievements, links)
  lives in `src/data/content.js`. Edit values there; no need to touch components.
- **Resume** — drop a `resume.pdf` into the `public/` folder; the "Download Resume"
  button already links to `/resume.pdf`.
- **Colors** — the full palette is defined as CSS variables at the top of
  `src/styles/index.css` under `:root`.
- **Real project/art images** — the project and artwork cards currently use
  generated glyph placeholders. Swap the `.project-card__image` /
  `.artworks__tile-surface` divs for `<img>` tags once you have real screenshots.

## Notes

- Built with Vite + React 18, `framer-motion` for scroll/entrance animation, and
  `react-type-animation` for the hero's typing effect.
- No Tailwind — all styling is plain CSS using custom properties.
- Respects `prefers-reduced-motion`.
