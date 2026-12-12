import Reveal from './Reveal.jsx'
import './Experience.css'

export default function Experience({ items }) {
  return (
    <section id="experience" className="section section--band">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="jobs">
          {items.map((job) => (
            <Reveal key={job.title}>
              <article className="card job">
                <p className="mono job__dates">{job.dates}</p>
                <div className="job__body">
                  <h3 className="job__title">{job.title}</h3>
                  <p className="job__org">{job.org}</p>
                  {job.duties && <p className="job__duties">{job.duties}</p>}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
