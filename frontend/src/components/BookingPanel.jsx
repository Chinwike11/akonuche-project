import { useState } from 'react'
import { COMM } from '../data/site.js'
import { naira } from '../utils.js'
import { api } from '../api.js'

export default function BookingPanel({ t }) {
  const [slot, setSlot] = useState(null)
  const [msg, setMsg] = useState(null)
  const [mode, setMode] = useState(t.m[0])
  const book = async () => {
    if (!slot) return setMsg({ type: 'warning', text: 'Pick a time first.' })
    try {
      await api('/bookings', { method: 'POST', body: { tutorId: t.id, when: slot, mode } })
      setMsg({ type: 'success', text: `Request sent for ${slot}. Waiting for the tutor to accept.` })
    } catch (e) { setMsg({ type: 'danger', text: e.message }) }
  }
  return (
    <aside className="card border-0 shadow card-body" aria-label="Book a lesson">
      <h2 className="h4">Book a lesson</h2>
      <p>{naira(t.p)} per hour</p>
      <div className="d-flex flex-wrap gap-2 mb-3" role="group" aria-label="Available times">
        {t.slots.map(s => <button key={s} type="button" onClick={() => setSlot(s)} aria-pressed={slot === s} className={`btn btn-sm ${slot === s ? 'btn-primary' : 'btn-outline-primary'}`}>{s}</button>)}
      </div>
      <label htmlFor="bm" className="form-label">Teaching mode</label>
      <select id="bm" className="form-select mb-3" value={mode} onChange={e => setMode(e.target.value)}>{t.m.map(m => <option key={m}>{m}</option>)}</select>
      <table className="table table-sm">
        <tbody>
          <tr><td>Lesson fee</td><td className="text-end">{naira(t.p)}</td></tr>
          <tr><td>Platform commission ({COMM * 100}%)</td><td className="text-end">{naira(t.p * COMM)}</td></tr>
          <tr className="fw-bold"><td>Tutor receives</td><td className="text-end">{naira(t.p * (1 - COMM))}</td></tr>
        </tbody>
      </table>
      <button className="btn btn-primary w-100" onClick={book}>Request booking</button>
      {msg && <div className={`alert alert-${msg.type} mt-3 mb-0`} role="status">{msg.text}</div>}
    </aside>
  )
}
