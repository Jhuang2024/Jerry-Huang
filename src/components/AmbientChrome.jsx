import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function AmbientChrome() {
  const progressRef = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const height = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0})`
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule) }
  }, [pathname])
  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
}
