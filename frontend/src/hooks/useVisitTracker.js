import { useEffect } from 'react'
 
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
 
// Counts one visit per browser session, using an anonymous random key
export default function useVisitTracker() {
  useEffect(() => {
    if (sessionStorage.getItem('visit-counted')) return
    sessionStorage.setItem('visit-counted', 'yes')
 
    let key = localStorage.getItem('visitor-key')
    if (!key) {
      key = crypto.randomUUID()
      localStorage.setItem('visitor-key', key)
    }
 
    fetch(`${API_URL}/api/visits`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorKey: key }),
    }).catch(() => {}) // the site still works if the API is down
  }, [])
}
 