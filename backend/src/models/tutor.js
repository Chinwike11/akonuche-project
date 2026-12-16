const mongoose = require('mongoose');

// Field names are short (n, s, p ...) on purpose: they match what the React pages already use.
const tutorSchema = new mongoose.Schema({
  tutorNo: { type: Number, required: true, unique: true }, // the number in /tutors/2
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // which login owns this profile
  n: { type: String, required: true }, // name
  img: String,
  title: String,
  s: [String], // subjects
  lv: String, // level
  loc: String, // location
  p: { type: Number, required: true }, // price per hour
  m: [String], // teaching modes
  inc: Boolean, // inclusive education
  r: Number, // rating
  rv: Number, // number of reviews
  exp: String,
  q: [String], // qualifications
  slots: [String], // free times
});

module.exports = mongoose.model('Tutor', tutorSchema);
