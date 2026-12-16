import { useState } from 'react'
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import AuthLayout from '../components/AuthLayout.jsx'

const TYPES = { 'Student': 'learner', 'Parent or guardian': 'parent', 'Tutor': 'tutor', 'Organisation': 'organisation' }
const FROM_URL = { student: 'Student', parent: 'Parent or guardian', tutor: 'Tutor', organisation: 'Organisation' }

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [params] = useSearchParams()
  const [f, setF] = useState({ type: FROM_URL[params.get('type')] || 'Student', name: '', email: '', pw: '', pw2: '' })
  const [err, setErr] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    if (f.pw.length < 8) return setErr('Password must be at least 8 characters.')
    if (f.pw !== f.pw2) return setErr('Passwords do not match.')
    const r = await register({ name: f.name.trim(), email: f.email, password: f.pw, role: TYPES[f.type], type: f.type })
    if (!r.ok) return setErr(r.error)
    navigate(from || '/dashboard', { replace: true })
  }
  return (
    <AuthLayout title="Create your account" sub="Free to join. Takes about a minute.">
      {from && <div className="alert alert-info">Create an account to continue.</div>}
      <form onSubmit={submit}>
        <label className="form-label" htmlFor="type">I am a</label><select id="type" className="form-select mb-3" value={f.type} onChange={set('type')}>{Object.keys(TYPES).map(x => <option key={x}>{x}</option>)}</select>
        <label className="form-label" htmlFor="name">{f.type === 'Organisation' ? 'Organisation name' : 'Full name'}</label><input id="name" className="form-control mb-3" required value={f.name} onChange={set('name')} />
        <label className="form-label" htmlFor="email">Email</label><input id="email" type="email" className="form-control mb-3" required value={f.email} onChange={set('email')} />
        <div className="row g-3 mb-3">
          <div className="col-md-6"><label className="form-label" htmlFor="pw">Password</label><input id="pw" type="password" className="form-control" required value={f.pw} onChange={set('pw')} /></div>
          <div className="col-md-6"><label className="form-label" htmlFor="pw2">Confirm password</label><input id="pw2" type="password" className="form-control" required value={f.pw2} onChange={set('pw2')} /></div>
        </div>
        {err && <div className="alert alert-danger" role="alert">{err}</div>}
        <button className="btn btn-primary w-100">Create account</button>
      </form>
      <p className="mt-3 mb-0">Already registered? <Link to="/login" state={{ from }}>Log in</Link></p>
    </AuthLayout>
  )
}
