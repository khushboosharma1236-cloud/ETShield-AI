const mongoose = require('mongoose'); // YE LINE SABSE UPAR ADD KARO

const scanNumberSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  reports: { type: Number, default: 0 },
  reason: { type: String, default: "Scam Pattern Detected" }
});

module.exports = mongoose.model('ScanNumber', scanNumberSchema);