import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import Logo from './Logo.jsx'

const LINKS = [['/', 'Home'], ['/tutors', 'Find a tutor'], ['/subjects', 'Subjects'], ['/how-it-works', 'How it works'], ['/blog', 'Blog'], ['/faq', 'Help'], ['/about', 'About'], ['/contact', 'Contact']]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <header className="sticky-top">
      <div className="tw-hidden md:tw-block tw-bg-[#020817] tw-text-blue-100 tw-text-sm">
        <div className="container tw-flex tw-justify-between tw-py-1.5">
          <span>📞 +234 90 7018 7151 &nbsp;·&nbsp; ✉️ enquiries@akonuche.ng</span>
          <Link to="/become-a-tutor" className="tw-text-blue-200 hover:tw-text-white tw-no-underline">Become a tutor</Link>
        </div>
      </div>
      <nav className="navbar navbar-expand-xl bg-body border-bottom shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/"><Logo /></Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Toggle menu">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menu">
            <ul className="navbar-nav mx-xl-auto">
              {LINKS.map(([to, label]) => <li className="nav-item" key={to}><NavLink className="nav-link" to={to} end={to === '/'}>{label}</NavLink></li>)}
            </ul>
            <div className="d-flex gap-2 align-items-center mt-3 mt-xl-0">
              <ThemeToggle />
              {user ? (
                <>
                  <Link className="btn btn-primary" to={user.role === 'admin' ? '/admin' : '/dashboard'}>Dashboard</Link>
                  <button className="btn btn-outline-secondary" onClick={() => { logout(); navigate('/') }}>Log out</button>
                </>
              ) : (
                <>
                  <Link className="btn btn-outline-primary" to="/login">Log in</Link>
                  <Link className="btn btn-primary" to="/register">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
