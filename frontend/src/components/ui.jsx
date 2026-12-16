import { useState } from 'react'
import { PAYMENTS } from '../data/dash.js'
import { useApi } from '../api.js'
import { naira } from '../utils.js'

// Small building blocks used by every dashboard.
export const Stats = ({ items }) => (
  <div className="row row-cols-2 row-cols-xl-4 g-3 mb-4">
    {items.map(s => (
      <div className="col" key={s.label}>
        <div className="card border-0 shadow-sm h-100"><div className="card-body d-flex align-items-center gap-3">
          <div className="tw-grid tw-place-items-center tw-w-12 tw-h-12 tw-rounded-xl tw-bg-blue-100 dark:tw-bg-blue-900 tw-text-xl">{s.icon}</div>
          <div><div className="fs-4 fw-bold lh-1">{s.value}</div><small className="text-body-secondary">{s.label}</small></div>
        </div></div>
      </div>
    ))}
  </div>
)
const TONE = { Confirmed: 'success', Pending: 'warning', Completed: 'secondary', Cancelled: 'danger', Approved: 'success', Rejected: 'danger', Open: 'warning', Resolved: 'success', Active: 'success', Suspended: 'danger', Paid: 'success', Refunded: 'info', Accepted: 'success', Declined: 'danger' }
export const Status = ({ s }) => <span className={`badge text-bg-${TONE[s] || 'secondary'}`}>{s}</span>
export const Panel = ({ title, action, children }) => (
  <div className="card border-0 shadow-sm mb-4"><div className="card-body">
    <div className="d-flex justify-content-between align-items-center mb-3"><h2 className="h5 mb-0">{title}</h2>{action}</div>{children}
  </div></div>
)
// cols: [{h:'Heading', k:'fieldName'}  or  {h:'Heading', f:(row)=>JSX}]
export const Table = ({ cols, rows }) => (
  <div className="table-responsive"><table className="table align-middle mb-0">
    <thead><tr>{cols.map(c => <th key={c.h}>{c.h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={r.id ?? i}>{cols.map(c => <td key={c.h}>{c.f ? c.f(r) : r[c.k]}</td>)}</tr>)}</tbody>
  </table></div>
)
export function LessonsTable({ admin }) {
  const { data, error, act } = useApi('/bookings')
  const cancel = id => act(`/bookings/${id}`, 'PATCH', { status: 'Cancelled' })
  return <>
    {error && <div className="alert alert-danger" role="alert">{error}</div>}
    {data?.length === 0 && <p className="text-body-secondary">No bookings yet.</p>}
    <Table rows={(data || []).map(b => ({ ...b, id: b._id }))} cols={[...(admin ? [{ h: 'Booked by', k: 'studentName' }] : []), { h: 'Tutor', k: 'tutorName' }, { h: 'Subject', k: 'subject' }, { h: 'When', k: 'when' }, { h: 'Mode', k: 'mode' }, { h: 'Fee', f: r => naira(r.fee) }, { h: 'Status', f: r => <Status s={r.status} /> },
      { h: '', f: r => ['Pending', 'Accepted'].includes(r.status) && <button className="btn btn-sm btn-outline-danger" onClick={() => cancel(r.id)}>{admin ? 'Cancel booking' : 'Cancel'}</button> }]} />
  </>
}
export const PaymentsTable = () => <Table rows={PAYMENTS} cols={[{ h: 'Reference', k: 'ref' }, { h: 'Date', k: 'date' }, { h: 'Description', k: 'desc' }, { h: 'Amount', f: r => naira(r.amt) }, { h: 'Status', f: r => <Status s={r.status} /> }]} />
export function ProfileForm({ fields, children }) {
  const [saved, setSaved] = useState(false)
  return (
    <form onSubmit={e => { e.preventDefault(); setSaved(true) }}>
      <div className="row g-3">{fields.map(([l, t, v]) => <div className="col-md-6" key={l}><label className="d-block"><span className="form-label">{l}</span><input type={t} className="form-control" defaultValue={v} /></label></div>)}</div>
      {children}
      <button className="btn btn-primary mt-3">Save changes</button>{saved && <span className="ms-3 text-success" role="status">Saved (demo)</span>}
    </form>
  )
}
