import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Marquee from '../components/Marquee.jsx'
import { Section, Head } from '../components/Section.jsx'
import { TUTORS, SUBJECTS, pic } from '../data/site.js'
import { naira } from '../utils.js'

const TRUST = [['✅', 'Verified tutors', 'Credentials reviewed'], ['💻', 'Online or in person', 'Learn your way'], ['💳', 'Simple booking', 'Book and pay in one place'], ['🧩', 'Inclusive support', 'Special-needs tutors']]
const BENTO = [
  ['Primary school', 'hero-classroom', 'Mathematics, English and Basic Science with patient teachers.', 'Mathematics', 'md:tw-col-span-2 md:tw-row-span-2'],
  ['Secondary school', 'hero-science', 'WAEC and NECO ready.', 'Chemistry', ''],
  ['University', 'hero-university', 'From Anatomy to Data Structures.', 'Anatomy', ''],
  ['Inclusive education', 'hero-inclusive', 'Tutors trained to support autistic learners and other learning differences.', 'Learning support', 'md:tw-col-span-2'],
]
const ROW1 = [['hero-classroom', 'Primary school'], ['hero-science', 'Science lessons'], ['hero-university', 'University courses'], ['hero-online', 'Online lessons'], ['hero-library', 'Study support'], ['hero-mentor', 'One-to-one mentoring']]
const ROW2 = [['hero-family', 'For parents'], ['hero-inclusive', 'Inclusive education'], ['hero-graduation', 'Graduation day'], ['hero-help', 'Friendly support'], ['hero-group', 'Team training'], ['hero-code', 'Track your progress']]
const Card = ([im, cap]) => <figure key={im} className="strip-card"><img src={pic(im)} alt={cap} /><figcaption>{cap}</figcaption></figure>
const STEPS = [['1', 'Search', 'Filter by subject, level, price, location and teaching mode.'], ['2', 'Book', 'Compare profiles and reviews, pick a time and pay securely.'], ['3', 'Learn', 'Attend online or in person, then rate your tutor.']]
const POPULAR = ['Mathematics', 'English', 'Chemistry', 'Biology', 'Physics', 'Data Structures', 'Anatomy', 'Excel']
const ALL = Object.values(SUBJECTS).flat()
const ICON = Object.fromEntries(ALL)

export default function Home() {
  return (
    <>
      <HeroSlider />
      <div className="container trust">
        <div className="card border-0 shadow-lg glass-card"><div className="card-body p-3 p-md-4"><div className="tw-grid tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-3">
          {TRUST.map(([i, a, b]) => <div key={a} className="d-flex align-items-center gap-3"><span className="icon-tile">{i}</span><div className="lh-sm"><div className="fw-bold">{a}</div><small className="text-body-secondary">{b}</small></div></div>)}
        </div></div></div>
      </div>
      <section className="py-5 overflow-hidden">
        <div className="container"><Head center eyebrow="See Akonuche in action" title="Learning moments, every day" /></div>
        <Marquee>{ROW1.map(Card)}</Marquee>
        <div className="mt-3"><Marquee reverse>{ROW2.map(Card)}</Marquee></div>
      </section>
      <Section>
        <Head center eyebrow="Every learner, every level" title="Learning for everyone" sub="From a first maths lesson to a postgraduate thesis, and support for learners with special educational needs." />
        <div className="tw-grid md:tw-grid-cols-4 tw-auto-rows-[220px] tw-gap-4 stagger">
          {BENTO.map(([t, im, d, q, span], k) => (
            <Link key={t} to={`/tutors?q=${encodeURIComponent(q)}`} className={`bento ${span}`} style={{ '--i': k }}>
              <img src={pic(im)} alt="" />
              <div className="position-relative" style={{ zIndex: 2 }}><h3 className="h4 mb-1">{t}</h3><p className="mb-1 tw-text-blue-100 small">{d}</p><span className="fw-semibold">Find tutors →</span></div>
            </Link>
          ))}
        </div>
      </Section>
      <Section alt>
        <Head center eyebrow="Popular subjects" title="Find help with almost anything" />
        <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-4 tw-gap-3 mb-4 stagger">
          {POPULAR.map((s, k) => <Link key={s} to={`/tutors?q=${s}`} style={{ '--i': k }} className="card border-0 shadow-sm lift text-decoration-none text-body"><div className="card-body text-center"><div className="icon-tile mx-auto mb-2" style={{ width: 64, height: 64, fontSize: 30 }}>{ICON[s]}</div><div className="fw-semibold">{s}</div></div></Link>)}
        </div>
        <Marquee reverse>{ALL.map(([n, i]) => <Link key={n} to={`/tutors?q=${encodeURIComponent(n)}`} className="chip-pill text-decoration-none text-body">{i} {n}</Link>)}</Marquee>
        <div className="text-center mt-4"><Link to="/subjects" className="btn btn-primary">View all subjects</Link></div>
      </Section>
      <Section>
        <Head center eyebrow="Simple as 1, 2, 3" title="How Akonuche works" />
        <div className="steps tw-grid md:tw-grid-cols-3 tw-gap-6 stagger">
          {STEPS.map(([n, a, b], k) => <div key={n} className="text-center" style={{ '--i': k }}><div className="step-num big mx-auto mb-3">{n}</div><h3 className="h5">{a}</h3><p className="text-body-secondary mb-0">{b}</p></div>)}
        </div>
      </Section>
      <Section alt>
        <Head eyebrow="Our tutors" title="Meet the experts" sub="Qualified teachers, university experts and specialist educators." />
        <Marquee>
          {TUTORS.map(t => (
            <Link key={t.id} to={`/tutors/${t.id}`} className="card border-0 shadow-sm lift text-decoration-none text-body flex-shrink-0 overflow-hidden" style={{ width: 240 }}>
              <img src={pic(t.img)} alt={t.n} className="card-img-top" style={{ aspectRatio: '1', objectFit: 'cover' }} />
              <div className="card-body"><div className="fw-bold">{t.n}</div><small className="text-body-secondary">{t.s.join(', ')}</small><div className="mt-1 small">★ {t.r} · {naira(t.p)}/hr</div></div>
            </Link>
          ))}
        </Marquee>
      </Section>
      <Section>
        <div className="row g-5 align-items-center">
          <div className="col-lg-6"><div className="img-frame"><img src={pic('hero-family')} alt="A parent reading with a child" /></div></div>
          <div className="col-lg-6">
            <Head eyebrow="For parents and guardians" title="Peace of mind for every child" sub="Manage everything for your children in one place." />
            <ul className="tick-list fs-5"><li>Add each child and share only what a tutor needs</li><li>Find tutors with special-needs training and experience</li><li>Book, pay and track lessons easily</li></ul>
            <Link to="/register?type=parent" className="btn btn-primary btn-lg mt-2">Sign up as a parent</Link>
          </div>
        </div>
      </Section>
      <Section alt>
        <div className="row g-5 align-items-center flex-lg-row-reverse">
          <div className="col-lg-6"><div className="img-frame"><img src={pic('hero-group')} alt="A group training session" /></div></div>
          <div className="col-lg-6">
            <Head eyebrow="For organisations" title="Training for your whole team" sub="Companies, schools and institutions can find instructors for individual or group sessions." />
            <ul className="tick-list fs-5"><li>Request tutors for Excel, programming and more</li><li>Arrange group sessions online or in person</li><li>Manage bookings and payments together</li></ul>
            <Link to="/register?type=organisation" className="btn btn-primary btn-lg mt-2">Register your organisation</Link>
          </div>
        </div>
      </Section>
      <Section>
        <Head center eyebrow="Kind words" title="What our community says" />
        <Testimonials />
      </Section>
      <Section alt>
        <div className="tw-grid md:tw-grid-cols-2 tw-gap-4">
          {[['Join as a student', 'Choose the perfect tutor and start learning today. Parents can book for their children too.', 'hero-online', '/register?type=student', 'Join now'],
            ['Join as a tutor', 'Share your knowledge, set your own rates and get paid for every lesson.', 'hero-classroom', '/register?type=tutor', 'Become a tutor']].map(([h, p, im, to, b]) => (
            <div key={h} className="card border-0 shadow lift overflow-hidden h-100">
              <div className="overflow-hidden"><img src={pic(im)} alt="" className="tw-h-56 tw-w-full tw-object-cover zoom" /></div>
              <div className="card-body p-4"><h3>{h}</h3><p className="text-body-secondary">{p}</p><Link to={to} className="btn btn-primary">{b}</Link></div>
            </div>
          ))}
        </div>
      </Section>
      <section className="cta-band text-center tw-text-white">
        <span className="blob b1"></span><span className="blob b2"></span>
        <div className="container position-relative py-5" style={{ zIndex: 1 }}>
          <h2 className="display-5 mb-3">Ready to find your perfect tutor?</h2>
          <p className="lead tw-text-blue-100 mb-4">Join Akonuche free and start learning this week.</p>
          <Link to="/register" className="btn btn-light btn-lg me-2">Create free account</Link><Link to="/subjects" className="btn btn-outline-light btn-lg">Browse subjects</Link>
        </div>
      </section>
    </>
  )
}
