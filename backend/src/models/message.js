const mongoose = require('mongoose');

// Everything sent from the Contact page. The admin sees these and marks them Resolved.
const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: String,
  topic: String,
  message: { type: String, required: true, maxlength: 2000 },
  st: { type: String, enum: ['Open', 'Resolved'], default: 'Open' },
});

module.exports = mongoose.model('Message', messageSchema);
