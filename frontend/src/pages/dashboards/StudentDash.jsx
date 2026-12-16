import { Link } from 'react-router-dom'
import DashboardShell from '../../components/DashboardShell.jsx'
import TutorCard from '../../components/TutorCard.jsx'
import { Stats, Panel, LessonsTable, PaymentsTable, ProfileForm } from '../../components/ui.jsx'
import { TUTORS } from '../../data/site.js'

export default function StudentDash({ user }) {
  const tabs = [
    { id: 'o', icon: '🏠', label: 'Overview', content: <>
      <Stats items={[{ icon: '📅', label: 'Upcoming lessons', value: 2 }, { icon: '✅', label: 'Completed', value: 5 }, { icon: '❤️', label: 'Saved tutors', value: 3 }, { icon: '💳', label: 'Spent this month', value: '₦19,500' }]} />
      <Panel title="Next lesson"><p className="mb-1"><strong>Mathematics</strong> with Amaka Okonkwo</p><p className="text-body-secondary">Saturday 10:00 · In person</p><Link to="/tutors" className="btn btn-primary">Find another tutor</Link></Panel>
      <Panel title="Recommended for you"><div className="tw-grid tw-gap-3">{TUTORS.slice(3, 5).map(t => <TutorCard key={t.id} t={t} />)}</div></Panel></> },
    { id: 'l', icon: '📅', label: 'My lessons', content: <Panel title="My lessons"><LessonsTable /></Panel> },
    { id: 's', icon: '❤️', label: 'Saved tutors', content: <Panel title="Saved tutors"><div className="tw-grid tw-gap-3">{TUTORS.slice(0, 3).map(t => <TutorCard key={t.id} t={t} />)}</div></Panel> },
    { id: 'p', icon: '💳', label: 'Payments', content: <Panel title="Payment history"><PaymentsTable /></Panel> },
    { id: 'a', icon: '⚙️', label: 'Profile', content: <Panel title="My profile"><ProfileForm fields={[['Full name', 'text', user.name], ['Email', 'email', user.email || ''], ['Level', 'text', 'Undergraduate'], ['Location', 'text', 'Abuja']]} /></Panel> },
  ]
  return <DashboardShell user={user} title="Student dashboard" tabs={tabs} />
}
