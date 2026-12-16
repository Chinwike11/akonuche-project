import { Link } from 'react-router-dom'
import { pic } from '../data/site.js'
import { naira } from '../utils.js'

export default function TutorCard({ t }) {
  return (
    <article className="card border-0 shadow-sm h-100 lift">
      <div className="card-body d-flex gap-3">
        <img src={pic(t.img)} alt={t.n} width="88" height="88" className="rounded-4 flex-shrink-0 tw-object-cover" />
        <div className="flex-grow-1">
          <div className="d-flex justify-content-between gap-2">
            <div>
              <h3 className="h5 mb-0"><Link to={`/tutors/${t.id}`} className="text-decoration-none">{t.n}</Link></h3>
              <small className="text-body-secondary">{t.title}</small>
            </div>
            <div className="text-end text-nowrap fw-bold">{naira(t.p)}<br /><small className="text-body-secondary fw-normal">per hour</small></div>
          </div>
          <p className="my-2 small">{t.exp}</p>
          <div className="d-flex flex-wrap gap-1">
            {t.s.map(x => <span key={x} className="badge bg-body-secondary text-body border">{x}</span>)}
            <span className="badge text-bg-primary">{t.lv}</span>
            <span className="badge text-bg-secondary">{t.loc}</span>
            {t.inc && <span className="badge text-bg-warning">Inclusive education</span>}
            <span className="badge text-bg-success">★ {t.r} ({t.rv})</span>
          </div>
        </div>
      </div>
    </article>
  )
}
