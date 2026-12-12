import Header from '../components/Header.jsx'
import content from '../content/content.json'

export default function HomePage() {
  const { profile } = content

  return (
    <>
      <Header />
      <main id="home" className="container section">
        <h1 style={{ fontSize: 68 }}>{profile.name}</h1>
        <p className="mono" style={{ color: 'var(--text-soft)' }}>{profile.title}</p>
        <p>{profile.tagline}</p>
      </main>
    </>
  )
}
