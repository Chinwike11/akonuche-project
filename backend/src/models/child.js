const mongoose = require('mongoose');

const childSchema = new mongoose.Schema({
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  n: { type: String, required: true }, // name
  lv: { type: String, required: true }, // level
  need: String, // optional learning information
});

module.exports = mongoose.model('Child', childSchema);
