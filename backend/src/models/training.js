const mongoose = require('mongoose');

const trainingSchema = new mongoose.Schema({
  org: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topic: { type: String, required: true },
  size: { type: Number, min: 1, default: 1 },
  mode: { type: String, default: 'Online' },
  date: { type: String, required: true },
  status: { type: String, default: 'Pending' },
});

module.exports = mongoose.model('Training', trainingSchema);
