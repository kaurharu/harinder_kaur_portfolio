import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <main className="container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
      <p className="mono" style={{ color: 'var(--accent)', margin: 0 }}>404</p>
      <h1 style={{ fontSize: 48 }}>This page doesn't exist.</h1>
      <p style={{ color: 'var(--text-soft)', margin: 0 }}>The link may be old or mistyped.</p>
      <Link to="/" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>Back to my profile</Link>
    </main>
  )
}
