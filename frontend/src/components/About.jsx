import './About.css'

export default function About({ about }) {
  return (
    <section id="about" className="container about">
      <div className="about__inner">
        <h2 className="about__title">About me</h2>
        {about.paragraphs.map((text) => (
          <p key={text} className="about__text">{text}</p>
        ))}
        <div className="about__languages">
          <span className="about__label">Languages</span>
          {about.languages.map((lang) => (
            <span key={lang} className="about__chip">{lang}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
