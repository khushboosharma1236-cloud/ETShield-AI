const ScanNumber = require('../models/ScanNumber');
const CallHistory = require('../models/CallHistory');

// UPAR KOI REQUIRE NAHI

const checkCall = (req, res) => {
  res.json({ success: true, isScam: true, message: "⚠️ Scam Call Alert!" });
};

const handleCallAction = (req, res) => {
  res.json({ success: true, message: "Action Saved" });
};

const getThreat = (req, res) => {
  const { phoneNumber } = req.query; 
  res.json({
    number: phoneNumber,
    risk: "HIGH",
    spamReports: 847,
    reason: "Scam Pattern Detected",
    location: "Saharanpur, UP"
  });
};
const getIncomingCall = (req, res) => {
  res.json({
    success: true,
    call: {
      name: "Unknown Number",
      number: "+91 98765 43210"
    }
  });
};

module.exports = {
  checkCall,
  handleCallAction,
  getThreat,
  getIncomingCall
};