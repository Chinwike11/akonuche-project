import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import AuthLayout from '../components/AuthLayout.jsx'

// Demo accounts: clicking one fills the form so you can see each dashboard quickly (prototype only).
const DEMO = [['🎓', 'Student', 'student@akonuche.ng'], ['👪', 'Parent', 'parent@akonuche.ng'], ['🧑‍🏫', 'Tutor', 'tutor@akonuche.ng'], ['🏢', 'Organisation', 'org@akonuche.ng']]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from      // the page they were trying to reach
  const [f, setF] = useState({ email: '', pw: '' })
  const [err, setErr] = useState('')
  const [show, setShow] = useState(false)     // show or hide the password
  const [shake, setShake] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgot, setForgot] = useState(false)
  const set = k => e => setF({ ...f, [k]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    const r = await login(f.email, f.pw)
    if (!r.ok) {                              // wrong details: show the message and shake the card
      setErr(r.error); setShake(true); setTimeout(() => setShake(false), 500)
      return
    }
    setErr(''); setLoading(true)              // right details: brief "signing in" state, then go
    setTimeout(() => navigate(from || (r.user.role === 'admin' ? '/admin' : '/dashboard'), { replace: true }), 700)
  }

  return (
    <AuthLayout title="Welcome back 👋" sub="Log in to find tutors and manage your lessons.">
      {from && <div className="alert alert-info">Please log in or create an account to continue.</div>}
      <form onSubmit={submit} className={shake ? 'shake' : ''}>
        <div className="form-floating mb-3">
          <input id="em" type="email" className="form-control" placeholder="Email address" required autoComplete="email" value={f.email} onChange={set('email')} />
          <label htmlFor="em">Email address</label>
        </div>
        <div className="form-floating mb-2 position-relative">
          <input id="pw" type={show ? 'text' : 'password'} className="form-control pe-5" placeholder="Password" required autoComplete="current-password" value={f.pw} onChange={set('pw')} />
          <label htmlFor="pw">Password</label>
          <button type="button" className="pw-toggle" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? '🙈' : '👁️'}</button>
        </div>
        <div className="text-end mb-3"><button type="button" className="btn btn-link p-0 small" onClick={() => setForgot(true)}>Forgot password?</button></div>
        {forgot && <div className="alert alert-info small" role="status">Password recovery will send a reset link to your email once the back end is connected (demo).</div>}
        {err && <div className="alert alert-danger" role="alert">{err}</div>}
        <button className="btn btn-primary btn-lg w-100" disabled={loading}>
          {loading ? <><span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Signing you in…</> : 'Log in'}
        </button>
      </form>
      <div className="divider my-4"><span>or try a demo account</span></div>
      <div className="row g-2">
        {DEMO.map(([ic, n, em]) => (
          <div className="col-6" key={n}><button type="button" className="btn btn-outline-primary w-100" onClick={() => { setF({ email: em, pw: 'Demo#2026' }); setErr('') }}>{ic} {n}</button></div>
        ))}
      </div>
      <p className="text-body-secondary small mt-2 mb-0">Prototype only: this fills in the sign-in form for you, then press Log in.</p>
      <p className="mt-4 mb-0 text-center">New to Akonuche? <Link to="/register" state={{ from }} className="fw-semibold">Create an account</Link></p>
    </AuthLayout>
  )
}
