import Reveal from './Reveal.jsx'
import './Skills.css'

export default function Skills({ groups }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {groups.map((group, i) => (
            <Reveal key={group.name} delay={(i % 4) * 0.05}>
              <div className="card skill-group">
                <h3 className="skill-group__name">{group.name}</h3>
                <div className="skill-group__tags">
                  {group.items.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
