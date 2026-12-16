import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section } from '../components/Section.jsx'
import { SUBJECTS, pic } from '../data/site.js'

const BANNER = { Primary: 'hero-classroom', Secondary: 'hero-science', University: 'hero-university', Postgraduate: 'hero-library', Professional: 'hero-group', 'Special needs': 'hero-inclusive' }

export default function Subjects() {
  const cats = Object.keys(SUBJECTS)
  const [cat, setCat] = useState(cats[0])
  return (
    <>
      <PageHeader title="Browse subjects" sub="Primary school to postgraduate, professional skills and inclusive support." crumb="Subjects" />
      <Section>
        <ul className="nav nav-pills mb-4 gap-1 flex-wrap">{cats.map(c => <li className="nav-item" key={c}><button className={`nav-link ${c === cat ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button></li>)}</ul>
        <div key={cat} className="banner mb-4 fade-up"><img src={pic(BANNER[cat])} alt="" /><div className="position-relative"><h2 className="display-6 mb-0">{cat}</h2><p className="mb-0 tw-text-blue-100">{SUBJECTS[cat].length} subjects to explore</p></div></div>
        <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-4 tw-gap-3">
          {SUBJECTS[cat].map(([n, i]) => <Link key={n} to={`/tutors?q=${encodeURIComponent(n)}`} className="card border-0 shadow-sm lift text-decoration-none text-body"><div className="card-body text-center py-4"><div className="display-5">{i}</div><div className="fw-semibold">{n}</div><small className="text-primary">Find tutors →</small></div></Link>)}
        </div>
        {cat === 'Special needs' && <div className="alert alert-info mt-4">Akonuche does not diagnose learners or replace professional assessments. Tutors describe their own training and experience.</div>}
      </Section>
    </>
  )
}
