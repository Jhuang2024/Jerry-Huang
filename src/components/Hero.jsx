import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SITE } from '../data/site'
import { ArrowRight, ArrowUpRight, LinkedInIcon } from './Icons'

export default function Hero() {
  const figureRef = useRef(null)
  const photoRef = useRef(null)
  const [showPortrait, setShowPortrait] = useState(false)

  useEffect(() => {
    if (showPortrait) return

    const figure = figureRef.current
    const photo = photoRef.current
    const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0

    const clearReveal = () => {
      cancelAnimationFrame(frame)
      delete photo.dataset.tracking
    }
    const moveReveal = (event) => {
      if (!motion.matches || event.pointerType === 'touch' || document.documentElement.dataset.motion === 'paused') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = photo.getBoundingClientRect()
        photo.style.setProperty('--reveal-position', `${event.clientX - rect.left}px ${event.clientY - rect.top}px`)
        photo.dataset.tracking = ''
      })
    }

    figure.addEventListener('pointermove', moveReveal, { passive: true })
    figure.addEventListener('pointerleave', clearReveal)
    figure.addEventListener('pointercancel', clearReveal)
    motion.addEventListener('change', clearReveal)
    return () => {
      clearReveal()
      figure.removeEventListener('pointermove', moveReveal)
      figure.removeEventListener('pointerleave', clearReveal)
      figure.removeEventListener('pointercancel', clearReveal)
      motion.removeEventListener('change', clearReveal)
    }
  }, [showPortrait])

  return (
    <section id="home" className="hero" data-screen-label="Hero" data-portrait-open={showPortrait ? '' : undefined}>
      <div className="hero-copy">
        <div className="hero-meta">
          <a href={SITE.helicyn} target="_blank" rel="noopener noreferrer">Founder, Helicyn</a>
          <span className="sep" aria-hidden="true" />
          <span>UC Berkeley ’30</span>
        </div>
        <h1><span>Jerry</span> <span>Huang<span className="name-period">.</span></span></h1>
        <p className="hero-position">Ideas into <em>working systems.</em></p>
        <p className="hero-description">AI founder &amp; builder, shipping machine‑learning systems in the open.</p>
        <div className="hero-cta">
          <Link className="btn btn-primary magnetic" to="/projects">Explore my work <ArrowRight /></Link>
          <Link className="hero-contact" to="/contact">Let’s talk <ArrowUpRight /></Link>
        </div>
      </div>

      <figure className="hero-photo" ref={figureRef}>
        <img
          id="hero-portrait"
          className="hero-portrait"
          src="/assets/images/jerry-huang-hero-portrait.webp"
          alt="Jerry Huang seated in a suit in front of a presentation screen"
          aria-hidden={!showPortrait}
          width="770"
          height="962"
        />
        <div className="hero-media" ref={photoRef} role="img" aria-label="Berkeley’s Campanile overlooking the Bay at sunset" aria-hidden={showPortrait} />
        <figcaption>
          <span className="hero-location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.8" />
            </svg>
            Based in the SF Bay Area
          </span>
          <button type="button" className="hero-photo-toggle" aria-pressed={showPortrait} aria-controls="hero-portrait" onClick={() => setShowPortrait(open => !open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {showPortrait ? 'Show campus' : 'Reveal portrait'}
          </button>
        </figcaption>
      </figure>

      <div className="hero-baseline">
        <a className="hero-scroll" href="#overview"><ArrowRight /> Scroll to discover</a>
        <a className="hero-social" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedInIcon /> LinkedIn <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
