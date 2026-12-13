import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import './Hero.css'

export default function Hero({ profile }) {
  const reduceMotion = useReducedMotion()
  const [typed, setTyped] = useState(reduceMotion ? profile.title : '')

  // Typing effect for my title (FR-45)
  useEffect(() => {
    if (reduceMotion) return
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setTyped(profile.title.slice(0, i))
      if (i >= profile.title.length) clearInterval(timer)
    }, 45)
    return () => clearInterval(timer)
  }, [profile.title, reduceMotion])

  return (
    <section id="home" className="container hero">
      <motion.div
        className="hero__photo-ring"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src={profile.photo} alt={profile.name} className="hero__photo" />
      </motion.div>

      <motion.div
        className="hero__text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <p className="mono hero__hello">Hello, I'm</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="mono hero__title" aria-label={profile.title}>
          {typed}
          {typed.length < profile.title.length && <span className="hero__cursor" aria-hidden="true">|</span>}
        </p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__buttons">
          <a href={profile.cv} className="btn btn--primary" download>Download CV</a>
          <a href="#contact" className="btn">Get in touch</a>
          <Link to="/hiring" className="btn btn--outline-purple">Are you hiring?</Link>
        </div>
      </motion.div>
    </section>
  )
}
