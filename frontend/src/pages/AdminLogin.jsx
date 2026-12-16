import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import AuthLayout from '../components/AuthLayout.jsx'

export default function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [f, setF] = useState({ email: '', pw: '' })
  const [err, setErr] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const submit = async e => {
    e.preventDefault()
    const r = await login(f.email, f.pw, 'admin')      // 'admin' = only administrator accounts are accepted here
    if (r.ok) navigate(from || '/admin', { replace: true }); else setErr(r.error)
  }
  return (
    <AuthLayout title="Staff login" sub="This area is for authorised Akonuche administrators only." staff scenes={['hero-code', 'hero-group']}>
      <form onSubmit={submit}>
        <label className="form-label" htmlFor="aem">Admin email</label><input id="aem" type="email" className="form-control mb-3" required value={f.email} onChange={set('email')} />
        <label className="form-label" htmlFor="apw">Password</label><input id="apw" type="password" className="form-control mb-3" required value={f.pw} onChange={set('pw')} />
        {err && <div className="alert alert-danger" role="alert">{err}</div>}
        <button className="btn btn-primary w-100">Log in to dashboard</button>
      </form>
    </AuthLayout>
  )
}
