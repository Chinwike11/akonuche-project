import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section, Head } from '../components/Section.jsx'
import { STEPS } from '../data/content.js'
import { COMM, pic } from '../data/site.js'

const IMG = { 'For students and parents': 'hero-online', 'For tutors': 'hero-mentor', 'For organisations': 'hero-group' }
import { naira } from '../utils.js'

export default function HowItWorks() {
  const tabs = Object.keys(STEPS)
  const [tab, setTab] = useState(tabs[0])
  return (
    <>
      <PageHeader title="How Akonuche works" sub="Simple steps for everyone." crumb="How it works" />
      <Section>
        <ul className="nav nav-pills justify-content-center mb-4 gap-1 flex-wrap">{tabs.map(t => <li className="nav-item" key={t}><button className={`nav-link ${t === tab ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button></li>)}</ul>
        <div className="row g-4 align-items-center">
          <div className="col-lg-7"><div className="tw-grid sm:tw-grid-cols-2 tw-gap-4">
            {STEPS[tab].map(([h, p], i) => <div key={h} className="card border-0 shadow-sm"><div className="card-body d-flex gap-3"><div className="step-num">{i + 1}</div><div><h3 className="h5">{h}</h3><p className="mb-0 text-body-secondary">{p}</p></div></div></div>)}
          </div></div>
          <div className="col-lg-5"><div className="img-frame"><img key={tab} src={pic(IMG[tab])} alt="" className="fade-up" /></div></div>
        </div>
      </Section>
      <Section alt>
        <Head title="How payment and commission work" sub="Learners pay through Akonuche. After the lesson, the tutor receives their share and the platform keeps a commission. The final rate is set by the platform." />
        <div className="card border-0 shadow-sm tw-max-w-xl"><div className="card-body"><table className="table mb-0"><tbody>
          <tr><td>Total tutoring fee</td><td className="text-end">{naira(10000)}</td></tr>
          <tr><td>Platform commission ({COMM * 100}%)</td><td className="text-end">{naira(10000 * COMM)}</td></tr>
          <tr className="fw-bold"><td>Tutor's share</td><td className="text-end">{naira(10000 * (1 - COMM))}</td></tr></tbody></table></div></div>
      </Section>
      <Section>
        <Head title="Verified and safe" sub="Tutors upload credentials. Administrators approve, reject or ask for more information before a Verified badge appears. Children's information gets extra protection." />
        <Link to="/register" className="btn btn-primary btn-lg">Create a free account</Link>
      </Section>
    </>
  )
}
