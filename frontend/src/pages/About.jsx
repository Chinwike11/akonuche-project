import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { Section, Head } from '../components/Section.jsx'
import { pic } from '../data/site.js'

const VALUES = [['🎓', 'Access', 'Quality learning for every level, from primary school to postgraduate study.'], ['🧩', 'Inclusion', 'Tutors who can support learners with special educational needs.'], ['🔒', 'Trust', 'Verified tutors, honest reviews and protected personal information.'], ['🤝', 'Fairness', 'Tutors set their rates and are paid fairly for every lesson.']]
export default function About() {
  return (
    <>
      <PageHeader title="About Akonuche" sub="An inclusive tutoring marketplace built for Nigeria." crumb="About" />
      <Section>
        <div className="row g-5 align-items-center">
          <div className="col-lg-6"><img src={pic('hero-classroom')} alt="Learners in a classroom" className="img-fluid rounded-4 shadow" /></div>
          <div className="col-lg-6">
            <Head title="Our story" />
            <p>Finding a trustworthy tutor in Nigeria usually means asking around, searching WhatsApp groups or scrolling social media. It is hard to judge a tutor's qualifications, experience or reliability, and there is no simple way to book, communicate and pay.</p>
            <p>Akonuche brings it all together: discover tutors, compare profiles, book lessons, chat, pay and review, in one place. We also go beyond school subjects to university courses, professional skills and special-needs support.</p>
          </div>
        </div>
      </Section>
      <section className="band"><img src={pic('hero-graduation')} alt="" /><div className="container position-relative" style={{ zIndex: 2 }}><h2 className="display-5">Education should open doors for everyone.</h2><p className="lead tw-text-blue-100 mb-0">That is why Akonuche supports every level, every subject and every learner.</p></div></section>
      <Section alt>
        <Head center title="What we believe" />
        <div className="tw-grid sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-4">{VALUES.map(([i, a, b]) => <div key={a} className="card border-0 shadow-sm lift h-100"><div className="card-body text-center"><div className="display-5">{i}</div><h3 className="h5">{a}</h3><p className="mb-0 text-body-secondary">{b}</p></div></div>)}</div>
      </Section>
      <Section>
        <div className="row g-5 align-items-center flex-lg-row-reverse">
          <div className="col-lg-6"><img src={pic('hero-inclusive')} alt="Colourful puzzle pieces" className="img-fluid rounded-4 shadow" /></div>
          <div className="col-lg-6"><Head title="Inclusive by design" />
            <p>Parents can find tutors whose stated training and experience matches their child's needs. Akonuche does not diagnose learners or replace professional educational or clinical assessments, and sensitive learner information is protected.</p>
            <Link to="/subjects" className="btn btn-primary">Explore subjects</Link></div>
        </div>
      </Section>
    </>
  )
}
