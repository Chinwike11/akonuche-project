const mongoose = require('mongoose');

// Schema: the shape of one account (the "recipe card" from your slides).
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true }, // a scrambled password, never the real one
  role: { type: String, enum: ['learner', 'parent', 'tutor', 'organisation', 'admin'], default: 'learner' },
  status: { type: String, enum: ['Active', 'Suspended'], default: 'Active' },
  verification: { type: String, enum: ['Pending', 'Approved', 'Rejected'] }, // tutors only
});

module.exports = mongoose.model('User', userSchema);
