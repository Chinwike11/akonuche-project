import { useState } from 'react'
import DashboardShell from '../../components/DashboardShell.jsx'
import { Stats, Panel, Table, Status, ProfileForm } from '../../components/ui.jsx'
import { REVIEWS } from '../../data/dash.js'
import { useApi } from '../../api.js'
import { COMM } from '../../data/site.js'
import { naira } from '../../utils.js'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const TIMES = ['Morning', 'Afternoon', 'Evening']

export default function TutorDash({ user }) {
  const { data, error, act } = useApi('/bookings')
  const reqs = (data || []).map(b => ({ ...b, id: b._id, from: b.studentName }))
  const [free, setFree] = useState({ 'Mon-Evening': true, 'Wed-Evening': true, 'Sat-Morning': true })
  const decide = (id, status) => act(`/bookings/${id}`, 'PATCH', { status })
  const pending = reqs.filter(r => r.status === 'Pending').length
  const done = reqs.filter(r => r.status === 'Accepted')
  const tabs = [
    { id: 'o', icon: '🏠', label: 'Overview', content: <>
      <Stats items={[{ icon: '💰', label: 'Earned this month', value: '₦58,500' }, { icon: '📩', label: 'Pending requests', value: pending }, { icon: '⭐', label: 'Average rating', value: '4.8' }, { icon: '✔️', label: 'Verification', value: 'Pending' }]} />
      <Panel title="Profile completeness"><div className="progress mb-2" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"><div className="progress-bar" style={{ width: '80%' }}>80%</div></div>
        <small className="text-body-secondary">Upload your credentials to get a Verified badge. Verified tutors get more bookings.</small></Panel></> },
    { id: 'r', icon: '📩', label: 'Booking requests', content: <Panel title="Booking requests">{error && <div className="alert alert-danger">{error}</div>}<Table rows={reqs} cols={[{ h: 'From', k: 'from' }, { h: 'Subject', k: 'subject' }, { h: 'When', k: 'when' }, { h: 'Mode', k: 'mode' }, { h: 'Status', f: r => <Status s={r.status} /> },
      { h: '', f: r => r.status === 'Pending' && <><button className="btn btn-sm btn-primary me-1" onClick={() => decide(r.id, 'Accepted')}>Accept</button><button className="btn btn-sm btn-outline-danger" onClick={() => decide(r.id, 'Declined')}>Decline</button></> }]} /></Panel> },
    { id: 'v', icon: '🗓️', label: 'Availability', content: <Panel title="When are you free?"><div className="table-responsive"><table className="table text-center align-middle"><thead><tr><th></th>{DAYS.map(d => <th key={d}>{d}</th>)}</tr></thead><tbody>
      {TIMES.map(t => <tr key={t}><th className="text-start">{t}</th>{DAYS.map(d => { const k = `${d}-${t}`; return <td key={k}><input type="checkbox" className="form-check-input" aria-label={k} checked={!!free[k]} onChange={() => setFree({ ...free, [k]: !free[k] })} /></td> })}</tr>)}</tbody></table></div></Panel> },
    { id: 'e', icon: '💰', label: 'Earnings', content: <Panel title={`Earnings (platform commission ${COMM * 100}%)`}><Table rows={done.length ? done : []} cols={[{ h: 'Lesson', k: 'subject' }, { h: 'Student', k: 'from' }, { h: 'Fee', f: r => naira(r.fee) }, { h: 'Commission', f: r => naira(r.fee * COMM) }, { h: 'You receive', f: r => <strong>{naira(r.fee * (1 - COMM))}</strong> }]} /></Panel> },
    { id: 'w', icon: '⭐', label: 'Reviews', content: <Panel title="Reviews">{REVIEWS.map(r => <div key={r.n} className="border-bottom py-2"><strong>{r.n}</strong> <span className="text-warning">{'★'.repeat(r.r)}</span><div className="text-body-secondary">{r.t}</div></div>)}</Panel> },
    { id: 'p', icon: '⚙️', label: 'Profile and credentials', content: <Panel title="Profile and credentials"><ProfileForm fields={[['Full name', 'text', user.name], ['Hourly rate (₦)', 'number', 6500], ['Location', 'text', 'Lagos'], ['Subjects', 'text', 'Chemistry, Biology']]}>
      <div className="mt-3"><label className="form-label" htmlFor="cred">Upload credentials for verification</label><input id="cred" type="file" className="form-control" /></div>
      <div className="form-check mt-3"><input id="inc" type="checkbox" className="form-check-input" /><label className="form-check-label" htmlFor="inc">I offer inclusive or special-needs education support</label></div></ProfileForm></Panel> },
  ]
  return <DashboardShell user={user} title="Tutor dashboard" tabs={tabs} />
}
