import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardShell from '../../components/DashboardShell.jsx'
import { Stats, Panel, LessonsTable, PaymentsTable, ProfileForm, Table } from '../../components/ui.jsx'
import { useApi } from '../../api.js'

export default function ParentDash({ user }) {
  const { data, error, act } = useApi('/children')
  const kids = (data || []).map(k => ({ ...k, id: k._id }))
  const [f, setF] = useState({ n: '', lv: '', need: '' })
  const add = async e => { e.preventDefault(); if (await act('/children', 'POST', f)) setF({ n: '', lv: '', need: '' }) }
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const tabs = [
    { id: 'o', icon: '🏠', label: 'Overview', content: <>
      <Stats items={[{ icon: '🧒', label: 'Children', value: kids.length }, { icon: '📅', label: 'Upcoming lessons', value: 3 }, { icon: '🧩', label: 'Specialist tutors saved', value: 1 }, { icon: '💳', label: 'Spent this month', value: '₦31,000' }]} />
      <Panel title="Quick actions"><div className="d-flex flex-wrap gap-2"><Link to="/tutors" className="btn btn-primary">Find a tutor</Link><Link to="/tutors?q=Learning support" className="btn btn-outline-primary">Find specialist support</Link></div></Panel></> },
    { id: 'c', icon: '🧒', label: 'My children', content: <>
      <Panel title="Learner profiles">{error && <div className="alert alert-danger">{error}</div>}<Table rows={kids} cols={[{ h: 'Name', k: 'n' }, { h: 'Level', k: 'lv' }, { h: 'Learning information shared with tutors', f: r => r.need || '—' }, { h: '', f: r => <button className="btn btn-sm btn-outline-danger" onClick={() => act(`/children/${r.id}`, 'DELETE')}>Remove</button> }]} /></Panel>
      <Panel title="Add a child"><form onSubmit={add}><div className="row g-3">
        <div className="col-md-6"><label className="form-label" htmlFor="kn">Name</label><input id="kn" className="form-control" required value={f.n} onChange={set('n')} /></div>
        <div className="col-md-6"><label className="form-label" htmlFor="kl">Level</label><input id="kl" className="form-control" required value={f.lv} onChange={set('lv')} /></div>
        <div className="col-12"><label className="form-label" htmlFor="kd">Learning information (optional)</label><textarea id="kd" className="form-control" rows="2" value={f.need} onChange={set('need')}></textarea>
          <div className="form-text">Only share what a tutor needs. Akonuche does not diagnose learners and protects sensitive information.</div></div></div>
        <button className="btn btn-primary mt-3">Add child</button></form></Panel></> },
    { id: 'b', icon: '📅', label: 'Bookings', content: <Panel title="Bookings for my children"><LessonsTable /></Panel> },
    { id: 'p', icon: '💳', label: 'Payments', content: <Panel title="Payment history"><PaymentsTable /></Panel> },
    { id: 'a', icon: '⚙️', label: 'Account', content: <Panel title="My account"><ProfileForm fields={[['Full name', 'text', user.name], ['Email', 'email', user.email || ''], ['Phone', 'tel', ''], ['Location', 'text', 'Abuja']]} /></Panel> },
  ]
  return <DashboardShell user={user} title="Parent dashboard" tabs={tabs} />
}
