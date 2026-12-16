import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import StudentDash from './dashboards/StudentDash.jsx'
import ParentDash from './dashboards/ParentDash.jsx'
import TutorDash from './dashboards/TutorDash.jsx'
import OrgDash from './dashboards/OrgDash.jsx'

// One address (/dashboard), a different interface for each kind of account.
const BY_ROLE = { learner: StudentDash, parent: ParentDash, tutor: TutorDash, organisation: OrgDash }
export default function Dashboard() {
  const { user } = useAuth()
  if (user.role === 'admin') return <Navigate to="/admin" replace />
  const Page = BY_ROLE[user.role] || StudentDash
  return <Page user={user} />
}
