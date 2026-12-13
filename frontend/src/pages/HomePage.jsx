import About from '../components/About.jsx'
import BeyondWork from '../components/BeyondWork.jsx'
import Certifications from '../components/Certifications.jsx'
import Contact from '../components/Contact.jsx'
import Education from '../components/Education.jsx'
import Experience from '../components/Experience.jsx'
import GreetingPopup from '../components/GreetingPopup.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import Skills from '../components/Skills.jsx'
import content from '../content/content.json'
import useVisitTracker from '../hooks/useVisitTracker.js'

export default function HomePage() {
  useVisitTracker()

  return (
    <>
      <Header />
      <main>
        <Hero profile={content.profile} />
        <About about={content.about} />
        <Education items={content.education} />
        <Experience items={content.experience} />
        <Skills groups={content.skills} />
        <Projects items={content.projects} earlier={content.earlierProjects} />
        <Certifications items={content.certifications} />
        <BeyondWork items={content.beyondWork} />
        <Contact contact={content.contact} />
      </main>
      <GreetingPopup />
    </>
  )
}
