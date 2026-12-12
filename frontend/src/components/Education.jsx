import Reveal from './Reveal.jsx'
import './Education.css'

export default function Education({ items }) {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <ol className="timeline">
          {items.map((item, i) => (
            <li key={item.title} className="timeline__item">
              <Reveal delay={i * 0.05}>
                <span className="timeline__dot" aria-hidden="true"></span>
                <p className="mono timeline__dates">{item.dates}</p>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__place">{item.place}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
