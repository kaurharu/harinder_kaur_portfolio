import { Link } from 'react-router'
import EmployerForm from '../components/EmployerForm.jsx'

export default function HiringPage() {
  return (
    <>
      <header className="header">
        <nav className="container header__inner" aria-label="Main">
          <Link to="/" className="header__name">Harinder Kaur</Link>
          <Link to="/" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center', fontSize: 14, color: 'var(--text-soft)' }}>← Back to my profile</Link>
        </nav>
      </header>
      <main className="container" style={{ maxWidth: 820, padding: '72px 24px 96px' }}>
        <p className="mono" style={{ margin: 0, fontSize: 14, color: 'var(--accent)' }}>for employers</p>
        <h1 style={{ fontSize: 52, lineHeight: 1.05, margin: '8px 0 14px' }}>Are you hiring?</h1>
        <p style={{ margin: '0 0 40px', fontSize: 17, color: 'var(--text-soft)' }}>
          I would love your feedback on my skills, or to hear about a role. Every field is optional, so share as much or as little as you like.
        </p>
        <EmployerForm />
      </main>
    </>
  )
}
