import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import specialDays from '../content/specialDays.json'
import './GreetingPopup.css'

function todayParts() {
  const now = new Date()
  const yyyy = String(now.getFullYear())
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return { yyyy, mmdd: `${mm}-${dd}`, iso: `${yyyy}-${mm}-${dd}` }
}

// Finds today's special day (FR-15 to FR-18, FR-20)
function findToday() {
  const { yyyy, mmdd, iso } = todayParts()
  return specialDays.days.find((day) => {
    if (!day.enabled) return false
    if (day.type === 'fixed') return day.date === mmdd
    const range = day.dates?.[yyyy]
    return range ? iso >= range.start && iso <= range.end : false
  })
}

export default function GreetingPopup() {
  const [day, setDay] = useState(null)
  const [wished, setWished] = useState(false)

  useEffect(() => {
    // Preview any greeting for testing: add ?greeting=birthday to the address
    const previewId = new URLSearchParams(window.location.search).get('greeting')
    if (previewId) {
      setDay(specialDays.days.find((d) => d.id === previewId) || null)
      return
    }
    const found = findToday()
    if (!found) return
    // Show at most once per day per visitor (FR-19)
    const key = `greeting-shown-${todayParts().iso}`
    if (localStorage.getItem(key)) return
    localStorage.setItem(key, 'yes')
    setDay(found)
  }, [])

  useEffect(() => {
    if (!day) return
    const onKey = (e) => { if (e.key === 'Escape') setDay(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [day])

  const accent = day?.accent || 'var(--accent)'

  return (
    <AnimatePresence>
      {day && (
        <motion.div
          className="greeting__backdrop"
          onClick={() => setDay(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={day.title}
            className="greeting"
            style={{ borderColor: accent }}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <button className="greeting__close" aria-label="Close" onClick={() => setDay(null)}>✕</button>
            {day.photo && <img src={day.photo} alt="" className="greeting__photo" />}
            <p className="mono greeting__label" style={{ color: accent }}>{day.label}</p>
            <h2 className="greeting__title">{day.title}</h2>
            <p className="greeting__message">{day.message}</p>

            {day.wish && !wished && (
              <div className="greeting__buttons">
                <button className="btn btn--primary" style={{ background: accent }} onClick={() => setWished(true)}>
                  Wish Harinder a happy birthday
                </button>
                <button className="btn" onClick={() => setDay(null)}>Maybe later</button>
              </div>
            )}
            {day.wish && wished && (
              <p className="greeting__thanks" style={{ borderColor: accent }}>Thank you so much for the lovely wish! It made my day.</p>
            )}
            {!day.wish && (
              <button className="btn btn--primary" style={{ background: accent, borderColor: accent }} onClick={() => setDay(null)}>
                Continue to my profile
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
