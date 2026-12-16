import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import BookingPanel from '../components/BookingPanel.jsx'
import { pic } from '../data/site.js'
import { useApi } from '../api.js'
import { REVIEWS } from '../data/dash.js'

export default function TutorProfile() {
  const { data: t, error } = useApi(`/tutors/${useParams().id}`)
  if (!t) return <div className="container py-5">{error || 'Loading…'} <Link to="/tutors">Back to results</Link></div>
  return (
    <>
      <PageHeader title={t.n} sub={t.title} crumb="Find a tutor / Profile" />
      <div className="container py-4"><div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm card-body">
            <div className="d-flex gap-3 align-items-center mb-3 flex-wrap">
              <img src={pic(t.img)} alt={t.n} width="120" height="120" className="rounded-4" />
              <div><span className="badge text-bg-success me-1">✔ Verified</span><span className="badge text-bg-success me-1">★ {t.r} ({t.rv} reviews)</span>{t.inc && <span className="badge text-bg-warning">Inclusive education</span>}
                <p className="mb-0 mt-2 text-body-secondary">📍 {t.loc} · {t.m.join(' and ')} lessons · {t.lv}</p></div>
            </div>
            <h2 className="h5">About</h2><p>{t.exp}</p>
            <h2 className="h5">Teaches</h2><p>{t.s.map(x => <span key={x} className="badge bg-body-secondary text-body border me-1">{x}</span>)}</p>
            <h2 className="h5">Qualifications</h2><ul>{t.q.map(x => <li key={x}>{x}</li>)}</ul>
            {t.inc && <div className="alert alert-info">This tutor has relevant special-needs training and experience. Akonuche does not diagnose learners or replace professional assessments.</div>}
          </div>
          <div className="card border-0 shadow-sm card-body mt-4">
            <h2 className="h5">Reviews</h2>
            {REVIEWS.map(r => <div key={r.n} className="border-bottom py-2"><strong>{r.n}</strong> <span className="text-warning">{'★'.repeat(r.r)}</span><div className="text-body-secondary">{r.t}</div></div>)}
          </div>
        </div>
        <div className="col-lg-4"><BookingPanel t={t} /></div>
      </div></div>
    </>
  )
}
