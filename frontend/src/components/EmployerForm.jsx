import { useState } from 'react'
import content from '../content/content.json'
import './EmployerForm.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Q2 tick boxes come from the same skills list as the Skills section (FR-35)
const skillOptions = content.skills.map((group) => group.name)

const empty = {
  importantSkills: '', alignedSkills: [], alignedOther: '', skillsToDevelop: '',
  interested: false, email: '', role: '', company: '', duties: '', jobLink: '',
}

const emailOk = (v) => v === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const linkOk = (v) => v === '' || v.startsWith('https://')

export default function EmployerForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [anonymousId, setAnonymousId] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const toggleSkill = (skill) => {
    const list = form.alignedSkills.includes(skill)
      ? form.alignedSkills.filter((s) => s !== skill)
      : [...form.alignedSkills, skill]
    setForm({ ...form, alignedSkills: list })
  }

  // Send becomes active once at least one field has a value (FR-28)
  const hasValue = Object.entries(form).some(([, v]) =>
    Array.isArray(v) ? v.length > 0 : typeof v === 'boolean' ? v : v.trim() !== ''
  )
  const valid = emailOk(form.email.trim()) && linkOk(form.jobLink.trim())

  async function handleSubmit(e) {
    e.preventDefault()
    if (!hasValue || !valid) return
    setStatus('sending')
    try {
      const res = await fetch(`${API_URL}/api/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Not saved')
      const data = await res.json()
      setAnonymousId(data.anonymousId || '')
      setStatus('sent')
      setForm(empty)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="card form-thanks" role="status">
        <h2>Thank you!</h2>
        <p>Your response has been sent. I really appreciate your time.</p>
        {anonymousId && <p>Your reference ID is <strong className="mono">{anonymousId}</strong>. Keep it if you'd like me to delete your response later.</p>}
      </div>
    )
  }

  return (
    <form className="employer-form" onSubmit={handleSubmit} noValidate>
      <fieldset className="card form-group">
        <legend>Your feedback</legend>
        <label className="field">1. Which skills do you think are important these days?
          <textarea rows="3" maxLength="1000" value={form.importantSkills} onChange={update('importantSkills')} />
        </label>

        <div className="field">
          <p>2. Which of these skills align with my existing skills?</p>
          <div className="ticks">
            {skillOptions.map((skill) => (
              <label key={skill} className="tick">
                <input type="checkbox" checked={form.alignedSkills.includes(skill)} onChange={() => toggleSkill(skill)} />
                {skill}
              </label>
            ))}
          </div>
          <label className="field field--small">Other
            <input type="text" maxLength="150" value={form.alignedOther} onChange={update('alignedOther')} />
          </label>
        </div>

        <label className="field">3. Which skills should I keep developing, or which useful skills could I learn next?
          <textarea rows="3" maxLength="1000" value={form.skillsToDevelop} onChange={update('skillsToDevelop')} />
        </label>
      </fieldset>

      <fieldset className="card form-group form-group--purple">
        <legend>Interested in my profile?</legend>
        <label className="tick tick--big">
          <input type="checkbox" checked={form.interested} onChange={(e) => setForm({ ...form, interested: e.target.checked })} />
          I am interested in your profile. Please contact me.
        </label>
        <label className="field">Email address
          <input type="email" maxLength="254" placeholder="name@company.com" value={form.email} onChange={update('email')} aria-invalid={!emailOk(form.email.trim())} />
        </label>
        {!emailOk(form.email.trim()) && <p className="form-note form-note--error">Please check the email address format.</p>}
        {form.interested && form.email.trim() === '' && <p className="form-note">Please add your email so I can contact you. You can still send without it.</p>}
      </fieldset>

      <fieldset className="card form-group">
        <legend>Hiring details</legend>
        <div className="field-row">
          <label className="field">Role being hired for
            <input type="text" maxLength="150" value={form.role} onChange={update('role')} />
          </label>
          <label className="field">Company name
            <input type="text" maxLength="150" value={form.company} onChange={update('company')} />
          </label>
        </div>
        <label className="field">Duties
          <textarea rows="4" maxLength="2000" value={form.duties} onChange={update('duties')} />
        </label>
        <label className="field">Link to the job description (for example LinkedIn or Seek)
          <input type="url" maxLength="500" placeholder="https://" value={form.jobLink} onChange={update('jobLink')} aria-invalid={!linkOk(form.jobLink.trim())} />
        </label>
        {!linkOk(form.jobLink.trim()) && <p className="form-note form-note--error">The link must start with https://</p>}
      </fieldset>

      <div className="form-footer">
        <p className="form-privacy">Privacy: I store only what you enter here. Only I can see it, and I never share it. To have your response deleted, email me with your email address, company name or the reference ID shown after sending.</p>
        <button type="submit" className="btn btn--primary" disabled={!hasValue || !valid || status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
      </div>
      {status === 'error' && <p className="form-note form-note--error" role="alert">Sorry, your response could not be sent. Please try again later.</p>}
    </form>
  )
}
