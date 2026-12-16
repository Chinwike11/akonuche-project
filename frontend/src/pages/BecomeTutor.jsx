import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section, Head } from '../components/Section.jsx'
import { STEPS } from '../data/content.js'
import { pic } from '../data/site.js'

const PERKS = [['💰', 'Set your own rates', 'Charge per hour or per session.'], ['🗓️', 'Control your time', 'Choose your availability and accept only the bookings you want.'], ['🌍', 'Teach online or in person', 'Reach learners across Nigeria.'], ['⭐', 'Build your reputation', 'Collect reviews and a Verified badge.']]
export default function BecomeTutor() {
  return (
    <>
      <PageHeader title="Become a tutor" sub="Share your knowledge and earn on your own schedule." crumb="Become a tutor" />
      <Section>
        <div className="row g-5 align-items-center">
          <div className="col-lg-6"><Head title="Who can tutor on Akonuche?" /><ul className="fs-5"><li>Primary and secondary school teachers</li><li>University students with strong subject expertise</li><li>Professional instructors and subject specialists</li><li>Special-needs educators</li><li>Experienced private tutors</li></ul><Link to="/register?type=tutor" className="btn btn-primary btn-lg">Register as a tutor</Link></div>
          <div className="col-lg-6"><img src={pic('hero-online')} alt="Online tutoring session" className="img-fluid rounded-4 shadow" /></div>
        </div>
      </Section>
      <Section alt>
        <Head center title="Why teach with Akonuche" />
        <div className="tw-grid sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-4">{PERKS.map(([i, a, b]) => <div key={a} className="card border-0 shadow-sm lift h-100"><div className="card-body text-center"><div className="display-5">{i}</div><h3 className="h5">{a}</h3><p className="mb-0 text-body-secondary">{b}</p></div></div>)}</div>
      </Section>
      <Section>
        <div className="row g-5 align-items-center">
          <div className="col-lg-5"><div className="img-frame"><img src={pic('hero-mentor')} alt="A tutor helping a learner" /></div></div>
          <div className="col-lg-7"><Head eyebrow="Getting started" title="How you start tutoring" />
            <div className="tw-grid tw-gap-4">{STEPS['For tutors'].map(([h, p], i) => <div key={h} className="d-flex gap-3"><div className="step-num">{i + 1}</div><div><h3 className="h5 mb-1">{h}</h3><p className="mb-0 text-body-secondary">{p}</p></div></div>)}</div></div>
        </div>
      </Section>
    </>
  )
}
