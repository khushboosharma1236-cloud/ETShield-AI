const mongoose = require('mongoose'); // YE BHI CHAHIYE

const callHistorySchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true },
  isScam: { type: Boolean, default: false },
  callerName: { type: String, default: "Unknown" },
  status: { type: String, default: "missed" },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CallHistory', callHistorySchema);