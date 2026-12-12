import Reveal from './Reveal.jsx'
import './Certifications.css'

export default function Certifications({ items }) {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="certs-grid">
          {items.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.06}>
              <div className="card cert">
                {cert.status === 'In progress'
                  ? <span className="cert__badge">In progress</span>
                  : <span className="mono cert__date">{cert.status}</span>}
                <h3 className="cert__name">{cert.name}</h3>
                <p className="cert__provider">{cert.provider}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
