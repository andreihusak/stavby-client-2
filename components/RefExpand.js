'use client'
import { useState } from 'react'

const REFS = [
  {
    name: 'Byt 3+kk Praha',
    status: 'Kompletní rekonstrukce · 78 m²',
    bg: 'linear-gradient(145deg,#d4c5a9 0%,#b8a88e 40%,#8c7b6a 100%)',
  },
  {
    name: 'Dřevostavba RD',
    status: 'Novostavba na klíč · 145 m²',
    bg: 'linear-gradient(160deg,#c8bfb0 0%,#a89880 50%,#7a6e62 100%)',
  },
  {
    name: 'Hrubá stavba & střecha',
    status: 'Valbová střecha · 120 m²',
    bg: 'linear-gradient(120deg,#e0d8ce 0%,#c4b8a8 60%,#9a8e80 100%)',
  },
  {
    name: 'Rodinný dům',
    status: 'Kompletní rekonstrukce · 210 m²',
    bg: 'linear-gradient(155deg,#ccc4b8 0%,#b4a898 50%,#8e8278 100%)',
    last: true,
  },
]

export default function RefExpand() {
  const [expanded, setExpanded] = useState({})

  const toggle = (i) => setExpanded((prev) => ({ ...prev, [i]: !prev[i] }))

  return (
    <div className="ref-expand-wrap">
      {REFS.map((ref, i) => (
        <div key={i} className={`ref-col${ref.last ? ' ref-col--last' : ''}${expanded[i] ? ' ref-col--open' : ''}`}>
          <div className="ref-col-text">
            <div className="ref-col-inner">
              <p className="ref-col-name">{ref.name}</p>
              <p className="ref-col-status">{ref.status}</p>
            </div>
            <button
              className="ref-col-toggle"
              onClick={() => toggle(i)}
              aria-label={expanded[i] ? 'Skrýt foto' : 'Zobrazit foto'}
            >
              <svg
                className={`ref-col-arrow${expanded[i] ? ' ref-col-arrow--up' : ''}`}
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M4 6.5L9 11.5L14 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="ref-col-image-wrap">
            <div className="ref-col-image-inner">
              <div className="ref-col-image" style={{ background: ref.bg }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
