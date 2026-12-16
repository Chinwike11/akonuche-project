// Images: pic('a1') finds a1.svg, a1.jpg, a1.png... so real photos can replace our drawings
// by saving them in src/assets/img with the same name. No code change needed.
const G = import.meta.glob('../assets/img/*.{svg,jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' })
export const pic = (n) => Object.entries(G).find(([k]) => k.includes(`/${n}.`))?.[1]

export const COMM = 0.10   // platform commission (10%). The final rate is a business decision.
export const LEVELS = ['Primary', 'Secondary', 'Undergraduate', 'Postgraduate', 'Professional']

export const SLIDES = [
  { img: 'hero-classroom', tag: 'Primary school', title: 'Strong foundations start early.', text: 'Patient, qualified tutors for Mathematics, English and Basic Science.', q: 'Mathematics', lv: 'Primary' },
  { img: 'hero-science', tag: 'Secondary school', title: 'Make Chemistry and Biology click.', text: 'WAEC and NECO specialists who explain, not just drill.', q: 'Chemistry', lv: 'Secondary' },
  { img: 'hero-university', tag: 'University', title: 'Stuck on Data Structures or Anatomy?', text: 'Find a tutor who has mastered your exact course.', q: 'Data Structures', lv: 'Undergraduate' },
  { img: 'hero-online', tag: 'Online or in person', title: 'Learn from home or face to face.', text: 'Book video lessons, or meet a tutor near you.', q: '', lv: '' },
  { img: 'hero-mentor', tag: 'One-to-one', title: 'Learn from people who have been there.', text: 'Patient mentors who turn difficult topics into simple steps.', q: '', lv: '' },
  { img: 'hero-family', tag: 'For parents', title: 'Peace of mind for every parent.', text: 'Book for your children, manage payments and find specialist support.', q: '', lv: '' },
  { img: 'hero-inclusive', tag: 'Inclusive education', title: 'Every learner deserves the right fit.', text: 'Tutors trained to support autistic learners and other learning differences.', q: 'Learning support', lv: '' },
]

export const TUTORS = [
  { id: 1, n: 'Amaka Okonkwo', img: 'a1', title: 'Primary school teacher', s: ['Mathematics', 'Basic Science'], lv: 'Primary', loc: 'Abuja', p: 5000, m: ['Online', 'In person'], inc: false, r: 4.9, rv: 38, exp: '8 years teaching primary school. Makes numbers fun with games and real-life examples.', q: ['B.Ed. Primary Education, University of Abuja', '8 years classroom experience'], slots: ['Mon 4pm', 'Wed 5pm', 'Sat 10am'] },
  { id: 2, n: 'Tunde Adebayo', img: 'a2', title: 'Science teacher', s: ['Chemistry', 'Biology'], lv: 'Secondary', loc: 'Lagos', p: 6500, m: ['Online'], inc: false, r: 4.8, rv: 61, exp: 'WAEC and NECO specialist with 10 years teaching science in Lagos schools.', q: ['B.Sc. (Ed.) Chemistry', 'WAEC examiner training'], slots: ['Tue 6pm', 'Thu 6pm', 'Sun 3pm'] },
  { id: 3, n: 'Dr. Ifeoma Eze', img: 'a3', title: 'Medical doctor and lecturer', s: ['Anatomy', 'Physiology'], lv: 'Undergraduate', loc: 'Enugu', p: 12000, m: ['Online', 'In person'], inc: false, r: 4.9, rv: 24, exp: 'Tutors MBBS students through first and second year with clear diagrams and past questions.', q: ['MBBS', 'Lecturer in Anatomy'], slots: ['Mon 7pm', 'Fri 7pm'] },
  { id: 4, n: 'Chinedu Obi', img: 'a4', title: 'Software engineer', s: ['Data Structures', 'Python'], lv: 'Undergraduate', loc: 'Abuja', p: 8000, m: ['Online'], inc: false, r: 4.7, rv: 42, exp: 'Teaches algorithms and programming to Computer Science students, with hands-on practice.', q: ['B.Sc. Computer Science', '6 years in industry'], slots: ['Wed 8pm', 'Sat 2pm', 'Sun 5pm'] },
  { id: 5, n: 'Hauwa Bello', img: 'a5', title: 'Special-needs educator', s: ['English', 'Learning support'], lv: 'Primary', loc: 'Kaduna', p: 7000, m: ['In person', 'Online'], inc: true, r: 5.0, rv: 17, exp: 'Training and experience supporting autistic learners. Patient, structured and parent-friendly.', q: ['Certificate in Special Needs Education', '5 years inclusive classroom experience'], slots: ['Tue 3pm', 'Thu 3pm', 'Sat 11am'] },
  { id: 6, n: 'Segun Alade', img: 'a6', title: 'Economics researcher', s: ['Econometrics', 'Statistics'], lv: 'Postgraduate', loc: 'Ibadan', p: 10000, m: ['Online'], inc: false, r: 4.6, rv: 19, exp: 'Helps with research methods and statistical software such as Stata and SPSS.', q: ['MSc Economics'], slots: ['Mon 6pm', 'Wed 6pm'] },
  { id: 7, n: 'Zainab Musa', img: 'a7', title: 'Mathematics teacher', s: ['Mathematics', 'Physics'], lv: 'Secondary', loc: 'Kano', p: 6000, m: ['Online', 'In person'], inc: false, r: 4.8, rv: 29, exp: 'Turns difficult topics into simple steps. Strong record with JAMB and WAEC candidates.', q: ['B.Sc. (Ed.) Mathematics'], slots: ['Tue 5pm', 'Sat 9am'] },
  { id: 8, n: 'Kelechi Nwosu', img: 'a8', title: 'Chartered accountant', s: ['Excel', 'Accounting'], lv: 'Professional', loc: 'Port Harcourt', p: 7500, m: ['Online'], inc: false, r: 4.7, rv: 33, exp: 'Trains professionals and teams in Excel, bookkeeping and exam preparation.', q: ['ICAN member'], slots: ['Thu 7pm', 'Sun 4pm'] },
]

export const SUBJECTS = {
  Primary: [['Mathematics', '🔢'], ['English', '📖'], ['Basic Science', '🔬'], ['Social Studies', '🌍'], ['Verbal Reasoning', '🧠']],
  Secondary: [['Chemistry', '⚗️'], ['Biology', '🧬'], ['Physics', '⚛️'], ['Government', '🏛️'], ['Economics', '📊'], ['Literature', '📚']],
  University: [['Data Structures', '💻'], ['Calculus', '➗'], ['Anatomy', '🫀'], ['Econometrics', '📈'], ['Organic Chemistry', '🧪'], ['Thermodynamics', '🔥']],
  Postgraduate: [['Advanced Statistics', '📉'], ['Research Methods', '🔎'], ['Thesis Writing', '✍️']],
  Professional: [['Excel', '📗'], ['Programming', '👨‍💻'], ['Accounting', '🧾'], ['Exam preparation', '📝']],
  'Special needs': [['Autism support', '🧩'], ['Learning support', '🤝'], ['Reading support', '🔤']],
}

export const TESTIMONIALS = [
  { n: 'Mrs. Adesuwa', role: 'Parent, Abuja', img: 'p1', t: 'I found a patient maths tutor for my daughter in one evening. Booking and paying in one place saved me so much stress.' },
  { n: 'Emeka', role: 'Computer Science student', img: 'p2', t: 'My Data Structures tutor explained pointers in a way my lecturer never did. I passed the course with a B.' },
  { n: 'Fatima', role: 'Tutor, Kano', img: 'p3', t: 'Akonuche brings me serious students and handles scheduling and payment, so I can focus on teaching.' },
  { n: 'Mr. Danjuma', role: 'Training manager', img: 'p4', t: 'We booked an Excel trainer for our whole finance team. The profile and reviews made choosing easy.' },
]
