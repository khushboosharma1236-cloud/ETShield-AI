const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  number: { type: String, required: true, unique: true },
  count: { type: Number, default: 1 },
  reason: { type: String, default: "Scam reported by users" }
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);