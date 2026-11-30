import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from './Icons'

export default function Hero() {
  const heroRef = useRef(null)
  const photoRef = useRef(null)
  const [showPortrait, setShowPortrait] = useState(false)

  useEffect(() => {
    if (showPortrait) return

    const hero = heroRef.current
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
        const { left, top } = hero.getBoundingClientRect()
        photo.style.setProperty('--reveal-position', `${event.clientX - left}px ${event.clientY - top}px`)
        photo.dataset.tracking = ''
      })
    }

    hero.addEventListener('pointermove', moveReveal, { passive: true })
    hero.addEventListener('pointerleave', clearReveal)
    hero.addEventListener('pointercancel', clearReveal)
    motion.addEventListener('change', clearReveal)
    return () => {
      clearReveal()
      hero.removeEventListener('pointermove', moveReveal)
      hero.removeEventListener('pointerleave', clearReveal)
      hero.removeEventListener('pointercancel', clearReveal)
      motion.removeEventListener('change', clearReveal)
    }
  }, [showPortrait])

  return (
    <section id="home" className="hero" data-screen-label="Hero" ref={heroRef} data-portrait-open={showPortrait ? '' : undefined}>
      <div className="hero-media" ref={photoRef} aria-hidden="true" />
      <div className="hero-topline">
        <button type="button" className="hero-photo-toggle" aria-pressed={showPortrait} aria-controls="hero-portrait" onClick={() => setShowPortrait(open => !open)}>
          <span className="hero-photo-indicator" aria-hidden="true" />
          Reveal portrait
        </button>
        <span>Based in the SF Bay Area ↗</span>
      </div>
      <div className="hero-composition">
        <div className="hero-copy">
          <div className="hero-meta">
            <span className="hero-status"><span className="pulse" aria-hidden="true" />Founder, Helicyn</span>
            <span className="meta-item">UC Berkeley ’30</span>
          </div>
          <h1><span>Jerry</span><span>Huang<span className="name-period">.</span></span></h1>
          <p className="hero-position">Ideas into <em>working systems.</em></p>
          <p className="hero-description">AI founder &amp; builder, shipping machine-learning systems in the open.</p>
          <div className="hero-cta">
            <Link className="btn btn-primary magnetic" to="/projects">Explore my work <ArrowRight /></Link>
            <Link className="hero-contact" to="/contact">Let’s talk <ArrowUpRight /></Link>
          </div>
        </div>
        <img
          id="hero-portrait"
          className="hero-portrait"
          src="/assets/images/jerry-huang-hero-portrait.webp"
          alt="Jerry Huang seated in a suit in front of a presentation screen"
          aria-hidden={!showPortrait}
          width="770"
          height="962"
        />
      </div>
      <div className="hero-baseline"><span className="hero-index">PORTFOLIO / JERRY HUANG</span><a className="hero-scroll" href="#overview">Scroll to discover <ArrowRight /></a></div>
    </section>
  )
}
