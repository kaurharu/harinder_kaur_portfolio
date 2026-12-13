import Reveal from './Reveal.jsx'
import './Certifications.css'

// Today's date on the visitor's device, as YYYY-MM-DD
function today() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export default function Certifications({ items }) {
  // A certificate with "hideFrom" stops showing automatically from that date
  const visible = items.filter((cert) => !cert.hideFrom || today() < cert.hideFrom)

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="certs-grid">
          {visible.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 0.06}>
              <div className="card cert">
                {cert.status === 'In progress'
                  ? <span className="cert__badge">In progress</span>
                  : cert.status && <span className="mono cert__date">{cert.status}</span>}
                <h3 className="cert__name">{cert.name}</h3>
                {cert.provider && <p className="cert__provider">{cert.provider}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
