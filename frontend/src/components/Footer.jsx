import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

const COLS = [
  ['Quick links', [['/tutors', 'Find a tutor'], ['/become-a-tutor', 'Become a tutor'], ['/how-it-works', 'How it works'], ['/subjects', 'Subjects'], ['/blog', 'Blog']]],
  ['About', [['/about', 'About us'], ['/faq', 'Help and FAQ'], ['/contact', 'Contact us'], ['/safeguarding', 'Safeguarding policy'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms and conditions']]],
]
export default function Footer() {
  return (
    <footer className="tw-bg-gradient-to-br tw-from-[#020817] tw-to-[#0a1d4d] tw-text-blue-100 tw-mt-5">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <Logo light />
            <p className="mt-3 tw-text-blue-200">Akonuche connects learners, parents and organisations with verified tutors across Nigeria, from primary school to university, including inclusive education.</p>
          </div>
          {COLS.map(([h, links]) => (
            <div className="col-6 col-lg-2" key={h}>
              <h3 className="h6 tw-text-white">{h}</h3>
              <ul className="list-unstyled mb-0">{links.map(([to, l]) => <li key={to} className="mb-2"><Link to={to} className="tw-text-blue-200 hover:tw-text-white tw-no-underline">{l}</Link></li>)}</ul>
            </div>
          ))}
          <div className="col-lg-4">
            <h3 className="h6 tw-text-white">Need help?</h3>
            <p className="tw-text-blue-200 mb-1">We're here to help.</p>
            <p className="mb-1">📞 +234 907 018 7151</p>
            <p className="mb-1">✉️ enquiries@akonuche.ng</p>
            <p className="mb-0">📍 Abuja, FCT, Nigeria</p>
          </div>
        </div>
      </div>
      <div className="tw-border-t tw-border-blue-800 tw-py-3 tw-text-center tw-text-sm tw-text-blue-300">
        © 2026 Akonuche. All rights reserved. <Link to="/admin-login" className="tw-text-blue-300 ms-2">Staff login</Link>
      </div>
    </footer>
  )
}
