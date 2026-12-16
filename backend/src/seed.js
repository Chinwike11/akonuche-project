// Run once with "npm run seed" to fill an empty database with the demo accounts and tutors.
// Safe to run again: it never makes a second copy.
const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');
const Tutor = require('./models/tutor');
const TUTORS = require('./tutorData');

// DEMO passwords. They are public, so change or delete these accounts before going online.
const ACCOUNTS = [
  { email: 'admin@akonuche.ng', password: 'Admin#2026', name: 'Platform Admin', role: 'admin' },
  { email: 'student@akonuche.ng', password: 'Demo#2026', name: 'Ada Student', role: 'learner' },
  { email: 'parent@akonuche.ng', password: 'Demo#2026', name: 'Mrs. Bello', role: 'parent' },
  { email: 'tutor@akonuche.ng', password: 'Demo#2026', name: 'Tunde Adebayo', role: 'tutor', verification: 'Pending' },
  { email: 'org@akonuche.ng', password: 'Demo#2026', name: 'BrightPath Ltd', role: 'organisation' },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING);
    for (const { password, ...account } of ACCOUNTS) {
      if (!(await User.findOne({ email: account.email }))) {
        await User.create({ ...account, passwordHash: await bcrypt.hash(password, 10) });
      }
    }
    for (const tutor of TUTORS) {
      if (!(await Tutor.findOne({ tutorNo: tutor.tutorNo }))) await Tutor.create(tutor);
    }
    // Link the demo tutor login to the "Tunde Adebayo" profile.
    const tunde = await User.findOne({ email: 'tutor@akonuche.ng' });
    await Tutor.updateOne({ tutorNo: 2 }, { userId: tunde._id });
    console.log('Done: demo accounts and tutors are in the database.');
  } catch (error) {
    console.log(error.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
};

seed();
