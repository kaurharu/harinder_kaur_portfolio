import './Projects.css'
import Reveal from './Reveal.jsx'

export default function Projects({ items, earlier }) {
  return (
    <section id="projects" className="section section--band">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {items.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.08}>
              <article className="card project">
                <p className="mono project__meta">{project.meta}</p>
                <h3 className="project__name">{project.name}</h3>
                <p className="project__desc">{project.desc}</p>
                <div className="project__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="mono project__tag">{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="projects__earlier">
          <strong>Earlier projects:</strong> {earlier}
        </p>
      </div>
    </section>
  )
}
