import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import TutorCard from '../components/TutorCard.jsx'
import { LEVELS } from '../data/site.js'
import { useApi } from '../api.js'
import { naira } from '../utils.js'

export default function FindTutor() {
  const [p] = useSearchParams()
  const { data, error } = useApi('/tutors')
  const TUTORS = data || []
  const [f, setF] = useState({ q: p.get('q') || '', lv: p.get('lv') || '', mode: '', loc: '', max: 20000, inc: false })
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const q = f.q.toLowerCase()
  const res = TUTORS.filter(t => (!q || (t.n + t.s.join(' ') + t.title).toLowerCase().includes(q)) && (!f.lv || t.lv === f.lv) && (!f.mode || t.m.includes(f.mode)) && (!f.loc || t.loc === f.loc) && t.p <= +f.max && (!f.inc || t.inc))
  return (
    <>
      <PageHeader title="Find a tutor" sub="Filter by subject, level, location, price and teaching mode." crumb="Find a tutor" />
      <div className="container py-4"><div className="row g-4">
        <div className="col-lg-3">
          <form className="card border-0 shadow-sm card-body" onSubmit={e => e.preventDefault()} aria-label="Filters">
            <h2 className="h5">Filters</h2>
            <label className="form-label" htmlFor="q">Subject or name</label><input id="q" className="form-control mb-3" value={f.q} onChange={set('q')} />
            <label className="form-label" htmlFor="lv">Level</label><select id="lv" className="form-select mb-3" value={f.lv} onChange={set('lv')}><option value="">Any</option>{LEVELS.map(l => <option key={l}>{l}</option>)}</select>
            <label className="form-label" htmlFor="mode">Teaching mode</label><select id="mode" className="form-select mb-3" value={f.mode} onChange={set('mode')}><option value="">Any</option><option>Online</option><option>In person</option></select>
            <label className="form-label" htmlFor="loc">Location</label><select id="loc" className="form-select mb-3" value={f.loc} onChange={set('loc')}><option value="">Anywhere</option>{[...new Set(TUTORS.map(t => t.loc))].map(l => <option key={l}>{l}</option>)}</select>
            <label className="form-label" htmlFor="max">Max price: {naira(+f.max)}</label><input id="max" type="range" className="form-range mb-3" min="2000" max="20000" step="500" value={f.max} onChange={set('max')} />
            <div className="form-check"><input id="inc" type="checkbox" className="form-check-input" checked={f.inc} onChange={set('inc')} /><label className="form-check-label" htmlFor="inc">Inclusive education only</label></div>
          </form>
        </div>
        <div className="col-lg-9">
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <h2 className="h4 mb-3">{res.length} {res.length === 1 ? 'tutor' : 'tutors'} found</h2>
          <div className="tw-grid tw-gap-3">{res.length ? res.map(t => <TutorCard key={t.id} t={t} />) : <div className="alert alert-info">No tutors match. Try raising the price limit or clearing a filter.</div>}</div>
        </div>
      </div></div>
    </>
  )
}
