export const LESSONS = [
  { id: 1, tutor: 'Amaka Okonkwo', subject: 'Mathematics', when: 'Sat 10:00', mode: 'In person', fee: 5000, status: 'Confirmed' },
  { id: 2, tutor: 'Chinedu Obi', subject: 'Data Structures', when: 'Wed 20:00', mode: 'Online', fee: 8000, status: 'Pending' },
  { id: 3, tutor: 'Tunde Adebayo', subject: 'Chemistry', when: 'Last Thu 18:00', mode: 'Online', fee: 6500, status: 'Completed' },
]
export const PAYMENTS = [
  { id: 1, ref: 'AKN-1042', date: '12 Dec', desc: 'Chemistry lesson', amt: 6500, status: 'Paid' },
  { id: 2, ref: 'AKN-1038', date: '08 Dec', desc: 'Mathematics lesson', amt: 5000, status: 'Paid' },
  { id: 3, ref: 'AKN-1031', date: '01 Dec', desc: 'Data Structures', amt: 8000, status: 'Refunded' },
]
export const REQUESTS = [
  { id: 1, from: 'Ada Student', subject: 'Chemistry', when: 'Mon 17:00', mode: 'Online', fee: 6500, status: 'Pending' },
  { id: 2, from: 'Mrs. Bello (for Musa)', subject: 'Mathematics', when: 'Wed 16:00', mode: 'In person', fee: 6500, status: 'Pending' },
  { id: 3, from: 'BrightPath Ltd', subject: 'Excel, group of 8', when: 'Fri 10:00', mode: 'Online', fee: 6500, status: 'Accepted' },
]
export const VERIFY = [
  { id: 1, n: 'Hauwa Bello', d: 'Special-needs training certificate', st: 'Pending' },
  { id: 2, n: 'Segun Alade', d: 'MSc transcript', st: 'Pending' },
  { id: 3, n: 'Chinedu Obi', d: 'BSc certificate', st: 'Pending' },
  { id: 4, n: 'Amaka Okonkwo', d: 'B.Ed. certificate', st: 'Approved' },
]
export const USERS = [
  { id: 1, n: 'Ada Student', role: 'Student', email: 'ada@example.com', st: 'Active' },
  { id: 2, n: 'Mrs. Bello', role: 'Parent', email: 'bello@example.com', st: 'Active' },
  { id: 3, n: 'Tunde Adebayo', role: 'Tutor', email: 'tunde@example.com', st: 'Active' },
  { id: 4, n: 'BrightPath Ltd', role: 'Organisation', email: 'info@brightpath.ng', st: 'Active' },
  { id: 5, n: 'Spam Account', role: 'Student', email: 'spam@example.com', st: 'Suspended' },
]
export const COMPLAINTS = [
  { id: 1, about: 'Review on Tunde Adebayo', type: 'Reported review', st: 'Open' },
  { id: 2, about: 'Lesson no-show (AKN-1029)', type: 'Dispute', st: 'Open' },
  { id: 3, about: 'Refund request AKN-1031', type: 'Refund', st: 'Resolved' },
]
export const CHILDREN = [
  { id: 1, n: 'Musa', lv: 'Primary 4', need: 'Does best with patient, structured lessons' },
  { id: 2, n: 'Zara', lv: 'JSS 2', need: '' },
]
export const REVIEWS = [
  { n: 'Ada S.', r: 5, t: 'Explained titration so clearly. Very patient.' },
  { n: 'Mrs. Bello', r: 5, t: 'My son looks forward to every lesson.' },
  { n: 'Emeka O.', r: 4, t: 'Great tutor, always prepared.' },
]
