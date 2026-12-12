import './Contact.css'

export default function Contact({ contact }) {
  const linkedinLabel = contact.linkedin.replace('https://www.', '').replace(/\/$/, '')
  const githubLabel = contact.github.replace('https://', '')

  return (
    <section id="contact" className="section section--band contact">
      <div className="container contact__inner">
        <div className="contact__intro">
          <h2 className="section-title contact__title">Let's connect</h2>
          <p className="contact__text">{contact.intro}</p>
        </div>

        <div className="contact__links">
          <a href={`mailto:${contact.email}`} className="contact__link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            {contact.email}
          </a>
          <a href={contact.linkedin} className="contact__link" target="_blank" rel="noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7" /><path d="M8 7v.01" /><path d="M12 17v-4a2 2 0 0 1 4 0v4" /><path d="M12 10v7" /></svg>
            {linkedinLabel}
          </a>
          <a href={contact.github} className="contact__link" target="_blank" rel="noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4 1.5-4-2-6-2.5" /><path d="M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>
            {githubLabel}
          </a>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} Harinder Kaur</span>
          <span>Website designed and built by <strong>Harinder Kaur</strong> · React and PostgreSQL</span>
        </div>
      </footer>
    </section>
  )
}
