import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { SLIDES, LEVELS, pic } from '../data/site.js'

const DELAY = 4500   // milliseconds each picture stays (4.5 seconds)

export default function HeroSlider() {
  const [i, setI] = useState(0)            // which slide is showing
  const [playing, setPlaying] = useState(true)
  const [q, setQ] = useState('')
  const [lv, setLv] = useState('')
  const nav = useNavigate()
  const s = SLIDES[i]

  // The auto-play engine: after DELAY, move to the next slide. It restarts every time `i` changes
  // (so clicking an arrow or dot never fights the timer), and it stops only if the visitor presses Pause.
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setI(n => (n + 1) % SLIDES.length), DELAY)
    return () => clearTimeout(id)
  }, [i, playing])

  const go = (n) => setI((n + SLIDES.length) % SLIDES.length)
  const search = (e) => { e.preventDefault(); nav(`/tutors?q=${encodeURIComponent(q)}&lv=${encodeURIComponent(lv)}`) }

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured">
      {SLIDES.map((x, k) => <img key={x.img} src={pic(x.img)} alt="" aria-hidden="true" className={`hero-img ${k === i ? 'active' : ''}`} />)}
      <div className="hero-overlay"></div>
      <span className="blob b1"></span><span className="blob b2"></span>
      <div className="container hero-content py-5">
        <span className="glass-pill mb-3">✨ {s.tag}</span>
        <h1 key={i} className="display-2 fade-up tw-max-w-3xl">{s.title}</h1>
        <p key={'p' + i} className="lead fade-up tw-max-w-xl tw-text-blue-100">{s.text}</p>
        <form className="hero-search d-flex flex-wrap gap-1 mt-4" onSubmit={search}>
          <select className="form-select" style={{ flex: '1 1 150px' }} value={lv} onChange={e => setLv(e.target.value)} aria-label="Level">
            <option value="">Any level</option>{LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
          <input className="form-control" style={{ flex: '2 1 200px' }} value={q} onChange={e => setQ(e.target.value)} aria-label="Subject or course" placeholder={s.q ? `Try ${s.q}` : 'Subject or course'} />
          <button className="btn btn-primary px-4">Search tutors</button>
        </form>
        <div className="d-flex flex-wrap gap-2 mt-3">
          <Link to="/subjects" className="btn btn-outline-light">Browse subjects</Link>
          <Link to="/become-a-tutor" className="btn btn-light">Become a tutor</Link>
        </div>
        <div className="d-flex align-items-center gap-3 mt-4 flex-wrap">
          <button className="btn btn-sm btn-outline-light" onClick={() => go(i - 1)} aria-label="Previous slide">‹</button>
          <div className="d-flex gap-2">{SLIDES.map((x, k) => <button key={x.img} className={`dot ${k === i ? 'active' : ''}`} onClick={() => go(k)} aria-label={`Slide ${k + 1}: ${x.tag}`} aria-current={k === i}></button>)}</div>
          <button className="btn btn-sm btn-outline-light" onClick={() => go(i + 1)} aria-label="Next slide">›</button>
          <button className="btn btn-sm btn-outline-light" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? '⏸' : '▶'}</button>
          <div className="hero-progress" aria-hidden="true"><i key={`${i}-${playing}`} style={{ animationPlayState: playing ? 'running' : 'paused' }}></i></div>
        </div>
      </div>
      <div className="hero-floats d-none d-xl-block" aria-hidden="true">
        <div className="glass float f1"><img src={pic('a5')} alt="" width="56" height="56" className="rounded-circle" /><div className="lh-sm"><strong>Hauwa Bello</strong><br /><small>Special-needs educator</small><br /><small>★ 5.0 · ✔ Verified</small></div></div>
        <div className="glass float f2">📅 Lesson booked · Sat 10:00</div>
        <div className="glass float f3">✅ Credentials verified</div>
      </div>
      <svg className="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50C200 110 420 0 720 40s520 70 720 10v40H0z" /></svg>
    </section>
  )
}
