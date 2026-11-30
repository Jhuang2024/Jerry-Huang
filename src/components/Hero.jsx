import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from './Icons'

export default function Hero() {
  const heroRef = useRef(null)
  const photoRef = useRef(null)
  const [photoOpen, setPhotoOpen] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const photo = photoRef.current
    const motion = window.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    const layers = [
      { name: 'lead', rate: .55 },
      { name: 'body', rate: .22 },
      { name: 'tail', rate: .11 },
    ]
    let frame = 0
    let pointer

    const hide = () => {
      cancelAnimationFrame(frame)
      frame = 0
      pointer = undefined
      delete photo.dataset.tracking
    }
    const draw = () => {
      frame = 0
      if (!motion.matches || document.documentElement.dataset.motion === 'paused') {
        hide()
        return
      }
      let settling = false
      for (const layer of layers) {
        const dx = pointer.x - layer.x
        const dy = pointer.y - layer.y
        const distance = Math.hypot(dx, dy)
        // Keep the lobes connected when the pointer jumps across the hero.
        const step = distance > 1 ? Math.max(layer.rate, 1 - 110 / distance) : 1
        layer.x += dx * step
        layer.y += dy * step
        photo.style.setProperty(`--${layer.name}-position`, `${layer.x.toFixed(1)}px ${layer.y.toFixed(1)}px`)
        settling ||= step < 1
      }
      photo.dataset.tracking = ''
      if (settling) frame = requestAnimationFrame(draw)
    }
    const move = (event) => {
      if (!motion.matches || event.pointerType === 'touch' || document.documentElement.dataset.motion === 'paused' || photoOpen) return
      const bounds = hero.getBoundingClientRect()
      const next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      if (!pointer) layers.forEach(layer => Object.assign(layer, next))
      pointer = next
      if (!frame) frame = requestAnimationFrame(draw)
    }

    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', hide)
    hero.addEventListener('pointercancel', hide)
    motion.addEventListener('change', hide)
    return () => {
      hide()
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', hide)
      hero.removeEventListener('pointercancel', hide)
      motion.removeEventListener('change', hide)
    }
  }, [photoOpen])

  return (
    <section id="home" className="hero" data-screen-label="Hero" ref={heroRef} data-photo-open={photoOpen ? '' : undefined}>
      <div className="hero-media" aria-hidden="true" />
      <div id="campus-photo" className="hero-liquid" ref={photoRef} aria-hidden="true" />
      <div className="hero-topline">
        <button type="button" className="hero-photo-toggle" aria-pressed={photoOpen} aria-controls="campus-photo" onClick={() => setPhotoOpen(open => !open)}>
          <span className="hero-photo-indicator" aria-hidden="true" />
          Reveal campus photo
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
        <div className="hero-art" aria-hidden="true">
          <div className="orbital-field">
            <div className="orbit orbit-one"><i /></div><div className="orbit orbit-two"><i /></div><div className="orbit orbit-three"><i /></div>
            <div className="orb-core"><div className="orb-latitude" /><div className="orb-longitude" /><span>JH</span></div>
            <span className="orb-label label-top">01 / INTELLIGENCE</span><span className="orb-label label-bottom">02 / IMPACT</span>
            <span className="orb-coordinate">37.87° N · 122.26° W</span>
          </div>
          <div className="hero-art-caption"><span className="art-dot" />Systems in motion<span>Always building ↗</span></div>
        </div>
      </div>
      <div className="hero-baseline"><span className="hero-index">PORTFOLIO / JERRY HUANG</span><a className="hero-scroll" href="#overview">Scroll to discover <ArrowRight /></a></div>
    </section>
  )
}
