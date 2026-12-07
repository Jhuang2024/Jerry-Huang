import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PHOTOGRAPHY } from '../data/photography'
import Section from './Section'
import { ArrowRight, CloseIcon } from './Icons'
import { useModal } from '../hooks/useModal'

/* Amateur-photography wall: a uniform 4:5 grid in the site's monochrome
   treatment, color on hover. Click a frame to expand it in a lightbox. */
export default function PhotoWall() {
  const [activePhoto, setActivePhoto] = useState(null)

  const expandPhoto = (event, index) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const offset = (center, viewport) => Math.max(-76, Math.min(76, (center - viewport / 2) * 0.25))
    setActivePhoto({
      index,
      style: event.detail > 0 ? {
        '--photo-entry-x': `${offset(left + width / 2, window.innerWidth)}px`,
        '--photo-entry-y': `${offset(top + height / 2, window.innerHeight)}px`,
      } : undefined,
    })
  }

  return (
    <Section
      id="photo-wall"
      screenLabel="Photo Wall"
      num="01"
      eyebrow="Selected frames"
      title="Twenty-one favorites."
      lead="Shot mostly on a phone, edited on it too. Hover a frame for color, click to expand."
    >
      <div className="photo-wall reveal">
        {PHOTOGRAPHY.map((photo, i) => (
          <figure key={photo.src}>
            <button
              type="button"
              className="photo-expand"
              onClick={(event) => expandPhoto(event, i)}
              aria-label={`Expand photo: ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <PhotoLightbox activePhoto={activePhoto} onClose={() => setActivePhoto(null)} setActivePhoto={setActivePhoto} />
    </Section>
  )
}

/* Expanded-photo lightbox with overlay, Escape close, arrow-key prev/next,
   and focus trap, following the ProjectDrawer open/close orchestration. */
function PhotoLightbox({ activePhoto, onClose, setActivePhoto }) {
  const index = activePhoto?.index ?? null
  const boxRef = useRef(null)
  const closeBtnRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  const stableClose = useCallback(() => closeRef.current(), [])
  useModal(index !== null, boxRef, stableClose, closeBtnRef)
  const count = PHOTOGRAPHY.length
  const navigate = useCallback((step) => {
    setActivePhoto(current => current && {
      index: (current.index + step + count) % count,
      direction: step > 0 ? 'next' : 'prev',
    })
  }, [count, setActivePhoto])

  useEffect(() => {
    if (index === null) return
    const onKey = e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); navigate(1) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); navigate(-1) }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, navigate])
  if (index === null) return null
  const photo = PHOTOGRAPHY[index]

  // Portal to <body> so the route transform cannot contain the fixed overlay.
  return createPortal(
    <div
      className="photo-lightbox show"
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Expanded photo: ${photo.caption}`}
      onClick={onClose}
      tabIndex={-1}
    >
      <button className="lightbox-close" ref={closeBtnRef} onClick={onClose} aria-label="Close expanded photo">
        <CloseIcon />
      </button>
      <button
        className="lightbox-nav prev"
        onClick={(e) => { e.stopPropagation(); navigate(-1) }}
        aria-label="Previous photo"
      >
        <ArrowRight />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img
          key={photo.src}
          src={photo.full ?? photo.src}
          className={photo.full ? 'full-res' : undefined}
          data-photo-entry={activePhoto.direction ?? 'open'}
          style={activePhoto.style}
          onLoad={(event) => { event.currentTarget.dataset.loaded = '' }}
          alt={photo.alt}
        />
        <figcaption>
          {photo.caption}
          <span className="lightbox-count">{index + 1} / {count}</span>
        </figcaption>
      </figure>
      <button
        className="lightbox-nav next"
        onClick={(e) => { e.stopPropagation(); navigate(1) }}
        aria-label="Next photo"
      >
        <ArrowRight />
      </button>
    </div>,
    document.body
  )
}
