import content from '../content/content.json'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero profile={content.profile} />
        <About about={content.about} />
      </main>
    </>
  )
}
