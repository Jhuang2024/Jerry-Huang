import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../data/nav'
import { SITE } from '../data/site'
import { useTheme } from '../context/ThemeContext'
import { ArrowUpRight, MenuBars, CloseIcon, MoonIcon, SunIcon, SearchIcon } from './Icons'

/* Persistent header: wordmark, route-aware top links, Helicyn CTA,
   ⌘K trigger, motion and theme toggles, and the mobile menu toggle. */
export default function Navbar({ menuOpen, onToggleMenu, onOpenCmdk }) {
  const { toggleTheme } = useTheme()
  const [motionPaused, setMotionPaused] = useState(false)
  useEffect(() => { document.documentElement.dataset.motion = motionPaused ? 'paused' : 'running' }, [motionPaused])
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <Link className="brand" to="/" aria-label="Jerry Huang home">
        <span aria-hidden="true">JH<span>.</span></span>
      </Link>
      <nav className="top-links" aria-label="Primary">
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="top-actions">
        <a className="helicyn-btn" href={SITE.helicyn} target="_blank" rel="noopener noreferrer">
          <span className="hb-text">Helicyn</span>
          <ArrowUpRight />
        </a>
        <button
          className="icon-btn cmdk-btn"
          onClick={onOpenCmdk}
          aria-label="Open command menu (Ctrl/Cmd K)"
          aria-haspopup="dialog"
          title="Search & jump (Ctrl/Cmd K)"
        >
          <SearchIcon />
        </button>
        <button className="icon-btn motion-toggle" onClick={() => setMotionPaused(v => !v)} aria-pressed={motionPaused} aria-label={motionPaused ? 'Resume animations' : 'Pause animations'} title={motionPaused ? 'Resume animations' : 'Pause animations'}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{motionPaused ? <path d="M7 4v16l13-8z" /> : <path d="M6 5h4v14H6zm8 0h4v14h-4z" />}</svg>
        </button>
        <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          <MoonIcon className="moon" />
          <SunIcon className="sun" />
        </button>
        <button
          className="icon-btn menu-toggle"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobileMenu"
        >
          <MenuBars className="bars" />
          <CloseIcon className="ex" />
        </button>
      </div>
    </header>
  )
}
