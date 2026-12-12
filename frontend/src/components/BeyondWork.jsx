import Reveal from './Reveal.jsx'
import './BeyondWork.css'

// Each frame gets a slight tilt; hovering or tapping straightens and lifts it.
const tilts = [-2.5, 2, -1.5, 2.5, -2, 1.5]

export default function BeyondWork({ items }) {
  return (
    <section id="beyond" className="section beyond">
      <div className="container">
        <h2 className="section-title">Beyond work</h2>
        <div className="beyond__grid">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              <figure className="polaroid" tabIndex={0} style={{ '--tilt': `${tilts[i % tilts.length]}deg` }}>
                <img src={item.photo} alt={item.alt} className="polaroid__photo" loading="lazy" />
                <figcaption className="polaroid__caption">
                  <strong>{item.title}</strong>
                  <span>{item.line}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
