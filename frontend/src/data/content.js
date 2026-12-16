export const FAQS = {
  'Students and parents': [
    ['Do I need an account to find a tutor?', 'Yes. You can browse the home page and information pages freely, but searching tutors, viewing full profiles and booking need a free account. This keeps learners and tutors safer.'],
    ['Can I book a lesson for my child?', 'Yes. Create a Parent or guardian account, add your child, then search and book on their behalf. You manage bookings and payments.'],
    ['Online or in-person lessons?', 'Both. Each tutor says which they offer. Online lessons happen remotely, and in-person lessons depend on the tutor\'s location and availability.'],
    ['How do I find a tutor for a child with special educational needs?', 'Tick "Inclusive education only" when searching. These tutors describe their relevant training and experience. Akonuche does not diagnose learners or replace professional assessments.'],
    ['Can I cancel or reschedule?', 'Yes, according to the platform rules shown at booking. You can manage this from My lessons in your dashboard.'],
  ],
  Tutors: [
    ['How do I become a tutor?', 'Register as a Tutor, complete your profile (qualifications, subjects, levels, rates, location, availability) and upload your credentials for verification.'],
    ['How does verification work?', 'Our administrators review your documents and either approve them, reject them, or ask for more information. Approved tutors get a Verified badge.'],
    ['Who can tutor on Akonuche?', 'School teachers, university students with strong subject knowledge, professional instructors, special-needs educators and experienced private tutors.'],
  ],
  Payments: [
    ['How does payment work?', 'You pay through the platform when you book. Akonuche records the transaction and pays the tutor their share after the lesson.'],
    ['What is the commission?', 'Akonuche keeps a percentage of each completed lesson. For example, with a 10% commission on a ₦10,000 lesson, the platform keeps ₦1,000 and the tutor receives ₦9,000. The final rate is set by the platform.'],
    ['What if something goes wrong?', 'There is a refund and payment dispute process. Open a complaint from your dashboard and an administrator will review it.'],
  ],
  'Safety and privacy': [
    ['Is my information safe?', 'We protect accounts, passwords and payments, and handle personal data responsibly in line with applicable Nigerian data-protection requirements. Children\'s and sensitive learner information gets extra protection.'],
    ['Can I leave a review?', 'Yes, after a completed lesson. You can also report an inappropriate review and an administrator will moderate it.'],
  ],
}

export const POSTS = [
  { slug: 'choose-the-right-tutor', title: 'How to choose the right tutor for your child', tag: 'Parents', date: 'Dec 2026', img: 'hero-family', ex: 'Qualifications, patience and fit all matter. Here is a simple checklist.', body: ['Start with the subject and level, then look at qualifications and real teaching experience. A verified badge tells you our team has reviewed the tutor\'s documents.', 'Read reviews from other parents, and compare rates. Finally, book a first lesson and watch how your child responds. A good tutor makes a learner feel capable.'] },
  { slug: 'anatomy-specialist-tutor', title: 'Studying Anatomy? Five ways a specialist tutor helps', tag: 'University', date: 'Dec 2026', img: 'hero-library', ex: 'Heavy content needs a guide who has walked the same path.', body: ['Anatomy is memory-heavy. A specialist helps you build mental maps, use diagrams and practise past questions under exam conditions.', 'On Akonuche you can search for tutors by exact course, so you find someone who has already mastered what you are studying.'] },
  { slug: 'supporting-autistic-learners', title: 'Supporting autistic learners in lessons', tag: 'Inclusive education', date: 'Nov 2026', img: 'hero-inclusive', ex: 'Clear routines, patience and the right tutor make a real difference.', body: ['Many autistic learners do best with predictable routines, clear instructions and calm, patient teaching. Look for tutors who describe relevant training and experience.', 'Akonuche helps you find these tutors, but it does not diagnose learners. For assessments, speak to a qualified professional.'] },
  { slug: 'online-or-in-person', title: 'Online or in person: which lesson style fits you?', tag: 'Guides', date: 'Nov 2026', img: 'hero-online', ex: 'Both work well. Here is how to decide.', body: ['Online lessons save travel time and give you access to specialists anywhere in Nigeria. They need a steady internet connection.', 'In-person lessons suit younger children and hands-on subjects. Choose what helps the learner stay focused.'] },
  { slug: 'get-verified', title: 'Getting verified on Akonuche: what tutors should prepare', tag: 'Tutors', date: 'Oct 2026', img: 'hero-mentor', ex: 'A complete profile and clear documents get you approved faster.', body: ['Prepare your degree or teaching certificates, a clear photo, and a short description of your teaching style. If you offer special-needs support, add your training details.', 'Our administrators review each submission and may ask for more information. Once approved you get a Verified badge.'] },
  { slug: 'waec-neco-plan', title: 'Preparing for WAEC and NECO: a simple 8-week plan', tag: 'Secondary', date: 'Oct 2026', img: 'hero-science', ex: 'Small, regular steps beat last-minute cramming.', body: ['Spend the first weeks fixing weak topics, then switch to past questions with timed practice. Review every mistake the same day.', 'A tutor can find your weak spots quickly and keep you on schedule.'] },
]

export const STEPS = {
  'For students and parents': [['Create an account', 'Choose Student or Parent or guardian and sign up free.'], ['Search and filter', 'Filter by subject, level, location, price, teaching mode and availability.'], ['Compare tutors', 'Read profiles, qualifications and reviews.'], ['Book and pay', 'Pick a time and pay securely on the platform.'], ['Learn', 'Attend online or in person.'], ['Review', 'Rate your tutor to help others.']],
  'For tutors': [['Register', 'Create a Tutor account.'], ['Build your profile', 'Add subjects, levels, rates, location and availability.'], ['Submit credentials', 'Upload certificates for verification.'], ['Get verified', 'Our team reviews and approves your documents.'], ['Accept bookings', 'Accept or decline requests that suit you.'], ['Get paid', 'Receive your share after each completed lesson.']],
  'For organisations': [['Register', 'Create an organisation account.'], ['Describe your need', 'For example Excel training for 20 staff.'], ['Request tutors', 'Ask for individual or group sessions.'], ['Arrange sessions', 'Agree dates and teaching mode.'], ['Manage bookings', 'Track bookings and payments in one place.']],
}

const note = 'This is starter text for the prototype. Have it reviewed by a qualified professional before launch.'
export const POLICIES = {
  safeguarding: { title: 'Safeguarding policy', intro: 'Akonuche is committed to keeping children and vulnerable learners safe. ' + note, items: [['Verified tutors', 'Tutors submit credentials, which administrators review before a Verified badge is shown.'], ['Protecting children', 'Parents or guardians manage bookings for children. Children\'s information receives extra protection.'], ['Reporting concerns', 'Anyone can report a concern or complaint from their dashboard or through the Contact page. Administrators review every report.'], ['Suspension', 'Administrators can suspend or deactivate accounts where there is a risk.']] },
  privacy: { title: 'Privacy policy', intro: 'We collect and use personal information responsibly, in line with applicable Nigerian data-protection requirements. ' + note, items: [['What we collect', 'Account details, tutor credentials, bookings, messages, payment records and reviews.'], ['Why we collect it', 'To run the marketplace: matching learners and tutors, booking, payments, safety and support.'], ['Sensitive information', 'Sensitive learner information is only shared with authorised users where necessary.'], ['Your rights', 'You can ask to view, correct or delete your information by contacting us.']] },
  terms: { title: 'Terms and conditions', intro: 'By using Akonuche you agree to these terms. ' + note, items: [['Accounts', 'You must provide accurate information and keep your password safe.'], ['Bookings and cancellations', 'Bookings follow the cancellation and rescheduling rules shown at booking.'], ['Payments and commission', 'Payments are made through the platform. Akonuche retains a commission from each completed lesson.'], ['Conduct', 'Users must treat each other respectfully. Inappropriate reviews or behaviour can be reported and may lead to suspension.'], ['No diagnosis', 'Akonuche does not diagnose learners or replace professional educational or clinical assessments.']] },
}
