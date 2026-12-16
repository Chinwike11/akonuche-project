import { useState } from 'react'
import PageHeader from './PageHeader.jsx'

// The frame every dashboard shares: a sidebar of tabs on the left, the chosen tab on the right.
export default function DashboardShell({ user, title, tabs }) {
  const [tab, setTab] = useState(tabs[0].id)
  const cur = tabs.find(t => t.id === tab)
  return (
    <>
      <PageHeader title={title} crumb="Dashboard" sub={`Welcome back, ${user.name}.`} />
      <div className="container py-4"><div className="row g-4">
        <aside className="col-lg-3">
          <div className="card border-0 shadow-sm overflow-hidden">
            <div className="card-body text-center"><div className="avatar-lg mx-auto mb-2">{user.name[0]}</div><div className="fw-bold">{user.name}</div><span className="badge text-bg-primary">{user.type}</span></div>
            <div className="list-group list-group-flush">
              {tabs.map(t => <button key={t.id} className={`list-group-item list-group-item-action ${t.id === tab ? 'active' : ''}`} onClick={() => setTab(t.id)}>{t.icon} {t.label}</button>)}
            </div>
          </div>
        </aside>
        <section className="col-lg-9" aria-live="polite">{cur.content}</section>
      </div></div>
    </>
  )
}
