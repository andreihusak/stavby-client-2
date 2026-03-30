'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'

const FALLBACK_GRADIENTS = [
  'linear-gradient(145deg, #d4c5a9 0%, #b8a88e 40%, #8c7b6a 100%)',
  'linear-gradient(160deg, #c0b8ac 0%, #a49080 50%, #7a6e62 100%)',
  'linear-gradient(120deg, #ddd5c8 0%, #beb0a0 60%, #968a7e 100%)',
  'linear-gradient(155deg, #cac2b6 0%, #b0a496 50%, #8a7e74 100%)',
]

const SCROLL_AMOUNT = 0.36 // fraction of viewport width per click

export default function GalStrip({ images = [] }) {
  const stripRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollState = useCallback(() => {
    const strip = stripRef.current
    if (!strip) return
    setCanScrollLeft(strip.scrollLeft > 4)
    setCanScrollRight(strip.scrollLeft < strip.scrollWidth - strip.clientWidth - 4)
  }, [])

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return

    updateScrollState()
    strip.addEventListener('scroll', updateScrollState, { passive: true })

    let isDown = false
    let startX
    let scrollLeft

    function onMouseDown(e) {
      isDown = true
      strip.classList.add('is-dragging')
      startX = e.pageX - strip.offsetLeft
      scrollLeft = strip.scrollLeft
    }
    function onMouseLeave() {
      isDown = false
      strip.classList.remove('is-dragging')
    }
    function onMouseUp() {
      isDown = false
      strip.classList.remove('is-dragging')
    }
    function onMouseMove(e) {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - strip.offsetLeft
      strip.scrollLeft = scrollLeft - (x - startX) * 1.5
    }

    strip.addEventListener('mousedown', onMouseDown)
    strip.addEventListener('mouseleave', onMouseLeave)
    strip.addEventListener('mouseup', onMouseUp)
    strip.addEventListener('mousemove', onMouseMove)

    return () => {
      strip.removeEventListener('scroll', updateScrollState)
      strip.removeEventListener('mousedown', onMouseDown)
      strip.removeEventListener('mouseleave', onMouseLeave)
      strip.removeEventListener('mouseup', onMouseUp)
      strip.removeEventListener('mousemove', onMouseMove)
    }
  }, [updateScrollState])

  const scrollBy = useCallback((dir) => {
    const strip = stripRef.current
    if (!strip) return
    strip.scrollBy({ left: dir * window.innerWidth * SCROLL_AMOUNT, behavior: 'smooth' })
  }, [])

  const cells = images.length > 0 ? images : FALLBACK_GRADIENTS.map((bg, i) => ({
    _id: `fallback-${i}`,
    label: ['Koupelna & kuchyně', 'Fasáda & zateplení', 'Dřevostavba exteriér', 'Terasa & balkon'][i],
    _fallbackBg: bg,
  }))

  return (
    <div className="gal-section" data-reveal>
      <div className="section-header" style={{ marginTop: 'var(--vflow-small)' }}>
        <hr className="rule" />
        <div className="section-title-row">
          <h2 className="section-title">Ukázky z práce</h2>
          <div className="gal-controls">
            <button
              className="gal-btn"
              aria-label="Posunout vlevo"
              disabled={!canScrollLeft}
              onClick={() => scrollBy(-1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              className="gal-btn"
              aria-label="Posunout vpravo"
              disabled={!canScrollRight}
              onClick={() => scrollBy(1)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="gal-strip" id="gal-strip" ref={stripRef}>
        {cells.map((cell, i) => (
          <div
            key={cell._id}
            className="gal-cell"
            style={cell._fallbackBg ? { background: cell._fallbackBg } : undefined}
          >
            {cell.image?.asset?.url && (
              <Image
                src={cell.image.asset.url}
                alt={cell.image.alt || cell.label || ''}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 767px) 72vw, 36vw"
              />
            )}
            {cell.label && (
              <span className="gal-cell-label">{cell.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
