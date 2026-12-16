import { useEffect, useState } from 'react'
import { TESTIMONIALS, pic } from '../data/site.js'

export default function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => { const id = setInterval(() => setI(n => (n + 1) % TESTIMONIALS.length), 6000); return () => clearInterval(id) }, [])
  const t = TESTIMONIALS[i]
  return (
    <div className="card border-0 shadow quote-card p-4 p-md-5 text-center tw-max-w-3xl mx-auto">
      <img src={pic(t.img)} alt={t.n} width="84" height="84" className="rounded-circle mx-auto mb-3" />
      <p key={i} className="fs-5 fade-up">“{t.t}”</p>
      <div className="fw-bold">{t.n}</div><small className="text-body-secondary">{t.role}</small>
      <div className="d-flex justify-content-center gap-2 mt-3">
        {TESTIMONIALS.map((x, k) => <button key={x.n} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} className="dot" style={{ background: k === i ? 'var(--bs-primary)' : 'var(--bs-border-color)', width: k === i ? 34 : 18 }}></button>)}
      </div>
    </div>
  )
}
