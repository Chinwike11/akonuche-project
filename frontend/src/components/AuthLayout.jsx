import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { pic, TESTIMONIALS } from '../data/site.js'
import Logo from './Logo.jsx'

const SCENES = ['hero-library', 'hero-mentor', 'hero-graduation', 'hero-family']

// Split screen: left = pictures that change by themselves + a rotating quote, right = the form.
export default function AuthLayout({ title, sub, children, scenes = SCENES, staff }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI(n => (n + 1) % scenes.length), 5500)
    return () => clearInterval(id)
  }, [scenes.length])
  const t = TESTIMONIALS[i % TESTIMONIALS.length]
  return (
    <div className="auth-wrap">
      <aside className="auth-show d-none d-lg-flex">
        {scenes.map((s, k) => <img key={s} src={pic(s)} alt="" aria-hidden="true" className={`auth-img ${k === i ? 'active' : ''}`} />)}
        <div className="auth-ov"></div>
        <span className="blob b1"></span><span className="blob b2"></span>
        <div className="auth-show-content">
          <Link to="/" className="text-decoration-none"><Logo light /></Link>
          <div>
            <h2 className="display-5">{staff ? 'Run Akonuche with confidence.' : 'Learn without limits.'}</h2>
            <p className="lead tw-text-blue-100">{staff ? 'Verify tutors, manage bookings and keep the platform safe.' : 'Verified tutors, simple booking and inclusive support, all in one place.'}</p>
            {!staff && (
              <div key={i} className="glass-quote fade-up">
                <img src={pic(t.img)} alt="" width="52" height="52" className="rounded-circle flex-shrink-0" />
                <div className="small">“{t.t}”<div className="mt-1 fw-semibold">{t.n} · {t.role}</div></div>
              </div>
            )}
            <div className="d-flex gap-2 mt-4">{scenes.map((s, k) => <span key={s} className={`dot ${k === i ? 'active' : ''}`}></span>)}</div>
          </div>
        </div>
      </aside>
      <section className="auth-form">
        <div className="auth-card fade-up">
          <div className="d-lg-none mb-4"><Link to="/" className="text-decoration-none"><Logo /></Link></div>
          <h1 className="display-6 mb-1">{title}</h1>
          {sub && <p className="text-body-secondary mb-4">{sub}</p>}
          {children}
        </div>
      </section>
    </div>
  )
}
