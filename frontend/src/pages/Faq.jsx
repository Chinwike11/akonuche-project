import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section } from '../components/Section.jsx'
import { FAQS } from '../data/content.js'
import { pic } from '../data/site.js'

export default function Faq() {
  const cats = Object.keys(FAQS)
  const [cat, setCat] = useState(cats[0])
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHeader title="Help and FAQ" sub="Quick answers to common questions." crumb="Help" />
      <Section>
        <ul className="nav nav-pills mb-4 gap-1 flex-wrap">{cats.map(c => <li className="nav-item" key={c}><button className={`nav-link ${c === cat ? 'active' : ''}`} onClick={() => { setCat(c); setOpen(0) }}>{c}</button></li>)}</ul>
        <div className="row g-4"><div className="col-lg-8"><div className="accordion">
          {FAQS[cat].map(([q, a], i) => (
            <div className="accordion-item" key={q}>
              <h2 className="accordion-header"><button className={`accordion-button ${open === i ? '' : 'collapsed'}`} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button></h2>
              <div className={`accordion-collapse collapse ${open === i ? 'show' : ''}`}><div className="accordion-body">{a}</div></div>
            </div>
          ))}
        </div></div>
        <div className="col-lg-4"><div className="card border-0 shadow overflow-hidden"><img src={pic('hero-help')} alt="" className="tw-h-56 tw-w-full tw-object-cover" /><div className="card-body"><h3 className="h5">Still stuck?</h3><p className="text-body-secondary">Our team is happy to help.</p><Link to="/contact" className="btn btn-primary">Contact us</Link></div></div></div></div>
        <p className="mt-4 d-none">Still need help? <Link to="/contact">Contact us</Link>.</p>
      </Section>
    </>
  )
}
