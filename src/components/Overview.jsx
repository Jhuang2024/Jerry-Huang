import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { HERO_STATS } from '../data/home'
import { SITE } from '../data/site'
import { prefersReducedMotion } from '../lib/media'
import { ArrowRight } from './Icons'

/* Render final counts immediately and animate once when motion is enabled. */
export default function Overview() {
  const statsRef = useRef(null)

  useEffect(() => {
    const wrap = statsRef.current
    if (!wrap) return
    if (prefersReducedMotion()) {
      wrap.classList.add('in-view')
      return
    }
    const rafIds = []
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count)
      const prefix = el.dataset.prefix || ''
      const suffix = el.dataset.suffix || ''
      const display = el.dataset.display
      const dur = 1400
      const start = performance.now()
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        const val = Math.round(target * eased)
        el.innerHTML = prefix + (p < 1 ? val.toLocaleString() : display) + (suffix ? `<span class="suffix">${suffix}</span>` : '')
        if (p < 1) rafIds.push(requestAnimationFrame(step))
      }
      rafIds.push(requestAnimationFrame(step))
    }
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view')
          e.target.querySelectorAll('.num').forEach(animateCount)
          so.unobserve(e.target)
        }
      })
    }, { threshold: 0.4 })
    so.observe(wrap)
    return () => {
      so.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  return (
    <section id="overview" className="overview" data-screen-label="Overview">
      <div className="overview-top">
        <img
          className="overview-portrait reveal"
          src="/assets/images/jerry-huang-hero-portrait.webp"
          alt="Jerry Huang seated in a suit in front of a presentation screen"
          loading="lazy"
        />
        <div className="overview-copy">
          <p className="eyebrow reveal">AI founder · Builder · Researcher · Speaker</p>
          <p className="hero-lead reveal">
            I’m building <a className="lead-link" href={SITE.helicyn} target="_blank" rel="noopener noreferrer">Helicyn</a>,
            a San Francisco startup with a working machine-learning prototype for AI data center optimization, now preparing for pilot validation. Previously, I founded EmpowerAIM, led KidsToKids,
            and presented at the United Nations and other global forums.
          </p>
          <Link className="hero-contact reveal" to="/about">More about me <ArrowRight /></Link>
        </div>
      </div>

      <div className="hero-stats reveal" data-delay="2" ref={statsRef}>
        {HERO_STATS.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num" data-count={s.count} data-display={s.display} data-prefix={s.prefix} data-suffix={s.suffix}>
              {s.prefix}{s.display}<span className="suffix">{s.suffix}</span>
            </div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
