import { useState } from 'react'
import DashboardShell from '../../components/DashboardShell.jsx'
import { Stats, Panel, Table, Status, LessonsTable, PaymentsTable } from '../../components/ui.jsx'
import { useApi } from '../../api.js'

export default function OrgDash({ user }) {
  const { data, error, act } = useApi('/training')
  const reqs = (data || []).map(r => ({ ...r, id: r._id }))
  const [f, setF] = useState({ topic: '', size: 10, mode: 'Online', date: '' })
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const add = async e => { e.preventDefault(); if (await act('/training', 'POST', f)) setF({ topic: '', size: 10, mode: 'Online', date: '' }) }
  const tabs = [
    { id: 'o', icon: '🏠', label: 'Overview', content: <Stats items={[{ icon: '👥', label: 'Training requests', value: reqs.length }, { icon: '📅', label: 'Upcoming sessions', value: 2 }, { icon: '🎓', label: 'Staff trained', value: 38 }, { icon: '💳', label: 'Spent this quarter', value: '₦210,000' }]} /> },
    { id: 'r', icon: '📝', label: 'Training requests', content: <>
      <Panel title="Request individual or group tutoring"><form onSubmit={add}><div className="row g-3">
        <div className="col-md-6"><label className="form-label" htmlFor="ot">Topic or skill</label><input id="ot" className="form-control" required value={f.topic} onChange={set('topic')} placeholder="e.g. Programming for beginners" /></div>
        <div className="col-md-2"><label className="form-label" htmlFor="os">Group size</label><input id="os" type="number" min="1" className="form-control" value={f.size} onChange={set('size')} /></div>
        <div className="col-md-2"><label className="form-label" htmlFor="om">Mode</label><select id="om" className="form-select" value={f.mode} onChange={set('mode')}><option>Online</option><option>In person</option></select></div>
        <div className="col-md-2"><label className="form-label" htmlFor="od">Date</label><input id="od" type="date" className="form-control" required value={f.date} onChange={set('date')} /></div></div>
        <button className="btn btn-primary mt-3">Send request</button></form></Panel>
      <Panel title="Your requests">{error && <div className="alert alert-danger">{error}</div>}<Table rows={reqs} cols={[{ h: 'Topic', k: 'topic' }, { h: 'Group', k: 'size' }, { h: 'Mode', k: 'mode' }, { h: 'Date', k: 'date' }, { h: 'Status', f: r => <Status s={r.status} /> }]} /></Panel></> },
    { id: 'b', icon: '📅', label: 'Bookings', content: <Panel title="Bookings"><LessonsTable /></Panel> },
    { id: 'p', icon: '💳', label: 'Payments', content: <Panel title="Payments"><PaymentsTable /></Panel> },
  ]
  return <DashboardShell user={user} title="Organisation dashboard" tabs={tabs} />
}
