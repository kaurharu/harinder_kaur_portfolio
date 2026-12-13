import { useEffect, useRef, useState } from 'react'
import './Header.css'

const links = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#beyond', label: 'Beyond work' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const headerRef = useRef(null)

  // My name becomes a link only once the photo section has scrolled out of view
  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero) return
    const headerHeight = headerRef.current?.offsetHeight || 0
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: `-${headerHeight}px 0px 0px 0px` }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  // Scrolls so the section heading sits just below the sticky header
  function goTo(e, href) {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const section = document.querySelector(href)
      if (!section) return
      const target = section.querySelector('h2') || section
      const headerHeight = headerRef.current?.offsetHeight || 0
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16
      window.scrollTo({ top, behavior: 'smooth' })
      history.replaceState(null, '', href)
    }))
  }

  function goToTop(e) {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    history.replaceState(null, '', ' ')
  }

  return (
    <header className="header" ref={headerRef}>
      <nav className="container header__inner" aria-label="Main">
        {pastHero
          ? <a href="#home" className="header__name" onClick={goToTop}>Harinder Kaur</a>
          : <span className="header__name">Harinder Kaur</span>}

        <button
          className="header__menu-btn"
          aria-expanded={open}
          aria-controls="main-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <div id="main-links" className={open ? 'header__links header__links--open' : 'header__links'}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => goTo(e, link.href)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
