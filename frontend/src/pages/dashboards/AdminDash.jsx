import { useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import DashboardShell from '../../components/DashboardShell.jsx'
import { Stats, Panel, Table, Status, LessonsTable } from '../../components/ui.jsx'
import { PAYMENTS } from '../../data/dash.js'
import { useApi } from '../../api.js'
import { naira } from '../../utils.js'

export default function AdminDash() {
  const { user } = useAuth()
  const people = useApi('/admin/users')
  const inbox = useApi('/messages')
  const all = (people.data || []).map(u => ({ ...u, id: u._id, n: u.name, st: u.status }))
  const users = all.filter(u => u.role !== 'admin')
  const ver = all.filter(u => u.role === 'tutor').map(u => ({ ...u, st: u.verification || 'Pending' }))
  const cmp = (inbox.data || []).map(m => ({ ...m, id: m._id, about: `${m.name} (${m.email}): ${m.message}`, type: m.topic }))
  const change = (id, body) => people.act(`/admin/users/${id}`, 'PATCH', body)
  const error = people.error || inbox.error
  const [rate, setRate] = useState(10)
  const pending = ver.filter(v => v.st === 'Pending').length
  const tabs = [
    { id: 'o', icon: '📊', label: 'Overview', content: <>
      <Stats items={[{ icon: '👥', label: 'Registered users', value: '1,248' }, { icon: '🎓', label: 'Tutors', value: 312 }, { icon: '🛂', label: 'Awaiting verification', value: pending }, { icon: '💰', label: 'Commission this month', value: naira(184000) }]} />
      <Stats items={[{ icon: '📅', label: 'Bookings this week', value: 214 }, { icon: '⚠️', label: 'Open complaints', value: cmp.filter(c => c.st === 'Open').length }, { icon: '⭐', label: 'Average rating', value: '4.7' }, { icon: '📈', label: 'New users (7 days)', value: 86 }]} />
      <Panel title="Platform report"><p className="mb-0 text-body-secondary">Basic reports about platform activity will appear here once the back end is connected.</p></Panel></> },
    { id: 'v', icon: '🛂', label: 'Tutor verification', content: <Panel title="Verification queue"><Table rows={ver} cols={[{ h: 'Tutor', k: 'n' }, { h: 'Email', k: 'email' }, { h: 'Status', f: r => <Status s={r.st} /> },
      { h: 'Action', f: r => r.st === 'Pending' ? <><button className="btn btn-sm btn-primary me-1" onClick={() => change(r.id, { verification: 'Approved' })}>Approve</button><button className="btn btn-sm btn-outline-danger" onClick={() => change(r.id, { verification: 'Rejected' })}>Reject</button></> : 'Done' }]} /></Panel> },
    { id: 'u', icon: '👥', label: 'Users', content: <Panel title="User accounts"><Table rows={users} cols={[{ h: 'Name', k: 'n' }, { h: 'Role', k: 'role' }, { h: 'Email', k: 'email' }, { h: 'Status', f: r => <Status s={r.st} /> },
      { h: '', f: r => <button className="btn btn-sm btn-outline-secondary" onClick={() => change(r.id, { status: r.st === 'Active' ? 'Suspended' : 'Active' })}>{r.st === 'Active' ? 'Suspend' : 'Reactivate'}</button> }]} /></Panel> },
    { id: 'b', icon: '📅', label: 'Bookings', content: <Panel title="All bookings"><LessonsTable admin /></Panel> },
    { id: 'c', icon: '⚠️', label: 'Complaints and reports', content: <Panel title="Messages and complaints from the Contact page"><Table rows={cmp} cols={[{ h: 'About', k: 'about' }, { h: 'Type', k: 'type' }, { h: 'Status', f: r => <Status s={r.st} /> },
      { h: '', f: r => r.st === 'Open' && <button className="btn btn-sm btn-primary" onClick={() => inbox.act(`/messages/${r.id}`, 'PATCH')}>Mark resolved</button> }]} /></Panel> },
    { id: 'p', icon: '💳', label: 'Payments and commission', content: <Panel title="Transactions and commission" action={<label className="d-flex align-items-center gap-2 small">Commission %<input type="number" min="0" max="50" className="form-control form-control-sm" style={{ width: 80 }} value={rate} onChange={e => setRate(+e.target.value)} /></label>}>
      <Table rows={PAYMENTS} cols={[{ h: 'Reference', k: 'ref' }, { h: 'Lesson fee', f: r => naira(r.amt) }, { h: `Platform (${rate}%)`, f: r => naira(r.amt * rate / 100) }, { h: 'Tutor receives', f: r => naira(r.amt * (100 - rate) / 100) }, { h: 'Status', f: r => <Status s={r.status} /> }]} /></Panel> },
  ]
  return <>{error && <div className="alert alert-danger m-3" role="alert">{error}</div>}<DashboardShell user={user} title="Admin dashboard" tabs={tabs} /></>
}
