const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema.Types;

const bookingSchema = new mongoose.Schema({
  bookedBy: { type: ObjectId, ref: 'User', required: true },
  studentName: String,
  tutorNo: { type: Number, required: true },
  tutorName: String,
  subject: String,
  when: { type: String, required: true },
  mode: { type: String, required: true },
  fee: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Declined', 'Cancelled'], default: 'Pending' },
});

module.exports = mongoose.model('Booking', bookingSchema);
