import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import crypto from 'node:crypto'
import { pool } from './db.js'
 
const app = express()
const PORT = process.env.PORT || 3001
app.set('trust proxy', 1) // Render sits in front of the API
 
app.use(helmet())
app.use(cors({ origin: process.env.ALLOWED_ORIGIN }))
app.use(express.json({ limit: '20kb' }))
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))
 
// Turns empty text into null and trims it to a safe length
const text = (v, max) => {
  if (typeof v !== 'string') return null
  const t = v.trim()
  return t ? t.slice(0, max) : null
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const newId = () =>
  'EMP-' + Array.from(crypto.randomBytes(6), (b) => CHARS[b % CHARS.length]).join('')
 
// Is the server and database running?
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok' })
  } catch {
    res.status(500).json({ status: 'database not reachable' })
  }
})
 
// Counts a visit (anonymous browser key only)
app.post('/api/visits', async (req, res) => {
  const key = req.body?.visitorKey
  if (!UUID.test(key || '')) return res.status(400).json({ error: 'Invalid visitor key' })
  try {
    await pool.query(
      `INSERT INTO visitors (visitor_key) VALUES ($1)
       ON CONFLICT (visitor_key)
       DO UPDATE SET visit_count = visitors.visit_count + 1, last_visit = now()`,
      [key]
    )
    res.status(204).end()
  } catch {
    res.status(500).json({ error: 'Could not save the visit' })
  }
})
 
// Saves an employer response
app.post('/api/responses', async (req, res) => {
  const b = req.body || {}
  const r = {
    importantSkills: text(b.importantSkills, 1000),
    alignedSkills: Array.isArray(b.alignedSkills)
      ? b.alignedSkills.map((s) => text(s, 100)).filter(Boolean).slice(0, 20)
      : [],
    alignedOther: text(b.alignedOther, 150),
    skillsToDevelop: text(b.skillsToDevelop, 1000),
    interested: b.interested === true,
    email: text(b.email, 254),
    role: text(b.role, 150),
    company: text(b.company, 150),
    duties: text(b.duties, 2000),
    jobLink: text(b.jobLink, 500),
  }
  if (r.email && !EMAIL.test(r.email)) return res.status(400).json({ error: 'Invalid email' })
  if (r.jobLink && !r.jobLink.startsWith('https://')) return res.status(400).json({ error: 'Link must start with https://' })
 
  const hasAnswer = r.interested || r.alignedSkills.length > 0 ||
    [r.importantSkills, r.alignedOther, r.skillsToDevelop, r.email, r.role, r.company, r.duties, r.jobLink].some(Boolean)
  if (!hasAnswer) return res.status(400).json({ error: 'Please answer at least one question' })
 
  // Anonymous ID only when there is no email and no company
  const anonymousId = !r.email && !r.company ? newId() : null
 
  try {
    await pool.query(
      `INSERT INTO employer_responses
       (anonymous_id, important_skills, aligned_skills, aligned_other, skills_to_develop,
        interested, email, role, company, duties, job_link)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [anonymousId, r.importantSkills, r.alignedSkills.length ? r.alignedSkills : null, r.alignedOther,
       r.skillsToDevelop, r.interested, r.email, r.role, r.company, r.duties, r.jobLink]
    )
    res.status(201).json({ saved: true, anonymousId })
  } catch {
    res.status(500).json({ error: 'Could not save your response' })
  }
})
 
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
 