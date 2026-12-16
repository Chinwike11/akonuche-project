import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import { Section } from '../components/Section.jsx'
import { pic } from '../data/site.js'
import { api } from '../api.js'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')
  const send = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const body = Object.fromEntries(new FormData(form))   // reads every field that has a name
    try { await api('/messages', { method: 'POST', body }); setSent(true); setErr(''); form.reset() }
    catch (x) { setSent(false); setErr(x.message) }
  }
  return (
    <>
      <PageHeader title="Contact us" sub="Questions, complaints or feedback? We'd love to hear from you." crumb="Contact" />
      <Section>
        <div className="row g-4">
          <div className="col-lg-5">
            <img src={pic('hero-help')} alt="A friendly support agent" className="img-fluid rounded-4 shadow mb-3 w-100" />
            {[['📞', 'Call us', '+234 800 000 0000'], ['✉️', 'Email', 'hello@akonuche.ng'], ['📍', 'Visit', 'Abuja, FCT, Nigeria'], ['🕘', 'Hours', 'Mon to Fri, 9am to 5pm']].map(([i, a, b]) => (
              <div key={a} className="card border-0 shadow-sm mb-3"><div className="card-body d-flex gap-3 align-items-center"><span className="fs-2">{i}</span><div><div className="fw-bold">{a}</div><div className="text-body-secondary">{b}</div></div></div></div>
            ))}
            <small className="text-body-secondary">Contact details are placeholders. Replace them with your real ones.</small>
          </div>
          <div className="col-lg-7">
            <form className="card border-0 shadow card-body p-4" onSubmit={send}>
              <div className="row g-3">
                <div className="col-md-6"><label className="form-label" htmlFor="cn">Your name</label><input id="cn" name="name" className="form-control" required /></div>
                <div className="col-md-6"><label className="form-label" htmlFor="ce">Email</label><input id="ce" name="email" type="email" className="form-control" required /></div>
                <div className="col-md-6"><label className="form-label" htmlFor="cr">I am a</label><select id="cr" name="role" className="form-select"><option>Student</option><option>Parent or guardian</option><option>Tutor</option><option>Organisation</option></select></div>
                <div className="col-md-6"><label className="form-label" htmlFor="ct">Topic</label><select id="ct" name="topic" className="form-select"><option>General question</option><option>Complaint</option><option>Payment or refund</option><option>Tutor verification</option></select></div>
                <div className="col-12"><label className="form-label" htmlFor="cm">Message</label><textarea id="cm" name="message" rows="5" className="form-control" required></textarea></div>
              </div>
              <button className="btn btn-primary mt-3 align-self-start">Send message</button>
              {sent && <div className="alert alert-success mt-3 mb-0" role="status">Thank you. Your message was received.</div>}
              {err && <div className="alert alert-danger mt-3 mb-0" role="alert">{err}</div>}
            </form>
          </div>
        </div>
      </Section>
    </>
  )
}
